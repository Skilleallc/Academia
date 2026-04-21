import React from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import { skillCategories } from "@/components/profile/constants/skillCategories";
import type { DimensionBaselines } from "./diagnosticData";

interface Props {
  baselines: DimensionBaselines;
  color: string; // hex de la clase
}

/**
 * Versión read-only y simplificada del radar para el preview del diagnóstico.
 * Tamaño 220x220, sin tooltips.
 */
const DiagnosticRadarPreview: React.FC<Props> = ({ baselines, color }) => {
  const data = skillCategories.map((c) => ({
    skill: c.label,
    value: Math.round((baselines as unknown as Record<string, number>)[c.key] ?? 0),
    fullMark: 100,
  }));

  return (
    <div
      className="mx-auto"
      style={{ width: 220, height: 220 }}
      aria-label="Vista previa del radar inicial"
    >
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="hsl(var(--border))" />
          <PolarAngleAxis dataKey="skill" tick={{ fontSize: 7, fill: "hsl(var(--muted-foreground))" }} />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Inicio"
            dataKey="value"
            stroke={color}
            fill={color}
            fillOpacity={0.6}
            strokeWidth={1.5}
            isAnimationActive={false}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DiagnosticRadarPreview;
