import {
  AppLanguage,
  InventoryItem,
  ItemQuality,
  Technique,
  TechniqueGrade,
  TechniqueSubRank
} from '../../types/cultivation';

/**
 * Unified 6-Tier × 4-Sub-Rank Xianxia Quality System:
 * Phàm (MORTAL) → Hoàng (YELLOW) → Huyền (MYSTERIOUS) → Địa (EARTH) → Thiên (HEAVEN) → Tiên (IMMORTAL)
 * Sub-ranks: Hạ (LOW) · Trung (MID) · Thượng (HIGH) · Cực (PEAK)
 * Zero Han characters. Full VI / EN / DE localization.
 */

export type XianxiaQualityTier =
  | 'MORTAL'
  | 'YELLOW'
  | 'MYSTERIOUS'
  | 'EARTH'
  | 'HEAVEN'
  | 'IMMORTAL';

export type QualitySubRank = 'LOW' | 'MID' | 'HIGH' | 'PEAK';

export const XIANXIA_QUALITY_TIERS: XianxiaQualityTier[] = [
  'MORTAL',
  'YELLOW',
  'MYSTERIOUS',
  'EARTH',
  'HEAVEN',
  'IMMORTAL'
];

export const QUALITY_SUB_RANKS: QualitySubRank[] = ['LOW', 'MID', 'HIGH', 'PEAK'];

export interface QualityTierMeta {
  id: XianxiaQualityTier;
  order: 1 | 2 | 3 | 4 | 5 | 6;
  vi: string;
  en: string;
  de: string;
  textClass: string;
  borderClass: string;
  bgGradientClass: string;
  surfaceTintClass: string;
  powerMultiplier: number;
  sellBaseValue: number;
  legacyItemQuality: ItemQuality;
}

export const QUALITY_TIER_META: Record<XianxiaQualityTier, QualityTierMeta> = {
  MORTAL: {
    id: 'MORTAL',
    order: 1,
    vi: 'Phàm Phẩm',
    en: 'Mortal Tier',
    de: 'Sterbliche Stufe',
    textClass: 'text-slate-300',
    borderClass: 'border-slate-700/80',
    bgGradientClass: 'from-slate-800/90 to-slate-900',
    surfaceTintClass: 'bg-slate-800/40',
    powerMultiplier: 1.0,
    sellBaseValue: 10,
    legacyItemQuality: 'COMMON'
  },
  YELLOW: {
    id: 'YELLOW',
    order: 2,
    vi: 'Hoàng Phẩm',
    en: 'Yellow Tier',
    de: 'Gelbe Stufe',
    textClass: 'text-amber-200',
    borderClass: 'border-amber-600/45',
    bgGradientClass: 'from-amber-950/60 to-slate-900',
    surfaceTintClass: 'bg-amber-950/25',
    powerMultiplier: 1.35,
    sellBaseValue: 26,
    legacyItemQuality: 'UNCOMMON'
  },
  MYSTERIOUS: {
    id: 'MYSTERIOUS',
    order: 3,
    vi: 'Huyền Phẩm',
    en: 'Mysterious Tier',
    de: 'Geheimnisvolle Stufe',
    textClass: 'text-cyan-300',
    borderClass: 'border-cyan-500/45',
    bgGradientClass: 'from-cyan-950/75 to-slate-900',
    surfaceTintClass: 'bg-cyan-950/25',
    powerMultiplier: 1.78,
    sellBaseValue: 58,
    legacyItemQuality: 'RARE'
  },
  EARTH: {
    id: 'EARTH',
    order: 4,
    vi: 'Địa Phẩm',
    en: 'Earth Tier',
    de: 'Erdstufe',
    textClass: 'text-emerald-300',
    borderClass: 'border-emerald-500/45',
    bgGradientClass: 'from-emerald-950/75 to-slate-900',
    surfaceTintClass: 'bg-emerald-950/25',
    powerMultiplier: 2.35,
    sellBaseValue: 125,
    legacyItemQuality: 'EPIC'
  },
  HEAVEN: {
    id: 'HEAVEN',
    order: 5,
    vi: 'Thiên Phẩm',
    en: 'Heaven Tier',
    de: 'Himmelsstufe',
    textClass: 'text-orange-300',
    borderClass: 'border-orange-400/55',
    bgGradientClass: 'from-orange-950/70 to-slate-900',
    surfaceTintClass: 'bg-orange-950/25',
    powerMultiplier: 3.15,
    sellBaseValue: 260,
    legacyItemQuality: 'LEGENDARY'
  },
  IMMORTAL: {
    id: 'IMMORTAL',
    order: 6,
    vi: 'Tiên Phẩm',
    en: 'Immortal Tier',
    de: 'Unsterbliche Stufe',
    textClass: 'text-purple-200',
    borderClass: 'border-purple-400/60',
    bgGradientClass: 'from-purple-950/80 to-slate-900',
    surfaceTintClass: 'bg-purple-950/30',
    powerMultiplier: 4.35,
    sellBaseValue: 540,
    legacyItemQuality: 'LEGENDARY'
  }
};

