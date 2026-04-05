
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { SkillData } from "../types/skillTypes";
import { skillCategories } from "../constants/skillCategories";
import { DIMENSION_META } from "@/data/careerTreeData";
import { recalculateAllDimensions } from "@/services/dimensionScoreService";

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
    setIsLoading(true);
    setIsSampleData(false);

    try {
      const { data: profile, error } = await supabase
        .from("profiles")
        .select("dim_market_readiness, dim_global_fluency, dim_self_knowledge, dim_execution_capital, dim_specialization_depth, dim_technical_capital, dim_consistency, dim_resilience, dim_ownership")
        .eq("id", user.id)
        .single();

      if (error) throw error;

      const values: Record<string, number> = {};
      const formatted: SkillData[] = skillCategories.map((cat) => {
        const val = Math.round((profile as Record<string, number>)?.[cat.key] ?? 0);
        values[cat.key] = val;
        return { skill: cat.label, value: val, fullMark: 100 as const };
      });

      setSkillsData(formatted);
      setSkillValues(values);

      toast({ title: "Datos sincronizados", description: "Dimensiones actualizadas desde tu perfil." });
    } catch {
      const emptyData = skillCategories.map((c) => ({ skill: c.label, value: 0, fullMark: 100 as const }));
      const emptyValues: Record<string, number> = {};
      skillCategories.forEach((c) => { emptyValues[c.key] = 0; });
      setSkillsData(emptyData);
      setSkillValues(emptyValues);
    } finally {
      setIsLoading(false);
    }
  };

  const generateSampleData = () => {
    const sampleValues: Record<string, number> = {};
    DIMENSION_META.forEach((m) => {
      sampleValues[m.key] = Math.floor(Math.random() * 56) + 30;
    });
    // Ensure behavioral floors
    sampleValues.dim_consistency = Math.max(10, sampleValues.dim_consistency);
    sampleValues.dim_resilience = Math.max(10, sampleValues.dim_resilience);
    sampleValues.dim_ownership = Math.max(20, sampleValues.dim_ownership);

    const formatted = skillCategories.map((c) => ({
      skill: c.label,
      value: sampleValues[c.key] || 0,
      fullMark: 100 as const,
    }));

    setSkillsData(formatted);
    setSkillValues(sampleValues);
    setIsSampleData(true);
    toast({ title: "Datos de ejemplo generados", description: "Valores temporales para demostración." });
  };

  const clearAllData = () => {
    const values: Record<string, number> = {};
    DIMENSION_META.forEach((m) => {
      values[m.key] = m.layer === "behavioral" ? m.defaultValue : 0;
    });

    const formatted = skillCategories.map((c) => ({
      skill: c.label,
      value: values[c.key] || 0,
      fullMark: 100 as const,
    }));

    setSkillsData(formatted);
    setSkillValues(values);
    setIsSampleData(false);
    toast({ title: "Datos limpiados", description: "Desempeño → 0, Comportamiento → valores base." });
  };

  return {
    skillsData,
    skillValues,
    isLoading,
    isSampleData,
    generateSampleData,
    clearAllData,
    syncWithDatabase,
  };
};
