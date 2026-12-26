import {
  AppLanguage,
  InventoryItem,
  ItemQuality,
  Technique,
  TechniqueArtKind,
  TechniqueGrade,
  TechniqueMasteryStage,
  TechniqueSubRank
} from '../../types/cultivation';
import { CoreType } from '../cores/types';
import { CatalogDropEntry } from '../bestiary/beastCatalogData';

export const TECHNIQUE_GRADES: TechniqueGrade[] = [
  'MORTAL',
  'YELLOW',
  'MYSTERIOUS',
  'SPIRIT',
  'EARTH',
  'HEAVEN',
  'KING_EMPEROR',
  'SAINT_GOD',
  'IMMORTAL_CHAOS'
];

export const TECHNIQUE_SUB_RANKS: TechniqueSubRank[] = ['LOW', 'MID', 'HIGH', 'PEAK'];

export const MASTERY_STAGES: TechniqueMasteryStage[] = [
  'BEGINNER',
  'MINOR',
  'MAJOR',
  'PERFECTION',
  'TRANSCENDENT'
];

export const GRADE_META: Record<
  TechniqueGrade,
  {
    order: number;
    vi: string;
    en: string;
    de: string;
    multiplier: number;
    colorClass: string;
    quality: ItemQuality;
  }
> = {
  MORTAL: { order: 1, vi: 'Phàm Phẩm', en: 'Mortal Tier', de: 'Sterbliche Stufe', multiplier: 1.0, colorClass: 'text-slate-300 border-slate-600 bg-slate-800/70', quality: 'COMMON' },
  YELLOW: { order: 2, vi: 'Hoàng Phẩm', en: 'Yellow Tier', de: 'Gelbe Stufe', multiplier: 1.25, colorClass: 'text-amber-200 border-amber-600/50 bg-amber-900/25', quality: 'UNCOMMON' },
  MYSTERIOUS: { order: 3, vi: 'Huyền Phẩm', en: 'Mysterious Tier', de: 'Geheimnisvolle Stufe', multiplier: 1.55, colorClass: 'text-cyan-300 border-cyan-500/45 bg-cyan-950/35', quality: 'RARE' },
  SPIRIT: { order: 4, vi: 'Huyền Phẩm · Cực', en: 'Mysterious · Peak', de: 'Geheimnisvoll · Spitze', multiplier: 1.9, colorClass: 'text-cyan-200 border-cyan-400/50 bg-cyan-950/35', quality: 'RARE' },
  EARTH: { order: 5, vi: 'Địa Phẩm', en: 'Earth Tier', de: 'Erdstufe', multiplier: 2.35, colorClass: 'text-emerald-300 border-emerald-500/45 bg-emerald-950/35', quality: 'EPIC' },
  HEAVEN: { order: 6, vi: 'Thiên Phẩm', en: 'Heaven Tier', de: 'Himmelsstufe', multiplier: 3.0, colorClass: 'text-orange-300 border-orange-400/55 bg-orange-950/35', quality: 'LEGENDARY' },
  KING_EMPEROR: { order: 7, vi: 'Thiên Phẩm · Cực', en: 'Heaven · Peak', de: 'Himmel · Spitze', multiplier: 3.8, colorClass: 'text-orange-200 border-orange-400/55 bg-orange-950/35', quality: 'LEGENDARY' },
  SAINT_GOD: { order: 8, vi: 'Tiên Phẩm · Trung', en: 'Immortal · Mid', de: 'Unsterblich · Mittel', multiplier: 4.8, colorClass: 'text-purple-300 border-purple-400/55 bg-purple-950/35', quality: 'LEGENDARY' },
  IMMORTAL_CHAOS: { order: 9, vi: 'Tiên Phẩm · Cực', en: 'Immortal · Peak', de: 'Unsterblich · Spitze', multiplier: 6.2, colorClass: 'text-purple-200 border-purple-400/65 bg-purple-950/45', quality: 'LEGENDARY' }
};

export const SUB_RANK_META: Record<
  TechniqueSubRank,
  { vi: string; en: string; de: string; multiplier: number }