export interface SubRankMeta {
  id: QualitySubRank;
  order: 1 | 2 | 3 | 4;
  vi: string;
  en: string;
  de: string;
  multiplier: number;
}

export const QUALITY_SUB_RANK_META: Record<QualitySubRank, SubRankMeta> = {
  LOW: { id: 'LOW', order: 1, vi: 'Hạ', en: 'Low', de: 'Niedrig', multiplier: 1.0 },
  MID: { id: 'MID', order: 2, vi: 'Trung', en: 'Mid', de: 'Mittel', multiplier: 1.15 },
  HIGH: { id: 'HIGH', order: 3, vi: 'Thượng', en: 'High', de: 'Hoch', multiplier: 1.32 },
  PEAK: { id: 'PEAK', order: 4, vi: 'Cực', en: 'Peak', de: 'Spitze', multiplier: 1.52 }
};

export function getTierByFloor(floorNumber: number): XianxiaQualityTier {
  const idx = Math.max(0, Math.min(XIANXIA_QUALITY_TIERS.length - 1, Math.floor(floorNumber) - 1));
  return XIANXIA_QUALITY_TIERS[idx];
}

export function getFloorByTier(tier: XianxiaQualityTier): number {
  return QUALITY_TIER_META[tier].order;
}

export function resolveQualityFromTechniqueGrade(
  grade?: TechniqueGrade,
  subRank?: TechniqueSubRank
): { tier: XianxiaQualityTier; subRank: QualitySubRank } {
  const baseSub: QualitySubRank = subRank || 'MID';
  switch (grade) {
    case 'MORTAL':
      return { tier: 'MORTAL', subRank: baseSub };
    case 'YELLOW':
      return { tier: 'YELLOW', subRank: baseSub };
    case 'MYSTERIOUS':
      return { tier: 'MYSTERIOUS', subRank: baseSub };
    case 'SPIRIT':
      return { tier: 'MYSTERIOUS', subRank: 'PEAK' };
    case 'EARTH':
      return { tier: 'EARTH', subRank: baseSub };
    case 'HEAVEN':
      return { tier: 'HEAVEN', subRank: baseSub };
    case 'KING_EMPEROR':
      return { tier: 'HEAVEN', subRank: 'PEAK' };
    case 'SAINT_GOD':
      return { tier: 'IMMORTAL', subRank: 'MID' };
    case 'IMMORTAL_CHAOS':
      return { tier: 'IMMORTAL', subRank: 'PEAK' };
    default:
      return { tier: 'MORTAL', subRank: baseSub };
  }
}

