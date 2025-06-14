
import React from "react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SkillData } from "../types/skillTypes";

interface SkillsRadarVisualizationProps {
  skillsData: SkillData[];
}

const SkillsRadarVisualization: React.FC<SkillsRadarVisualizationProps> = ({ skillsData }) => {
  const chartConfig = {
    value: {
      label: "Nivel de Habilidad",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <Card className="shadow-medium border-0">
      <CardHeader>
        <CardTitle className="text-lg">Diagrama de Radar</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={skillsData}>
              <PolarGrid />
              <PolarAngleAxis 
                dataKey="skill" 
                className="text-xs"
                tick={{ fontSize: 12 }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]} 
                className="text-xs"
                tick={{ fontSize: 10 }}
              />
              <Radar
                name="Nivel de Habilidad"
                dataKey="value"
                stroke="var(--color-value)"
                fill="var(--color-value)"
                fillOpacity={0.3}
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
