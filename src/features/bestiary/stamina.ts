import { CultivatorState } from '../../types/cultivation';

export const STAMINA_COST_PER_RUN = 5;
export const STAMINA_RECOVERY_AMOUNT = 5;
export const STAMINA_RECOVERY_INTERVAL_MS = 60 * 60 * 1000; // 1 real-time hour

/**
 * Total realm stage across all 4 cultivation cores.
 * Each core counts as (majorIndex + 1), so first realm = 1.
 * Example: 4 cores at first realm = 4; 3 at first + 1 at second = 5.
 */
export function getCultivatorRealmStageSum(cultivator: CultivatorState): number {
  const phapMajor = Math.max(
    0,
    cultivator.cores?.cores?.PHAP_TU?.majorIndex ?? cultivator.magicka?.majorIndex ?? 0
  );
  const theMajor = Math.max(
    0,
    cultivator.cores?.cores?.THE_TU?.majorIndex ?? cultivator.corporia?.majorIndex ?? 0
  );
  const khiMajor = Math.max(0, cultivator.cores?.cores?.KHI_TU?.majorIndex ?? 0);
  const honMajor = Math.max(0, cultivator.cores?.cores?.HON_TU?.majorIndex ?? 0);

  return (phapMajor + 1) + (theMajor + 1) + (khiMajor + 1) + (honMajor + 1);
}

/**
 * Max Stamina = 100 × sum of realm stages across all 4 cores.
 */
export function getCultivatorMaxStamina(cultivator: CultivatorState): number {
  return getCultivatorRealmStageSum(cultivator) * 100;
}

export interface ResolvedStaminaState {
  current: number;
  max: number;
  updatedAt: number;
  nextRecoveryMs: number;
}

/**
 * Computes current stamina after applying real-time recovery (+5 every 1 hour).
 */
export function resolveCurrentStamina(
  cultivator: CultivatorState,
  now: number = Date.now()
): ResolvedStaminaState {
  const max = getCultivatorMaxStamina(cultivator);
  const hasStored = typeof cultivator.stamina === 'number' && Number.isFinite(cultivator.stamina);
  const stored = hasStored ? Math.min(max, Math.max(0, Math.floor(cultivator.stamina as number))) : max;
  const updatedAt =
    typeof cultivator.staminaUpdatedAt === 'number' &&
    Number.isFinite(cultivator.staminaUpdatedAt) &&
    cultivator.staminaUpdatedAt > 0
      ? cultivator.staminaUpdatedAt
      : now;

  if (stored >= max) {
    return {
      current: max,
      max,
      updatedAt: now,
      nextRecoveryMs: 0
    };
  }

  const elapsed = Math.max(0, now - updatedAt);
  const recoveredTicks = Math.floor(elapsed / STAMINA_RECOVERY_INTERVAL_MS);
  const nextCurrent = Math.min(max, stored + recoveredTicks * STAMINA_RECOVERY_AMOUNT);

  if (nextCurrent >= max) {
    return {
      current: max,
      max,
      updatedAt: now,
      nextRecoveryMs: 0
    };
  }

  const nextUpdatedAt = updatedAt + recoveredTicks * STAMINA_RECOVERY_INTERVAL_MS;
  const nextRecoveryMs = Math.max(0, STAMINA_RECOVERY_INTERVAL_MS - (now - nextUpdatedAt));

  return {
    current: nextCurrent,
    max,
    updatedAt: nextUpdatedAt,
    nextRecoveryMs
  };
}

export interface ConsumeStaminaResult {
  ok: boolean;
  stamina: number;
  max: number;
  staminaUpdatedAt: number;
  nextRecoveryMs: number;
}

/**
 * Attempts to burn 5 stamina for starting an Outer Realm run.
 * Preserves partial recovery progress if stamina was already below max.
 */
export function consumeStaminaForRun(
  cultivator: CultivatorState,
  now: number = Date.now()
): ConsumeStaminaResult {
  const resolved = resolveCurrentStamina(cultivator, now);
  if (resolved.current < STAMINA_COST_PER_RUN) {
    return {
      ok: false,
      stamina: resolved.current,
      max: resolved.max,
      staminaUpdatedAt: resolved.updatedAt,
      nextRecoveryMs: resolved.nextRecoveryMs
    };
  }

  const wasFull = resolved.current >= resolved.max;
  const nextStamina = resolved.current - STAMINA_COST_PER_RUN;
  const nextUpdatedAt = wasFull ? now : resolved.updatedAt;
  const nextRecoveryMs = Math.max(0, STAMINA_RECOVERY_INTERVAL_MS - (now - nextUpdatedAt));

  return {
    ok: true,
    stamina: nextStamina,
    max: resolved.max,
    staminaUpdatedAt: nextUpdatedAt,
    nextRecoveryMs
  };
}

export function formatRecoveryCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
