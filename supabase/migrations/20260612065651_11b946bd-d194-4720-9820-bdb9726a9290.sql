
-- Fix: revoke anon SELECT on node_catalog (it's a server-side canonical source; clients shouldn't read it directly via GraphQL)
REVOKE SELECT ON public.node_catalog FROM anon;

-- Fix: revoke EXECUTE on SECURITY DEFINER RPCs from anon/PUBLIC; keep authenticated.
REVOKE EXECUTE ON FUNCTION public.apply_diagnostic_baseline(text, jsonb) FROM anon, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.complete_boss(text, boolean) FROM anon, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.complete_node(text) FROM anon, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.complete_side_quest(text, text) FROM anon, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.fail_boss(text) FROM anon, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.record_session() FROM anon, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.set_archetype(text) FROM anon, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.submit_assessment(uuid, jsonb) FROM anon, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.unlock_trait(text) FROM anon, PUBLIC;

GRANT EXECUTE ON FUNCTION public.apply_diagnostic_baseline(text, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.complete_boss(text, boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.complete_node(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.complete_side_quest(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.fail_boss(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.record_session() TO authenticated;
GRANT EXECUTE ON FUNCTION public.set_archetype(text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_assessment(uuid, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.unlock_trait(text) TO authenticated;

-- Internal helpers: only callable by their parent SECURITY DEFINER functions (which run as owner).
REVOKE EXECUTE ON FUNCTION public._apply_dimension_deltas(uuid, jsonb, text) FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public._recalculate_consistency(uuid) FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public._update_streak(uuid) FROM anon, authenticated, PUBLIC;
