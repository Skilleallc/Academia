// Level curve: each level costs 100 * 1.15^(n-1) XP
export class LevelSystem {
  private static BASE_XP = 100;
  private static GROWTH_RATE = 1.15;

  static calculateXPForLevel(level: number): number {
    if (level <= 0) return 0;
    return Math.floor(this.BASE_XP * Math.pow(this.GROWTH_RATE, level - 1));
  }

  static calculateTotalXPForLevel(level: number): number {
    let total = 0;
    for (let i = 1; i <= level; i++) total += this.calculateXPForLevel(i);
    return total;
  }

  static calculateLevelFromTotalXP(totalXP: number): {
    level: number;
    currentXP: number;
    xpToNextLevel: number;
  } {
    let level = 0;
    let accumulated = 0;
    // safety cap to avoid infinite loops
    while (level < 999) {
      const need = this.calculateXPForLevel(level + 1);
      if (accumulated + need > totalXP) break;
      accumulated += need;
      level++;
    }
    return {
      level,
      currentXP: Math.max(0, totalXP - accumulated),
      xpToNextLevel: this.calculateXPForLevel(level + 1),
    };
  }

  static calculateSkillPoints(level: number): number {
    return 1 + Math.floor(level / 5);
  }

  static checkLevelGate(level: number, gate: keyof typeof LEVEL_GATES): boolean {
    return level >= LEVEL_GATES[gate];
  }
}

export const LEVEL_GATES = {
  PHASE_1_ACCESS: 0,
  PHASE_1_BOSS_MIN: 5,
  PHASE_2_ACCESS: 12,
  CLASS_SELECTION: 15,
  PHASE_2_BOSS_MIN: 20,
  PHASE_3_ACCESS: 30,
  GUILD_FEATURES: 35,
  PRESTIGE_AVAILABLE: 50,
} as const;
