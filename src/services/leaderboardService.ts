import { supabase } from "@/integrations/supabase/client";

export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  currentLevel: number;
  weeklyXp: number;
}

export const getWeeklyLeaderboard = async (): Promise<LeaderboardEntry[]> => {
  const { data, error } = await supabase.rpc("get_weekly_leaderboard");
  if (error || !data) {
    console.error("leaderboard error", error);
    return [];
  }
  return (data as Array<{ user_id: string; display_name: string; current_level: number; weekly_xp: number }>).map((r) => ({
    userId: r.user_id,
    displayName: r.display_name,
    currentLevel: r.current_level,
    weeklyXp: Number(r.weekly_xp) || 0,
  }));
};
