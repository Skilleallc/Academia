
-- Crear tabla de cursos
CREATE TABLE public.courses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Crear tabla de lecciones
CREATE TABLE public.lessons (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  lesson_order INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Crear tabla de evaluaciones/pruebas
CREATE TABLE public.assessments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  lesson_id UUID REFERENCES public.lessons(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  skill_category TEXT NOT NULL, -- 'technical', 'communication', 'leadership', etc.
  max_score INTEGER NOT NULL DEFAULT 100,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Crear tabla de preguntas de evaluación
CREATE TABLE public.assessment_questions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
  question_text TEXT NOT NULL,
  question_type TEXT NOT NULL DEFAULT 'multiple_choice', -- 'multiple_choice', 'true_false', 'short_answer'
  options JSONB, -- Para almacenar opciones de respuesta múltiple
  correct_answer TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 10,
  question_order INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Crear tabla de resultados de usuario en evaluaciones
CREATE TABLE public.user_assessment_results (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  max_possible_score INTEGER NOT NULL DEFAULT 100,
  percentage_score DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  completed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Habilitar RLS en todas las tablas
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_assessment_results ENABLE ROW LEVEL SECURITY;

-- Políticas para cursos (públicos para todos los usuarios autenticados)
CREATE POLICY "Authenticated users can view courses" 
  ON public.courses 
  FOR SELECT 
  TO authenticated
  USING (true);

-- Políticas para lecciones (públicas para todos los usuarios autenticados)
CREATE POLICY "Authenticated users can view lessons" 
  ON public.lessons 
  FOR SELECT 
  TO authenticated
  USING (true);

-- Políticas para evaluaciones (públicas para todos los usuarios autenticados)
CREATE POLICY "Authenticated users can view assessments" 
  ON public.assessments 
  FOR SELECT 
  TO authenticated
  USING (true);

-- Políticas para preguntas (públicas para todos los usuarios autenticados)
CREATE POLICY "Authenticated users can view questions" 
  ON public.assessment_questions 
  FOR SELECT 
  TO authenticated
  USING (true);

-- Políticas para resultados de usuario (solo pueden ver sus propios resultados)
CREATE POLICY "Users can view their own results" 
  ON public.user_assessment_results 
  FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own results" 
  ON public.user_assessment_results 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own results" 
  ON public.user_assessment_results 
  FOR UPDATE 
  USING (auth.uid() = user_id);

-- Insertar datos de ejemplo
INSERT INTO public.courses (id, title, description) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Desarrollo de Software', 'Curso completo de programación y desarrollo de aplicaciones'),
  ('22222222-2222-2222-2222-222222222222', 'Gestión de Proyectos', 'Aprende a liderar equipos y gestionar proyectos exitosos');

INSERT INTO public.lessons (course_id, title, content, lesson_order) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Fundamentos de Programación', 'Conceptos básicos de programación y algoritmos', 1),
  ('11111111-1111-1111-1111-111111111111', 'Resolución de Problemas Técnicos', 'Metodologías para resolver problemas complejos', 2),
  ('22222222-2222-2222-2222-222222222222', 'Liderazgo y Comunicación', 'Habilidades de liderazgo y comunicación efectiva', 1),
  ('22222222-2222-2222-2222-222222222222', 'Trabajo en Equipo', 'Dinámicas de equipo y colaboración', 2);

INSERT INTO public.assessments (id, lesson_id, title, description, skill_category, max_score) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', (SELECT id FROM lessons WHERE title = 'Fundamentos de Programación'), 'Evaluación Técnica - Programación', 'Prueba de conocimientos técnicos en programación', 'technical', 100),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', (SELECT id FROM lessons WHERE title = 'Resolución de Problemas Técnicos'), 'Evaluación de Resolución de Problemas', 'Prueba de habilidades para resolver problemas complejos', 'problem_solving', 100),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', (SELECT id FROM lessons WHERE title = 'Liderazgo y Comunicación'), 'Evaluación de Liderazgo', 'Prueba de habilidades de liderazgo', 'leadership', 100),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', (SELECT id FROM lessons WHERE title = 'Liderazgo y Comunicación'), 'Evaluación de Comunicación', 'Prueba de habilidades de comunicación', 'communication', 100),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', (SELECT id FROM lessons WHERE title = 'Trabajo en Equipo'), 'Evaluación de Trabajo en Equipo', 'Prueba de habilidades colaborativas', 'teamwork', 100),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', (SELECT id FROM lessons WHERE title = 'Trabajo en Equipo'), 'Evaluación de Creatividad', 'Prueba de pensamiento creativo y innovación', 'creativity', 100);

