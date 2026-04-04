-- Step 2: Data model for career progression architecture

-- 1) Extend profiles with progression, dimensions, and technical assessment fields
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS archetype TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS chosen_class TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS current_phase INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS total_xp INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS streak_current INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS streak_longest INTEGER NOT NULL DEFAULT 0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS streak_multiplier DOUBLE PRECISION NOT NULL DEFAULT 1.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS last_activity_at TIMESTAMPTZ;

-- Layer 1 dimensions
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_market_readiness DOUBLE PRECISION NOT NULL DEFAULT 0.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_global_fluency DOUBLE PRECISION NOT NULL DEFAULT 0.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_self_knowledge DOUBLE PRECISION NOT NULL DEFAULT 0.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_execution_capital DOUBLE PRECISION NOT NULL DEFAULT 0.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_specialization_depth DOUBLE PRECISION NOT NULL DEFAULT 0.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_technical_capital DOUBLE PRECISION NOT NULL DEFAULT 30.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_tc_it_foundations DOUBLE PRECISION NOT NULL DEFAULT 50.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_tc_tool_stack DOUBLE PRECISION NOT NULL DEFAULT 50.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_tc_stack_relevance DOUBLE PRECISION NOT NULL DEFAULT 50.0;

-- Layer 2 dimensions
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_consistency DOUBLE PRECISION NOT NULL DEFAULT 50.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_resilience DOUBLE PRECISION NOT NULL DEFAULT 50.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dim_ownership DOUBLE PRECISION NOT NULL DEFAULT 50.0;

-- Technical assessment metadata
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS tc_quiz_completed BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS tc_quiz_completed_at TIMESTAMPTZ;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS target_role_id TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS tool_proficiency JSONB NOT NULL DEFAULT '{}'::jsonb;

-- Metadata
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS dimensions_updated_at TIMESTAMPTZ;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS behavioral_report_unlocked BOOLEAN NOT NULL DEFAULT false;

-- Optional constraints for controlled values
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'profiles_archetype_check'
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_archetype_check
      CHECK (archetype IS NULL OR archetype IN ('NAVIGATOR', 'ARCHITECT'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'profiles_chosen_class_check'
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_chosen_class_check
      CHECK (chosen_class IS NULL OR chosen_class IN ('NAVIGATOR', 'ARCHITECT'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'profiles_current_phase_check'
  ) THEN
    ALTER TABLE public.profiles
      ADD CONSTRAINT profiles_current_phase_check
      CHECK (current_phase IN (0, 1, 2, 3));
  END IF;
END $$;

-- 2) New progression tables
CREATE TABLE IF NOT EXISTS public.user_node_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  node_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('locked', 'available', 'in_progress', 'completed')),
  completed_at TIMESTAMPTZ,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, node_id)
);

CREATE TABLE IF NOT EXISTS public.user_boss_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  boss_id TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  completed BOOLEAN NOT NULL DEFAULT false,
  completed_at TIMESTAMPTZ,
  side_quest_completed BOOLEAN NOT NULL DEFAULT false,
  first_attempt_success BOOLEAN NOT NULL DEFAULT false,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, boss_id)
);

CREATE TABLE IF NOT EXISTS public.user_phase_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  phase INTEGER NOT NULL CHECK (phase IN (0, 1, 2, 3)),
  unlocked_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, phase)
);

CREATE TABLE IF NOT EXISTS public.dimension_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  dimension TEXT NOT NULL,
  delta DOUBLE PRECISION NOT NULL,
  source TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.role_market_benchmarks (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  required_tools JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3) RLS enablement
ALTER TABLE public.user_node_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_boss_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_phase_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dimension_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.role_market_benchmarks ENABLE ROW LEVEL SECURITY;

-- 4) RLS policies (idempotent)
DROP POLICY IF EXISTS "Users can view their own node progress" ON public.user_node_progress;
DROP POLICY IF EXISTS "Users can insert their own node progress" ON public.user_node_progress;
DROP POLICY IF EXISTS "Users can update their own node progress" ON public.user_node_progress;
DROP POLICY IF EXISTS "Users can delete their own node progress" ON public.user_node_progress;
DROP POLICY IF EXISTS "Service role full access node progress" ON public.user_node_progress;

