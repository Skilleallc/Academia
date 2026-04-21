import { supabase } from "@/integrations/supabase/client";
import type { DiagnosticResult, DimensionBaselines } from "@/components/diagnostic/diagnosticData";

/**
 * Lee diagnostic_result de localStorage (si existe) y persiste los baselines
 * en la tabla profiles + crea registros en dimension_events.
 *
 * Devuelve true si se aplicó, false si no había diagnóstico (no es error).
 * Tolera fallos: cualquier error se loggea y devuelve false sin romper el flujo.
 */
export const applyDiagnosticBaselineForUser = async (
  userId: string
): Promise<boolean> => {
  try {
    const raw = localStorage.getItem("diagnostic_result");
    if (!raw) return false;

    let parsed: DiagnosticResult;
    try {
      parsed = JSON.parse(raw) as DiagnosticResult;
    } catch {
      localStorage.removeItem("diagnostic_result");
      return false;
    }

    const b: DimensionBaselines | undefined = parsed?.dimension_baselines;
    if (!b) return false;

    const nowIso = new Date().toISOString();

    // PASO 2: actualizar perfil con baselines (solo escritura, snapshot inmutable)
    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        archetype: parsed.class,
        dim_market_readiness: b.dim_market_readiness,
        dim_global_fluency: b.dim_global_fluency,
        dim_self_knowledge: b.dim_self_knowledge,
        dim_execution_capital: b.dim_execution_capital,
        dim_specialization_depth: 0,
        dim_technical_capital: b.dim_technical_capital,
        dim_consistency: b.dim_consistency,
        dim_resilience: b.dim_resilience,
        dim_ownership: b.dim_ownership,
        diagnostic_baseline_market_readiness: b.dim_market_readiness,
        diagnostic_baseline_global_fluency: b.dim_global_fluency,
        diagnostic_baseline_self_knowledge: b.dim_self_knowledge,
        diagnostic_baseline_execution_capital: b.dim_execution_capital,
        diagnostic_baseline_technical_capital: b.dim_technical_capital,
        diagnostic_baseline_consistency: b.dim_consistency,
        diagnostic_baseline_resilience: b.dim_resilience,
        diagnostic_baseline_ownership: b.dim_ownership,
        diagnostic_baseline_saved_at: nowIso,
      })
      .eq("id", userId);

    if (updateError) {
      console.error("Error guardando baselines en profiles:", updateError);
      return false;
    }

    // PASO 3: insertar dimension_events por cada dimensión > 0
    const events = (Object.entries(b) as [keyof DimensionBaselines, number][])
      .filter(([, v]) => v > 0)
      .map(([dimension, delta]) => ({
        user_id: userId,
        dimension,
        delta,
        source: "diagnostic_quiz",
      }));

    if (events.length > 0) {
      const { error: eventsError } = await supabase
        .from("dimension_events")
        .insert(events);
      if (eventsError) {
        console.warn("No se pudieron insertar dimension_events:", eventsError);
      }
    }

    // PASO 4: limpiar localStorage
    localStorage.removeItem("diagnostic_result");

    return true;
  } catch (e) {
    console.error("applyDiagnosticBaselineForUser falló:", e);
    return false;
  }
};
