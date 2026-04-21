import type { Answer, DimensionBaselines, DiagnosticClass } from "./diagnosticData";

/**
 * Calcula los valores baseline de las 9 dimensiones a partir de las respuestas del quiz.
 * answers[i] corresponde a la pregunta i+1 (índices 0-8 → preguntas 1-9).
 *
 * Reglas:
 * - Ninguna dimensión supera 70 desde el diagnóstico (techo 100 solo se alcanza con el árbol).
 * - dim_execution_capital y dim_specialization_depth empiezan bajos/cero.
 * - dim_technical_capital nunca baja de 30 (default del sistema).
 * - dim_consistency y dim_resilience son conductuales: base fija 50.
 */
export const calculateDimensionBaselines = (
  answers: Answer[]
): DimensionBaselines => {
  // Helper para leer una respuesta por número de pregunta (1-indexed)
  const ans = (q: number): Answer | undefined => answers[q - 1];

  // dim_market_readiness: base 15, +bonos de comunicación e influencia
  let market = 15;
  if (ans(9) === "A") market += 20;
  if (ans(3) === "A") market += 10;
  if (ans(8) === "A") market += 10;

  // dim_global_fluency: base 10, +bonos por uso de tooling colaborativo y tecnología
  let global = 10;
  if (ans(2) === "A") global += 15;
  if (ans(7) === "A") global += 20;

  // dim_self_knowledge: base 20 (completar el quiz ya cuenta)
  let selfKnowledge = 20;
  selfKnowledge += 15; // siempre por completar pregunta 1 (reflexión implícita)
  if (ans(8) === "A" || ans(8) === "B") selfKnowledge += 10;

  // dim_execution_capital: piso 5
  const execution = 5;

  // dim_specialization_depth: bloqueado hasta Fase 2
  const specialization = 0;

  // dim_technical_capital: base 30 (default sistema), +bonos técnicos
  let technical = 30;
  if (ans(2) === "B") technical += 20;
  if (ans(5) === "B") technical += 15;
  if (ans(7) === "B") technical += 20;
  if (ans(6) === "B") technical += 10;
  technical = Math.max(30, technical);

  // dim_consistency: conductual, base 50
  const consistency = 50;

  // dim_resilience: conductual, base 50
  const resilience = 50;

  // dim_ownership: base 50, +bonos por coordinación e impacto
  let ownership = 50;
  if (ans(4) === "A") ownership += 10;
  if (ans(6) === "A") ownership += 8;
  if (ans(3) === "A") ownership += 8;

  // Cap general 70 (excepto specialization_depth que queda en 0)
  const cap = (n: number) => Math.min(70, Math.max(0, n));

  return {
    dim_market_readiness: cap(market),
    dim_global_fluency: cap(global),
    dim_self_knowledge: cap(selfKnowledge),
    dim_execution_capital: Math.max(5, Math.min(70, execution)),
    dim_specialization_depth: specialization,
    dim_technical_capital: Math.max(30, Math.min(70, technical)),
    dim_consistency: cap(consistency),
    dim_resilience: cap(resilience),
    dim_ownership: cap(ownership),
  };
};

/**
 * Calcula los scores de Navigator vs Architect.
 * Cada respuesta A suma a Navigator, cada B a Architect, ponderado por relevancia de la pregunta.
 */
export const calculateClassScores = (
  answers: Answer[]
): { navigator: number; architect: number; klass: DiagnosticClass; affinity: number } => {
  // Pesos por pregunta (más altos = más diagnósticas)
  const weights = [10, 12, 10, 12, 12, 10, 14, 14, 6];
  let navigator = 0;
  let architect = 0;
  answers.forEach((a, i) => {
    if (a === "A") navigator += weights[i];
    else if (a === "B") architect += weights[i];
  });
  const total = navigator + architect || 1;
  const navPct = Math.round((navigator / total) * 100);
  const archPct = 100 - navPct;
  const klass: DiagnosticClass = navPct >= archPct ? "NAVIGATOR" : "ARCHITECT";
  const affinity = klass === "NAVIGATOR" ? navPct : archPct;
  return { navigator: navPct, architect: archPct, klass, affinity };
};