CREATE POLICY "Users can view their own node progress" ON public.user_node_progress
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own node progress" ON public.user_node_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own node progress" ON public.user_node_progress
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete their own node progress" ON public.user_node_progress
  FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "Service role full access node progress" ON public.user_node_progress
  AS PERMISSIVE FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own boss progress" ON public.user_boss_progress;
DROP POLICY IF EXISTS "Users can insert their own boss progress" ON public.user_boss_progress;
DROP POLICY IF EXISTS "Users can update their own boss progress" ON public.user_boss_progress;
DROP POLICY IF EXISTS "Users can delete their own boss progress" ON public.user_boss_progress;
DROP POLICY IF EXISTS "Service role full access boss progress" ON public.user_boss_progress;

CREATE POLICY "Users can view their own boss progress" ON public.user_boss_progress
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own boss progress" ON public.user_boss_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own boss progress" ON public.user_boss_progress
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete their own boss progress" ON public.user_boss_progress
  FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "Service role full access boss progress" ON public.user_boss_progress
  AS PERMISSIVE FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own phase progress" ON public.user_phase_progress;
DROP POLICY IF EXISTS "Users can insert their own phase progress" ON public.user_phase_progress;
DROP POLICY IF EXISTS "Users can update their own phase progress" ON public.user_phase_progress;
DROP POLICY IF EXISTS "Users can delete their own phase progress" ON public.user_phase_progress;
DROP POLICY IF EXISTS "Service role full access phase progress" ON public.user_phase_progress;

CREATE POLICY "Users can view their own phase progress" ON public.user_phase_progress
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own phase progress" ON public.user_phase_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own phase progress" ON public.user_phase_progress
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete their own phase progress" ON public.user_phase_progress
  FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "Service role full access phase progress" ON public.user_phase_progress
  AS PERMISSIVE FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own dimension events" ON public.dimension_events;
DROP POLICY IF EXISTS "Users can insert their own dimension events" ON public.dimension_events;
DROP POLICY IF EXISTS "Users can update their own dimension events" ON public.dimension_events;
DROP POLICY IF EXISTS "Users can delete their own dimension events" ON public.dimension_events;
DROP POLICY IF EXISTS "Service role full access dimension events" ON public.dimension_events;

CREATE POLICY "Users can view their own dimension events" ON public.dimension_events
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own dimension events" ON public.dimension_events
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own dimension events" ON public.dimension_events
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete their own dimension events" ON public.dimension_events
  FOR DELETE USING (auth.uid() = user_id);
CREATE POLICY "Service role full access dimension events" ON public.dimension_events
  AS PERMISSIVE FOR ALL TO service_role USING (true) WITH CHECK (true);

-- NOTE: role_market_benchmarks has no user_id in the approved schema.
-- We keep it readable by authenticated users and writable by service_role.
DROP POLICY IF EXISTS "Authenticated users can read benchmarks" ON public.role_market_benchmarks;
DROP POLICY IF EXISTS "Service role full access benchmarks" ON public.role_market_benchmarks;

CREATE POLICY "Authenticated users can read benchmarks" ON public.role_market_benchmarks
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "Service role full access benchmarks" ON public.role_market_benchmarks
  AS PERMISSIVE FOR ALL TO service_role USING (true) WITH CHECK (true);

-- 5) Seed role_market_benchmarks
INSERT INTO public.role_market_benchmarks (id, label, required_tools)
VALUES
  ('ops_manager', 'Operations Manager', '["Notion","Jira","Slack","Loom","Google Sheets","Airtable"]'::jsonb),
  ('product_manager', 'Product Manager', '["Jira","Notion","Figma","Confluence","Slack","Linear"]'::jsonb),
  ('data_analyst', 'Data Analyst', '["Google Sheets","Airtable","Looker","Excel","Slack"]'::jsonb),
  ('developer', 'Developer', '["Git básico","Slack","Jira","Notion","Terminal básico","REST APIs"]'::jsonb),
  ('marketing_manager', 'Marketing Manager', '["Google Sheets","Slack","Notion","Loom","Airtable"]'::jsonb)
ON CONFLICT (id)
DO UPDATE SET
  label = EXCLUDED.label,
  required_tools = EXCLUDED.required_tools,
  updated_at = now();
