
CREATE OR REPLACE FUNCTION public._notify_boss_completed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.completed = true AND COALESCE(OLD.completed, false) = false THEN
    INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, metadata, dedupe_key)
    VALUES (
      NEW.user_id,
      'achievement',
      'boss_completed',
      '¡Boss derrotado!',
      'Completaste el boss ' || NEW.boss_id,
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

CREATE OR REPLACE FUNCTION public._notify_node_completed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE _type text;
BEGIN
  IF NEW.status = 'completed' AND (TG_OP = 'INSERT' OR COALESCE(OLD.status,'') <> 'completed') THEN
    SELECT node_type INTO _type FROM public.node_catalog WHERE node_id = NEW.node_id;
    IF _type = 'side_quest' THEN
      INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, metadata, dedupe_key)
      VALUES (
        NEW.user_id,
        'achievement',
        'quest_completed',
        '¡Side quest completada!',
        'Completaste: ' || NEW.node_id,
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

  FOR _pending_boss IN
    SELECT ubp.boss_id
    FROM public.user_boss_progress ubp
    WHERE ubp.user_id = _user_id
      AND ubp.completed = false
      AND ubp.created_at < now() - interval '5 days'
    LIMIT 3
  LOOP
    INSERT INTO public.notifications (user_id, type, category, title, message, icon, action_url, metadata, dedupe_key)
    VALUES (
      _user_id, 'reminder', 'pending_boss',
      'Tenés un boss esperándote',
      'El boss ' || _pending_boss.boss_id || ' sigue pendiente. ¡Es hora de enfrentarlo!',
      'Swords', '/study-catalog',
      jsonb_build_object('boss_id', _pending_boss.boss_id),
      'pending_boss:' || _pending_boss.boss_id || ':' || _today
    )
    ON CONFLICT (user_id, dedupe_key) WHERE dedupe_key IS NOT NULL DO NOTHING;
  END LOOP;
END;
$$;
