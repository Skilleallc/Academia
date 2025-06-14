
import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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

  const chartConfig = {
    courses: {
      label: "Cursos Completados",
      color: "hsl(var(--primary))",
    },
    lessons: {
      label: "Lecciones Completadas",
      color: "hsl(var(--secondary))",
    },
  };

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

  const addSampleData = async () => {
    if (!user) return;

    try {
      const currentMonth = new Date().getMonth() + 1;
      const currentYear = new Date().getFullYear();

      const sampleData = [
        { category: 'courses', value: Math.floor(Math.random() * 5) + 1 },
        { category: 'lessons', value: Math.floor(Math.random() * 20) + 5 },
      ];

      for (const item of sampleData) {
        await supabase
          .from("user_progress")
          .upsert({
            user_id: user.id,
            category: item.category,
            value: item.value,
            period_month: currentMonth,
            period_year: currentYear,
          });
      }

      toast({
        title: "Datos agregados",
        description: "Se han agregado datos de ejemplo para este mes.",
      });

      fetchProgressData();
    } catch (error) {
      console.error("Error adding sample data:", error);
      toast({
        title: "Error",
        description: "No se pudieron agregar los datos de ejemplo.",
        variant: "destructive",
      });
    }
  };

  const getTotalValues = () => {
    const totalCourses = progressData.reduce((sum, item) => sum + item.courses, 0);
    const totalLessons = progressData.reduce((sum, item) => sum + item.lessons, 0);
    return { totalCourses, totalLessons };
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
        <div className="flex gap-2">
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
          <Button
            onClick={addSampleData}
            variant="outline"
            size="sm"
            className="shadow-soft hover:shadow-medium"
          >
            <Plus className="h-4 w-4 mr-2" />
            Agregar Datos
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="shadow-medium border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Cursos Completados</p>
                <p className="text-2xl font-bold text-slate-800">{totalCourses}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-medium border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <BookOpen className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Lecciones Completadas</p>
                <p className="text-2xl font-bold text-slate-800">{totalLessons}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-medium border-0">
          <CardHeader>
            <CardTitle className="text-lg">Progreso en el Tiempo</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="period" 
                    className="text-xs"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis 
                    className="text-xs"
                    tick={{ fontSize: 12 }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line 
                    type="monotone" 
                    dataKey="courses" 
                    stroke="var(--color-courses)" 
                    strokeWidth={2}
                    dot={{ fill: "var(--color-courses)", strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="lessons" 
                    stroke="var(--color-lessons)" 
                    strokeWidth={2}
                    dot={{ fill: "var(--color-lessons)", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-medium border-0">
          <CardHeader>
            <CardTitle className="text-lg">Resumen Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[{
                  period: "Total",
                  courses: totalCourses,
                  lessons: totalLessons
                }]}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="period" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="courses" fill="var(--color-courses)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="lessons" fill="var(--color-lessons)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProgressPipeline;
