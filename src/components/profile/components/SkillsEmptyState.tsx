
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

const SkillsEmptyState: React.FC = () => {
  return (
    <Card className="shadow-medium border-0">
      <CardContent className="p-8 text-center">
        <div className="mx-auto p-4 bg-slate-100 rounded-full w-fit mb-4">
          <BookOpen className="h-8 w-8 text-slate-400" />
        </div>
        <h4 className="text-lg font-semibold text-slate-800 mb-2">
          No hay datos de evaluación disponibles
        </h4>
        <p className="text-slate-600 mb-4">
          Completa las pruebas en los cursos para ver tu evaluación de habilidades aquí.
        </p>
        <p className="text-sm text-slate-500 mb-4">
          Los valores se actualizarán automáticamente según tu desempeño en las evaluaciones.
        </p>
        <p className="text-xs text-slate-400">
          Usa el botón "Datos de Ejemplo" para generar valores temporales y ver cómo funcionará la visualización.
        </p>
      </CardContent>
    </Card>
  );
};

export default SkillsEmptyState;
