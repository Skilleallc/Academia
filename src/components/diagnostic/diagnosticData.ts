// Datos del Quiz Diagnóstico de 9 preguntas A/B.
// Texto en español (es-LA). Claves técnicas en inglés.

export type Answer = "A" | "B";

export interface DiagnosticQuestion {
  id: number;
  question: string;
  optionA: string;
  optionB: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 1,
    question: "Cuando piensas en tu carrera dentro de 5 años, ¿qué te emociona más?",
    optionA: "Liderar equipos y proyectos que generen impacto visible",
    optionB: "Dominar una disciplina técnica al punto de ser referente",
  },
  {
    id: 2,
    question: "Frente a un problema nuevo, tu primera reacción es:",
    optionA: "Buscar quién ya lo resolvió y aprender de su proceso",
    optionB: "Abrir las herramientas y explorar la tecnología detrás",
  },
  {
    id: 3,
    question: "Si pudieras dejar una huella profesional, sería por:",
    optionA: "Comunicar ideas que cambien la forma en que la gente piensa",
    optionB: "Construir algo que la gente use todos los días",
  },
  {
    id: 4,
    question: "En un proyecto en equipo, naturalmente terminas:",
    optionA: "Coordinando, alineando objetivos y desbloqueando a otros",
    optionB: "Resolviendo la parte más compleja con tus propias manos",
  },
  {
    id: 5,
    question: "¿Dónde sientes mayor energía?",
    optionA: "En conversaciones estratégicas y de visión",
    optionB: "En sesiones largas de trabajo técnico profundo",
  },
  {
    id: 6,
    question: "Cuando aprendes algo nuevo, prefieres:",
    optionA: "Aplicarlo rápido en un contexto real, aunque sea imperfecto",
    optionB: "Experimentar a fondo hasta entender por qué funciona",
  },
  {
    id: 7,
    question: "¿Qué herramientas usas (o usarías) más cómodamente?",
    optionA: "Notion, Slack, Loom, Figma — colaboración y comunicación",
    optionB: "GitHub, APIs, modelos de IA, terminal — construcción técnica",
  },
  {
    id: 8,
    question: "Para ti, el éxito profesional se ve como:",
    optionA: "Tener influencia: que tus decisiones muevan personas y dinero",
    optionB: "Tener maestría: que lo que construyes sea técnicamente excelente",
  },
  {
    id: 9,
    question: "Cuando te toca presentar un proyecto, sientes que:",
    optionA: "Sabes comunicar el valor y conectar con la audiencia",
    optionB: "Prefieres que el trabajo hable por sí mismo",
  },
];

export type DiagnosticClass = "NAVIGATOR" | "ARCHITECT";

export interface DimensionBaselines {
  dim_market_readiness: number;
  dim_global_fluency: number;
  dim_self_knowledge: number;
  dim_execution_capital: number;
  dim_specialization_depth: number;
  dim_technical_capital: number;
  dim_consistency: number;
  dim_resilience: number;
  dim_ownership: number;
}

export interface DiagnosticResult {
  class: DiagnosticClass;
  affinity: number; // 0-100, qué tan marcada es la clase
  navigator_score: number;
  architect_score: number;
  completed_at: string;
  dimension_baselines: DimensionBaselines;
}

export const CLASS_META: Record<
  DiagnosticClass,
  { label: string; color: string; description: string; tagline: string }
> = {
  NAVIGATOR: {
    label: "Navigator",
    color: "#A78BFA", // mismo tono que paths "estratégicos"
    tagline: "El que abre caminos",
    description:
      "Tu motor es la dirección y la influencia. Lees el contexto, conectas personas y conviertes ideas en movimiento. Tu carrera crece cuando lideras decisiones, comunicas valor y haces que otros lleguen más lejos.",
  },
  ARCHITECT: {
    label: "Architect",
    color: "#4FC3F7", // mismo tono que paths "técnicos"
    tagline: "El que construye lo que perdura",
    description:
      "Tu motor es la maestría y la construcción. Disfrutas entender cómo funcionan las cosas y dejarlas mejor de lo que las encontraste. Tu carrera crece cuando profundizas en una disciplina y entregas trabajo que habla por sí solo.",
  },
};