-- Insertar preguntas de ejemplo para cada evaluación
INSERT INTO public.assessment_questions (assessment_id, question_text, question_type, options, correct_answer, points, question_order) VALUES
  -- Preguntas técnicas
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '¿Cuál es la complejidad temporal del algoritmo de búsqueda binaria?', 'multiple_choice', '["O(n)", "O(log n)", "O(n²)", "O(1)"]', 'O(log n)', 25, 1),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '¿Qué patrón de diseño se usa para crear una única instancia de una clase?', 'multiple_choice', '["Factory", "Singleton", "Observer", "Strategy"]', 'Singleton', 25, 2),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'La recursión es siempre más eficiente que la iteración', 'true_false', '["Verdadero", "Falso"]', 'Falso', 25, 3),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '¿Cuál es la diferencia principal entre una lista y una tupla en Python?', 'multiple_choice', '["Las listas son mutables, las tuplas inmutables", "No hay diferencia", "Las tuplas son más rápidas", "Las listas usan menos memoria"]', 'Las listas son mutables, las tuplas inmutables', 25, 4),
  
  -- Preguntas de resolución de problemas
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Al enfrentar un problema complejo, ¿cuál es el primer paso más efectivo?', 'multiple_choice', '["Comenzar a codificar inmediatamente", "Dividir el problema en partes más pequeñas", "Buscar soluciones en internet", "Pedir ayuda a un compañero"]', 'Dividir el problema en partes más pequeñas', 25, 1),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '¿Qué metodología es más efectiva para debug de código?', 'multiple_choice', '["Debugging por printf/console.log", "Uso de debugger paso a paso", "Revisar todo el código línea por línea", "Reescribir el código desde cero"]', 'Uso de debugger paso a paso', 25, 2),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'La documentación del código es importante solo para proyectos grandes', 'true_false', '["Verdadero", "Falso"]', 'Falso', 25, 3),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '¿Cuál es la mejor práctica al encontrar un bug en producción?', 'multiple_choice', '["Aplicar un fix rápido", "Reproducir el bug en desarrollo", "Ignorarlo si es menor", "Reiniciar el servidor"]', 'Reproducir el bug en desarrollo', 25, 4),
  
  -- Preguntas de liderazgo
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', '¿Cuál es la característica más importante de un buen líder?', 'multiple_choice', '["Tomar todas las decisiones", "Escuchar y empoderar al equipo", "Ser el más técnico", "Trabajar más horas"]', 'Escuchar y empoderar al equipo', 25, 1),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Un líder debe siempre tener todas las respuestas', 'true_false', '["Verdadero", "Falso"]', 'Falso', 25, 2),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', '¿Cómo debe manejar un líder los conflictos en el equipo?', 'multiple_choice', '["Ignorarlos", "Mediar y buscar soluciones", "Tomar partido", "Separar a las personas"]', 'Mediar y buscar soluciones', 25, 3),
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', '¿Qué es más importante al delegar tareas?', 'multiple_choice', '["Asignar las tareas fáciles", "Considerar las fortalezas del equipo", "Hacer todo uno mismo", "Delegar solo tareas aburridas"]', 'Considerar las fortalezas del equipo', 25, 4),
  
  -- Preguntas de comunicación
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', '¿Cuál es el elemento más importante en la comunicación efectiva?', 'multiple_choice', '["Hablar fuerte", "Escuchar activamente", "Usar palabras complejas", "Hablar rápido"]', 'Escuchar activamente', 25, 1),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'En una presentación técnica, es mejor usar mucho vocabulario técnico', 'true_false', '["Verdadero", "Falso"]', 'Falso', 25, 2),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', '¿Cómo se debe dar feedback constructivo?', 'multiple_choice', '["Criticar en público", "Ser específico y enfocarse en comportamientos", "Dar feedback solo cuando algo está mal", "Evitar dar feedback negativo"]', 'Ser específico y enfocarse en comportamientos', 25, 3),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', '¿Qué porcentaje de la comunicación es no verbal?', 'multiple_choice', '["10%", "30%", "55%", "80%"]', '55%', 25, 4),
  
  -- Preguntas de trabajo en equipo
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '¿Cuál es la base de un equipo exitoso?', 'multiple_choice', '["Competencia individual", "Confianza mutua", "Jerarquía clara", "Trabajo individual"]', 'Confianza mutua', 25, 1),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Los conflictos en un equipo siempre son negativos', 'true_false', '["Verdadero", "Falso"]', 'Falso', 25, 2),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '¿Qué hacer cuando un miembro del equipo no cumple sus compromisos?', 'multiple_choice', '["Ignorarlo", "Hablar directamente con la persona", "Quejarse con otros", "Hacer su trabajo uno mismo"]', 'Hablar directamente con la persona', 25, 3),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '¿Cuál es la mejor forma de tomar decisiones en equipo?', 'multiple_choice', '["Votación mayoritaria", "Consenso después de discusión", "El líder decide siempre", "La persona más senior decide"]', 'Consenso después de discusión', 25, 4),
  
  -- Preguntas de creatividad
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', '¿Cuál es la mejor forma de fomentar la creatividad?', 'multiple_choice', '["Seguir procesos estrictos", "Crear un ambiente de experimentación", "Evitar errores", "Trabajar solo"]', 'Crear un ambiente de experimentación', 25, 1),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'La creatividad solo es importante en roles de diseño', 'true_false', '["Verdadero", "Falso"]', 'Falso', 25, 2),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', '¿Qué técnica es más efectiva para generar ideas innovadoras?', 'multiple_choice', '["Brainstorming en grupo", "Pensamiento crítico exclusivamente", "Copiar soluciones existentes", "Trabajar bajo presión extrema"]', 'Brainstorming en grupo', 25, 3),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', '¿Cómo se debe manejar el fracaso en proyectos creativos?', 'multiple_choice', '["Evitarlo a toda costa", "Verlo como oportunidad de aprendizaje", "Culpar a otros", "Abandonar el proyecto"]', 'Verlo como oportunidad de aprendizaje', 25, 4);

-- Función para actualizar automáticamente las habilidades del usuario cuando complete evaluaciones
CREATE OR REPLACE FUNCTION update_user_skills_from_assessments()
RETURNS TRIGGER AS $$
BEGIN
  -- Actualizar o insertar la habilidad basada en los resultados de evaluaciones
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
$$ LANGUAGE plpgsql;

-- Crear trigger para actualizar habilidades automáticamente
CREATE TRIGGER trigger_update_skills_from_assessments
  AFTER INSERT OR UPDATE ON user_assessment_results
  FOR EACH ROW
  EXECUTE FUNCTION update_user_skills_from_assessments();

-- Añadir constraint único para evitar duplicados en user_skills_assessment
ALTER TABLE user_skills_assessment 
ADD CONSTRAINT unique_user_skill_category 
UNIQUE (user_id, skill_category);
