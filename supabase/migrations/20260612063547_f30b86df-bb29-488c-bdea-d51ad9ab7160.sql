-- ============================================================
-- SECURITY HARDENING: Move all game-state writes server-side
-- ============================================================

-- ---- 1. node_catalog: server-side canonical node definitions
CREATE TABLE IF NOT EXISTS public.node_catalog (
  node_id text PRIMARY KEY,
  node_type text NOT NULL,
  path_id text NOT NULL,
  phase int NOT NULL,
  xp int NOT NULL DEFAULT 0,
  side_quest_xp int,
  side_quest_id text,
  dimension_deltas jsonb NOT NULL DEFAULT '[]'::jsonb
);
GRANT SELECT ON public.node_catalog TO authenticated;
GRANT ALL ON public.node_catalog TO service_role;
ALTER TABLE public.node_catalog ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Authenticated can read node catalog" ON public.node_catalog;
CREATE POLICY "Authenticated can read node catalog" ON public.node_catalog
  FOR SELECT TO authenticated USING (true);

INSERT INTO public.node_catalog (node_id, node_type, path_id, phase, xp, side_quest_xp, side_quest_id, dimension_deltas)
VALUES
('sage-passive', 'passive', 'identity', 1, 0, NULL, NULL, '[]'::jsonb),
('hub-0', 'phase_hub', 'archetype', 0, 0, NULL, NULL, '[]'::jsonb),
('0-1', 'keystone', 'archetype', 0, 100, NULL, NULL, '[]'::jsonb),
('0-2', 'standard', 'archetype', 0, 100, NULL, NULL, '[]'::jsonb),
('0-3', 'standard', 'archetype', 0, 100, NULL, NULL, '[]'::jsonb),
('boss-0', 'boss', 'archetype', 0, 500, 200, 'sq-0', '[{"dimension":"dim_self_knowledge","delta":10},{"dimension":"dim_execution_capital","delta":15}]'::jsonb),
('hub-1', 'phase_hub', 'identity', 1, 0, NULL, NULL, '[]'::jsonb),
('1i-1', 'keystone', 'identity', 1, 100, NULL, NULL, '[{"dimension":"dim_self_knowledge","delta":6}]'::jsonb),
('1i-2', 'standard', 'identity', 1, 100, NULL, NULL, '[{"dimension":"dim_self_knowledge","delta":6}]'::jsonb),
('1i-3', 'standard', 'identity', 1, 100, NULL, NULL, '[{"dimension":"dim_self_knowledge","delta":6},{"dimension":"dim_technical_capital","delta":5}]'::jsonb),
('1i-4', 'standard', 'identity', 1, 100, NULL, NULL, '[{"dimension":"dim_self_knowledge","delta":6}]'::jsonb),
('1i-5', 'standard', 'identity', 1, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":4},{"dimension":"dim_self_knowledge","delta":6}]'::jsonb),
('boss-1i', 'boss', 'identity', 1, 500, 200, 'sq-1i', '[{"dimension":"dim_self_knowledge","delta":25},{"dimension":"dim_execution_capital","delta":15}]'::jsonb),
('1v-1', 'keystone', 'vanguard', 1, 100, NULL, NULL, '[{"dimension":"dim_global_fluency","delta":5}]'::jsonb),
('1v-2', 'standard', 'vanguard', 1, 100, NULL, NULL, '[{"dimension":"dim_global_fluency","delta":5},{"dimension":"dim_technical_capital","delta":5}]'::jsonb),
('1v-3', 'standard', 'vanguard', 1, 100, NULL, NULL, '[{"dimension":"dim_global_fluency","delta":5}]'::jsonb),
('1v-4', 'standard', 'vanguard', 1, 100, NULL, NULL, '[{"dimension":"dim_global_fluency","delta":5},{"dimension":"dim_technical_capital","delta":5}]'::jsonb),
('1v-5', 'standard', 'vanguard', 1, 100, NULL, NULL, '[{"dimension":"dim_global_fluency","delta":5},{"dimension":"dim_market_readiness","delta":3}]'::jsonb),
('boss-1v', 'boss', 'vanguard', 1, 500, 200, 'sq-1v', '[{"dimension":"dim_global_fluency","delta":25},{"dimension":"dim_technical_capital","delta":10}]'::jsonb),
('1g-1', 'keystone', 'ghost', 1, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":4}]'::jsonb),
('1g-2', 'standard', 'ghost', 1, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":4}]'::jsonb),
('1g-3', 'standard', 'ghost', 1, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":4}]'::jsonb),
('1g-4', 'standard', 'ghost', 1, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":4}]'::jsonb),
('1g-5', 'standard', 'ghost', 1, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":4},{"dimension":"dim_ownership","delta":10}]'::jsonb),
('boss-1g', 'boss', 'ghost', 1, 500, 200, 'sq-1g', '[{"dimension":"dim_market_readiness","delta":25},{"dimension":"dim_execution_capital","delta":15}]'::jsonb),
('1o-1', 'keystone', 'oracle', 1, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":3}]'::jsonb),
('1o-2', 'standard', 'oracle', 1, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":3}]'::jsonb),
('1o-3', 'standard', 'oracle', 1, 100, NULL, NULL, '[{"dimension":"dim_execution_capital","delta":5}]'::jsonb),
('1o-4', 'standard', 'oracle', 1, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":3}]'::jsonb),
('1o-5', 'standard', 'oracle', 1, 100, NULL, NULL, '[{"dimension":"dim_execution_capital","delta":5}]'::jsonb),
('boss-1o', 'boss', 'oracle', 1, 500, 200, 'sq-1o', '[{"dimension":"dim_market_readiness","delta":20},{"dimension":"dim_execution_capital","delta":20}]'::jsonb),
('hub-2', 'phase_hub', 'nav_productivity', 2, 0, NULL, NULL, '[]'::jsonb),
('n1-1', 'keystone', 'nav_productivity', 2, 100, NULL, NULL, '[{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n1-2', 'standard', 'nav_productivity', 2, 100, NULL, NULL, '[{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n1-3', 'standard', 'nav_productivity', 2, 100, NULL, NULL, '[{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n1-4', 'standard', 'nav_productivity', 2, 100, NULL, NULL, '[{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('boss-n1', 'boss', 'nav_productivity', 2, 500, 200, 'sq-n1', '[{"dimension":"dim_execution_capital","delta":15},{"dimension":"dim_specialization_depth","delta":20}]'::jsonb),
('n2-1', 'keystone', 'nav_communication', 2, 100, NULL, NULL, '[{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n2-2', 'standard', 'nav_communication', 2, 100, NULL, NULL, '[{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n2-3', 'standard', 'nav_communication', 2, 100, NULL, NULL, '[{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n2-4', 'standard', 'nav_communication', 2, 100, NULL, NULL, '[{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('boss-n2', 'boss', 'nav_communication', 2, 500, 200, 'sq-n2', '[{"dimension":"dim_market_readiness","delta":10},{"dimension":"dim_specialization_depth","delta":20}]'::jsonb),
('n3-1', 'keystone', 'nav_collaboration', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n3-2', 'standard', 'nav_collaboration', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n3-3', 'standard', 'nav_collaboration', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n3-4', 'standard', 'nav_collaboration', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('boss-n3', 'boss', 'nav_collaboration', 2, 500, 200, 'sq-n3', '[{"dimension":"dim_technical_capital","delta":15},{"dimension":"dim_specialization_depth","delta":20}]'::jsonb),
('n4-1', 'keystone', 'nav_sage', 2, 100, NULL, NULL, '[{"dimension":"dim_self_knowledge","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n4-2', 'standard', 'nav_sage', 2, 100, NULL, NULL, '[{"dimension":"dim_self_knowledge","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n4-3', 'standard', 'nav_sage', 2, 100, NULL, NULL, '[{"dimension":"dim_self_knowledge","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('n4-4', 'standard', 'nav_sage', 2, 100, NULL, NULL, '[{"dimension":"dim_self_knowledge","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('boss-n4', 'boss', 'nav_sage', 2, 500, 200, 'sq-n4', '[{"dimension":"dim_self_knowledge","delta":15},{"dimension":"dim_specialization_depth","delta":20}]'::jsonb),
('a1-1', 'keystone', 'arch_hunter', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a1-2', 'standard', 'arch_hunter', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a1-3', 'standard', 'arch_hunter', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a1-4', 'standard', 'arch_hunter', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('boss-a1', 'boss', 'arch_hunter', 2, 500, 200, 'sq-a1', '[{"dimension":"dim_technical_capital","delta":20},{"dimension":"dim_specialization_depth","delta":20}]'::jsonb),
('a2-1', 'keystone', 'arch_synthesizer', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a2-2', 'standard', 'arch_synthesizer', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a2-3', 'standard', 'arch_synthesizer', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a2-4', 'standard', 'arch_synthesizer', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('boss-a2', 'boss', 'arch_synthesizer', 2, 500, 200, 'sq-a2', '[{"dimension":"dim_technical_capital","delta":20},{"dimension":"dim_specialization_depth","delta":20}]'::jsonb),
('a3-1', 'keystone', 'arch_protocol', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a3-2', 'standard', 'arch_protocol', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a3-3', 'standard', 'arch_protocol', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a3-4', 'standard', 'arch_protocol', 2, 100, NULL, NULL, '[{"dimension":"dim_technical_capital","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('boss-a3', 'boss', 'arch_protocol', 2, 500, 200, 'sq-a3', '[{"dimension":"dim_technical_capital","delta":20},{"dimension":"dim_specialization_depth","delta":20}]'::jsonb),
('a4-1', 'keystone', 'arch_strategy', 2, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a4-2', 'standard', 'arch_strategy', 2, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a4-3', 'standard', 'arch_strategy', 2, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('a4-4', 'standard', 'arch_strategy', 2, 100, NULL, NULL, '[{"dimension":"dim_market_readiness","delta":5},{"dimension":"dim_specialization_depth","delta":5}]'::jsonb),
('boss-a4', 'boss', 'arch_strategy', 2, 500, 200, 'sq-a4', '[{"dimension":"dim_market_readiness","delta":15},{"dimension":"dim_specialization_depth","delta":20}]'::jsonb),
('hub-3', 'phase_hub', 'guild', 3, 0, NULL, NULL, '[]'::jsonb)
ON CONFLICT (node_id) DO UPDATE SET
  node_type = EXCLUDED.node_type,
  path_id = EXCLUDED.path_id,
  phase = EXCLUDED.phase,
  xp = EXCLUDED.xp,
  side_quest_xp = EXCLUDED.side_quest_xp,
  side_quest_id = EXCLUDED.side_quest_id,
  dimension_deltas = EXCLUDED.dimension_deltas;

-- ============================================================
-- 2. Internal helpers
-- ============================================================
CREATE OR REPLACE FUNCTION public._dim_floor(_dim text) RETURNS double precision
LANGUAGE sql IMMUTABLE SET search_path = public AS $$
  SELECT CASE _dim
    WHEN 'dim_consistency' THEN 10
    WHEN 'dim_resilience' THEN 10
    WHEN 'dim_ownership' THEN 20
    ELSE 0
  END;
$$;

CREATE OR REPLACE FUNCTION public._clamp_dim(_dim text, _val double precision) RETURNS double precision
LANGUAGE sql IMMUTABLE SET search_path = public AS $$
  SELECT LEAST(100::double precision, GREATEST(public._dim_floor(_dim), _val));
$$;

CREATE OR REPLACE FUNCTION public._apply_dimension_deltas(
  _user_id uuid,
  _deltas jsonb,
  _source text
) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _row jsonb;
  _dim text;
  _delta double precision;
  _itf double precision; _ts double precision; _sr double precision;
  _changed_tc boolean := false;
BEGIN
  IF _deltas IS NULL OR jsonb_array_length(_deltas) = 0 THEN RETURN; END IF;

  FOR _row IN SELECT * FROM jsonb_array_elements(_deltas) LOOP
    _dim := _row->>'dimension';
    _delta := (_row->>'delta')::double precision;

    IF _dim NOT IN (
      'dim_market_readiness','dim_global_fluency','dim_self_knowledge',
      'dim_execution_capital','dim_specialization_depth','dim_technical_capital',
      'dim_tc_it_foundations','dim_tc_tool_stack','dim_tc_stack_relevance',
      'dim_consistency','dim_resilience','dim_ownership'
    ) THEN
      CONTINUE;
    END IF;

    INSERT INTO public.dimension_events (user_id, dimension, delta, source)
    VALUES (_user_id, _dim, _delta, _source);

    EXECUTE format(
      'UPDATE public.profiles SET %I = public._clamp_dim(%L, %I + $1), dimensions_updated_at = now() WHERE id = $2',
      _dim, _dim, _dim
    ) USING _delta, _user_id;

    IF _dim IN ('dim_tc_it_foundations','dim_tc_tool_stack','dim_tc_stack_relevance') THEN
      _changed_tc := true;
    END IF;
  END LOOP;

  IF _changed_tc THEN
    SELECT dim_tc_it_foundations, dim_tc_tool_stack, dim_tc_stack_relevance
    INTO _itf, _ts, _sr FROM public.profiles WHERE id = _user_id;
    UPDATE public.profiles
    SET dim_technical_capital = public._clamp_dim('dim_technical_capital', _itf * 0.3 + _ts * 0.4 + _sr * 0.3)
    WHERE id = _user_id;
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION public._update_streak(_user_id uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _last timestamptz; _cur int; _long int; _mult double precision; _diff int;
BEGIN
  SELECT streak_current, streak_longest, streak_multiplier, last_activity_at
  INTO _cur, _long, _mult, _last FROM public.profiles WHERE id = _user_id;

  IF _last IS NULL THEN
    _cur := 1;
  ELSE
    _diff := FLOOR(EXTRACT(EPOCH FROM (now() - _last)) / 86400)::int;
    IF _diff = 0 THEN
      NULL;
    ELSIF _diff = 1 THEN
      _cur := _cur + 1;
    ELSE
      _cur := 1;
    END IF;
  END IF;

  IF _cur > _long THEN _long := _cur; END IF;

  IF _cur >= 21 THEN _mult := 1.5;
  ELSIF _cur >= 14 THEN _mult := 1.35;
  ELSIF _cur >= 7 THEN _mult := 1.2;
  ELSE _mult := 1.0;
  END IF;

  UPDATE public.profiles
  SET streak_current = _cur,
      streak_longest = _long,
      streak_multiplier = _mult,
      last_activity_at = now()
  WHERE id = _user_id;
END;
$$;

CREATE OR REPLACE FUNCTION public._recalculate_consistency(_user_id uuid) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _cnt int; _per_week numeric; _target numeric;
BEGIN
  SELECT COUNT(*) INTO _cnt FROM public.dimension_events
  WHERE user_id = _user_id AND created_at >= now() - interval '28 days';
  _per_week := _cnt::numeric / 4.0;
  IF _per_week >= 3 THEN _target := 85 + LEAST(15, _per_week * 2);
  ELSIF _per_week >= 1 THEN _target := 50 + _per_week * 10;
  ELSE _target := 30;
  END IF;
  UPDATE public.profiles
  SET dim_consistency = public._clamp_dim('dim_consistency', _target)
  WHERE id = _user_id;
END;
$$;

-- ============================================================
-- 3. PUBLIC RPCs
-- ============================================================

CREATE OR REPLACE FUNCTION public.complete_node(_node_id text)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _user_id uuid := auth.uid();
  _node public.node_catalog%ROWTYPE;
  _existing text;
  _xp_result jsonb;
BEGIN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  SELECT * INTO _node FROM public.node_catalog WHERE node_id = _node_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Unknown node: %', _node_id; END IF;
  IF _node.node_type IN ('boss','phase_hub','passive') THEN
    RAISE EXCEPTION 'Node % is not completable via complete_node', _node_id;
  END IF;

  SELECT status INTO _existing FROM public.user_node_progress
  WHERE user_id = _user_id AND node_id = _node_id;

  INSERT INTO public.user_node_progress (user_id, node_id, path_id, phase, status, completed_at, xp_earned)
  VALUES (_user_id, _node_id, _node.path_id, _node.phase, 'completed', now(), _node.xp)
  ON CONFLICT (user_id, node_id) DO UPDATE SET
    status = 'completed',
    completed_at = COALESCE(public.user_node_progress.completed_at, now()),
    xp_earned = GREATEST(public.user_node_progress.xp_earned, _node.xp);

  IF _existing IS DISTINCT FROM 'completed' THEN
    PERFORM public._apply_dimension_deltas(_user_id, _node.dimension_deltas, 'node:'||_node_id);
    _xp_result := public.award_xp(_node_id, 'regular', true, false, false);
  ELSE
    _xp_result := jsonb_build_object('success', true, 'xp_gained', 0,
      'new_level', (SELECT current_level FROM public.user_experience WHERE user_id = _user_id),
      'breakdown', '[]'::jsonb);
  END IF;

  PERFORM public._update_streak(_user_id);
  RETURN _xp_result;
END;
$$;

CREATE OR REPLACE FUNCTION public.complete_boss(_boss_id text, _first_attempt boolean DEFAULT true)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _user_id uuid := auth.uid();
  _node public.node_catalog%ROWTYPE;
  _was_completed boolean;
  _xp_result jsonb;
  _p1_done int; _p2_done int; _p0_done boolean;
  _synergy_done int;
BEGIN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  SELECT * INTO _node FROM public.node_catalog WHERE node_id = _boss_id;
  IF NOT FOUND OR _node.node_type <> 'boss' THEN RAISE EXCEPTION 'Not a boss: %', _boss_id; END IF;

  SELECT completed INTO _was_completed FROM public.user_boss_progress
  WHERE user_id = _user_id AND boss_id = _boss_id;

  INSERT INTO public.user_boss_progress (user_id, boss_id, completed, completed_at, first_attempt_success, xp_earned)
  VALUES (_user_id, _boss_id, true, now(), COALESCE(_first_attempt, false), _node.xp)
  ON CONFLICT (user_id, boss_id) DO UPDATE SET
    completed = true,
    completed_at = COALESCE(public.user_boss_progress.completed_at, now()),
    xp_earned = GREATEST(public.user_boss_progress.xp_earned, _node.xp);

  IF _was_completed IS NOT TRUE THEN
    PERFORM public._apply_dimension_deltas(_user_id, _node.dimension_deltas, 'boss:'||_boss_id);
    IF COALESCE(_first_attempt, false) THEN
      PERFORM public._apply_dimension_deltas(_user_id,
        '[{"dimension":"dim_execution_capital","delta":5}]'::jsonb,
        'boss_first_attempt:'||_boss_id);
    END IF;
    _xp_result := public.award_xp(_boss_id, 'boss', true, COALESCE(_first_attempt, false), false);

    IF _boss_id IN ('boss-1g','boss-1o') THEN
      SELECT COUNT(*) INTO _synergy_done FROM public.user_boss_progress
      WHERE user_id = _user_id AND completed = true AND boss_id IN ('boss-1g','boss-1o');
      IF _synergy_done = 2 THEN
        PERFORM public._apply_dimension_deltas(_user_id,
          '[{"dimension":"dim_market_readiness","delta":10}]'::jsonb,
          'synergy:synergy-ghost-oracle');
      END IF;
    END IF;

    SELECT completed INTO _p0_done FROM public.user_boss_progress
      WHERE user_id = _user_id AND boss_id = 'boss-0';
    IF _p0_done THEN
      INSERT INTO public.user_phase_progress (user_id, phase, unlocked_at)
      VALUES (_user_id, 1, now()) ON CONFLICT (user_id, phase) DO NOTHING;
    END IF;

    SELECT COUNT(*) INTO _p1_done FROM public.user_boss_progress
      WHERE user_id = _user_id AND completed = true
        AND boss_id IN ('boss-1i','boss-1v','boss-1g','boss-1o');
    IF _p1_done = 4 THEN
      INSERT INTO public.user_phase_progress (user_id, phase, unlocked_at)
      VALUES (_user_id, 2, now()) ON CONFLICT (user_id, phase) DO NOTHING;
    END IF;

    SELECT COUNT(*) INTO _p2_done FROM public.user_boss_progress
      WHERE user_id = _user_id AND completed = true
        AND boss_id IN ('boss-n1','boss-n2','boss-n3','boss-n4','boss-a1','boss-a2','boss-a3','boss-a4');
    IF _p2_done >= 3 THEN
      INSERT INTO public.user_phase_progress (user_id, phase, unlocked_at)
      VALUES (_user_id, 3, now()) ON CONFLICT (user_id, phase) DO NOTHING;
    END IF;
  ELSE
    _xp_result := jsonb_build_object('success', true, 'xp_gained', 0,
      'new_level', (SELECT current_level FROM public.user_experience WHERE user_id = _user_id),
      'breakdown', '[]'::jsonb);
  END IF;

  PERFORM public._update_streak(_user_id);
  RETURN _xp_result;
END;
$$;

CREATE OR REPLACE FUNCTION public.fail_boss(_boss_id text) RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _user_id uuid := auth.uid();
BEGIN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.node_catalog WHERE node_id = _boss_id AND node_type = 'boss') THEN
    RAISE EXCEPTION 'Not a boss: %', _boss_id;
  END IF;
  INSERT INTO public.user_boss_progress (user_id, boss_id, attempts, completed)
  VALUES (_user_id, _boss_id, 1, false)
  ON CONFLICT (user_id, boss_id) DO UPDATE SET
    attempts = public.user_boss_progress.attempts + 1;
END;
$$;

CREATE OR REPLACE FUNCTION public.complete_side_quest(_quest_id text, _boss_id text)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _user_id uuid := auth.uid(); _node public.node_catalog%ROWTYPE; _xp_result jsonb;
BEGIN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  SELECT * INTO _node FROM public.node_catalog WHERE node_id = _boss_id AND node_type = 'boss';
  IF NOT FOUND THEN RAISE EXCEPTION 'Boss not found: %', _boss_id; END IF;
  IF _node.side_quest_id IS DISTINCT FROM _quest_id THEN
    RAISE EXCEPTION 'Quest % does not match boss %', _quest_id, _boss_id;
  END IF;
  PERFORM public._apply_dimension_deltas(_user_id,
    '[{"dimension":"dim_resilience","delta":20},{"dimension":"dim_ownership","delta":8},{"dimension":"dim_execution_capital","delta":8}]'::jsonb,
    'sidequest:'||_quest_id);
  _xp_result := public.award_xp(_quest_id, 'side_quest', true, false, false);
  PERFORM public._update_streak(_user_id);
  RETURN _xp_result;
END;
$$;

CREATE OR REPLACE FUNCTION public.submit_assessment(_assessment_id uuid, _answers jsonb)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _user_id uuid := auth.uid();
  _row jsonb;
  _qid uuid; _ans text;
  _correct text; _points int;
  _score int := 0; _max int := 0;
  _pct numeric;
BEGIN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF _answers IS NULL OR jsonb_typeof(_answers) <> 'array' THEN
    RAISE EXCEPTION '_answers must be array';
  END IF;

  SELECT COALESCE(SUM(points), 0) INTO _max
  FROM public.assessment_questions WHERE assessment_id = _assessment_id;
  IF _max = 0 THEN RAISE EXCEPTION 'Assessment has no questions'; END IF;

  FOR _row IN SELECT * FROM jsonb_array_elements(_answers) LOOP
    _qid := (_row->>'question_id')::uuid;
    _ans := _row->>'answer';
    SELECT correct_answer, points INTO _correct, _points
    FROM public.assessment_questions
    WHERE id = _qid AND assessment_id = _assessment_id;
    IF FOUND AND _correct = _ans THEN
      _score := _score + COALESCE(_points, 0);
    END IF;
  END LOOP;

  _pct := ROUND((_score::numeric / _max::numeric) * 100, 2);

  INSERT INTO public.user_assessment_results
    (user_id, assessment_id, score, max_possible_score, percentage_score, answers, completed_at)
  VALUES (_user_id, _assessment_id, _score, _max, _pct, _answers, now());

  RETURN jsonb_build_object('score', _score, 'max', _max, 'percentage', _pct);
END;
$$;

CREATE OR REPLACE FUNCTION public.unlock_trait(_boss_id text)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _user_id uuid := auth.uid(); _trait_id text;
BEGIN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.user_boss_progress
                 WHERE user_id = _user_id AND boss_id = _boss_id AND completed = true) THEN
    RAISE EXCEPTION 'Boss % not completed', _boss_id;
  END IF;
  SELECT id INTO _trait_id FROM public.traits WHERE unlocked_by_boss = _boss_id LIMIT 1;
  IF _trait_id IS NULL THEN
    RETURN jsonb_build_object('unlocked', false, 'reason', 'no trait');
  END IF;
  INSERT INTO public.user_traits (user_id, trait_id, source_boss_node)
  VALUES (_user_id, _trait_id, _boss_id)
  ON CONFLICT DO NOTHING;
  RETURN jsonb_build_object('unlocked', true, 'trait_id', _trait_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.apply_diagnostic_baseline(_archetype text, _baselines jsonb)
RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _user_id uuid := auth.uid();
  _already timestamptz;
  _val double precision;
  _row record;
BEGIN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  SELECT diagnostic_baseline_saved_at INTO _already FROM public.profiles WHERE id = _user_id;
  IF _already IS NOT NULL THEN
    RETURN jsonb_build_object('applied', false, 'reason', 'already saved');
  END IF;

  FOR _row IN SELECT * FROM jsonb_each_text(_baselines) LOOP
    _val := _row.value::double precision;
    IF _val < 0 OR _val > 100 THEN
      RAISE EXCEPTION 'Baseline % out of range', _row.key;
    END IF;
  END LOOP;

  UPDATE public.profiles SET
    archetype = COALESCE(_archetype, archetype),
    dim_market_readiness = COALESCE((_baselines->>'dim_market_readiness')::double precision, dim_market_readiness),
    dim_global_fluency = COALESCE((_baselines->>'dim_global_fluency')::double precision, dim_global_fluency),
    dim_self_knowledge = COALESCE((_baselines->>'dim_self_knowledge')::double precision, dim_self_knowledge),
    dim_execution_capital = COALESCE((_baselines->>'dim_execution_capital')::double precision, dim_execution_capital),
    dim_specialization_depth = 0,
    dim_technical_capital = COALESCE((_baselines->>'dim_technical_capital')::double precision, dim_technical_capital),
    dim_consistency = COALESCE((_baselines->>'dim_consistency')::double precision, dim_consistency),
    dim_resilience = COALESCE((_baselines->>'dim_resilience')::double precision, dim_resilience),
    dim_ownership = COALESCE((_baselines->>'dim_ownership')::double precision, dim_ownership),
    diagnostic_baseline_market_readiness = (_baselines->>'dim_market_readiness')::double precision,
    diagnostic_baseline_global_fluency = (_baselines->>'dim_global_fluency')::double precision,
    diagnostic_baseline_self_knowledge = (_baselines->>'dim_self_knowledge')::double precision,
    diagnostic_baseline_execution_capital = (_baselines->>'dim_execution_capital')::double precision,
    diagnostic_baseline_technical_capital = (_baselines->>'dim_technical_capital')::double precision,
    diagnostic_baseline_consistency = (_baselines->>'dim_consistency')::double precision,
    diagnostic_baseline_resilience = (_baselines->>'dim_resilience')::double precision,
    diagnostic_baseline_ownership = (_baselines->>'dim_ownership')::double precision,
    diagnostic_baseline_saved_at = now()
  WHERE id = _user_id;

  FOR _row IN SELECT * FROM jsonb_each_text(_baselines) LOOP
    _val := _row.value::double precision;
    IF _val > 0 THEN
      INSERT INTO public.dimension_events (user_id, dimension, delta, source)
      VALUES (_user_id, _row.key, _val, 'diagnostic_quiz');
    END IF;
  END LOOP;

  RETURN jsonb_build_object('applied', true);
END;
$$;

CREATE OR REPLACE FUNCTION public.record_session()
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _user_id uuid := auth.uid();
BEGIN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  PERFORM public._update_streak(_user_id);
  PERFORM public._recalculate_consistency(_user_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.set_archetype(_archetype text)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _user_id uuid := auth.uid();
BEGIN
  IF _user_id IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF _archetype NOT IN ('navigator','architect') THEN
    RAISE EXCEPTION 'Invalid archetype';
  END IF;
  UPDATE public.profiles SET archetype = _archetype WHERE id = _user_id;
END;
$$;

GRANT EXECUTE ON FUNCTION public.complete_node(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.complete_boss(text, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.fail_boss(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.complete_side_quest(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_assessment(uuid, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.unlock_trait(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.apply_diagnostic_baseline(text, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.record_session() TO authenticated;
GRANT EXECUTE ON FUNCTION public.set_archetype(text) TO authenticated;

-- ============================================================
-- 4. Drop client write policies
-- ============================================================

DROP POLICY IF EXISTS "Users can insert their own dimension events" ON public.dimension_events;
DROP POLICY IF EXISTS "Users can update their own dimension events" ON public.dimension_events;
DROP POLICY IF EXISTS "Users can delete their own dimension events" ON public.dimension_events;

DROP POLICY IF EXISTS "Users can insert their own node progress" ON public.user_node_progress;
DROP POLICY IF EXISTS "Users can update their own node progress" ON public.user_node_progress;
DROP POLICY IF EXISTS "Users can delete their own node progress" ON public.user_node_progress;

DROP POLICY IF EXISTS "Users can insert their own boss progress" ON public.user_boss_progress;
DROP POLICY IF EXISTS "Users can update their own boss progress" ON public.user_boss_progress;
DROP POLICY IF EXISTS "Users can delete their own boss progress" ON public.user_boss_progress;

DROP POLICY IF EXISTS "Users can insert their own phase progress" ON public.user_phase_progress;
DROP POLICY IF EXISTS "Users can update their own phase progress" ON public.user_phase_progress;
DROP POLICY IF EXISTS "Users can delete their own phase progress" ON public.user_phase_progress;

DROP POLICY IF EXISTS "Users can insert their own results" ON public.user_assessment_results;
DROP POLICY IF EXISTS "Users can update their own results" ON public.user_assessment_results;

DROP POLICY IF EXISTS "Users can insert own traits" ON public.user_traits;

DROP POLICY IF EXISTS "Users can delete their own progress" ON public.user_progress;

DROP POLICY IF EXISTS "Users can delete their own skills assessment" ON public.user_skills_assessment;

REVOKE INSERT, UPDATE, DELETE ON public.dimension_events FROM authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.user_node_progress FROM authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.user_boss_progress FROM authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.user_phase_progress FROM authenticated;
REVOKE INSERT, UPDATE       ON public.user_assessment_results FROM authenticated;
REVOKE INSERT               ON public.user_traits FROM authenticated;
REVOKE DELETE               ON public.user_progress FROM authenticated;
REVOKE DELETE               ON public.user_skills_assessment FROM authenticated;