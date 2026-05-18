import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { LevelSystem } from "@/services/levelSystem";

export const useUserExperience = (userId: string | undefined | null) => {
  return useQuery({
    queryKey: ["user-experience", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_experience")
        .select("*")
        .eq("user_id", userId!)
        .maybeSingle();
      if (error) throw error;

      const total = data?.total_xp_earned ?? 0;
      const lvl = LevelSystem.calculateLevelFromTotalXP(total);
      const progressPercentage = lvl.xpToNextLevel > 0
        ? (lvl.currentXP / lvl.xpToNextLevel) * 100
        : 0;

      return {
        current_level: data?.current_level ?? lvl.level,
        current_xp: data?.current_xp ?? lvl.currentXP,
        total_xp_earned: total,
        prestige_level: data?.prestige_level ?? 0,
        level: lvl.level,
        currentXP: lvl.currentXP,
        xpToNextLevel: lvl.xpToNextLevel,
        progressPercentage,
      };
    },
  });
};
