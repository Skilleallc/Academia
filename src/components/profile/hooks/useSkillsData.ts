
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
      fetchSkillsData();
    }
  }, [user]);

  const fetchSkillsData = async () => {
    if (!user) return;

    console.log("Fetching skills data for user:", user.id);
    setIsLoading(true);
    setIsSampleData(false); // Reset sample data flag when fetching real data
    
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

      // Set skill values for display - Reset to empty object first, then populate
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
      
      // Reset to empty state on error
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
    } finally {
      setIsLoading(false);
    }
  };

  const generateSampleData = () => {
    console.log("Generating temporary sample data");
    
    // Generate random values between 40 and 95 for each skill
    const sampleValues: Record<string, number> = {};
    skillCategories.forEach(category => {
      sampleValues[category.key] = Math.floor(Math.random() * 56) + 40; // Random between 40-95
    });

    console.log("Generated sample values:", sampleValues);

    // Create formatted data for the chart
    const formattedData: SkillData[] = skillCategories.map(category => ({
      skill: category.label,
      value: sampleValues[category.key] || 0,
      fullMark: 100 as const,
    }));

    // Update state with sample data
    setSkillsData(formattedData);
    setSkillValues(sampleValues);
    setIsSampleData(true);

    toast({
      title: "Datos de ejemplo generados",
      description: "Valores temporales creados para demostración. Se perderán al refrescar la página.",
    });
  };

  const clearSampleData = () => {
    console.log("Clearing sample data, returning to real data");
    setIsSampleData(false);
    fetchSkillsData();
    toast({
      title: "Datos de ejemplo eliminados",
      description: "Mostrando datos reales de las evaluaciones.",
    });
  };

  return {
    skillsData,
    skillValues,
    isLoading,
    isSampleData,
    generateSampleData,
    clearSampleData,
    fetchSkillsData
  };
};
