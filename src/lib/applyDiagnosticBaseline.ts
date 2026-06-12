import { supabase } from "@/integrations/supabase/client";
import type { DiagnosticResult, DimensionBaselines } from "@/components/diagnostic/diagnosticData";

/**
 * Lee diagnostic_result de localStorage (si existe) y delega al servidor la
 * persistencia del baseline (RPC apply_diagnostic_baseline). El servidor:
 *   - valida que sea la primera vez
 *   - valida que los valores estén en rango 0..100
 *   - escribe profiles + dimension_events de forma atómica
 *
 * Devuelve true si se aplicó, false si no había diagnóstico o ya estaba aplicado.
 */
export const applyDiagnosticBaselineForUser = async (
  _userId: string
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

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase.rpc as any)("apply_diagnostic_baseline", {
      _archetype: parsed.class,
      _baselines: b,
    });

    if (error) {
      console.error("apply_diagnostic_baseline error:", error);
      return false;
    }

    localStorage.removeItem("diagnostic_result");
    return (data as { applied?: boolean })?.applied === true;
  } catch (e) {
    console.error("applyDiagnosticBaselineForUser falló:", e);
    return false;
  }
};
