import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BookOpen, GraduationCap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ProgressDetailDialog from "./ProgressDetailDialog";

interface ProgressData {
  period: string;
  courses: number;
  lessons: number;
}

const ProgressPipeline = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [progressData, setProgressData] = useState<ProgressData[]>([]);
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

      const { data, error } = await supabase
        .from("user_progress")
        .select("*")
        .eq("user_id", user.id)
        .in("category", ["courses", "lessons"])
        .gte("created_at", startDate.toISOString())
        .lte("created_at", endDate.toISOString())
        .order("period_month", { ascending: true });

      if (error) throw error;

      // Create data based on selected period
      const monthlyData: ProgressData[] = [];
      
      if (selectedPeriod === "last3months" || selectedPeriod === "last6months" || selectedPeriod === "last12months") {
        const monthsToShow = selectedPeriod === "last3months" ? 3 : selectedPeriod === "last6months" ? 6 : 12;
        
        for (let i = monthsToShow - 1; i >= 0; i--) {
          const date = new Date();
          date.setMonth(date.getMonth() - i);
          const monthName = date.toLocaleString('es', { month: 'short' });
          const month = date.getMonth() + 1;
          const year = date.getFullYear();
          
          const monthData = data?.filter(d => d.period_month === month && d.period_year === year) || [];
          
          monthlyData.push({
            period: monthName,
            courses: monthData.find(d => d.category === 'courses')?.value || 0,
            lessons: monthData.find(d => d.category === 'lessons')?.value || 0,
          });
        }
      } else {
        // For yearly views, show months of that year
        for (let month = 1; month <= 12; month++) {
          const monthName = new Date(2024, month - 1).toLocaleString('es', { month: 'short' });
          const year = selectedPeriod === "currentyear" ? new Date().getFullYear() : new Date().getFullYear() - 1;
          
          const monthData = data?.filter(d => d.period_month === month && d.period_year === year) || [];
          
          monthlyData.push({
            period: monthName,
            courses: monthData.find(d => d.category === 'courses')?.value || 0,
            lessons: monthData.find(d => d.category === 'lessons')?.value || 0,
          });
        }
      }

      setProgressData(monthlyData);
    } catch (error) {
      console.error("Error fetching progress data:", error);
      toast({
        title: "Error",
        description: "No se pudieron cargar los datos de progreso.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getTotalValues = () => {
    const totalCourses = progressData.reduce((sum, item) => sum + item.courses, 0);
    const totalLessons = progressData.reduce((sum, item) => sum + item.lessons, 0);
    return { totalCourses, totalLessons };
  };

  const getPeriodLabel = () => {
    const option = periodOptions.find(opt => opt.value === selectedPeriod);
    return option ? option.label.toLowerCase() : "el período seleccionado";
  };

  const getDetailData = (type: "courses" | "lessons") => {
    return progressData.map(item => ({
      period: item.period,
      count: type === "courses" ? item.courses : item.lessons
    }));
  };

  const handleNumberClick = (type: "courses" | "lessons") => {
    setDialogOpen(type);
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Cargando datos...</div>;
  }

  const { totalCourses, totalLessons } = getTotalValues();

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
        data={getDetailData("courses")}
        selectedPeriod={selectedPeriod}
        periodLabel={getPeriodLabel()}
      />
      
      <ProgressDetailDialog
        isOpen={dialogOpen === "lessons"}
        onClose={() => setDialogOpen(null)}
        type="lessons"
        data={getDetailData("lessons")}
        selectedPeriod={selectedPeriod}
        periodLabel={getPeriodLabel()}
      />
    </div>
  );
};

export default ProgressPipeline;
