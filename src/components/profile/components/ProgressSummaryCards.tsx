
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, GraduationCap } from "lucide-react";

interface ProgressSummaryCardsProps {
  totalCourses: number;
  totalLessons: number;
  periodLabel: string;
  onCoursesClick: () => void;
  onLessonsClick: () => void;
}

const ProgressSummaryCards: React.FC<ProgressSummaryCardsProps> = ({
  totalCourses,
  totalLessons,
  periodLabel,
  onCoursesClick,
  onLessonsClick
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="shadow-medium border-0 cursor-pointer hover:shadow-lg transition-shadow" onClick={onCoursesClick}>
        <CardHeader className="text-center">
          <div className="mx-auto p-3 bg-primary/10 rounded-full w-fit mb-3">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold text-slate-800 hover:text-primary transition-colors">{totalCourses}</CardTitle>
          <p className="text-sm text-slate-600">Cursos Completados</p>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              Durante {periodLabel}
            </p>
            <p className="text-xs text-primary font-medium mt-1">
              Click para ver detalles
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card className="shadow-medium border-0 cursor-pointer hover:shadow-lg transition-shadow" onClick={onLessonsClick}>
        <CardHeader className="text-center">
          <div className="mx-auto p-3 bg-secondary/10 rounded-full w-fit mb-3">
            <BookOpen className="h-8 w-8 text-secondary" />
          </div>
          <CardTitle className="text-3xl font-bold text-slate-800 hover:text-secondary transition-colors">{totalLessons}</CardTitle>
          <p className="text-sm text-slate-600">Lecciones Completadas</p>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              Durante {periodLabel}
            </p>
            <p className="text-xs text-secondary font-medium mt-1">
              Click para ver detalles
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProgressSummaryCards;