> = {
  LOW: { vi: 'Hạ', en: 'Low', de: 'Niedrig', multiplier: 1.0 },
  MID: { vi: 'Trung', en: 'Mid', de: 'Mittel', multiplier: 1.15 },
  HIGH: { vi: 'Thượng', en: 'High', de: 'Hoch', multiplier: 1.32 },
  PEAK: { vi: 'Cực', en: 'Peak', de: 'Spitze', multiplier: 1.55 }
};

export const MASTERY_META: Record<
  TechniqueMasteryStage,
  { vi: string; en: string; de: string; powerMult: number; maxXp: number; daoCost: number; descVi: string }
> = {
  BEGINNER: { vi: 'Nhập Môn', en: 'Beginner', de: 'Anfänger', powerMult: 0.25, maxXp: 25, daoCost: 35, descVi: 'Nắm chiêu cơ bản, uy lực ~25%.' },
  MINOR: { vi: 'Tiểu Thành', en: 'Minor Accomplishment', de: 'Kleiner Erfolg', powerMult: 0.45, maxXp: 60, daoCost: 85, descVi: 'Vận hành trôi chảy, phát huy ~45% uy lực.' },
  MAJOR: { vi: 'Đại Thành', en: 'Major Accomplishment', de: 'Großer Erfolg', powerMult: 0.85, maxXp: 120, daoCost: 180, descVi: 'Nắm tinh túy, phát huy ~85% uy lực.' },
  PERFECTION: { vi: 'Viên Mãn', en: 'Perfection', de: 'Vollendung', powerMult: 1.0, maxXp: 220, daoCost: 360, descVi: 'Lô hỏa thuần thanh, 100% uy lực gốc.' },
  TRANSCENDENT: { vi: 'Xuất Thần Nhập Hóa', en: 'Transcendent', de: 'Transzendent', powerMult: 1.28, maxXp: 220, daoCost: 0, descVi: 'Phản phác quy chân, vượt khung gốc (128%+).' }
};

export function getCoreLabel(core: CoreType, lang: AppLanguage): string {
  switch (core) {
    case 'PHAP_TU':
      return lang === 'vi' ? 'Qi / Pháp Tu' : lang === 'de' ? 'Qi / Magicka' : 'Qi / Magicka';
    case 'THE_TU':
      return lang === 'vi' ? 'Thể Tu' : lang === 'de' ? 'Körper' : 'Corporia';
    case 'KHI_TU':
      return lang === 'vi' ? 'Binh Khí' : lang === 'de' ? 'Waffe' : 'Weapon';
    case 'HON_TU':
      return lang === 'vi' ? 'Hồn Tu' : lang === 'de' ? 'Seele' : 'Soul';
  }
}

export function getArtKindLabel(kind: TechniqueArtKind, lang: AppLanguage): string {
  switch (kind) {
    case 'INNER_ART':
      return lang === 'vi' ? 'Tâm Pháp / Nội Công' : lang === 'de' ? 'Innere Kunst' : 'Inner Art';
    case 'SECRET_ART':
      return lang === 'vi' ? 'Bí Thuật / Cấm Thuật' : lang === 'de' ? 'Verbotene Kunst' : 'Secret / Forbidden Art';
    case 'MARTIAL_SKILL':
    default:
      return lang === 'vi' ? 'Võ Kỹ / Thần Thông' : lang === 'de' ? 'Kampfkunst' : 'Martial / Dao Skill';
  }
}

export function getNextMasteryStage(stage: TechniqueMasteryStage): TechniqueMasteryStage | null {
  const idx = MASTERY_STAGES.indexOf(stage);
  if (idx < 0 || idx >= MASTERY_STAGES.length - 1) return null;
  return MASTERY_STAGES[idx + 1];
}

