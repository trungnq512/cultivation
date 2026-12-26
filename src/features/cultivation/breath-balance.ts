/**
 * Centralized Qi absorption balance and breath circulation diminishing-returns logic.
 * - Passive Qi absorption is reduced by 60% (0.40x) across cave abode, world map, offline, and secluded idle.
 * - Manual "Vận Khí Chu Thiên" halves efficiency at each consecutive click milestone:
 *   10 -> 50% | 50 -> 25% | 100 -> 12.5% | 150 -> 6.25% | 200 -> 3.125% | 500 -> 1.5625% | 1000 -> 0.78125% | 5000 -> 0%.
 * - Stopping clicks for BREATH_FATIGUE_RESET_MS resets the streak back to 0 (100% efficiency).
 */

export const QI_ABSORPTION_BALANCE_MULTIPLIER = 0.4;

export const BREATH_FATIGUE_RESET_MS = 10_000;

export const BREATH_DECAY_THRESHOLDS = [10, 50, 100, 150, 200, 500, 1000, 5000] as const;

export interface BreathEfficiencyResult {
  streak: number;
  multiplier: number;
  percentLabel: string;
  tierIndex: number;
  nextThreshold: number | null;
  isExhausted: boolean;
}

export function formatEfficiencyPercent(multiplier: number): string {
  const pct = multiplier * 100;
  if (pct <= 0) return '0%';
  if (pct >= 25) return `${Math.round(pct)}%`;
  if (pct >= 1) return `${Number(pct.toFixed(2))}%`;
  return `${pct.toFixed(2)}%`;
}

/**
 * Compute efficiency for the Nth consecutive click (1-indexed).
 * Passing 0 returns full 100% readiness before the first click.
 */
export function getBreathCirculationEfficiency(streak: number): BreathEfficiencyResult {
  const safeStreak = Math.max(0, Math.floor(streak));

  if (safeStreak <= 10) {
    return {
      streak: safeStreak,
      multiplier: 1,
      percentLabel: '100%',
      tierIndex: 0,
      nextThreshold: 10,
      isExhausted: false
    };
  }
  if (safeStreak <= 50) {
    return {
      streak: safeStreak,
      multiplier: 0.5,
      percentLabel: '50%',
      tierIndex: 1,
      nextThreshold: 50,
      isExhausted: false
    };
  }
  if (safeStreak <= 100) {
    return {
      streak: safeStreak,
      multiplier: 0.25,
      percentLabel: '25%',
      tierIndex: 2,
      nextThreshold: 100,
      isExhausted: false
    };
  }
  if (safeStreak <= 150) {
    return {
      streak: safeStreak,
      multiplier: 0.125,
      percentLabel: '12.5%',
      tierIndex: 3,
      nextThreshold: 150,
      isExhausted: false
    };
  }
  if (safeStreak <= 200) {
    return {
      streak: safeStreak,
      multiplier: 0.0625,
      percentLabel: '6.25%',
      tierIndex: 4,
      nextThreshold: 200,
      isExhausted: false
    };
  }
  if (safeStreak <= 500) {
    return {
      streak: safeStreak,
      multiplier: 0.03125,
      percentLabel: formatEfficiencyPercent(0.03125),
      tierIndex: 5,
      nextThreshold: 500,
      isExhausted: false
    };
  }
  if (safeStreak <= 1000) {
    return {
      streak: safeStreak,
      multiplier: 0.015625,
      percentLabel: formatEfficiencyPercent(0.015625),
      tierIndex: 6,
      nextThreshold: 1000,
      isExhausted: false
    };
  }
  if (safeStreak <= 5000) {
    return {
      streak: safeStreak,
      multiplier: 0.0078125,
      percentLabel: formatEfficiencyPercent(0.0078125),
      tierIndex: 7,
      nextThreshold: 5000,
      isExhausted: false
    };
  }

  return {
    streak: safeStreak,
    multiplier: 0,
    percentLabel: '0%',
    tierIndex: 8,
    nextThreshold: null,
    isExhausted: true
  };
}
