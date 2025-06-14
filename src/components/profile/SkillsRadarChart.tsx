
import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Save, Target } from "lucide-react";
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
  const [editMode, setEditMode] = useState(false);
  const [editValues, setEditValues] = useState<Record<string, number>>({});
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

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("user_skills_assessment")
        .select("*")
        .eq("user_id", user.id);

      if (error) throw error;

      const formattedData: SkillData[] = skillCategories.map(category => {
        const skillData = data?.find(d => d.skill_category === category.key);
        return {
          skill: category.label,
          value: skillData?.skill_level || 0,
          fullMark: 100 as const,
        };
      });

      setSkillsData(formattedData);

      // Initialize edit values
      const initialEditValues: Record<string, number> = {};
      skillCategories.forEach(category => {
        const skillData = data?.find(d => d.skill_category === category.key);
        initialEditValues[category.key] = skillData?.skill_level || 0;
      });
      setEditValues(initialEditValues);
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

  const handleSaveSkills = async () => {
    if (!user) return;

    try {
      for (const category of skillCategories) {
        await supabase
          .from("user_skills_assessment")
          .upsert({
            user_id: user.id,
            skill_category: category.key,
            skill_level: editValues[category.key] || 0,
          });
      }

      toast({
        title: "Habilidades actualizadas",
        description: "Tu evaluación de habilidades ha sido guardada correctamente.",
      });

      setEditMode(false);
      fetchSkillsData();
    } catch (error) {
      console.error("Error saving skills data:", error);
      toast({
        title: "Error",
        description: "No se pudieron guardar las habilidades.",
        variant: "destructive",
      });
    }
  };

  const addSampleData = async () => {
    const sampleValues: Record<string, number> = {
      technical: 75,
      communication: 80,
      leadership: 65,
      problem_solving: 85,
      teamwork: 90,
      creativity: 70,
    };

    setEditValues(sampleValues);
    await handleSaveSkills();
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Cargando evaluación...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Evaluación de Habilidades</h3>
          <p className="text-sm text-slate-600">Analiza tus fortalezas y áreas de mejora</p>
        </div>
        <div className="flex gap-2">
          {!editMode ? (
            <>
              <Button
                onClick={() => setEditMode(true)}
                variant="outline"
                size="sm"
                className="shadow-soft hover:shadow-medium"
              >
                <Target className="h-4 w-4 mr-2" />
                Evaluar
              </Button>
              <Button
                onClick={addSampleData}
                variant="outline"
                size="sm"
                className="shadow-soft hover:shadow-medium"
              >
                <Plus className="h-4 w-4 mr-2" />
                Datos de Ejemplo
              </Button>
            </>
          ) : (
            <Button
              onClick={handleSaveSkills}
              size="sm"
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
            >
              <Save className="h-4 w-4 mr-2" />
              Guardar
            </Button>
          )}
        </div>
      </div>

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
            <CardTitle className="text-lg">
              {editMode ? "Evaluar Habilidades" : "Niveles Actuales"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {skillCategories.map((category) => (
                <div key={category.key} className="space-y-2">
                  <Label htmlFor={category.key} className="text-sm font-medium">
                    {category.label}
                  </Label>
                  {editMode ? (
                    <div className="flex items-center gap-2">
                      <Input
                        id={category.key}
                        type="number"
                        min={0}
                        max={100}
                        value={editValues[category.key] || 0}
                        onChange={(e) => setEditValues({
                          ...editValues,
                          [category.key]: parseInt(e.target.value) || 0
                        })}
                        className="shadow-soft focus:shadow-medium transition-all"
                      />
                      <span className="text-sm text-slate-500 min-w-[20px]">%</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-primary to-primary/80 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${editValues[category.key] || 0}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-slate-700 min-w-[35px]">
                        {editValues[category.key] || 0}%
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SkillsRadarChart;
