
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Target, Award } from "lucide-react";

const SkillsEmptyState: React.FC = () => {
  return (
    <Card className="shadow-medium border-0">
      <CardContent className="p-8 text-center">
        <div className="mx-auto p-4 bg-slate-100 rounded-full w-fit mb-4">
          <BookOpen className="h-8 w-8 text-muted-foreground" />
        </div>
        <h4 className="text-lg font-semibold text-slate-800 mb-2">
          No hay datos de evaluación disponibles
        </h4>
        <p className="text-slate-600 mb-6">
          Tus habilidades se calcularán automáticamente cuando completes las evaluaciones en los cursos.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
            <Target className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-left">
              <h5 className="font-medium text-blue-900 mb-1">Cursos Disponibles</h5>
              <p className="text-sm text-blue-700">
                • Desarrollo de Software<br/>
                • Gestión de Proyectos
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
            <Award className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div className="text-left">
              <h5 className="font-medium text-green-900 mb-1">Habilidades Evaluadas</h5>
              <p className="text-sm text-green-700">
                6 áreas diferentes que forman tu perfil profesional
              </p>
            </div>
          </div>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">
          Cada evaluación completada actualizará automáticamente tu diagrama de radar.
        </p>
        <p className="text-xs text-muted-foreground">
          Usa el botón "Mostrar Ejemplo" para ver cómo funcionará la visualización.
        </p>
      </CardContent>
    </Card>
  );
};

export default SkillsEmptyState;
