-- =====================================================
-- user_experience
-- =====================================================
CREATE TABLE public.user_experience (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  current_level INTEGER NOT NULL DEFAULT 0 CHECK (current_level >= 0),
  current_xp INTEGER NOT NULL DEFAULT 0 CHECK (current_xp >= 0),
  total_xp_earned INTEGER NOT NULL DEFAULT 0 CHECK (total_xp_earned >= 0),
  prestige_level INTEGER NOT NULL DEFAULT 0 CHECK (prestige_level >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_user_experience_level ON public.user_experience(current_level DESC);
CREATE INDEX idx_user_experience_total_xp ON public.user_experience(total_xp_earned DESC);

ALTER TABLE public.user_experience ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own experience"
  ON public.user_experience FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own experience"
  ON public.user_experience FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own experience"
  ON public.user_experience FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Service role full access user_experience"
  ON public.user_experience FOR ALL
  TO service_role USING (true) WITH CHECK (true);

-- =====================================================
-- traits (catalog)
-- =====================================================
CREATE TABLE public.traits (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  unlocked_by_boss TEXT NOT NULL,
  effect_type TEXT NOT NULL CHECK (effect_type IN ('xp_multiplier', 'unlock_speed', 'synergy_boost', 'resource_gain')),
  effect_value NUMERIC(4,2) NOT NULL,
  effect_scope TEXT,
  phase INTEGER NOT NULL CHECK (phase IN (1, 2, 3)),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.traits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Traits viewable by authenticated users"
  ON public.traits FOR SELECT
  TO authenticated USING (true);

INSERT INTO public.traits (id, name, description, icon, unlocked_by_boss, effect_type, effect_value, effect_scope, phase) VALUES
  ('trait_identity_master',   'Arquitecto de Identidad', 'Tu marca personal resuena. +15% XP en todos los nodos de IDENTITY', '🎯', 'boss_identity', 'xp_multiplier', 1.15, 'path_identity', 1),
  ('trait_vanguard_leader',   'Líder de Vanguardia',     'Dominas la comunicación global. Desbloqueas nodos 20% más rápido', '🚀', 'boss_vanguard', 'unlock_speed',  0.80, 'global', 1),
  ('trait_ghost_operator',    'Operador Fantasma',       'Ejecución impecable. +25% XP en deliverables de alta calidad',     '👻', 'boss_ghost',    'xp_multiplier', 1.25, 'perfect_score_bonus', 1),
  ('trait_oracle_strategist', 'Estratega Oracle',        'Visión de mercado. Revela todos los nodos ocultos del mapa',       '🔮', 'boss_oracle',   'unlock_speed',  1.00, 'hidden_nodes_revealed', 1);

-- =====================================================
-- user_traits
-- =====================================================
CREATE TABLE public.user_traits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  trait_id TEXT NOT NULL REFERENCES public.traits(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  source_boss_node TEXT NOT NULL,
  UNIQUE(user_id, trait_id)
);

CREATE INDEX idx_user_traits_user ON public.user_traits(user_id);

ALTER TABLE public.user_traits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own traits"
  ON public.user_traits FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own traits"
  ON public.user_traits FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Service role full access user_traits"
  ON public.user_traits FOR ALL
  TO service_role USING (true) WITH CHECK (true);

-- =====================================================
-- xp_transactions
-- =====================================================
CREATE TABLE public.xp_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  node_id TEXT NOT NULL,
  base_xp INTEGER NOT NULL CHECK (base_xp >= 0),
  bonus_xp INTEGER NOT NULL DEFAULT 0 CHECK (bonus_xp >= 0),
  multiplier NUMERIC(5,2) NOT NULL DEFAULT 1.0,
  final_xp INTEGER NOT NULL CHECK (final_xp >= 0),
  source TEXT NOT NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_xp_transactions_user ON public.xp_transactions(user_id, created_at DESC);

ALTER TABLE public.xp_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own xp transactions"
  ON public.xp_transactions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own xp transactions"
  ON public.xp_transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Service role full access xp_transactions"
  ON public.xp_transactions FOR ALL
  TO service_role USING (true) WITH CHECK (true);

-- =====================================================
-- updated_at trigger for user_experience
-- =====================================================
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_user_experience_updated_at
  BEFORE UPDATE ON public.user_experience
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- =====================================================
-- Extend handle_new_user to seed user_experience
-- =====================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, email, account_type)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'username', split_part(NEW.email, '@', 1)),
    NEW.email,
    'standard'
  );

  INSERT INTO public.user_experience (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

-- =====================================================
-- Backfill user_experience for existing profiles
-- =====================================================
INSERT INTO public.user_experience (user_id, total_xp_earned)
SELECT p.id, COALESCE(p.total_xp, 0)
FROM public.profiles p
ON CONFLICT (user_id) DO NOTHING;

-- =====================================================
-- Leaderboard view (security_invoker so RLS applies to caller)
-- =====================================================
CREATE OR REPLACE VIEW public.leaderboard
WITH (security_invoker = true) AS
SELECT
  p.id,
  p.username,
  ux.current_level,
  ux.total_xp_earned,
  COALESCE(tc.traits_unlocked, 0) AS traits_unlocked,
  COALESCE(p.streak_current, 0) AS current_streak,
  ROW_NUMBER() OVER (ORDER BY ux.current_level DESC, ux.total_xp_earned DESC) AS rank
FROM public.profiles p
JOIN public.user_experience ux ON p.id = ux.user_id
LEFT JOIN (
  SELECT user_id, COUNT(*)::int AS traits_unlocked
  FROM public.user_traits
  GROUP BY user_id
) tc ON tc.user_id = p.id;