// Safely normalize legacy saved techniques into the unified 9-grade model
export function normalizeTechnique(tech: Technique): Technique {
  const fallbackGrade: TechniqueGrade =
    tech.tier === 'IMMORTAL'
      ? 'IMMORTAL_CHAOS'
      : tech.tier === 'HEAVEN'
      ? 'HEAVEN'
      : tech.tier === 'EARTH'
      ? 'EARTH'
      : 'YELLOW';
  const grade = tech.grade || fallbackGrade;
  const subRank: TechniqueSubRank = tech.subRank || 'MID';
  const coreType: CoreType =
    tech.coreType ||
    tech.attackProfile?.coreTarget ||
    (tech.category === 'BODY' ? 'THE_TU' : tech.category === 'DIVINE' ? 'HON_TU' : tech.category === 'COMBAT' ? 'KHI_TU' : 'PHAP_TU');
  const artKind: TechniqueArtKind =
    tech.artKind || (tech.category === 'MENTAL' ? 'INNER_ART' : 'MARTIAL_SKILL');
  const masteryStage: TechniqueMasteryStage = tech.masteryStage || 'BEGINNER';
  const masteryMeta = MASTERY_META[masteryStage];
  return {
    ...tech,
    grade,
    subRank,
    coreType,
    artKind,
    masteryStage,
    masteryXp: tech.masteryXp ?? 0,
    masteryMaxXp: tech.masteryMaxXp ?? masteryMeta.maxXp,
    secretCost:
      tech.secretCost ||
      (artKind === 'SECRET_ART' ? { hpPercent: 10, qiPercent: 15 } : undefined)
  };
}

export function getTechniqueEffectiveMultiplier(tech: Technique): number {
  const n = normalizeTechnique(tech);
  const g = GRADE_META[n.grade || 'MORTAL'].multiplier;
  const s = SUB_RANK_META[n.subRank || 'LOW'].multiplier;
  const m = MASTERY_META[n.masteryStage || 'BEGINNER'].powerMult;
  const layerScale = 1 + (Math.max(1, n.currentLayer || 1) - 1) * 0.25;
  return g * s * m * layerScale;
}

export const TECHNIQUE_QUIZ_COOLDOWN_MS = 10_000;
export const TECHNIQUE_QUIZ_PENALTY_RATIO = 0.25;

export function getTechniqueLayerQuizCost(tech: Technique): number {
  const n = normalizeTechnique(tech);
  return Math.max(1, Math.round(n.costDaoPoints * (Math.max(1, n.currentLayer || 1) + 1)));
}

export function getTechniqueLayerQuizPenalty(tech: Technique): number {
  const cost = getTechniqueLayerQuizCost(tech);
  return Math.max(1, Math.round(cost * TECHNIQUE_QUIZ_PENALTY_RATIO));
}

export interface CoreTechniqueCapacityInfo {
  core: CoreType;
  isActive: boolean;
  majorIndex: number;
  used: number;
  capacity: number;
  isFull: boolean;
  available: number;
}

/**
 * Per-core realm-based technique capacity:
 * - Locked core: 0 new slots (legacy techniques remain intact).
 * - Active core: 2 + majorIndex slots (major realm 1 -> 2 ... major realm 8 -> 9).
 */
export function getCoreTechniqueCapacity(
  coreState?: { state?: string; majorIndex?: number } | null
): number {
  if (!coreState || coreState.state !== 'ACTIVE') return 0;
  const majorIdx = Math.max(0, Math.min(7, coreState.majorIndex ?? 0));
  return 2 + majorIdx;
}

export function countLearnedTechniquesByCore(
  techniques: Technique[] | undefined,
  core: CoreType
): number {
  if (!Array.isArray(techniques)) return 0;
  const seen = new Set<string>();
  let count = 0;
  for (const raw of techniques) {
    if (!raw || seen.has(raw.id)) continue;
    seen.add(raw.id);
    const norm = normalizeTechnique(raw);
    if ((norm.coreType || 'PHAP_TU') === core) {
      count += 1;
    }
  }
  return count;
}

export function getCoreTechniqueSlotsStatus(
  coresMap: Partial<Record<CoreType, { state?: string; majorIndex?: number }>> | undefined,
  techniques: Technique[] | undefined,
  core: CoreType
): CoreTechniqueCapacityInfo {
  const coreEntry = coresMap?.[core];
  const isActive = coreEntry?.state === 'ACTIVE';
  const majorIndex = Math.max(0, coreEntry?.majorIndex ?? 0);
  const capacity = getCoreTechniqueCapacity(coreEntry);
  const used = countLearnedTechniquesByCore(techniques, core);
  return {
    core,
    isActive,
    majorIndex,
    used,
    capacity,
    isFull: used >= capacity,
    available: Math.max(0, capacity - used)
  };
}

