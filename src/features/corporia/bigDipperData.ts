import { CorporiaTrainingState } from '../../types/cultivation';

export interface BigDipperStarDef {
  index: number; // 0..6
  code: string;
  nameEn: string;
  nameVi: string;
  nameDe: string;
  astronomyLabel: string;
  nodeCount: number; // 4, 8, 16, 32, 64, 128, 256 (starts at 4 for quadruple star system)
  minRealmMajor: number; // Required Corporia majorIndex (0 = first realm, ..., 6 = seventh realm)
  baseNodeExp: number;
  nodeExpGrowth: number;
  breakthroughExpCost: number;
  nodeBonusVitality: number;
  nodeBonusPhysAtk: number;
  nodeBonusPhysDef: number;
  starBreakthroughVitality: number;
  starBreakthroughPhysAtk: number;
  starBreakthroughPhysDef: number;
  svgX: number; // 0..100 viewBox X (classic ladle silhouette)
  svgY: number; // 0..60 viewBox Y
}

export const BIG_DIPPER_STARS: BigDipperStarDef[] = [
  {
    index: 0,
    code: 'alpha',
    nameEn: 'Dubhe',
    nameVi: 'Thiên Xu',
    nameDe: 'Dubhe',
    astronomyLabel: 'Alpha UMa · Quadruple Star',
    nodeCount: 4,
    minRealmMajor: 0,
    baseNodeExp: 350,
    nodeExpGrowth: 1.38,
    breakthroughExpCost: 2200,
    nodeBonusVitality: 90,
    nodeBonusPhysAtk: 14,
    nodeBonusPhysDef: 16,
    starBreakthroughVitality: 500,
    starBreakthroughPhysAtk: 75,
    starBreakthroughPhysDef: 85,
    svgX: 16,
    svgY: 16
  },
  {
    index: 1,
    code: 'beta',
    nameEn: 'Merak',
    nameVi: 'Thiên Toàn',
    nameDe: 'Merak',
    astronomyLabel: 'Beta UMa',
    nodeCount: 8,
    minRealmMajor: 1,
    baseNodeExp: 1100,
    nodeExpGrowth: 1.24,
    breakthroughExpCost: 9500,
    nodeBonusVitality: 140,
    nodeBonusPhysAtk: 22,
    nodeBonusPhysDef: 24,
    starBreakthroughVitality: 1200,
    starBreakthroughPhysAtk: 180,
    starBreakthroughPhysDef: 200,
    svgX: 18,
    svgY: 38
  },
  {
    index: 2,
    code: 'gamma',
    nameEn: 'Phecda',
    nameVi: 'Thiên Cơ',
    nameDe: 'Phecda',
    astronomyLabel: 'Gamma UMa',
    nodeCount: 16,
    minRealmMajor: 2,
    baseNodeExp: 3200,
    nodeExpGrowth: 1.15,
    breakthroughExpCost: 42000,
    nodeBonusVitality: 220,
    nodeBonusPhysAtk: 34,
    nodeBonusPhysDef: 38,
    starBreakthroughVitality: 3200,
    starBreakthroughPhysAtk: 450,
    starBreakthroughPhysDef: 480,
    svgX: 39,
    svgY: 42
  },
  {
    index: 3,
    code: 'delta',
    nameEn: 'Megrez',
    nameVi: 'Thiên Quyền',
    nameDe: 'Megrez',
    astronomyLabel: 'Delta UMa',
    nodeCount: 32,
    minRealmMajor: 3,
    baseNodeExp: 9000,
    nodeExpGrowth: 1.09,
    breakthroughExpCost: 165000,
    nodeBonusVitality: 360,
    nodeBonusPhysAtk: 56,
    nodeBonusPhysDef: 60,
    starBreakthroughVitality: 8500,
    starBreakthroughPhysAtk: 1200,
    starBreakthroughPhysDef: 1250,
    svgX: 43,
    svgY: 22
  },
  {
    index: 4,
    code: 'epsilon',
    nameEn: 'Alioth',
    nameVi: 'Ngọc Hoành',
    nameDe: 'Alioth',
    astronomyLabel: 'Epsilon UMa',
    nodeCount: 64,
    minRealmMajor: 4,
    baseNodeExp: 24000,
    nodeExpGrowth: 1.055,
    breakthroughExpCost: 620000,
    nodeBonusVitality: 600,
    nodeBonusPhysAtk: 92,
    nodeBonusPhysDef: 98,
    starBreakthroughVitality: 24000,
    starBreakthroughPhysAtk: 3400,
    starBreakthroughPhysDef: 3600,
    svgX: 59,
    svgY: 20
  },
  {
    index: 5,
    code: 'zeta',
    nameEn: 'Mizar',
    nameVi: 'Khai Dương',
    nameDe: 'Mizar',
    astronomyLabel: 'Zeta UMa',
    nodeCount: 128,
    minRealmMajor: 5,
    baseNodeExp: 65000,
    nodeExpGrowth: 1.032,
    breakthroughExpCost: 2400000,
    nodeBonusVitality: 1050,
    nodeBonusPhysAtk: 160,
    nodeBonusPhysDef: 170,
    starBreakthroughVitality: 68000,
    starBreakthroughPhysAtk: 9800,
    starBreakthroughPhysDef: 10400,
    svgX: 74,
    svgY: 16
  },
  {
    index: 6,
    code: 'eta',
    nameEn: 'Alkaid',
    nameVi: 'Dao Quang',
    nameDe: 'Alkaid',
    astronomyLabel: 'Eta UMa',
    nodeCount: 256,
    minRealmMajor: 6,
    baseNodeExp: 175000,
    nodeExpGrowth: 1.02,
    breakthroughExpCost: 9600000,
    nodeBonusVitality: 1850,
    nodeBonusPhysAtk: 280,
    nodeBonusPhysDef: 300,
    starBreakthroughVitality: 195000,
    starBreakthroughPhysAtk: 28500,
    starBreakthroughPhysDef: 30000,
    svgX: 89,
    svgY: 26
  }
];

