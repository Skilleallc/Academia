
CREATE POLICY "Deny direct access to assessment_questions"
  ON public.assessment_questions
  FOR ALL
  USING (false)
  WITH CHECK (false);

REVOKE EXECUTE ON FUNCTION public.get_weekly_leaderboard() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.get_weekly_leaderboard() FROM anon;
GRANT EXECUTE ON FUNCTION public.get_weekly_leaderboard() TO authenticated;
