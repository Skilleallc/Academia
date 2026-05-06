
-- Fix: hide correct_answer from clients
-- 1) Remove broad SELECT policy on the base table
DROP POLICY IF EXISTS "Authenticated users can view questions" ON public.assessment_questions;

-- 2) Create a safe view without correct_answer for authenticated users
CREATE OR REPLACE VIEW public.assessment_questions_safe
WITH (security_invoker = true) AS
SELECT id, assessment_id, question_text, question_type, options, points, question_order, created_at
FROM public.assessment_questions;

GRANT SELECT ON public.assessment_questions_safe TO authenticated, anon;

-- 3) Server-side function to validate an answer without exposing correct_answer
CREATE OR REPLACE FUNCTION public.check_assessment_answer(_question_id uuid, _answer text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.assessment_questions
    WHERE id = _question_id AND correct_answer = _answer
  );
$$;

REVOKE ALL ON FUNCTION public.check_assessment_answer(uuid, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.check_assessment_answer(uuid, text) TO authenticated;

-- 4) Fix search_path on existing function flagged by linter
CREATE OR REPLACE FUNCTION public.update_user_skills_from_assessments()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  INSERT INTO user_skills_assessment (user_id, skill_category, skill_level)
  SELECT 
    NEW.user_id,
    a.skill_category,
    ROUND(AVG(uar.percentage_score))::integer
  FROM user_assessment_results uar
  JOIN assessments a ON uar.assessment_id = a.id
  WHERE uar.user_id = NEW.user_id
    AND a.skill_category = (SELECT skill_category FROM assessments WHERE id = NEW.assessment_id)
  GROUP BY a.skill_category
  ON CONFLICT (user_id, skill_category) 
  DO UPDATE SET 
    skill_level = EXCLUDED.skill_level,
    updated_at = now();
  RETURN NEW;
END;
$function$;
