
import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProgressData {
  period: string;
  skills: number;
  applications: number;
  interviews: number;
  certifications: number;
}

const ProgressPipeline = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [progressData, setProgressData] = useState<ProgressData[]>([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [isLoading, setIsLoading] = useState(true);

  const chartConfig = {
    skills: {
      label: "Habilidades",
      color: "hsl(var(--primary))",
    },
    applications: {
      label: "Aplicaciones",
      color: "hsl(var(--secondary))",
    },
    interviews: {
      label: "Entrevistas",
      color: "hsl(var(--accent))",
    },
    certifications: {
      label: "Certificaciones",
      color: "hsl(142 76% 36%)",
    },
  };

  useEffect(() => {
    if (user) {
      fetchProgressData();
    }
  }, [user, selectedYear]);

  const fetchProgressData = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("user_progress")
        .select("*")
        .eq("user_id", user.id)
        .eq("period_year", parseInt(selectedYear))
        .order("period_month", { ascending: true });

      if (error) throw error;

      // Crear datos para todos los meses del año
      const monthlyData: ProgressData[] = [];
      for (let month = 1; month <= 12; month++) {
        const monthName = new Date(2024, month - 1).toLocaleString('es', { month: 'short' });
        const monthData = data?.filter(d => d.period_month === month) || [];
        
        monthlyData.push({
          period: monthName,
          skills: monthData.find(d => d.category === 'skills')?.value || 0,
          applications: monthData.find(d => d.category === 'applications')?.value || 0,
          interviews: monthData.find(d => d.category === 'interviews')?.value || 0,
          certifications: monthData.find(d => d.category === 'certifications')?.value || 0,
        });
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
        { category: 'skills', value: Math.floor(Math.random() * 10) + 5 },
        { category: 'applications', value: Math.floor(Math.random() * 15) + 3 },
        { category: 'interviews', value: Math.floor(Math.random() * 8) + 1 },
        { category: 'certifications', value: Math.floor(Math.random() * 3) + 1 },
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

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Cargando datos...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Pipeline de Progreso</h3>
          <p className="text-sm text-slate-600">Visualiza tu evolución mensual</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2022">2022</SelectItem>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-medium border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="h-5 w-5 text-primary" />
              Progreso Mensual
            </CardTitle>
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
                    dataKey="skills" 
                    stroke="var(--color-skills)" 
                    strokeWidth={2}
                    dot={{ fill: "var(--color-skills)", strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="applications" 
                    stroke="var(--color-applications)" 
                    strokeWidth={2}
                    dot={{ fill: "var(--color-applications)", strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="interviews" 
                    stroke="var(--color-interviews)" 
                    strokeWidth={2}
                    dot={{ fill: "var(--color-interviews)", strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="certifications" 
                    stroke="var(--color-certifications)" 
                    strokeWidth={2}
                    dot={{ fill: "var(--color-certifications)", strokeWidth: 2, r: 4 }}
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
                <BarChart data={[progressData[new Date().getMonth()] || progressData[0]]}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="period" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="skills" fill="var(--color-skills)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="applications" fill="var(--color-applications)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="interviews" fill="var(--color-interviews)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="certifications" fill="var(--color-certifications)" radius={[4, 4, 0, 0]} />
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
