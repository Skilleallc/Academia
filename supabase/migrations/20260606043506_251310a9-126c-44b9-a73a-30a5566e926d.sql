
-- Hide correct answers: remove broad SELECT on assessment_questions; users must use the safe view + check_assessment_answer RPC
REVOKE SELECT ON public.assessment_questions FROM authenticated, anon;
DROP POLICY IF EXISTS "Authenticated users can view assessment questions" ON public.assessment_questions;

-- Reduce GraphQL anon exposure for tables that should require authentication
REVOKE SELECT ON public.assessment_questions_safe FROM anon;
REVOKE SELECT ON public.leaderboard FROM anon;
REVOKE SELECT ON public.traits FROM anon;
REVOKE SELECT ON public.user_experience FROM anon;
REVOKE SELECT ON public.user_traits FROM anon;
REVOKE SELECT ON public.xp_transactions FROM anon;

-- Lock down SECURITY DEFINER functions: only authenticated callers (or triggers) can execute
REVOKE EXECUTE ON FUNCTION public.award_xp(text, text, boolean, boolean, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.award_xp(text, text, boolean, boolean, boolean) TO authenticated;

REVOKE EXECUTE ON FUNCTION public.check_assessment_answer(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.check_assessment_answer(uuid, text) TO authenticated;

-- Trigger-only functions should not be callable from the API
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.prevent_account_type_self_elevation() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_user_skills_from_assessments() FROM PUBLIC, anon, authenticated;
