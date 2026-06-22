import React, { useEffect, useState } from "react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { skillCategories } from "../constants/skillCategories";
import { SkillData } from "../types/skillTypes";

interface SkillsRadarVisualizationProps {
  skillsData: SkillData[];
}

interface BaselineRow {
  diagnostic_baseline_market_readiness: number | null;
  diagnostic_baseline_global_fluency: number | null;
  diagnostic_baseline_self_knowledge: number | null;
  diagnostic_baseline_execution_capital: number | null;
  diagnostic_baseline_technical_capital: number | null;
  diagnostic_baseline_consistency: number | null;
  diagnostic_baseline_resilience: number | null;
  diagnostic_baseline_ownership: number | null;
  diagnostic_baseline_saved_at: string | null;
}

const BASELINE_KEY_MAP: Record<string, keyof BaselineRow> = {
  dim_market_readiness: "diagnostic_baseline_market_readiness",
  dim_global_fluency: "diagnostic_baseline_global_fluency",
  dim_self_knowledge: "diagnostic_baseline_self_knowledge",
  dim_execution_capital: "diagnostic_baseline_execution_capital",
  dim_technical_capital: "diagnostic_baseline_technical_capital",
  dim_consistency: "diagnostic_baseline_consistency",
  dim_resilience: "diagnostic_baseline_resilience",
  dim_ownership: "diagnostic_baseline_ownership",
  // dim_specialization_depth no tiene baseline (siempre 0 al inicio)
};

const SkillsRadarVisualization: React.FC<SkillsRadarVisualizationProps> = ({
  skillsData,
}) => {
  const { user } = useAuth();
  const [baselineRow, setBaselineRow] = useState<BaselineRow | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    (async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select(
          "diagnostic_baseline_market_readiness, diagnostic_baseline_global_fluency, diagnostic_baseline_self_knowledge, diagnostic_baseline_execution_capital, diagnostic_baseline_technical_capital, diagnostic_baseline_consistency, diagnostic_baseline_resilience, diagnostic_baseline_ownership, diagnostic_baseline_saved_at"
        )
        .eq("id", user.id)
        .single();
      if (!active || error || !data) return;
      setBaselineRow(data as BaselineRow);
    })();
    return () => {
      active = false;
    };
  }, [user]);

  const hasBaseline = !!baselineRow?.diagnostic_baseline_saved_at;

  // Construir un dataset combinado: cada eje tiene `value` (actual) y `baseline`
  const mergedData = skillsData.map((s) => {
    const cat = skillCategories.find((c) => c.label === s.skill);
    const baselineKey = cat ? BASELINE_KEY_MAP[cat.key] : undefined;
    const baselineVal =
      hasBaseline && baselineKey
        ? Number(baselineRow?.[baselineKey] ?? 0)
        : 0;
    return {
      skill: s.skill,
      value: s.value,
      baseline: baselineVal,
      fullMark: 100,
    };
  });

  // Calcular dimensión con mayor crecimiento
  const growth = hasBaseline
    ? mergedData
        .map((d) => ({ skill: d.skill, delta: d.value - d.baseline }))
        .filter((d) => d.delta > 0)
        .sort((a, b) => b.delta - a.delta)[0]
    : undefined;

  const chartConfig = {
    value: { label: "Actual", color: "hsl(var(--primary))" },
    baseline: { label: "Inicio", color: "var(--text-primary)" },
  };

  return (
    <Card className="shadow-medium border-0">
      <CardHeader>
        <CardTitle className="text-lg">Diagrama de Radar — 9 Dimensiones</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={mergedData}>
              <PolarGrid />
              <PolarAngleAxis
                dataKey="skill"
                className="text-xs"
                tick={{ fontSize: 10 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fontSize: 9 }}
              />

              {/* Polígono BASELINE (solo si hay snapshot) */}
              {hasBaseline && (
                <Radar
                  name="Punto de partida"
                  dataKey="baseline"
                  stroke="var(--text-primary)"
                  strokeOpacity={0.35}
                  strokeDasharray="4 4"
                  strokeWidth={1}
                  fill="var(--text-primary)"
                  fillOpacity={0.15}
                  isAnimationActive={false}
                />
              )}

              {/* Polígono ACTUAL */}
              <Radar
                name="Progreso actual"
                dataKey="value"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.25}
                strokeWidth={2}
              />

              <ChartTooltip content={<ChartTooltipContent />} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartContainer>

        {hasBaseline && (
          <>
            {/* Leyenda */}
            <div className="flex justify-center gap-6 mt-3 text-[10px] text-muted-foreground">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block w-6 border-t border-dashed"
                  style={{ borderColor: "rgba(120,120,120,0.7)" }}
                />
                <span>Punto de partida</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="inline-block w-6 border-t-2"
                  style={{ borderColor: "hsl(var(--primary))" }}
                />
                <span>Progreso actual</span>
              </div>
            </div>

            {/* Mensaje de mayor crecimiento */}
            {growth && (
              <p
                className="text-center mt-2 font-medium"
                style={{ color: "#10B981", fontSize: 11 }}
              >
                Mayor crecimiento: {growth.skill} +{growth.delta} pts
              </p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default SkillsRadarVisualization;
