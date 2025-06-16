
import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, GraduationCap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ProgressDetailDialog from "./ProgressDetailDialog";

interface ProgressDetailItem {
  name: string;
  completedDate: string;
  period: string;
  courseName?: string; // Added for lessons to show which course they belong to
  courseId?: string; // Add course ID for navigation
  lessonId?: string; // Add lesson ID for navigation
}

const ProgressPipeline = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [coursesData, setCoursesData] = useState<ProgressDetailItem[]>([]);
  const [lessonsData, setLessonsData] = useState<ProgressDetailItem[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState("last12months");
  const [isLoading, setIsLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState<"courses" | "lessons" | null>(null);

  const periodOptions = [
    { value: "last12months", label: "Últimos 12 meses" },
    { value: "last6months", label: "Últimos 6 meses" },
    { value: "last3months", label: "Últimos 3 meses" },
    { value: "currentyear", label: "Año actual" },
    { value: "lastyear", label: "Año anterior" },
  ];

  useEffect(() => {
    if (user) {
      fetchProgressData();
    }
  }, [user, selectedPeriod]);

  const fetchProgressData = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      let startDate: Date;
      let endDate = new Date();
      
      switch (selectedPeriod) {
        case "last3months":
          startDate = new Date();
          startDate.setMonth(startDate.getMonth() - 3);
          break;
        case "last6months":
          startDate = new Date();
          startDate.setMonth(startDate.getMonth() - 6);
          break;
        case "last12months":
          startDate = new Date();
          startDate.setFullYear(startDate.getFullYear() - 1);
          break;
        case "currentyear":
          startDate = new Date(new Date().getFullYear(), 0, 1);
          break;
        case "lastyear":
          startDate = new Date(new Date().getFullYear() - 1, 0, 1);
          endDate = new Date(new Date().getFullYear() - 1, 11, 31);
          break;
        default:
          startDate = new Date();
          startDate.setFullYear(startDate.getFullYear() - 1);
      }

      // Simulate fetching completed courses and lessons data
      // In a real app, this would come from your database
      const mockCoursesData: ProgressDetailItem[] = [
        {
          name: "Fundamentos de React",
          completedDate: "15 de marzo, 2024",
          period: "marzo",
          courseId: "11111111-1111-1111-1111-111111111111"
        },
        {
          name: "JavaScript Avanzado",
          completedDate: "8 de febrero, 2024",
          period: "febrero",
          courseId: "22222222-2222-2222-2222-222222222222"
        },
        {
          name: "TypeScript Esencial",
          completedDate: "22 de enero, 2024",
          period: "enero",
          courseId: "11111111-1111-1111-1111-111111111111"
        }
      ];

      const mockLessonsData: ProgressDetailItem[] = [
        {
          name: "Introducción a los Hooks",
          completedDate: "18 de marzo, 2024",
          period: "marzo",
          courseName: "Fundamentos de React",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-1"
        },
        {
          name: "useState en Profundidad",
          completedDate: "16 de marzo, 2024",
          period: "marzo",
          courseName: "Fundamentos de React",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-2"
        },
        {
          name: "useEffect y Ciclo de Vida",
          completedDate: "14 de marzo, 2024",
          period: "marzo",
          courseName: "Fundamentos de React",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-3"
        },
        {
          name: "Promesas y Async/Await",
          completedDate: "10 de febrero, 2024",
          period: "febrero",
          courseName: "JavaScript Avanzado",
          courseId: "22222222-2222-2222-2222-222222222222",
          lessonId: "lesson-4"
        },
        {
          name: "Manejo de Errores",
          completedDate: "6 de febrero, 2024",
          period: "febrero",
          courseName: "JavaScript Avanzado",
          courseId: "22222222-2222-2222-2222-222222222222",
          lessonId: "lesson-5"
        },
        {
          name: "Tipos Básicos en TypeScript",
          completedDate: "25 de enero, 2024",
          period: "enero",
          courseName: "TypeScript Esencial",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-6"
        },
        {
          name: "Interfaces y Tipos",
          completedDate: "23 de enero, 2024",
          period: "enero",
          courseName: "TypeScript Esencial",
          courseId: "11111111-1111-1111-1111-111111111111",
          lessonId: "lesson-7"
        }
      ];

      // Filter data based on selected period (simplified for demo)
      setCoursesData(mockCoursesData);
      setLessonsData(mockLessonsData);

    } catch (error) {
      console.error("Error fetching progress data:", error);
      toast({
        title: "Error",
        description: "No se pudieron cargar los datos de progreso.",
        variant: "destructive",
      });
      setCoursesData([]);
      setLessonsData([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getPeriodLabel = () => {
    const option = periodOptions.find(opt => opt.value === selectedPeriod);
    return option ? option.label.toLowerCase() : "el período seleccionado";
  };

  const handleNumberClick = (type: "courses" | "lessons") => {
    setDialogOpen(type);
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Cargando datos...</div>;
  }

  const totalCourses = coursesData.length;
  const totalLessons = lessonsData.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Mi Progreso</h3>
          <p className="text-sm text-slate-600">Visualiza tu progreso en cursos y lecciones</p>
        </div>
        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {periodOptions.map(option => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Numeric Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-medium border-0 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleNumberClick("courses")}>
          <CardHeader className="text-center">
            <div className="mx-auto p-3 bg-primary/10 rounded-full w-fit mb-3">
              <GraduationCap className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl font-bold text-slate-800 hover:text-primary transition-colors">{totalCourses}</CardTitle>
            <p className="text-sm text-slate-600">Cursos Completados</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-center">
              <p className="text-xs text-slate-500">
                Durante {getPeriodLabel()}
              </p>
              <p className="text-xs text-primary font-medium mt-1">
                Click para ver detalles
              </p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-medium border-0 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleNumberClick("lessons")}>
          <CardHeader className="text-center">
            <div className="mx-auto p-3 bg-secondary/10 rounded-full w-fit mb-3">
              <BookOpen className="h-8 w-8 text-secondary" />
            </div>
            <CardTitle className="text-3xl font-bold text-slate-800 hover:text-secondary transition-colors">{totalLessons}</CardTitle>
            <p className="text-sm text-slate-600">Lecciones Completadas</p>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-center">
              <p className="text-xs text-slate-500">
                Durante {getPeriodLabel()}
              </p>
              <p className="text-xs text-secondary font-medium mt-1">
                Click para ver detalles
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Descriptive Summary */}
      <Card className="shadow-medium border-0">
        <CardContent className="p-6">
          <div className="text-center">
            <h4 className="text-lg font-semibold text-slate-800 mb-3">Resumen del Período</h4>
            <p className="text-slate-600 leading-relaxed">
              En {getPeriodLabel()} has completado un total de{" "}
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

      {/* Detail Dialogs */}
      <ProgressDetailDialog
        isOpen={dialogOpen === "courses"}
        onClose={() => setDialogOpen(null)}
        type="courses"
        data={coursesData}
        selectedPeriod={selectedPeriod}
        periodLabel={getPeriodLabel()}
      />
      
      <ProgressDetailDialog
        isOpen={dialogOpen === "lessons"}
        onClose={() => setDialogOpen(null)}
        type="lessons"
        data={lessonsData}
        selectedPeriod={selectedPeriod}
        periodLabel={getPeriodLabel()}
      />
    </div>
  );
};

export default ProgressPipeline;
