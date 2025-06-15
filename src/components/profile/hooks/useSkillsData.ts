
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { SkillData } from "../types/skillTypes";
import { skillCategories } from "../constants/skillCategories";

export const useSkillsData = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [skillsData, setSkillsData] = useState<SkillData[]>([]);
  const [skillValues, setSkillValues] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSampleData, setIsSampleData] = useState(false);

  useEffect(() => {
    if (user) {
      syncWithDatabase();
    }
  }, [user]);

  const syncWithDatabase = async () => {
    if (!user) return;

    console.log("Syncing skills data from database for user:", user.id);
    setIsLoading(true);
    setIsSampleData(false);
    
    try {
      // Obtener solo las habilidades que tienen resultados de evaluaciones reales
      const { data, error } = await supabase
        .from("user_skills_assessment")
        .select("*")
        .eq("user_id", user.id);

      if (error) {
        console.error("Error fetching skills data:", error);
        throw error;
      }

      console.log("Fetched real skills data:", data);

      // Si no hay datos reales, establecer todo en 0 (estado vacío)
      if (!data || data.length === 0) {
        console.log("No real assessment data found, setting empty state");
        const emptyData: SkillData[] = skillCategories.map(category => ({
          skill: category.label,
          value: 0,
          fullMark: 100 as const,
        }));
        
        const emptyValues: Record<string, number> = {};
        skillCategories.forEach(category => {
          emptyValues[category.key] = 0;
        });

        setSkillsData(emptyData);
        setSkillValues(emptyValues);
        setIsLoading(false);
        return;
      }

      // Formatear datos reales de evaluaciones
      const formattedData: SkillData[] = skillCategories.map(category => {
        const skillData = data.find(d => d.skill_category === category.key);
        const value = skillData?.skill_level || 0;
        console.log(`Category ${category.key}: ${value} (from real assessment)`);
        return {
          skill: category.label,
          value: value,
          fullMark: 100 as const,
        };
      });

      const values: Record<string, number> = {};
      skillCategories.forEach(category => {
        const skillData = data.find(d => d.skill_category === category.key);
        values[category.key] = skillData?.skill_level || 0;
      });

      setSkillsData(formattedData);
      setSkillValues(values);
      
      console.log("Updated skillsData from real assessments:", formattedData);
      console.log("Updated skillValues from real assessments:", values);

      toast({
        title: "Datos sincronizados",
        description: "Datos actualizados desde evaluaciones completadas.",
      });
    } catch (error) {
      console.error("Error syncing skills data:", error);
      
      // En caso de error, establecer estado vacío
      const emptyData: SkillData[] = skillCategories.map(category => ({
        skill: category.label,
        value: 0,
        fullMark: 100 as const,
      }));
      
      const emptyValues: Record<string, number> = {};
      skillCategories.forEach(category => {
        emptyValues[category.key] = 0;
      });

      setSkillsData(emptyData);
      setSkillValues(emptyValues);
      setIsSampleData(false);

      toast({
        title: "Sin datos de evaluación",
        description: "No se encontraron resultados de evaluaciones completadas.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const generateSampleData = () => {
    console.log("Generating sample data");
    
    const sampleValues: Record<string, number> = {};
    skillCategories.forEach(category => {
      sampleValues[category.key] = Math.floor(Math.random() * 56) + 40; // Random between 40-95
    });

    console.log("Generated sample values:", sampleValues);

    const formattedData: SkillData[] = skillCategories.map(category => ({
      skill: category.label,
      value: sampleValues[category.key] || 0,
      fullMark: 100 as const,
    }));

    setSkillsData(formattedData);
    setSkillValues(sampleValues);
    setIsSampleData(true);

    toast({
      title: "Datos de ejemplo generados",
      description: "Valores temporales creados para demostración.",
    });
  };

  const clearAllData = () => {
    console.log("Clearing all data");
    
    const emptyData: SkillData[] = skillCategories.map(category => ({
      skill: category.label,
      value: 0,
      fullMark: 100 as const,
    }));
    
    const emptyValues: Record<string, number> = {};
    skillCategories.forEach(category => {
      emptyValues[category.key] = 0;
    });

    setSkillsData(emptyData);
    setSkillValues(emptyValues);
    setIsSampleData(false);

    toast({
      title: "Datos limpiados",
      description: "Visualización restablecida a estado vacío.",
    });
  };

  return {
    skillsData,
    skillValues,
    isLoading,
    isSampleData,
    generateSampleData,
    clearAllData,
    syncWithDatabase
  };
};
