
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillCategories } from "../constants/skillCategories";

interface SkillsLevelDisplayProps {
  skillValues: Record<string, number>;
}

const SkillsLevelDisplay: React.FC<SkillsLevelDisplayProps> = ({ skillValues }) => {
  return (
    <Card className="shadow-medium border-0">
      <CardHeader>
        <CardTitle className="text-lg">Niveles Actuales</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {skillCategories.map((category) => (
            <div key={category.key} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-700">
                  {category.label}
                </span>
                <span className="text-sm font-medium text-slate-700">
                  {skillValues[category.key] || 0}%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-primary/80 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${skillValues[category.key] || 0}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Nota:</strong> Estos valores se actualizan automáticamente cuando completas 
            pruebas de evaluación en los cursos. No es necesario editarlos manualmente.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default SkillsLevelDisplay;
