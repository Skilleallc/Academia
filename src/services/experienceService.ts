import { supabase } from "@/integrations/supabase/client";
import { LevelSystem } from "./levelSystem";
import { XPCalculator, XPMultipliers, NodeType } from "./xpCalculator";

export interface AwardXPResult {
  success: boolean;
  xpGained: number;
  oldLevel: number;
  newLevel: number;
  leveledUp: boolean;
  breakdown: string[];
}

export class ExperienceService {
  static async awardXP(
    userId: string,
    nodeId: string,
    nodeType: NodeType,
    isFirstCompletion: boolean,
    isPerfectScore: boolean,
    hasSpeedBonus: boolean,
    _multipliers: XPMultipliers,
  ): Promise<AwardXPResult> {
    // Snapshot previous total to detect level-up after the server-side award.
    const { data: before } = await supabase
      .from("user_experience")
      .select("total_xp_earned")
      .eq("user_id", userId)
      .maybeSingle();
    const previousTotal = before?.total_xp_earned ?? 0;
    const oldLvl = LevelSystem.calculateLevelFromTotalXP(previousTotal);

    // XP calculation runs server-side via SECURITY DEFINER RPC. Streak, trait
    // and prestige multipliers are derived on the server and cannot be tampered
    // with by the client.
    const { data, error } = await supabase.rpc("award_xp", {
      _node_id: nodeId,
      _node_type: nodeType,
      _is_first_completion: isFirstCompletion,
      _is_perfect_score: isPerfectScore,
      _has_speed_bonus: hasSpeedBonus,
    });

    if (error || !data) {
      console.error("awardXP rpc error", error);
      return { success: false, xpGained: 0, oldLevel: oldLvl.level, newLevel: oldLvl.level, leveledUp: false, breakdown: [] };
    }

    const result = data as {
      success: boolean;
      xp_gained: number;
      new_level: number;
      breakdown: string[];
    };

    return {
      success: result.success,
      xpGained: result.xp_gained,
      oldLevel: oldLvl.level,
      newLevel: result.new_level,
      leveledUp: result.new_level > oldLvl.level,
      breakdown: result.breakdown ?? [],
    };
  }

  static async unlockTrait(_userId: string, _traitId: string, bossNodeId: string): Promise<boolean> {
    // Trait unlocking is gated server-side: the RPC validates that the boss is
    // actually completed before granting the trait. The trait_id is also
    // resolved server-side from the boss node, so the client cannot grant
    // itself an arbitrary trait.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase.rpc as any)("unlock_trait", { _boss_id: bossNodeId });
    if (error) {
      console.error("unlockTrait error", error);
      return false;
    }
    return true;
  }

  static async getTraitForBoss(bossId: string) {
    const { data } = await supabase
      .from("traits")
      .select("*")
      .eq("unlocked_by_boss", bossId)
      .maybeSingle();
    return data;
  }

  static async getUserTraits(userId: string) {
    const { data, error } = await supabase
      .from("user_traits")
      .select(`*, trait:traits(*)`)
      .eq("user_id", userId);
    if (error) {
      console.error("getUserTraits error", error);
      return [];
    }
    return data ?? [];
  }

  static calculateTraitMultipliers(
    userTraits: Array<{ trait: { effect_type: string; effect_value: number; effect_scope: string | null } | null }>,
    nodePathType: string,
    isPerfectScore: boolean,
  ): number[] {
    const out: number[] = [];
    for (const ut of userTraits) {
      const t = ut.trait;
      if (!t || t.effect_type !== "xp_multiplier") continue;
      if (
        t.effect_scope === "global" ||
        t.effect_scope === nodePathType ||
        (t.effect_scope === "perfect_score_bonus" && isPerfectScore)
      ) {
        out.push(Number(t.effect_value));
      }
    }
    return out;
  }

  static async initializeUserExperience(_userId: string): Promise<boolean> {
    // user_experience row is created automatically by the handle_new_user trigger.
    // Direct client inserts are no longer permitted; this is a no-op for backward compatibility.
    return true;
  }

}
