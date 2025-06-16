
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

interface ProgressDescriptiveSummaryProps {
  totalCourses: number;
  totalLessons: number;
  periodLabel: string;
}

const ProgressDescriptiveSummary: React.FC<ProgressDescriptiveSummaryProps> = ({
  totalCourses,
  totalLessons,
  periodLabel
}) => {
  return (
    <Card className="shadow-medium border-0">
      <CardContent className="p-6">
        <div className="text-center">
          <h4 className="text-lg font-semibold text-slate-800 mb-3">Resumen del Período</h4>
          <p className="text-slate-600 leading-relaxed">
            En {periodLabel} has completado un total de{" "}
            <span className="font-semibold text-primary">{totalCourses} cursos</span> y{" "}
            <span className="font-semibold text-secondary">{totalLessons} lecciones</span>.
            {totalCourses > 0 || totalLessons > 0 ? (
              <span className="block mt-2 text-sm">
                ¡Excelente progreso en tu desarrollo profesional!
              </span>
            ) : (
              <span className="block mt-2 text-sm">
                Aún no hay actividad registrada en este período.
              </span>
            )}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProgressDescriptiveSummary;
