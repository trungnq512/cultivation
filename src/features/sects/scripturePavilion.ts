import {
  AppLanguage,
  CultivatorState,
  Technique,
  TechniqueCombatRole,
  TechniqueGrade,
  TechniqueSubRank
} from '../../types/cultivation';
import { CoreType } from '../cores/types';
import {
  ALL_ELEMENT_IDS,
  BASE_ELEMENT_IDS,
  ELEMENT_REGISTRY,
  ElementId,
  FUSION_ELEMENT_IDS,
  getLocalizedElementName
} from '../stats/elements';
import {
  QUALITY_SUB_RANK_META,
  QUALITY_TIER_META,
  QualitySubRank,
  XianxiaQualityTier,
  getTierByFloor,
  resolveTechniqueQualityInfo
} from '../stats/qualitySystem';
import { DISCIPLE_RANKS, SectDef } from './sectData';

export const TECHNIQUE_COMBAT_ROLES: TechniqueCombatRole[] = [
  'ATTACK',
  'DEFENSE',
  'MOVEMENT',
  'SUPPORT'
];

export const COMBAT_ROLE_META: Record<
  TechniqueCombatRole,
  { vi: string; en: string; de: string; shortVi: string; colorClass: string }
> = {
  ATTACK: {
    vi: 'Công Kích',
    en: 'Attack',
    de: 'Angriff',
    shortVi: 'Công',
    colorClass: 'text-rose-300'
  },
  DEFENSE: {
    vi: 'Phòng Ngự',
    en: 'Defense',
    de: 'Verteidigung',
    shortVi: 'Phòng',
    colorClass: 'text-emerald-300'
  },
  MOVEMENT: {
    vi: 'Thân Pháp',
    en: 'Movement',
    de: 'Bewegung',
    shortVi: 'Thân',
    colorClass: 'text-cyan-300'
  },
  SUPPORT: {
    vi: 'Hỗ Trợ',
    en: 'Support',
    de: 'Unterstützung',
    shortVi: 'Hỗ',
    colorClass: 'text-amber-300'
  }
};

export interface ScriptureFloorDef {
  floor: number;
  tier: XianxiaQualityTier;
  minDiscipleRank: number;
  minAptitude: number;
  minRealmMajor: number;
}

export interface ScriptureLibraryEntry {
  id: string;
  floor: number;
  tier: XianxiaQualityTier;
  subRank: QualitySubRank;
  combatRole: TechniqueCombatRole;
  elementId: ElementId;
  coreType: CoreType;
  contribCost: number;
  minDiscipleRank: number;
  isDonated?: boolean;
  donatedAt?: number;
  technique: Technique;
}

export interface BreathAbsorptionOption {
  id: string;
  elementId: ElementId;
  recommended: boolean;
  tier: XianxiaQualityTier;
  subRank: QualitySubRank;
  technique: Technique;
}

export interface DonatedLibraryRecord {
  id: string;
  floor: number;
  tier: XianxiaQualityTier;
  subRank: QualitySubRank;
  combatRole: TechniqueCombatRole;
  elementId: ElementId;
  contribCost: number;
  minDiscipleRank: number;
  donatedAt: number;
  rewardContribution: number;
  rewardStones: number;
  rewardReputation: number;
  technique: Technique;
}

