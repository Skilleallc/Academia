
-- 1. Tabla notifications
CREATE TABLE public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  type text NOT NULL CHECK (type IN ('achievement','reminder')),
  category text NOT NULL,
  title text NOT NULL,
  message text NOT NULL,
  action_url text,
  icon text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  dedupe_key text,
  read_at timestamptz,
  dismissed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX notifications_user_dedupe_idx
  ON public.notifications (user_id, dedupe_key)
  WHERE dedupe_key IS NOT NULL;

CREATE INDEX notifications_user_created_idx
  ON public.notifications (user_id, created_at DESC);

GRANT SELECT, UPDATE ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own notifications"
  ON public.notifications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users update own notifications"
  ON public.notifications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- 2. Helper functions for the user
CREATE OR REPLACE FUNCTION public.mark_notification_read(_id uuid)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.notifications
  SET read_at = COALESCE(read_at, now())
  WHERE id = _id AND user_id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.dismiss_notification(_id uuid)
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.notifications
  SET dismissed_at = COALESCE(dismissed_at, now()),
      read_at = COALESCE(read_at, now())
  WHERE id = _id AND user_id = auth.uid();
$$;

CREATE OR REPLACE FUNCTION public.mark_all_notifications_read()
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  UPDATE public.notifications
  SET read_at = now()
  WHERE user_id = auth.uid() AND read_at IS NULL;
$$;

-- 3. Achievement triggers

-- Level up
CREATE OR REPLACE FUNCTION public._notify_level_up()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.current_level > COALESCE(OLD.current_level, 0) THEN
    INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, metadata, dedupe_key)
    VALUES (
      NEW.user_id,
      'achievement',
      'level_up',
      '¡Subiste de nivel!',
      'Alcanzaste el nivel ' || NEW.current_level || '. ¡Seguí así!',
      'Trophy',
      '/profile',
      jsonb_build_object('level', NEW.current_level),
      'level_up:' || NEW.current_level
    )
    ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_notify_level_up
AFTER UPDATE OF current_level ON public.user_experience
FOR EACH ROW EXECUTE FUNCTION public._notify_level_up();

-- Boss completed
CREATE OR REPLACE FUNCTION public._notify_boss_completed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE _title text;
BEGIN
  IF NEW.completed = true AND COALESCE(OLD.completed, false) = false THEN
    SELECT COALESCE(title, boss_id) INTO _title FROM public.node_catalog WHERE node_id = NEW.boss_id;
    INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, metadata, dedupe_key)
    VALUES (
      NEW.user_id,
      'achievement',
      'boss_completed',
      '¡Boss derrotado!',
      'Completaste: ' || COALESCE(_title, NEW.boss_id),
      'Swords',
      '/study-catalog',
      jsonb_build_object('boss_id', NEW.boss_id),
      'boss_completed:' || NEW.boss_id
    )
    ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_notify_boss_completed
AFTER INSERT OR UPDATE OF completed ON public.user_boss_progress
FOR EACH ROW EXECUTE FUNCTION public._notify_boss_completed();

-- Trait unlocked
CREATE OR REPLACE FUNCTION public._notify_trait_unlocked()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE _name text;
BEGIN
  SELECT name INTO _name FROM public.traits WHERE id = NEW.trait_id;
  INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, metadata, dedupe_key)
  VALUES (
    NEW.user_id,
    'achievement',
    'trait_unlocked',
    '¡Nuevo trait desbloqueado!',
    COALESCE(_name, NEW.trait_id) || ' ya forma parte de tu build.',
    'Sparkles',
    '/profile',
    jsonb_build_object('trait_id', NEW.trait_id),
    'trait_unlocked:' || NEW.trait_id
  )
  ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_notify_trait_unlocked
AFTER INSERT ON public.user_traits
FOR EACH ROW EXECUTE FUNCTION public._notify_trait_unlocked();

-- Side quest completed
CREATE OR REPLACE FUNCTION public._notify_node_completed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE _type text; _title text;
BEGIN
  IF NEW.status = 'completed' AND (TG_OP = 'INSERT' OR COALESCE(OLD.status,'') <> 'completed') THEN
    SELECT node_type, COALESCE(title, node_id) INTO _type, _title
    FROM public.node_catalog WHERE node_id = NEW.node_id;
    IF _type = 'side_quest' THEN
      INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, metadata, dedupe_key)
      VALUES (
        NEW.user_id,
        'achievement',
        'quest_completed',
        '¡Side quest completada!',
        _title,
        'Target',
        '/study-catalog',
        jsonb_build_object('node_id', NEW.node_id),
        'quest_completed:' || NEW.node_id
      )
      ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_notify_node_completed
AFTER INSERT OR UPDATE OF status ON public.user_node_progress
FOR EACH ROW EXECUTE FUNCTION public._notify_node_completed();

-- 4. Reminder generator
CREATE OR REPLACE FUNCTION public.generate_reminders_for_user()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _user_id uuid := auth.uid();
  _last timestamptz;
  _streak int;
  _days_inactive numeric;
  _hours_inactive numeric;
  _today text := to_char(now(), 'YYYY-MM-DD');
  _pending_boss record;
BEGIN
  IF _user_id IS NULL THEN RETURN; END IF;

  SELECT last_activity_at, COALESCE(streak_current, 0)
  INTO _last, _streak
  FROM public.profiles WHERE id = _user_id;

  IF _last IS NOT NULL THEN
    _hours_inactive := EXTRACT(EPOCH FROM (now() - _last)) / 3600;
    _days_inactive := _hours_inactive / 24;

    -- Inactivity 3-7 days
    IF _days_inactive >= 3 AND _days_inactive <= 7 THEN
      INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, dedupe_key)
      VALUES (
        _user_id, 'reminder', 'inactivity',
        'Tu camino te espera',
        'Hace ' || FLOOR(_days_inactive)::int || ' días que no entrás. Volvé y retomá tu progreso.',
        'Clock', '/study-catalog',
        'inactivity:' || _today
      )
      ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
    END IF;

    -- Streak at risk
    IF _streak >= 3 AND _hours_inactive >= 20 AND _hours_inactive < 48 THEN
      INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, dedupe_key)
      VALUES (
        _user_id, 'reminder', 'streak_at_risk',
        '¡Tu racha está en riesgo!',
        'Llevás ' || _streak || ' días seguidos. Entrá hoy para no perderla.',
        'Flame', '/study-catalog',
        'streak_at_risk:' || _today
      )
      ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
    END IF;
  END IF;

  -- Pending boss: started >5 days ago and not completed
  FOR _pending_boss IN
    SELECT ubp.boss_id, COALESCE(nc.title, ubp.boss_id) AS title, ubp.created_at
    FROM public.user_boss_progress ubp
    LEFT JOIN public.node_catalog nc ON nc.node_id = ubp.boss_id
    WHERE ubp.user_id = _user_id
      AND ubp.completed = false
      AND ubp.created_at < now() - interval '5 days'
    LIMIT 3
  LOOP
    INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, metadata, dedupe_key)
    VALUES (
      _user_id, 'reminder', 'pending_boss',
      'Tenés un boss esperándote',
      _pending_boss.title || ' sigue pendiente. ¡Es hora de enfrentarlo!',
      'Swords', '/study-catalog',
      jsonb_build_object('boss_id', _pending_boss.boss_id),
      'pending_boss:' || _pending_boss.boss_id || ':' || _today
    )
    ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
  END LOOP;
END;
$$;