export function resolveQualityFromLegacyItemQuality(
  quality?: ItemQuality | string,
  hintText?: string
): { tier: XianxiaQualityTier; subRank: QualitySubRank } {
  const q = (quality || 'COMMON').toUpperCase();
  const h = (hintText || '').toLowerCase();

  // Direct match for new 6-tier tokens
  if (q === 'MORTAL') return { tier: 'MORTAL', subRank: 'MID' };
  if (q === 'YELLOW') return { tier: 'YELLOW', subRank: 'MID' };
  if (q === 'MYSTERIOUS') return { tier: 'MYSTERIOUS', subRank: 'MID' };
  if (q === 'EARTH' || q === 'EARTHLY') return { tier: 'EARTH', subRank: 'MID' };
  if (q === 'HEAVEN' || q === 'HEAVENLY') return { tier: 'HEAVEN', subRank: 'MID' };
  if (q === 'IMMORTAL') return { tier: 'IMMORTAL', subRank: 'HIGH' };

  // Infer Immortal vs Heaven from item name when legacy quality is LEGENDARY
  if (q === 'LEGENDARY') {
    if (
      h.includes('tiên') ||
      h.includes('immortal') ||
      h.includes('hỗn độn') ||
      h.includes('chaos') ||
      h.includes('hồng mông') ||
      h.includes('primordial')
    ) {
      return { tier: 'IMMORTAL', subRank: 'HIGH' };
    }
    return { tier: 'HEAVEN', subRank: 'HIGH' };
  }
  if (q === 'EPIC') return { tier: 'EARTH', subRank: 'HIGH' };
  if (q === 'RARE') return { tier: 'MYSTERIOUS', subRank: 'HIGH' };
  if (q === 'UNCOMMON') return { tier: 'YELLOW', subRank: 'MID' };
  return { tier: 'MORTAL', subRank: 'MID' };
}

export function resolveItemQualityInfo(
  item?: Partial<InventoryItem> | null,
  lang: AppLanguage = 'vi'
): {
  tier: XianxiaQualityTier;
  subRank: QualitySubRank;
  meta: QualityTierMeta;
  subMeta: SubRankMeta;
  label: string;
  tierLabel: string;
} {
  if (!item) {
    const meta = QUALITY_TIER_META.MORTAL;
    const subMeta = QUALITY_SUB_RANK_META.MID;
    return {
      tier: 'MORTAL',
      subRank: 'MID',
      meta,
      subMeta,
      label: formatQualityLabel('MORTAL', 'MID', lang),
      tierLabel: getLocalizedTierLabel('MORTAL', lang)
    };
  }

  let tier: XianxiaQualityTier;
  let subRank: QualitySubRank;

  if (item.qualityTier && QUALITY_TIER_META[item.qualityTier as XianxiaQualityTier]) {
    tier = item.qualityTier as XianxiaQualityTier;
    subRank = (item.subRank as QualitySubRank) || 'MID';
  } else if (item.techniqueTemplate?.grade) {
    const mapped = resolveQualityFromTechniqueGrade(
      item.techniqueTemplate.grade,
      item.techniqueTemplate.subRank
    );
    tier = mapped.tier;
    subRank = item.subRank || mapped.subRank;
  } else {
    const mapped = resolveQualityFromLegacyItemQuality(
      item.quality,
      `${item.vietnameseName || ''} ${item.name || ''} ${item.id || ''}`
    );
    tier = mapped.tier;
    subRank = item.subRank || mapped.subRank;
  }

  return {
    tier,
    subRank,
    meta: QUALITY_TIER_META[tier],
    subMeta: QUALITY_SUB_RANK_META[subRank],
    label: formatQualityLabel(tier, subRank, lang),
    tierLabel: getLocalizedTierLabel(tier, lang)
  };
}

export function resolveTechniqueQualityInfo(
  tech?: Partial<Technique> | null,
  lang: AppLanguage = 'vi'
): {
  tier: XianxiaQualityTier;
  subRank: QualitySubRank;
  meta: QualityTierMeta;
  subMeta: SubRankMeta;
  label: string;
  tierLabel: string;
} {
  if (!tech) {
    const meta = QUALITY_TIER_META.MORTAL;
    const subMeta = QUALITY_SUB_RANK_META.MID;
    return {
      tier: 'MORTAL',
      subRank: 'MID',
      meta,
      subMeta,
      label: formatQualityLabel('MORTAL', 'MID', lang),
      tierLabel: getLocalizedTierLabel('MORTAL', lang)
    };
  }

  const mapped = tech.qualityTier && QUALITY_TIER_META[tech.qualityTier as XianxiaQualityTier]
    ? {
        tier: tech.qualityTier as XianxiaQualityTier,
        subRank: (tech.subRank as QualitySubRank) || 'MID'
      }
    : tech.grade
    ? resolveQualityFromTechniqueGrade(tech.grade, tech.subRank)
    : resolveQualityFromLegacyItemQuality(tech.tier, `${tech.vietnameseName || ''} ${tech.name || ''}`);

  return {
    tier: mapped.tier,
    subRank: mapped.subRank,
    meta: QUALITY_TIER_META[mapped.tier],
    subMeta: QUALITY_SUB_RANK_META[mapped.subRank],
    label: formatQualityLabel(mapped.tier, mapped.subRank, lang),
    tierLabel: getLocalizedTierLabel(mapped.tier, lang)
  };
}

