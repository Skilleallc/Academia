export type NodeType = "regular" | "boss" | "side_quest" | "challenge";

export interface XPReward {
  base: number;
  firstCompletion: number;
  perfectScore: number;
  speedBonus: number;
}

export interface XPMultipliers {
  streakBonus: number;       // additive: 0.2 → x1.2
  traitBonuses: number[];    // multiplicative list: [1.15, 1.25]
  synergyBonus: number;      // additive
  prestigeBonus: number;     // additive
}

export interface XPCalculationResult {
  baseXP: number;
  bonuses: {
    firstCompletion?: number;
    perfectScore?: number;
    speedBonus?: number;
  };
  multipliers: {
    streak?: number;
    traits?: number;
    synergy?: number;
    prestige?: number;
  };
  finalXP: number;
  breakdown: string[];
}

export class XPCalculator {
  private static XP_REWARDS: Record<NodeType, XPReward> = {
    regular:    { base: 50,  firstCompletion: 25,  perfectScore: 15, speedBonus: 10 },
    boss:       { base: 200, firstCompletion: 100, perfectScore: 50, speedBonus: 0 },
    side_quest: { base: 75,  firstCompletion: 40,  perfectScore: 20, speedBonus: 15 },
    challenge:  { base: 100, firstCompletion: 50,  perfectScore: 30, speedBonus: 20 },
  };

  static getRewardForNodeType(nodeType: NodeType): XPReward {
    return this.XP_REWARDS[nodeType];
  }

  static calculateXP(
    nodeType: NodeType,
    isFirstCompletion: boolean,
    isPerfectScore: boolean,
    hasSpeedBonus: boolean,
    multipliers: XPMultipliers,
  ): XPCalculationResult {
    const reward = this.XP_REWARDS[nodeType];
    let subtotal = reward.base;
    const breakdown: string[] = [`Base: ${reward.base} XP`];
    const bonuses: XPCalculationResult["bonuses"] = {};
    const mDetails: XPCalculationResult["multipliers"] = {};

    if (isFirstCompletion) {
      bonuses.firstCompletion = reward.firstCompletion;
      subtotal += reward.firstCompletion;
      breakdown.push(`Primera vez: +${reward.firstCompletion} XP`);
    }
    if (isPerfectScore && reward.perfectScore > 0) {
      bonuses.perfectScore = reward.perfectScore;
      subtotal += reward.perfectScore;
      breakdown.push(`Puntuación perfecta: +${reward.perfectScore} XP`);
    }
    if (hasSpeedBonus && reward.speedBonus > 0) {
      bonuses.speedBonus = reward.speedBonus;
      subtotal += reward.speedBonus;
      breakdown.push(`Bonus velocidad: +${reward.speedBonus} XP`);
    }

    let totalMult = 1.0;
    if (multipliers.streakBonus > 0) {
      const m = 1 + multipliers.streakBonus;
      totalMult *= m; mDetails.streak = m;
      breakdown.push(`Racha x${m.toFixed(2)}`);
    }
    if (multipliers.traitBonuses.length > 0) {
      const m = multipliers.traitBonuses.reduce((acc, v) => acc * v, 1);
      totalMult *= m; mDetails.traits = m;
      breakdown.push(`Traits x${m.toFixed(2)}`);
    }
    if (multipliers.synergyBonus > 0) {
      const m = 1 + multipliers.synergyBonus;
      totalMult *= m; mDetails.synergy = m;
      breakdown.push(`Sinergia x${m.toFixed(2)}`);
    }
    if (multipliers.prestigeBonus > 0) {
      const m = 1 + multipliers.prestigeBonus;
      totalMult *= m; mDetails.prestige = m;
      breakdown.push(`Prestigio x${m.toFixed(2)}`);
    }

    const finalXP = Math.floor(subtotal * totalMult);
    breakdown.push(`Total: ${finalXP} XP`);

    return { baseXP: reward.base, bonuses, multipliers: mDetails, finalXP, breakdown };
  }
}
