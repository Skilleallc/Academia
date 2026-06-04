
-- Server-side XP reward table mirroring xpCalculator
CREATE OR REPLACE FUNCTION public.award_xp(
  _node_id text,
  _node_type text,
  _is_first_completion boolean,
  _is_perfect_score boolean,
  _has_speed_bonus boolean
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _user_id uuid := auth.uid();
  _base int;
  _first int;
  _perfect int;
  _speed int;
  _subtotal int;
  _bonus_sum int := 0;
  _streak_mult numeric := 1.0;
  _trait_mult numeric := 1.0;
  _prestige_mult numeric := 1.0;
  _total_mult numeric := 1.0;
  _final int;
  _old_total int;
  _new_total int;
  _streak_bonus numeric := 0;
  _prestige int := 0;
  _level int := 0;
  _accumulated int := 0;
  _need int;
  _current_xp int;
  _breakdown jsonb := '[]'::jsonb;
BEGIN
  IF _user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  -- Validate node_type and base rewards
  IF _node_type = 'regular' THEN
    _base := 50; _first := 25; _perfect := 15; _speed := 10;
  ELSIF _node_type = 'boss' THEN
    _base := 200; _first := 100; _perfect := 50; _speed := 0;
  ELSIF _node_type = 'side_quest' THEN
    _base := 75; _first := 40; _perfect := 20; _speed := 15;
  ELSIF _node_type = 'challenge' THEN
    _base := 100; _first := 50; _perfect := 30; _speed := 20;
  ELSE
    RAISE EXCEPTION 'Invalid node_type: %', _node_type;
  END IF;

  _subtotal := _base;
  _breakdown := _breakdown || to_jsonb('Base: ' || _base || ' XP');

  IF _is_first_completion THEN
    _subtotal := _subtotal + _first;
    _bonus_sum := _bonus_sum + _first;
    _breakdown := _breakdown || to_jsonb('Primera vez: +' || _first || ' XP');
  END IF;
  IF _is_perfect_score AND _perfect > 0 THEN
    _subtotal := _subtotal + _perfect;
    _bonus_sum := _bonus_sum + _perfect;
    _breakdown := _breakdown || to_jsonb('Puntuación perfecta: +' || _perfect || ' XP');
  END IF;
  IF _has_speed_bonus AND _speed > 0 THEN
    _subtotal := _subtotal + _speed;
    _bonus_sum := _bonus_sum + _speed;
    _breakdown := _breakdown || to_jsonb('Bonus velocidad: +' || _speed || ' XP');
  END IF;

  -- Server-derived streak multiplier (from profile)
  SELECT COALESCE(streak_multiplier, 1.0) - 1.0 INTO _streak_bonus
  FROM public.profiles WHERE id = _user_id;
  IF _streak_bonus IS NULL THEN _streak_bonus := 0; END IF;
  IF _streak_bonus > 0 THEN
    _streak_mult := 1 + _streak_bonus;
    _total_mult := _total_mult * _streak_mult;
    _breakdown := _breakdown || to_jsonb('Racha x' || to_char(_streak_mult,'FM9.99'));
  END IF;

  -- Server-derived trait multiplier (global xp_multiplier traits)
  SELECT COALESCE(EXP(SUM(LN(t.effect_value::numeric))), 1.0) INTO _trait_mult
  FROM public.user_traits ut
  JOIN public.traits t ON t.id = ut.trait_id
  WHERE ut.user_id = _user_id
    AND t.effect_type = 'xp_multiplier'
    AND (t.effect_scope = 'global'
      OR (t.effect_scope = 'perfect_score_bonus' AND _is_perfect_score));
  IF _trait_mult IS NULL THEN _trait_mult := 1.0; END IF;
  IF _trait_mult <> 1.0 THEN
    _total_mult := _total_mult * _trait_mult;
    _breakdown := _breakdown || to_jsonb('Traits x' || to_char(_trait_mult,'FM9.99'));
  END IF;

  -- Prestige multiplier (10% per prestige level)
  SELECT COALESCE(prestige_level, 0) INTO _prestige
  FROM public.user_experience WHERE user_id = _user_id;
  IF _prestige IS NULL THEN _prestige := 0; END IF;
  IF _prestige > 0 THEN
    _prestige_mult := 1 + (_prestige * 0.10);
    _total_mult := _total_mult * _prestige_mult;
    _breakdown := _breakdown || to_jsonb('Prestigio x' || to_char(_prestige_mult,'FM9.99'));
  END IF;

  _final := FLOOR(_subtotal * _total_mult);
  _breakdown := _breakdown || to_jsonb('Total: ' || _final || ' XP');

  -- Ensure user_experience row exists
  INSERT INTO public.user_experience (user_id)
  VALUES (_user_id)
  ON CONFLICT (user_id) DO NOTHING;

  SELECT total_xp_earned INTO _old_total
  FROM public.user_experience WHERE user_id = _user_id;
  _new_total := _old_total + _final;

  -- Compute level from total
  WHILE _level < 999 LOOP
    _need := FLOOR(100 * POWER(1.15, _level));
    EXIT WHEN _accumulated + _need > _new_total;
    _accumulated := _accumulated + _need;
    _level := _level + 1;
  END LOOP;
  _current_xp := GREATEST(0, _new_total - _accumulated);

  UPDATE public.user_experience
  SET current_level = _level,
      current_xp = _current_xp,
      total_xp_earned = _new_total,
      updated_at = now()
  WHERE user_id = _user_id;

  INSERT INTO public.xp_transactions
    (user_id, node_id, base_xp, bonus_xp, multiplier, final_xp, source, metadata)
  VALUES
    (_user_id, _node_id, _base, _bonus_sum, ROUND(_total_mult, 2), _final,
     CASE WHEN _node_type = 'boss' THEN 'boss_victory' ELSE 'node_completion' END,
     jsonb_build_object('breakdown', _breakdown));

  RETURN jsonb_build_object(
    'success', true,
    'xp_gained', _final,
    'new_total_xp', _new_total,
    'new_level', _level,
    'current_xp', _current_xp,
    'breakdown', _breakdown
  );
END;
$$;

REVOKE ALL ON FUNCTION public.award_xp(text, text, boolean, boolean, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.award_xp(text, text, boolean, boolean, boolean) TO authenticated;

-- Remove direct user write policies on XP tables
DROP POLICY IF EXISTS "Users can insert own experience" ON public.user_experience;
DROP POLICY IF EXISTS "Users can update own experience" ON public.user_experience;
DROP POLICY IF EXISTS "Users can insert own xp transactions" ON public.xp_transactions;

REVOKE INSERT, UPDATE ON public.user_experience FROM authenticated, anon;
REVOKE INSERT, UPDATE ON public.xp_transactions FROM authenticated, anon;
