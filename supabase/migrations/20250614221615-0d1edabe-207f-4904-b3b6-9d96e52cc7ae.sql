
-- Agregar campos adicionales a la tabla profiles para datos personales
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS location TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS bio TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS birth_date DATE;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS linkedin_url TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS github_url TEXT;

-- Crear tabla para el pipeline de progreso del usuario
CREATE TABLE IF NOT EXISTS public.user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  category TEXT NOT NULL, -- 'skills', 'applications', 'interviews', 'certifications'
  value INTEGER NOT NULL DEFAULT 0,
  period_month INTEGER NOT NULL, -- mes (1-12)
  period_year INTEGER NOT NULL, -- año
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, category, period_month, period_year)
);

-- Crear tabla para las fortalezas y debilidades (radar chart)
CREATE TABLE IF NOT EXISTS public.user_skills_assessment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  skill_category TEXT NOT NULL, -- 'technical', 'communication', 'leadership', 'problem_solving', 'teamwork', 'creativity'
  skill_level INTEGER NOT NULL CHECK (skill_level >= 0 AND skill_level <= 100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, skill_category)
);

-- Habilitar RLS para las nuevas tablas
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_skills_assessment ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para user_progress
CREATE POLICY "Users can view their own progress" 
  ON public.user_progress 
  FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress" 
  ON public.user_progress 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress" 
  ON public.user_progress 
  FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own progress" 
  ON public.user_progress 
  FOR DELETE 
  USING (auth.uid() = user_id);

-- Políticas RLS para user_skills_assessment
CREATE POLICY "Users can view their own skills assessment" 
  ON public.user_skills_assessment 
  FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own skills assessment" 
  ON public.user_skills_assessment 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own skills assessment" 
  ON public.user_skills_assessment 
  FOR UPDATE 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own skills assessment" 
  ON public.user_skills_assessment 
  FOR DELETE 
  USING (auth.uid() = user_id);

-- Insertar datos de ejemplo para el usuario actual (esto se puede hacer desde la aplicación)
-- Solo como referencia, no ejecutar automáticamente
