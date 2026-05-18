
-- 1. Add SELECT policy for assessment_questions (authenticated only, hide correct_answer via column privileges)
CREATE POLICY "Authenticated users can view assessment questions"
ON public.assessment_questions
FOR SELECT
TO authenticated
USING (true);

-- Revoke direct table privileges, then grant non-sensitive columns only
REVOKE ALL ON public.assessment_questions FROM anon, authenticated;
GRANT SELECT (id, assessment_id, question_text, question_type, options, points, question_order, created_at)
  ON public.assessment_questions TO authenticated;

-- 2. Lock down SECURITY DEFINER function - only authenticated can call, not anon
REVOKE EXECUTE ON FUNCTION public.check_assessment_answer(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.check_assessment_answer(uuid, text) TO authenticated;

-- 3. Revoke anon SELECT on tables that should not be discoverable pre-signin
REVOKE SELECT ON public.assessments FROM anon;
REVOKE SELECT ON public.courses FROM anon;
REVOKE SELECT ON public.lessons FROM anon;
REVOKE SELECT ON public.role_market_benchmarks FROM anon;
REVOKE SELECT ON public.profiles FROM anon;
REVOKE SELECT ON public.user_progress FROM anon;
REVOKE SELECT ON public.user_skills_assessment FROM anon;
REVOKE SELECT ON public.user_assessment_results FROM anon;
REVOKE SELECT ON public.user_node_progress FROM anon;
REVOKE SELECT ON public.user_boss_progress FROM anon;
REVOKE SELECT ON public.user_phase_progress FROM anon;
REVOKE SELECT ON public.dimension_events FROM anon;
