
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillCategories } from "../constants/skillCategories";
import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface SkillsLevelDisplayProps {
  skillValues: Record<string, number>;
}

const SkillsLevelDisplay: React.FC<SkillsLevelDisplayProps> = ({ skillValues }) => {
  const performanceCategories = skillCategories.slice(0, 6);
  const behavioralCategories = skillCategories.slice(6, 9);

  const renderBar = (category: { key: string; label: string }, showInfo?: boolean) => (
    <div key={category.key} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-slate-700 flex items-center gap-1">
          {category.label}
          {showInfo && (
            <Tooltip>
              <TooltipTrigger>
                <Info className="h-3.5 w-3.5 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-[200px] text-xs">
                  Este valor se calcula automáticamente a partir de tu actividad en la plataforma.
                </p>
              </TooltipContent>
            </Tooltip>
          )}
        </span>
        <span className="text-sm font-medium text-slate-700">
          {category.key === "dim_specialization_depth" && (skillValues[category.key] ?? 0) === 0
            ? "—"
            : `${skillValues[category.key] || 0}%`}
        </span>
      </div>
      <div className="flex-1 bg-slate-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${
            category.key.startsWith("dim_c") || category.key.startsWith("dim_r") || category.key.startsWith("dim_o")
              ? "bg-[#4FC3F7]"
              : "bg-gradient-to-r from-primary to-primary/80"
          }`}
          style={{
            width: `${skillValues[category.key] || 0}%`,
            ...(category.key === "dim_specialization_depth" && (skillValues[category.key] ?? 0) === 0
              ? { borderTop: "2px dashed #999", background: "transparent", width: "100%" }
              : {}),
          }}
        />
      </div>
    </div>
  );

  return (
    <Card className="shadow-medium border-0">
      <CardHeader>
        <CardTitle className="text-lg">Niveles Actuales</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Desempeño</h4>
            <div className="space-y-3">
              {performanceCategories.map((c) => renderBar(c))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Comportamiento</h4>
            <div className="space-y-3">
              {behavioralCategories.map((c) => renderBar(c, true))}
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Nota:</strong> Los valores de desempeño se actualizan al completar nodos y BOSS.
            Los valores conductuales se calculan automáticamente a partir de tu actividad.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default SkillsLevelDisplay;
