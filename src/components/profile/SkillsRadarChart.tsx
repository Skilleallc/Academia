
import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SkillData {
  skill: string;
  value: number;
  fullMark: 100;
}

const skillCategories = [
  { key: 'technical', label: 'Técnicas' },
  { key: 'communication', label: 'Comunicación' },
  { key: 'leadership', label: 'Liderazgo' },
  { key: 'problem_solving', label: 'Resolución de Problemas' },
  { key: 'teamwork', label: 'Trabajo en Equipo' },
  { key: 'creativity', label: 'Creatividad' },
];

const SkillsRadarChart = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [skillsData, setSkillsData] = useState<SkillData[]>([]);
  const [skillValues, setSkillValues] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);

  const chartConfig = {
    value: {
      label: "Nivel de Habilidad",
      color: "hsl(var(--primary))",
    },
  };

  useEffect(() => {
    if (user) {
      fetchSkillsData();
    }
  }, [user]);

  const fetchSkillsData = async () => {
    if (!user) return;

    console.log("Fetching skills data for user:", user.id);
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("user_skills_assessment")
        .select("*")
        .eq("user_id", user.id);

      if (error) {
        console.error("Error fetching skills data:", error);
        throw error;
      }

      console.log("Fetched skills data:", data);

      const formattedData: SkillData[] = skillCategories.map(category => {
        const skillData = data?.find(d => d.skill_category === category.key);
        const value = skillData?.skill_level || 0;
        console.log(`Category ${category.key}: ${value}`);
        return {
          skill: category.label,
          value: value,
          fullMark: 100 as const,
        };
      });

      setSkillsData(formattedData);

      // Set skill values for display
      const values: Record<string, number> = {};
      skillCategories.forEach(category => {
        const skillData = data?.find(d => d.skill_category === category.key);
        values[category.key] = skillData?.skill_level || 0;
      });
      setSkillValues(values);
      
      console.log("Updated skillsData:", formattedData);
      console.log("Updated skillValues:", values);
    } catch (error) {
      console.error("Error fetching skills data:", error);
      toast({
        title: "Error",
        description: "No se pudieron cargar los datos de habilidades.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const addSampleData = async () => {
    if (!user) return;

    console.log("Adding sample data for user:", user.id);
    
    // Generate random values between 40 and 95 for each skill
    const sampleValues: Record<string, number> = {};
    skillCategories.forEach(category => {
      sampleValues[category.key] = Math.floor(Math.random() * 56) + 40; // Random between 40-95
    });

    console.log("Generated sample values:", sampleValues);

    try {
      // First, delete any existing records for this user
      const { error: deleteError } = await supabase
        .from("user_skills_assessment")
        .delete()
        .eq("user_id", user.id);

      if (deleteError) {
        console.error("Error deleting existing data:", deleteError);
      }

      // Insert new sample data
      const insertData = skillCategories.map(category => ({
        user_id: user.id,
        skill_category: category.key,
        skill_level: sampleValues[category.key] || 0,
      }));

      console.log("Inserting data:", insertData);

      const { data: insertedData, error: insertError } = await supabase
        .from("user_skills_assessment")
        .insert(insertData)
        .select();

      if (insertError) {
        console.error("Error inserting sample data:", insertError);
        throw insertError;
      }

      console.log("Successfully inserted data:", insertedData);

      toast({
        title: "Datos de ejemplo añadidos",
        description: "Se han generado valores aleatorios para visualizar las habilidades.",
      });

      // Refresh the data
      await fetchSkillsData();
    } catch (error) {
      console.error("Error adding sample data:", error);
      toast({
        title: "Error",
        description: "No se pudieron añadir los datos de ejemplo.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Cargando evaluación...</div>;
  }

  const hasAnyData = skillsData.some(skill => skill.value > 0);
  console.log("Has any data:", hasAnyData);
  console.log("Current skillsData:", skillsData);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Evaluación de Habilidades</h3>
          <p className="text-sm text-slate-600">
            Los valores se calculan automáticamente a partir de las pruebas completadas en los cursos
          </p>
        </div>
        {!hasAnyData && (
          <Button
            onClick={addSampleData}
            variant="outline"
            size="sm"
            className="shadow-soft hover:shadow-medium"
          >
            <Plus className="h-4 w-4 mr-2" />
            Datos de Ejemplo
          </Button>
        )}
      </div>

      {!hasAnyData ? (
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
              Usa el botón "Datos de Ejemplo" para generar valores aleatorios y ver cómo funcionará la visualización.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="shadow-medium border-0">
            <CardHeader>
              <CardTitle className="text-lg">Diagrama de Radar</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillsData}>
                    <PolarGrid />
                    <PolarAngleAxis 
                      dataKey="skill" 
                      className="text-xs"
                      tick={{ fontSize: 12 }}
                    />
                    <PolarRadiusAxis 
                      angle={90} 
                      domain={[0, 100]} 
                      className="text-xs"
                      tick={{ fontSize: 10 }}
                    />
                    <Radar
                      name="Nivel de Habilidad"
                      dataKey="value"
                      stroke="var(--color-value)"
                      fill="var(--color-value)"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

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
        </div>
      )}
    </div>
  );
};

export default SkillsRadarChart;
