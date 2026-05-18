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
    multipliers: XPMultipliers,
  ): Promise<AwardXPResult> {
    const calc = XPCalculator.calculateXP(
      nodeType, isFirstCompletion, isPerfectScore, hasSpeedBonus, multipliers,
    );

    // Ensure user_experience row exists (idempotent)
    const { data: current } = await supabase
      .from("user_experience")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();

    let baseRow = current;
    if (!baseRow) {
      const { data: inserted } = await supabase
        .from("user_experience")
        .insert({ user_id: userId })
        .select()
        .single();
      baseRow = inserted;
    }
    if (!baseRow) {
      return { success: false, xpGained: 0, oldLevel: 0, newLevel: 0, leveledUp: false, breakdown: [] };
    }

    const oldTotal = baseRow.total_xp_earned ?? 0;
    const newTotal = oldTotal + calc.finalXP;
    const oldLvl = LevelSystem.calculateLevelFromTotalXP(oldTotal);
    const newLvl = LevelSystem.calculateLevelFromTotalXP(newTotal);

    const { error: updErr } = await supabase
      .from("user_experience")
      .update({
        current_level: newLvl.level,
        current_xp: newLvl.currentXP,
        total_xp_earned: newTotal,
      })
      .eq("user_id", userId);

    if (updErr) {
      console.error("awardXP update error", updErr);
      return { success: false, xpGained: 0, oldLevel: oldLvl.level, newLevel: oldLvl.level, leveledUp: false, breakdown: [] };
    }

    const bonusSum = Object.values(calc.bonuses).reduce<number>((s, v) => s + (v ?? 0), 0);
    const multProduct = Object.values(calc.multipliers).reduce<number>((p, v) => p * (v ?? 1), 1);

    await supabase.from("xp_transactions").insert({
      user_id: userId,
      node_id: nodeId,
      base_xp: calc.baseXP,
      bonus_xp: bonusSum,
      multiplier: Number(multProduct.toFixed(2)),
      final_xp: calc.finalXP,
      source: nodeType === "boss" ? "boss_victory" : "node_completion",
      metadata: {
        breakdown: calc.breakdown,
        bonuses: calc.bonuses,
        multipliers: calc.multipliers,
      },
    });

    return {
      success: true,
      xpGained: calc.finalXP,
      oldLevel: oldLvl.level,
      newLevel: newLvl.level,
      leveledUp: newLvl.level > oldLvl.level,
      breakdown: calc.breakdown,
    };
  }

  static async unlockTrait(userId: string, traitId: string, bossNodeId: string): Promise<boolean> {
    const { error } = await supabase.from("user_traits").insert({
      user_id: userId,
      trait_id: traitId,
      source_boss_node: bossNodeId,
    });
    if (error && !error.message?.includes("duplicate")) {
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

  static async initializeUserExperience(userId: string): Promise<boolean> {
    const { error } = await supabase
      .from("user_experience")
      .insert({ user_id: userId });
    if (error && !error.message?.includes("duplicate")) {
      console.error("initializeUserExperience error", error);
      return false;
    }
    return true;
  }
}