function hashText(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Dynamic floor count (2..6) strictly based on Sect Tier & deterministic sect standing.
 * Each floor maps 1-to-1 to a Major Quality Tier: Phàm → Hoàng → Huyền → Địa → Thiên → Tiên.
 */
export function getScriptureFloorCount(sect: Pick<SectDef, 'id' | 'tier' | 'minAptitude'>): number {
  const h = hashText(sect.id);
  if (sect.tier === 'HEAVENLY') {
    return 6;
  }
  if (sect.tier === 'LOWER_HEAVENLY') {
    return sect.minAptitude >= 45 || h % 2 === 0 ? 5 : 4;
  }
  return sect.minAptitude >= 22 || h % 2 === 0 ? 3 : 2;
}

const FLOOR_REQUIREMENTS: Omit<ScriptureFloorDef, 'floor' | 'tier'>[] = [
  { minDiscipleRank: 0, minAptitude: 0, minRealmMajor: 0 }, // Floor 1 - Phàm
  { minDiscipleRank: 1, minAptitude: 22, minRealmMajor: 0 }, // Floor 2 - Hoàng
  { minDiscipleRank: 2, minAptitude: 38, minRealmMajor: 1 }, // Floor 3 - Huyền
  { minDiscipleRank: 2, minAptitude: 52, minRealmMajor: 2 }, // Floor 4 - Địa
  { minDiscipleRank: 3, minAptitude: 66, minRealmMajor: 3 }, // Floor 5 - Thiên
  { minDiscipleRank: 4, minAptitude: 80, minRealmMajor: 4 } // Floor 6 - Tiên
];

export function getScriptureFloorsForSect(
  sect: Pick<SectDef, 'id' | 'tier' | 'minAptitude'>
): ScriptureFloorDef[] {
  const count = getScriptureFloorCount(sect);
  return Array.from({ length: count }, (_, idx) => {
    const req = FLOOR_REQUIREMENTS[idx] || FLOOR_REQUIREMENTS[FLOOR_REQUIREMENTS.length - 1];
    return {
      floor: idx + 1,
      tier: getTierByFloor(idx + 1),
      ...req
    };
  });
}

export function getFloorAccessStatus(
  floor: ScriptureFloorDef,
  discipleRank: number,
  aptitude: number,
  highestMajorRealm: number,
  lang: AppLanguage
): { unlocked: boolean; missingReasons: string[] } {
  const m = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;
  const missingReasons: string[] = [];
  if (discipleRank < floor.minDiscipleRank) {
    const rankObj = DISCIPLE_RANKS[floor.minDiscipleRank] || DISCIPLE_RANKS[0];
    const rName =
      lang === 'en' ? rankObj.name : lang === 'de' ? rankObj.germanName : rankObj.vietnameseName;
    missingReasons.push(m(`Thân phận: ${rName}`, `Rank: ${rName}`, `Rang: ${rName}`));
  }
  if (aptitude < floor.minAptitude) {
    missingReasons.push(
      m(
        `Tư chất ${aptitude}/${floor.minAptitude}`,
        `Aptitude ${aptitude}/${floor.minAptitude}`,
        `Begabung ${aptitude}/${floor.minAptitude}`
      )
    );
  }
  if (highestMajorRealm < floor.minRealmMajor) {
    missingReasons.push(
      m(
        `Cảnh giới bậc ${floor.minRealmMajor + 1}+`,
        `Realm Tier ${floor.minRealmMajor + 1}+`,
        `Stufe ${floor.minRealmMajor + 1}+`
      )
    );
  }
  return { unlocked: missingReasons.length === 0, missingReasons };
}

function tierToLegacyGrade(tier: XianxiaQualityTier): TechniqueGrade {
  switch (tier) {
    case 'MORTAL':
      return 'MORTAL';
    case 'YELLOW':
      return 'YELLOW';
    case 'MYSTERIOUS':
      return 'MYSTERIOUS';
    case 'EARTH':
      return 'EARTH';
    case 'HEAVEN':
      return 'HEAVEN';
    case 'IMMORTAL':
      return 'IMMORTAL_CHAOS';
  }
}

function tierToLegacyTier(tier: XianxiaQualityTier): 'MORTAL' | 'EARTH' | 'HEAVEN' | 'IMMORTAL' {
  if (tier === 'IMMORTAL') return 'IMMORTAL';
  if (tier === 'HEAVEN') return 'HEAVEN';
  if (tier === 'EARTH') return 'EARTH';
  return 'MORTAL';
}

/**
 * Resolve player's strongest preferred element from Spiritual Root / Destiny for recommendation tag.
 */
export function resolveRecommendedElementForCultivator(cultivator: CultivatorState): ElementId {
  const rootEl = `${cultivator.destiny?.spiritualRoot?.description || ''} ${cultivator.destiny?.spiritualRoot?.name || ''} ${cultivator.destiny?.spiritualRoot?.vietnameseName || ''}`.toLowerCase();
  if (rootEl.includes('fire') || rootEl.includes('hỏa') || rootEl.includes('flame') || rootEl.includes('viêm')) return 'FIRE';
  if (rootEl.includes('water') || rootEl.includes('thủy') || rootEl.includes('sea')) return 'WATER';
  if (rootEl.includes('ice') || rootEl.includes('băng') || rootEl.includes('frost') || rootEl.includes('hàn')) return 'ICE';
  if (rootEl.includes('wood') || rootEl.includes('mộc') || rootEl.includes('lotus')) return 'WOOD';
  if (rootEl.includes('earth') || rootEl.includes('thổ') || rootEl.includes('mountain')) return 'EARTH';
  if (rootEl.includes('wind') || rootEl.includes('phong') || rootEl.includes('gale')) return 'WIND';
  if (rootEl.includes('lightning') || rootEl.includes('thunder') || rootEl.includes('lôi')) return 'LIGHTNING';
  if (rootEl.includes('yin') || rootEl.includes('âm') || rootEl.includes('lunar') || rootEl.includes('soul')) return 'YIN';
  if (rootEl.includes('yang') || rootEl.includes('dương') || rootEl.includes('solar') || rootEl.includes('gold')) return 'YANG';
  if (rootEl.includes('chaos') || rootEl.includes('hỗn')) return 'YIN_YANG';
  return 'YANG';
}

/**
 * Elemental Blood-Qi / Qi Absorption Technique options for newly joined disciples.
 * Element diversity scales with Sect Tier. Hidden immediately once claimed for that join session.
 */
export function getSectBreathAbsorptionOptions(
  sect: Pick<SectDef, 'id' | 'tier' | 'specialtyCore' | 'vietnameseName' | 'name' | 'germanName'>,
  cultivator: CultivatorState
): BreathAbsorptionOption[] {
  const recommendedEl = resolveRecommendedElementForCultivator(cultivator);
  const seed = hashText(sect.id);

  let pool: ElementId[];
  if (sect.tier === 'HEAVENLY') {
    pool = [...BASE_ELEMENT_IDS, ...FUSION_ELEMENT_IDS.slice(0, 5)];
  } else if (sect.tier === 'LOWER_HEAVENLY') {
    pool = [...BASE_ELEMENT_IDS, FUSION_ELEMENT_IDS[seed % 4], FUSION_ELEMENT_IDS[(seed + 2) % 6]];
  } else {
    // Normal sect: 4 base elements (always includes recommended base match if possible)
    const rotated = BASE_ELEMENT_IDS.slice(seed % BASE_ELEMENT_IDS.length).concat(
      BASE_ELEMENT_IDS.slice(0, seed % BASE_ELEMENT_IDS.length)
    );
    pool = rotated.slice(0, 4);
  }

  // Ensure unique & always include recommended element if it's in the base/fusion registry
  const uniquePool: ElementId[] = [];
  for (const el of pool) {
    if (!uniquePool.includes(el)) uniquePool.push(el);
  }
  if (!uniquePool.includes(recommendedEl) && ALL_ELEMENT_IDS.includes(recommendedEl)) {
    if (sect.tier === 'NORMAL' && FUSION_ELEMENT_IDS.includes(recommendedEl as never)) {
      const constituent = ELEMENT_REGISTRY[recommendedEl].constituents[0] || 'FIRE';
      if (!uniquePool.includes(constituent)) {
        uniquePool[0] = constituent;
      }
    } else {
      uniquePool.unshift(recommendedEl);
    }
  }

  const tier: XianxiaQualityTier =
    sect.tier === 'HEAVENLY' ? 'MYSTERIOUS' : sect.tier === 'LOWER_HEAVENLY' ? 'YELLOW' : 'MORTAL';
  const subRank: QualitySubRank =
    sect.tier === 'HEAVENLY' ? 'HIGH' : sect.tier === 'LOWER_HEAVENLY' ? 'HIGH' : 'MID';
  const tierMeta = QUALITY_TIER_META[tier];
  const subMeta = QUALITY_SUB_RANK_META[subRank];

  const matchTarget: ElementId = uniquePool.includes(recommendedEl)
    ? recommendedEl
    : uniquePool.find(el => ELEMENT_REGISTRY[recommendedEl]?.constituents.includes(el as never)) ||
      uniquePool[0];

  const options = uniquePool.map(el => {
    const elDef = ELEMENT_REGISTRY[el];
    const isRecommended = el === matchTarget;
    const qiRateBonus = Number((0.12 * tierMeta.powerMultiplier * subMeta.multiplier).toFixed(2));
    const maxVitBonus = Math.round(140 * tierMeta.powerMultiplier * subMeta.multiplier);
    const techId = `breath_${sect.id}_${el.toLowerCase()}`;

    const tech: Technique = {
      id: techId,
      name: `${elDef.nameEn} Blood-Qi Breathing Art`,
      vietnameseName: `${elDef.nameVi} Khí Huyết Hô Hấp Pháp`,
      germanName: `${elDef.nameDe} Qi-Blut-Atemkunst`,
      category: 'MENTAL',
      tier: tierToLegacyTier(tier),
      qualityTier: tier,
      grade: tierToLegacyGrade(tier),
      subRank,
      coreType: sect.specialtyCore,
      artKind: 'INNER_ART',
      combatRole: 'SUPPORT',
      elementId: el,
      isBreathArt: true,
      currentLayer: 1,
      maxLayer: 6 + tierMeta.order,
      costDaoPoints: Math.round(60 * tierMeta.powerMultiplier),
      description: `Công pháp hô hấp nhập môn hệ ${elDef.nameVi}, dẫn tụ linh khí và khí huyết nuôi dưỡng đan điền (+${Math.round(qiRateBonus * 100)}% tốc độ tụ khí).`,
      bonus: {
        qiRate: qiRateBonus,
        maxVitality: maxVitBonus
      }
    };

    return {
      id: techId,
      elementId: el,
      recommended: isRecommended,
      tier,
      subRank,
      technique: tech
    };
  });

  // Sort recommended option first for effortless selection
  return options.sort((a, b) => Number(b.recommended) - Number(a.recommended));
}

const ROLE_NAME_TEMPLATES: Record<
  TechniqueCombatRole,
  { vi: string[]; en: string[]; de: string[] }
> = {
  ATTACK: {
    vi: ['Phá Quân Quyết', 'Trảm Thiên Kiếm Ý'],
    en: ['Army-Breaker Art', 'Sky-Cleaving Strike'],
    de: ['Heerbrecher-Kunst', 'Himmelsspalter-Hieb']
  },
  DEFENSE: {
    vi: ['Kim Cang Hộ Thể', 'Huyền Giáp Bất Phá'],
    en: ['Vajra Guard Body', 'Unbroken Bastion Art'],
    de: ['Vajra-Schutzleib', 'Unzerbrechlicher Wall']
  },
  MOVEMENT: {
    vi: ['Lưu Quang Bộ', 'Đạp Không Thân Pháp'],
    en: ['Flowing Light Steps', 'Sky-Treading Stride'],
    de: ['Lichtschritt-Kunst', 'Himmelstritt-Technik']
  },
  SUPPORT: {
    vi: ['Quy Nguyên Tâm Pháp', 'Tụ Linh Hỗn Nguyên'],
    en: ['Origin-Return Mantra', 'Spirit-Gathering Scripture'],
    de: ['Ursprungs-Mantra', 'Geistsammel-Schrift']
  }
};

const SUB_BY_INDEX: QualitySubRank[] = ['LOW', 'MID', 'HIGH', 'PEAK'];
const CORE_LIST: CoreType[] = ['PHAP_TU', 'THE_TU', 'KHI_TU', 'HON_TU'];

/**
 * Generate the curated Sect Scripture Pavilion catalog for a specific floor (8 arts: 2 per role).
 */
export function getSectLibraryTechniquesForFloor(
  sect: Pick<SectDef, 'id' | 'specialtyCore'>,
  floorNumber: number
): ScriptureLibraryEntry[] {
  const tier = getTierByFloor(floorNumber);
  const tierMeta = QUALITY_TIER_META[tier];
  const seed = hashText(`${sect.id}_f${floorNumber}`);
  const req = FLOOR_REQUIREMENTS[Math.max(0, Math.min(FLOOR_REQUIREMENTS.length - 1, floorNumber - 1))];

  const elementPool: ElementId[] =
    floorNumber >= 5
      ? [...BASE_ELEMENT_IDS, ...FUSION_ELEMENT_IDS]
      : floorNumber >= 3
      ? [...BASE_ELEMENT_IDS, ...FUSION_ELEMENT_IDS.slice(0, 4)]
      : [...BASE_ELEMENT_IDS];

  const entries: ScriptureLibraryEntry[] = [];

  TECHNIQUE_COMBAT_ROLES.forEach((role, rIdx) => {
    const names = ROLE_NAME_TEMPLATES[role];
    for (let i = 0; i < 2; i++) {
      const el = elementPool[(seed + rIdx * 3 + i * 5) % elementPool.length];
      const elDef = ELEMENT_REGISTRY[el];
      const subRank = SUB_BY_INDEX[(i === 0 ? (seed + rIdx) % 2 : 2 + ((seed + rIdx) % 2)) % 4];
      const subMeta = QUALITY_SUB_RANK_META[subRank];
      const coreType: CoreType =
        i === 0 ? sect.specialtyCore : CORE_LIST[(seed + rIdx + floorNumber) % CORE_LIST.length];

      const mult = tierMeta.powerMultiplier * subMeta.multiplier;
      const entryId = `lib_${sect.id}_f${floorNumber}_${role.toLowerCase()}_${i}`;
      const contribCost = Math.round(floorNumber * floorNumber * 240 * subMeta.multiplier);

      const bonus: Technique['bonus'] = {};
      if (role === 'ATTACK') {
        if (coreType === 'PHAP_TU' || coreType === 'HON_TU') bonus.dharmaAtk = Math.round(32 * mult);
        else bonus.physAtk = Math.round(36 * mult);
        bonus.critRate = Number((0.02 + 0.015 * floorNumber * (i === 1 ? 1.2 : 1)).toFixed(3));
      } else if (role === 'DEFENSE') {
        bonus.defense = Math.round(28 * mult);
        bonus.maxVitality = Math.round(240 * mult);
      } else if (role === 'MOVEMENT') {
        bonus.critRate = Number((0.025 + 0.01 * floorNumber).toFixed(3));
        bonus.qiRate = Number((0.06 * mult).toFixed(2));
        bonus.defense = Math.round(12 * mult);
      } else {
        bonus.qiRate = Number((0.11 * mult).toFixed(2));
        bonus.maxVitality = Math.round(160 * mult);
      }

      const tech: Technique = {
        id: entryId,
        name: `${elDef.nameEn} ${names.en[i]}`,
        vietnameseName: `${elDef.nameVi} ${names.vi[i]}`,
        germanName: `${elDef.nameDe} ${names.de[i]}`,
        category:
          role === 'ATTACK'
            ? coreType === 'HON_TU'
              ? 'DIVINE'
              : 'COMBAT'
            : role === 'DEFENSE'
            ? 'BODY'
            : 'MENTAL',
        tier: tierToLegacyTier(tier),
        qualityTier: tier,
        grade: tierToLegacyGrade(tier),
        subRank: subRank as TechniqueSubRank,
        coreType,
        artKind: role === 'SUPPORT' ? 'INNER_ART' : role === 'ATTACK' && floorNumber >= 5 ? 'SECRET_ART' : 'MARTIAL_SKILL',
        combatRole: role,
        elementId: el,
        currentLayer: 1,
        maxLayer: 6 + floorNumber,
        costDaoPoints: Math.round(55 * mult),
        description: `Bí tịch tầng ${floorNumber} (${tierMeta.vi} · ${subMeta.vi}), thuộc nhóm ${COMBAT_ROLE_META[role].vi}, nguyên tố ${elDef.nameVi}.`,
        bonus,
        attackProfile:
          role === 'ATTACK'
            ? {
                qiCost: Math.round(14 + floorNumber * 6),
                damageMultiplier: Number((1.35 + 0.35 * floorNumber * (subMeta.order / 3)).toFixed(2)),
                coreTarget: coreType,
                isAggressive: true
              }
            : undefined,
        skillRole: role === 'DEFENSE' ? 'GUARD' : role === 'SUPPORT' || role === 'MOVEMENT' ? 'BUFF' : 'ATTACK'
      };

      entries.push({
        id: entryId,
        floor: floorNumber,
        tier,
        subRank,
        combatRole: role,
        elementId: el,
        coreType,
        contribCost,
        minDiscipleRank: Math.min(4, req.minDiscipleRank + (i === 1 && floorNumber >= 3 ? 0 : 0)),
        technique: tech
      });
    }
  });

  return entries;
}

export function inferTechniqueCombatRole(tech: Technique): TechniqueCombatRole {
  if (tech.combatRole && TECHNIQUE_COMBAT_ROLES.includes(tech.combatRole)) {
    return tech.combatRole;
  }
  const n = `${tech.vietnameseName || ''} ${tech.name || ''}`.toLowerCase();
  if (
    n.includes('bộ') ||
    n.includes('độn') ||
    n.includes('thân pháp') ||
    n.includes('step') ||
    n.includes('stride') ||
    n.includes('gale') ||
    n.includes('phong ảnh')
  ) {
    return 'MOVEMENT';
  }
  if (tech.skillRole === 'GUARD' || n.includes('hộ thể') || n.includes('giáp') || n.includes('guard') || n.includes('bastion')) {
    return 'DEFENSE';
  }
  if (tech.skillRole === 'BUFF' || tech.artKind === 'INNER_ART' || tech.category === 'MENTAL' || tech.isBreathArt) {
    return 'SUPPORT';
  }
  if ((tech.bonus?.defense || 0) > Math.max(tech.bonus?.physAtk || 0, tech.bonus?.dharmaAtk || 0)) {
    return 'DEFENSE';
  }
  if ((tech.bonus?.qiRate || 0) > 0 && !(tech.bonus?.physAtk || tech.bonus?.dharmaAtk)) {
    return 'SUPPORT';
  }
  return 'ATTACK';
}

export function resolveElementForTechnique(tech: Technique): ElementId {
  if (tech.elementId && ELEMENT_REGISTRY[tech.elementId as ElementId]) {
    return tech.elementId as ElementId;
  }
  const txt = `${tech.vietnameseName || ''} ${tech.name || ''}`.toLowerCase();
  if (txt.includes('băng') || txt.includes('ice') || txt.includes('frost')) return 'ICE';
  if (txt.includes('hỏa') || txt.includes('viêm') || txt.includes('fire') || txt.includes('flame')) return 'FIRE';
  if (txt.includes('lôi') || txt.includes('thunder') || txt.includes('lightning')) return 'LIGHTNING';
  if (txt.includes('phong') || txt.includes('wind') || txt.includes('gale')) return 'WIND';
  if (txt.includes('thủy') || txt.includes('water') || txt.includes('sea')) return 'WATER';
  if (txt.includes('mộc') || txt.includes('wood') || txt.includes('lotus') || txt.includes('thanh liên')) return 'WOOD';
  if (txt.includes('thổ') || txt.includes('earth') || txt.includes('nhạc')) return 'EARTH';
  if (txt.includes('âm') || txt.includes('yin') || txt.includes('hồn') || txt.includes('soul')) return 'YIN';
  return 'YANG';
}

export function getTechniqueElementLabel(tech: Technique, lang: AppLanguage): string {
  return getLocalizedElementName(resolveElementForTechnique(tech), lang);
}

export function buildDonatedLibraryRecord(
  tech: Technique,
  reward: { contribution: number; spiritStones: number; reputation: number },
  maxFloorForSect: number
): DonatedLibraryRecord {
  const qInfo = resolveTechniqueQualityInfo(tech);
  const clampedFloor = Math.max(1, Math.min(maxFloorForSect, qInfo.meta.order));
  const combatRole = inferTechniqueCombatRole(tech);
  const elementId = resolveElementForTechnique(tech);
  const contribCost = Math.round(reward.contribution * 0.9);
  const minDiscipleRank = Math.max(0, Math.min(4, FLOOR_REQUIREMENTS[clampedFloor - 1]?.minDiscipleRank ?? 0));

  return {
    id: `donated_${tech.id}_${Date.now()}`,
    floor: clampedFloor,
    tier: qInfo.tier,
    subRank: qInfo.subRank,
    combatRole,
    elementId,
    contribCost,
    minDiscipleRank,
    donatedAt: Date.now(),
    rewardContribution: reward.contribution,
    rewardStones: reward.spiritStones,
    rewardReputation: reward.reputation,
    technique: {
      ...tech,
      qualityTier: qInfo.tier,
      subRank: qInfo.subRank,
      combatRole,
      elementId,
      currentLayer: 1
    }
  };
}
