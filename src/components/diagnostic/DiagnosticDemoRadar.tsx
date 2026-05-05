import React, { useState } from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import { Lock } from "lucide-react";
import { skillCategories } from "@/components/profile/constants/skillCategories";

interface Props {
  color: string;
}

const RANGES: Record<string, [number, number]> = {
  dim_market_readiness: [45, 85],
  dim_global_fluency: [40, 80],
  dim_self_knowledge: [55, 90],
  dim_execution_capital: [35, 75],
  dim_specialization_depth: [50, 85],
  dim_technical_capital: [40, 80],
  dim_consistency: [60, 90],
  dim_resilience: [55, 85],
  dim_ownership: [50, 80],
};

const rand = (min: number, max: number) =>
  Math.round(min + Math.random() * (max - min));

const DiagnosticDemoRadar: React.FC<Props> = ({ color }) => {
  const [data] = useState(() =>
    skillCategories.map((c) => {
      const [mn, mx] = RANGES[c.key] ?? [40, 80];
      return { skill: c.label, value: rand(mn, mx), fullMark: 100 };
    })
  );

  return (
    <div className="relative mx-auto" style={{ width: "100%", maxWidth: 360, height: 280 }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="hsl(var(--border))" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fontSize: 9, fill: "hsl(var(--muted-foreground))" }}
          />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="Demo"
            dataKey="value"
            stroke={color}
            strokeOpacity={0.6}
            fill={color}
            fillOpacity={0.25}
            strokeWidth={1.5}
            isAnimationActive={false}
          />
        </RadarChart>
      </ResponsiveContainer>

      {/* Overlay blur */}
      <div
        className="absolute left-0 right-0 bottom-0 pointer-events-none flex flex-col items-center justify-end pb-4"
        style={{
          height: "60%",
          backdropFilter: "blur(3px)",
          WebkitBackdropFilter: "blur(3px)",
          background:
            "linear-gradient(to bottom, transparent 0%, hsl(var(--card)) 90%)",
        }}
      >
        <Lock size={20} className="text-muted-foreground" />
        <p
          className="text-center mt-2 text-muted-foreground"
          style={{ fontSize: 11 }}
        >
          Tu perfil real se activa al crear tu cuenta
        </p>
      </div>
    </div>
  );
};

export default DiagnosticDemoRadar;