export function buildTechniqueFromCatalogDrop(
  drop: CatalogDropEntry,
  beastRank: number
): Technique {
  const grade: TechniqueGrade = drop.grade || 'YELLOW';
  const subRank: TechniqueSubRank = drop.subRank || 'MID';
  const coreType: CoreType = drop.coreType || 'PHAP_TU';
  const artKind: TechniqueArtKind = drop.artKind || 'MARTIAL_SKILL';
  const gMeta = GRADE_META[grade];
  const sMeta = SUB_RANK_META[subRank];
  const mult = gMeta.multiplier * sMeta.multiplier;
  const slug = drop.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

  const isSecret = artKind === 'SECRET_ART';
  const isInner = artKind === 'INNER_ART';
  const legacyTier: Technique['tier'] =
    gMeta.order >= 9 ? 'IMMORTAL' : gMeta.order >= 6 ? 'HEAVEN' : gMeta.order >= 4 ? 'EARTH' : 'MORTAL';

  return {
    id: `tech_scroll_${slug || beastRank}`,
    name: drop.name,
    vietnameseName: drop.name,
    germanName: drop.name,
    category: isInner ? 'MENTAL' : coreType === 'THE_TU' ? 'BODY' : coreType === 'HON_TU' ? 'DIVINE' : 'COMBAT',
    tier: legacyTier,
    coreType,
    artKind,
    grade,
    subRank,
    masteryStage: 'BEGINNER',
    masteryXp: 0,
    masteryMaxXp: MASTERY_META.BEGINNER.maxXp,
    secretCost: isSecret
      ? {
          hpPercent: coreType === 'THE_TU' || coreType === 'KHI_TU' ? 12 : 8,
          qiPercent: coreType === 'PHAP_TU' || coreType === 'HON_TU' ? 18 : 10
        }
      : undefined,
    currentLayer: 1,
    maxLayer: 10,
    costDaoPoints: Math.round(45 * mult),
    description: `${gMeta.vi} · ${sMeta.vi} · ${getArtKindLabel(artKind, 'vi')}${isSecret ? ' (Hao tổn HP/Qi đổi sát thương bộc phát).' : '.'}`,
    bonus: {
      qiRate: isInner ? Number((0.4 * mult).toFixed(2)) : undefined,
      dharmaAtk: coreType === 'PHAP_TU' || coreType === 'HON_TU' ? Math.round(14 * mult) : undefined,
      physAtk: coreType === 'THE_TU' || coreType === 'KHI_TU' ? Math.round(14 * mult) : undefined,
      maxVitality: isInner || coreType === 'THE_TU' ? Math.round(45 * mult) : undefined,
      defense: Math.round(6 * mult)
    },
    attackProfile: isInner
      ? undefined
      : {
          qiCost: Math.max(8, Math.round(12 + gMeta.order * 4)),
          damageMultiplier: Number(((isSecret ? 2.15 : 1.45) * (0.75 + gMeta.order * 0.14) * sMeta.multiplier).toFixed(2)),
          coreTarget: coreType,
          isAggressive: true
        }
  };
}

export function buildScrollInventoryItem(drop: CatalogDropEntry, beastRank: number): InventoryItem {
  const tech = buildTechniqueFromCatalogDrop(drop, beastRank);
  const gMeta = GRADE_META[tech.grade || 'MORTAL'];
  const sMeta = SUB_RANK_META[tech.subRank || 'LOW'];
  return {
    id: `scroll_${tech.id}`,
    name: `Scroll: ${tech.name}`,
    vietnameseName: `Cổ Tịch: ${tech.vietnameseName}`,
    germanName: `Schriftrolle: ${tech.name}`,
    category: 'TECHNIQUE',
    quality: gMeta.quality,
    count: 1,
    techniqueTemplate: tech,
    description: `${gMeta.vi} ${sMeta.vi} · ${getCoreLabel(tech.coreType || 'PHAP_TU', 'vi')} · ${getArtKindLabel(tech.artKind || 'MARTIAL_SKILL', 'vi')}.`,
    englishDescription: `${gMeta.en} ${sMeta.en} · ${getCoreLabel(tech.coreType || 'PHAP_TU', 'en')} · ${getArtKindLabel(tech.artKind || 'MARTIAL_SKILL', 'en')}.`,
    germanDescription: `${gMeta.de} ${sMeta.de} · ${getCoreLabel(tech.coreType || 'PHAP_TU', 'de')} · ${getArtKindLabel(tech.artKind || 'MARTIAL_SKILL', 'de')}.`
  };
}
