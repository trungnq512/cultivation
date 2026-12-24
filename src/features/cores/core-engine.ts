import { CoreType, CultivationCoresState, SingleCoreState } from './types';

function makeCore(
  type: CoreType,
  vietnameseName: string,
  englishName: string,
  description: string,
  color: string,
  isPrimary: boolean
): SingleCoreState {
  return {
    type,
    vietnameseName,
    englishName,
    description,
    role: isPrimary ? 'PRIMARY' : 'SECONDARY',
    state: isPrimary ? 'ACTIVE' : 'LOCKED',
    majorIndex: isPrimary ? 0 : -1,
    subLevel: isPrimary ? 1 : 0,
    masteryPercent: isPrimary ? 35 : 0,
    investmentPercent: isPrimary ? 100 : 0,
    color
  };
}

export function getInitialCoresState(primaryCore: CoreType = 'PHAP_TU'): CultivationCoresState {
  return {
    primaryCoreType: primaryCore,
    cores: {
      PHAP_TU: makeCore('PHAP_TU', 'Pháp Tu', 'Magicka Core', 'Ngộ thiên địa linh khí, thi triển thần thông pháp thuật.', 'cyan', primaryCore === 'PHAP_TU'),
      THE_TU: makeCore('THE_TU', 'Thể Tu', 'Corporia Core', 'Rèn luyện nhục thân kim cang bất hoại, phá vỡ giới hạn.', 'amber', primaryCore === 'THE_TU'),
      KHI_TU: makeCore('KHI_TU', 'Khí / Kiếm Tu', 'Sword & Qi Core', 'Ngự kiếm quy tông, lấy sắc bén xuyên thấu vạn pháp.', 'rose', primaryCore === 'KHI_TU'),
      HON_TU: makeCore('HON_TU', 'Hồn Tu', 'Soul Core', 'Tu luyện thần thức linh hồn, áp chế ý niệm đối thủ.', 'purple', primaryCore === 'HON_TU')
    },
    overallEfficiencyPercent: 100,
    activeSynergies: ['Đạo Cơ Thuần Khiết: Tụ khí ổn định (+10%).'],
    activeConflicts: [],
    foundationCapacity: 100,
    currentBurden: 25,
    foundationPressurePercent: 25,
    coreSynchronizationPercent: 100
  };
}

export function calculateFocusEfficiency(activeCount: number = 1, vitalityBonus: number = 0): number {
  const base = activeCount <= 1 ? 100 : activeCount === 2 ? 90 : activeCount === 3 ? 78 : 65;
  return Math.min(120, Math.round(base + vitalityBonus * 0.2));
}

export function calculateFoundationCapacity(cultivator?: { magicka?: { majorIndex?: number }; corporia?: { majorIndex?: number } }): number {
  const m = Math.max(0, cultivator?.magicka?.majorIndex ?? 0);
  const c = Math.max(0, cultivator?.corporia?.majorIndex ?? 0);
  return 100 + (m + c) * 30;
}

export function calculateCultivationBurden(state?: CultivationCoresState): number {
  if (!state?.cores) return 0;
  const active = Object.values(state.cores).filter(c => c.state === 'ACTIVE').length;
  return active * 25;
}

export function calculateCoreSynchronization(state?: CultivationCoresState): number {
  if (!state?.cores) return 100;
  const active = Object.values(state.cores).filter(c => c.state === 'ACTIVE').length;
  return active <= 1 ? 100 : Math.max(55, 100 - (active - 1) * 12);
}

export function detectCoreSynergiesAndConflicts(state?: CultivationCoresState): { synergies: string[]; conflicts: string[] } {
  const synergies: string[] = [];
  const conflicts: string[] = [];
  if (!state?.cores) return { synergies, conflicts };

  const active = Object.values(state.cores).filter(c => c.state === 'ACTIVE').map(c => c.type);
  if (active.includes('PHAP_TU') && active.includes('HON_TU')) {
    synergies.push('Pháp Hồn Tương Thông: +15% Pháp Công & Thần Thức.');
  }
  if (active.includes('THE_TU') && active.includes('KHI_TU')) {
    synergies.push('Kiếm Thể Hợp Nhất: +15% Thể Công & Chí Mạng.');
  }
  if (active.length >= 3) {
    conflicts.push('Đa Tu Phân Tâm: Tốc độ đột phá giảm nhẹ do phân tán linh khí.');
  }
  return { synergies, conflicts };
}

export function checkCoreActivationRequirements(_cultivator?: unknown, type?: CoreType): { spiritStoneCost: number; daoPointCost: number } {
  if (type === 'PHAP_TU' || type === 'THE_TU') return { spiritStoneCost: 150, daoPointCost: 40 };
  return { spiritStoneCost: 250, daoPointCost: 60 };
}
