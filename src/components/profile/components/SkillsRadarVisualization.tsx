
import React from "react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SkillData } from "../types/skillTypes";

interface SkillsRadarVisualizationProps {
  skillsData: SkillData[];
}

const SkillsRadarVisualization: React.FC<SkillsRadarVisualizationProps> = ({ skillsData }) => {
  const performanceData = skillsData.slice(0, 6);
  const behavioralData = skillsData.slice(6, 9);

  // Merge into one dataset with both values
  const mergedData = skillsData.map((s, i) => ({
    skill: s.skill,
    performance: i < 6 ? s.value : 0,
    behavioral: i >= 6 ? s.value : 0,
    fullMark: 100,
  }));

  const chartConfig = {
    performance: {
      label: "Desempeño",
      color: "hsl(var(--primary))",
    },
    behavioral: {
      label: "Comportamiento",
      color: "#4FC3F7",
    },
  };

  return (
    <Card className="shadow-medium border-0">
      <CardHeader>
        <CardTitle className="text-lg">Diagrama de Radar — 9 Dimensiones</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={skillsData}>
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
              <Radar
                name="Desempeño"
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
      </CardContent>
    </Card>
  );
};

export default SkillsRadarVisualization;