export function getLocalizedTierLabel(tier: XianxiaQualityTier, lang: AppLanguage): string {
  const m = QUALITY_TIER_META[tier] || QUALITY_TIER_META.MORTAL;
  return lang === 'en' ? m.en : lang === 'de' ? m.de : m.vi;
}

export function formatQualityLabel(
  tier: XianxiaQualityTier,
  subRank: QualitySubRank = 'MID',
  lang: AppLanguage = 'vi'
): string {
  const m = QUALITY_TIER_META[tier] || QUALITY_TIER_META.MORTAL;
  const s = QUALITY_SUB_RANK_META[subRank] || QUALITY_SUB_RANK_META.MID;
  const tierName = lang === 'en' ? m.en : lang === 'de' ? m.de : m.vi;
  const subName = lang === 'en' ? s.en : lang === 'de' ? s.de : s.vi;
  return `${tierName} · ${subName}`;
}

export function getUnifiedSellValue(item?: Partial<InventoryItem> | null): number {
  const { meta, subMeta } = resolveItemQualityInfo(item);
  return Math.round(meta.sellBaseValue * subMeta.multiplier);
}

/**
 * Reward calculation when donating a personal technique to the Sect Scripture Pavilion.
 * Grants Contribution Points + Spirit Stones + Sect Reputation.
 */
export function calculateTechniqueDonationReward(tech: Technique): {
  contribution: number;
  spiritStones: number;
  reputation: number;
} {
  const { meta, subMeta } = resolveTechniqueQualityInfo(tech);
  const layerFactor = 1 + Math.max(0, (tech.currentLayer || 1) - 1) * 0.14;
  const baseTierScore = meta.order * meta.order * 110;
  const contribution = Math.round(baseTierScore * subMeta.multiplier * layerFactor);
  const spiritStones = Math.round(baseTierScore * 1.45 * subMeta.multiplier * layerFactor);
  const reputation = Math.round(meta.order * 35 * subMeta.multiplier + Math.max(0, (tech.currentLayer || 1) - 1) * 8);
  return { contribution, spiritStones, reputation };
}

/**
 * Map a legacy pavilion layer string to its canonical 6-tier quality label.
 */
export function getLocalizedLegacyLayerLabel(layerId: string, lang: AppLanguage): string {
  const id = (layerId || '').toUpperCase();
  const m = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;
  if (id === 'CORE') return m('Yêu Đan', 'Beast Cores', 'Bestienkerne');
  if (id === 'MEAT') return m('Yêu Nhục', 'Beast Meat', 'Bestienfleisch');
  if (id === 'LOW') return m('Yêu Thú Bậc 1–4', 'Beast Rank 1–4', 'Bestien Rang 1–4');
  if (id === 'MID') return m('Huyền Phẩm', 'Mysterious Tier', 'Geheimnisvolle Stufe');
  if (id === 'HIGH') return m('Địa Phẩm', 'Earth Tier', 'Erdstufe');
  if (id === 'BASIC' || id === 'COMMON' || id === 'MORTAL') return m('Phàm Phẩm', 'Mortal Tier', 'Sterbliche Stufe');
  if (id === 'UNCOMMON' || id === 'YELLOW') return m('Hoàng Phẩm', 'Yellow Tier', 'Gelbe Stufe');
  if (id === 'RARE' || id === 'MYSTERIOUS') return m('Huyền Phẩm', 'Mysterious Tier', 'Geheimnisvolle Stufe');
  if (id === 'EPIC' || id === 'EARTH' || id === 'EARTHLY') return m('Địa Phẩm', 'Earth Tier', 'Erdstufe');
  if (id === 'HEAVEN' || id === 'HEAVENLY') return m('Thiên Phẩm', 'Heaven Tier', 'Himmelsstufe');
  if (id === 'LEGENDARY' || id === 'IMMORTAL') return m('Tiên Phẩm', 'Immortal Tier', 'Unsterbliche Stufe');
  return layerId;
}