export const TOTAL_BIG_DIPPER_NODES = BIG_DIPPER_STARS.reduce((sum, s) => sum + s.nodeCount, 0); // 508

export function getDipperNodeExpCost(starIndex: number, nodeIndex: number): number {
  const star = BIG_DIPPER_STARS[starIndex];
  if (!star) return 0;
  return Math.round(star.baseNodeExp * Math.pow(star.nodeExpGrowth, Math.max(0, nodeIndex)));
}

export function getBigDipperUnlockedCounts(training?: CorporiaTrainingState): number[] {
  const raw = Array.isArray(training?.dipperUnlockedCounts) ? training!.dipperUnlockedCounts : [];
  return BIG_DIPPER_STARS.map((star, idx) => {
    const val = typeof raw[idx] === 'number' && Number.isFinite(raw[idx]) ? Math.floor(raw[idx]) : 0;
    return Math.max(0, Math.min(star.nodeCount, val));
  });
}

export function getBigDipperMasteredStars(training?: CorporiaTrainingState): number[] {
  if (!Array.isArray(training?.dipperMasteredStars)) return [];
  const valid = new Set<number>();
  for (const s of training!.dipperMasteredStars) {
    if (typeof s === 'number' && s >= 0 && s < BIG_DIPPER_STARS.length) {
      valid.add(Math.floor(s));
    }
  }
  return Array.from(valid).sort((a, b) => a - b);
}

export function getActiveDipperStarIndex(training?: CorporiaTrainingState): number {
  const mastered = new Set(getBigDipperMasteredStars(training));
  for (let i = 0; i < BIG_DIPPER_STARS.length; i++) {
    if (!mastered.has(i)) return i;
  }
  return BIG_DIPPER_STARS.length - 1;
}

export function calculateTotalDipperBonuses(training?: CorporiaTrainingState): {
  vitality: number;
  physAtk: number;
  physDef: number;
  totalNodesUnlocked: number;
  starsMastered: number;
} {
  const counts = getBigDipperUnlockedCounts(training);
  const mastered = new Set(getBigDipperMasteredStars(training));
  let vitality = 0;
  let physAtk = 0;
  let physDef = 0;
  let totalNodesUnlocked = 0;

  BIG_DIPPER_STARS.forEach((star, idx) => {
    const unlocked = counts[idx] || 0;
    totalNodesUnlocked += unlocked;
    vitality += unlocked * star.nodeBonusVitality;
    physAtk += unlocked * star.nodeBonusPhysAtk;
    physDef += unlocked * star.nodeBonusPhysDef;
    if (mastered.has(idx)) {
      vitality += star.starBreakthroughVitality;
      physAtk += star.starBreakthroughPhysAtk;
      physDef += star.starBreakthroughPhysDef;
    }
  });

  return {
    vitality,
    physAtk,
    physDef,
    totalNodesUnlocked,
    starsMastered: mastered.size
  };
}
