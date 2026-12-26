/**
 * Universal Entity Stat Engine & Backward-Compatible Legacy Migration
 * Synthesizes Six Primary Attributes -> Secondary Combat/Progression Stats
 * -> 18-Element Profile -> Destiny/Providence Snapshot for:
 *   1. Player Cultivator (migrates seamlessly from old base stats)
 *   2. Spirit Beasts (Companions)
 *   3. Outer Realm Monsters & Bosses (Shan Hai Jing)
 *   4. Sect NPCs (Disciples, Elders, Leaders, Arena, Trial Tower, Beast Clones)
 *   5. Journey Encounters (NPCs & Wild Beasts)
 */

import {
  AppLanguage,
  CultivatorState,
  SecretRealm,
  SpiritBeast
} from '../../types/cultivation';
import {
  ElementId,
  addElementalMapValue,
  inferElementsFromText,
  mapLegacyBeastElement
} from './elements';
import {
  EntityProvidenceSnapshot,
  EntityStatSheet,
  PrimarySixStats,
  SecondaryDerivedStats
} from './types';

function hashStr(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < (str || '').length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const DEFAULT_PRIMARY_STATS: PrimarySixStats = {
  mentalPower: 18,
  neuralReaction: 18,
  cellularIntensity: 22,
  qiSea: 20,
  wisdom: 16,
  luck: 15
};

/**
 * Fresh starter Six Primary Attributes tailored mildly by Destiny Providence.
 */
export function createStarterPrimaryStats(cultivator?: Partial<CultivatorState>): PrimarySixStats {
  const prov = cultivator?.destiny?.providence;
  return {
    mentalPower: Math.max(12, Math.round(16 + ((prov?.willpower ?? 50) - 50) * 0.14)),
    neuralReaction: Math.max(12, Math.round(16 + ((prov?.affinity ?? 50) - 50) * 0.1)),
    cellularIntensity: Math.max(14, Math.round(20 + ((prov?.longevity ?? 50) - 50) * 0.14)),
    qiSea: Math.max(14, Math.round(18 + ((prov?.affinity ?? 50) - 50) * 0.14)),
    wisdom: Math.max(12, Math.round(15 + ((prov?.comprehension ?? 50) - 50) * 0.16)),
    luck: Math.max(10, Math.round(14 + ((prov?.luck ?? prov?.fortune ?? 50) - 50) * 0.2))
  };
}

/**
 * Idempotent, power-preserving migration from legacy base stats
 * (`baseVitality`, `baseQi`, `baseDharmaAtk`, `basePhysAtk`, `baseDharmaDef`,
 *  `basePhysDef`, `baseSpeed`, `baseReaction`, `baseReflection`)
 * into the new Six Primary Attributes (`basePrimaryStats`).
 */
export function migrateLegacyBaseStatsToPrimary(
  state: Partial<CultivatorState> | null | undefined
): PrimarySixStats {
  if (!state) return { ...DEFAULT_PRIMARY_STATS };

  if (
    state.basePrimaryStats &&
    typeof state.basePrimaryStats.cellularIntensity === 'number' &&
    typeof state.basePrimaryStats.qiSea === 'number' &&
    typeof state.basePrimaryStats.mentalPower === 'number' &&
    typeof state.basePrimaryStats.neuralReaction === 'number' &&
    typeof state.basePrimaryStats.wisdom === 'number' &&
    typeof state.basePrimaryStats.luck === 'number'
  ) {
    return {
      mentalPower: Math.max(1, Math.round(state.basePrimaryStats.mentalPower)),
      neuralReaction: Math.max(1, Math.round(state.basePrimaryStats.neuralReaction)),
      cellularIntensity: Math.max(1, Math.round(state.basePrimaryStats.cellularIntensity)),
      qiSea: Math.max(1, Math.round(state.basePrimaryStats.qiSea)),
      wisdom: Math.max(1, Math.round(state.basePrimaryStats.wisdom)),
      luck: Math.max(1, Math.round(state.basePrimaryStats.luck))
    };
  }

  const baseVit = Math.max(100, state.baseVitality ?? 100);
  const baseQi = Math.max(50, state.baseQi ?? 50);
  const baseDAtk = Math.max(10, state.baseDharmaAtk ?? 10);
  const basePAtk = Math.max(10, state.basePhysAtk ?? 10);
  const baseDDef = Math.max(5, state.baseDharmaDef ?? 5);
  const basePDef = Math.max(5, state.basePhysDef ?? 5);
  const baseSpd = Math.max(0, state.baseSpeed ?? 0);
  const baseReac = Math.max(0, state.baseReaction ?? 0);
  const baseRefl = Math.max(0, state.baseReflection ?? 0);

  const prov = state.destiny?.providence;
  const maxMajor = Math.max(0, state.magicka?.majorIndex ?? 0, state.corporia?.majorIndex ?? 0);
  const divineSense = Math.max(40, state.soulState?.divineSense ?? 40);

  // Back-calculate cleanly so starter stats (~100/50/10/10/5/5) map near starter ~15-20
  // while high-realm saves scale smoothly without losing effective combat power.
  const cellularIntensity = Math.max(
    18,
    Math.round(20 + (baseVit - 100) * 0.085 + (basePAtk - 10) * 0.42 + (basePDef - 5) * 0.48)
  );
  const qiSea = Math.max(
    16,
    Math.round(18 + (baseQi - 50) * 0.14 + (baseDAtk - 10) * 0.45 + (baseDDef - 5) * 0.42)
  );
  const mentalPower = Math.max(
    14,
    Math.round(
      16 +
        (divineSense - 40) * 0.35 +
        (baseDAtk - 10) * 0.25 +
        (baseDDef - 5) * 0.28 +
        maxMajor * 12 +
        ((prov?.willpower ?? 50) - 50) * 0.12
    )
  );
  const neuralReaction = Math.max(
    14,
    Math.round(
      16 +
        baseSpd * 0.42 +
        baseReac * 0.42 +
        baseRefl * 0.38 +
        (basePAtk - 10) * 0.18 +
        maxMajor * 10
    )
  );
  const wisdom = Math.max(
    12,
    Math.round(
      15 +
        maxMajor * 11 +
        ((prov?.comprehension ?? 50) - 50) * 0.2 +
        (state.techniques?.length || 0) * 2
    )
  );
  const luck = Math.max(
    10,
    Math.round(
      14 +
        maxMajor * 6 +
        ((prov?.luck ?? prov?.fortune ?? 50) - 50) * 0.25 +
        ((prov?.opportunityAffinity ?? 1.0) - 1.0) * 10
    )
  );

  return {
    mentalPower,
    neuralReaction,
    cellularIntensity,
    qiSea,
    wisdom,
    luck
  };
}

/**
 * Computes consistent Effective Combat Power from secondary stats.
 */
export function computeEffectiveCombatPower(sec: {
  maxVitality: number;
  dharmaAtk: number;
  physAtk: number;
  dharmaDef: number;
  physDef: number;
  mentalAtk?: number;
  soulShield?: number;
}): number {
  return Math.round(
    sec.maxVitality * 0.25 +
      sec.dharmaAtk * 2 +
      sec.physAtk * 2 +
      sec.dharmaDef +
      sec.physDef +
      (sec.mentalAtk || 0) * 1.25 +
      (sec.soulShield || 0) * 0.85
  );
}

/**
 * Core formula converting Six Primary Attributes into Secondary Combat & Utility Stats.
 * Used identically for Player, Spirit Beasts, Monsters, Sect NPCs, and Journey Entities.
 */
export function deriveSecondaryFromPrimary(
  p: PrimarySixStats,
  realmMult = 1.0
): SecondaryDerivedStats {
  const m = Math.max(1, realmMult);

  const maxVitality = Math.max(100, Math.round((80 + p.cellularIntensity * 5.2 + p.qiSea * 0.8) * m));
  const hpRegen = Math.max(2, Math.round((p.cellularIntensity * 0.16 + p.wisdom * 0.06) * Math.sqrt(m)));
  const maxQi = Math.max(40, Math.round((35 + p.qiSea * 3.1 + p.mentalPower * 0.9) * m));
  const qiRegen = Math.max(2, Math.round((p.qiSea * 0.18 + p.wisdom * 0.08) * Math.sqrt(m)));

  const physAtk = Math.max(10, Math.round((8 + p.cellularIntensity * 1.45 + p.neuralReaction * 0.35) * m));
  const dharmaAtk = Math.max(10, Math.round((8 + p.qiSea * 1.4 + p.mentalPower * 0.45) * m));
  const mentalAtk = Math.max(8, Math.round((6 + p.mentalPower * 1.55 + p.wisdom * 0.3) * m));

  const physDef = Math.max(5, Math.round((4 + p.cellularIntensity * 0.95 + p.neuralReaction * 0.15) * m));
  const dharmaDef = Math.max(5, Math.round((4 + p.qiSea * 0.85 + p.mentalPower * 0.25) * m));
  const mentalDef = Math.max(5, Math.round((4 + p.mentalPower * 0.95 + p.wisdom * 0.2) * m));
  const soulShield = Math.max(15, Math.round((15 + p.mentalPower * 2.1 + p.qiSea * 0.5) * m));

  const speed = Math.max(20, Math.round(32 + p.neuralReaction * 1.35 + p.qiSea * 0.18));
  const reflection = Math.max(18, Math.round(28 + p.neuralReaction * 1.1 + p.cellularIntensity * 0.25 + p.mentalPower * 0.25));

  const critRate = Math.min(0.85, Math.max(0.05, Number((0.05 + p.luck * 0.0018 + p.wisdom * 0.0008 + p.neuralReaction * 0.0006).toFixed(3))));
  const critDamagePercent = Math.min(400, Math.round(160 + p.wisdom * 0.45 + p.cellularIntensity * 0.15 + p.luck * 0.2));
  const critResistancePercent = Math.min(55, Math.max(0, Math.round(p.cellularIntensity * 0.08 + p.luck * 0.12 + p.mentalPower * 0.05)));

  const accuracyPercent = Math.min(135, Math.round(92 + p.wisdom * 0.18 + p.neuralReaction * 0.12));
  const evasionPercent = Math.min(55, Math.max(3, Math.round(3 + Math.sqrt(Math.max(0, p.neuralReaction)) * 1.45 + p.luck * 0.1)));
  const counterRatePercent = Math.min(50, Math.max(2, Math.round(2 + Math.sqrt(Math.max(0, p.neuralReaction + p.cellularIntensity * 0.35)) * 1.1)));

  const armorPenetrationPercent = Math.min(60, Math.round(p.cellularIntensity * 0.12 + p.wisdom * 0.1));
  const dharmaPenetrationPercent = Math.min(60, Math.round(p.qiSea * 0.12 + p.wisdom * 0.12));
  const mentalPenetrationPercent = Math.min(60, Math.round(p.mentalPower * 0.14 + p.wisdom * 0.1));

  const tribulationMitigationPercent = Math.min(70, Math.max(0, Math.round(p.cellularIntensity * 0.16 + p.mentalPower * 0.1 + p.luck * 0.08)));

  const fortuneDropPercent = Math.min(85, Math.max(0, Math.round(p.luck * 0.55)));
  const cultivationEfficiencyPercent = Math.round(100 + p.wisdom * 0.65 + p.qiSea * 0.25);
  const comprehensionRatePercent = Math.round(100 + p.wisdom * 0.85 + p.mentalPower * 0.2);
  const forgeAlchemyBonusPercent = Math.min(65, Math.round(p.wisdom * 0.32 + p.qiSea * 0.08));
  const beastAffinityBonusPercent = Math.min(60, Math.round(p.mentalPower * 0.2 + p.luck * 0.22));

  return {
    physAtk,
    dharmaAtk,
    mentalAtk,
    critRate,
    critDamagePercent,
    accuracyPercent,
    armorPenetrationPercent,
    dharmaPenetrationPercent,
    mentalPenetrationPercent,
    maxVitality,
    hpRegen,
    maxQi,
    qiRegen,
    physDef,
    dharmaDef,
    mentalDef,
    soulShield,
    critResistancePercent,
    tribulationMitigationPercent,
    speed,
    evasionPercent,
    counterRatePercent,
    reflection,
    fortuneDropPercent,
    cultivationEfficiencyPercent,
    comprehensionRatePercent,
    forgeAlchemyBonusPercent,
    beastAffinityBonusPercent
  };
}

// ============================================================
// PROVIDENCE ARCHETYPES FOR NPC / BEAST / MONSTER
// ============================================================
const FATE_ARCHETYPES: {
  vi: string;
  en: string;
  de: string;
}[] = [
  { vi: 'Hoang Dã Cuồng Huyết', en: 'Wild Frenzy Blood', de: 'Wildes Rasereiblut' },
  { vi: 'Thanh Phong Hành Giả', en: 'Azure Gale Walker', de: 'Azurwind-Wanderer' },
  { vi: 'Bất Động Sơn Nhạc', en: 'Unmoving Mountain', de: 'Unbeweglicher Berg' },
  { vi: 'Huyền Âm Ẩn Giả', en: 'Nether Yin Hermit', de: 'Yin-Einsiedler' },
  { vi: 'Xích Dương Kiêu Tử', en: 'Crimson Sun Scion', de: 'Sonnenspross' },
  { vi: 'Lôi Đình Phá Kiếp', en: 'Thunder Tribulator', de: 'Donnerbrecher' },
  { vi: 'Tĩnh Tâm Ngộ Đạo', en: 'Serene Dao Seeker', de: 'Ruhiger Dao-Sucher' },
  { vi: 'Phúc Duyên Thâm Hậu', en: 'Blessed Fortune', de: 'Gesegnetes Glück' },
  { vi: 'Sát Phạt Kiếm Tâm', en: 'Slaying Sword Heart', de: 'Schwertherz' },
  { vi: 'Thái Cổ Di Huyết', en: 'Primordial Remnant', de: 'Urzeit-Erbe' }
];

function buildSeededProvidence(
  seed: number,
  rarity: EntityProvidenceSnapshot['rarity']
): EntityProvidenceSnapshot {
  const arch = FATE_ARCHETYPES[seed % FATE_ARCHETYPES.length];
  const base =
    rarity === 'IMMORTAL' ? 88 :
    rarity === 'SAINT' ? 76 :
    rarity === 'HEAVEN' ? 66 :
    rarity === 'EARTH' ? 54 : 42;
  const spread = (offset: number) => Math.max(15, Math.min(99, base + ((seed + offset * 17) % 19) - 9));
  return {
    fateNameVi: arch.vi,
    fateNameEn: arch.en,
    fateNameDe: arch.de,
    rarity,
    luck: spread(1),
    fortune: spread(2),
    comprehension: spread(3),
    willpower: spread(4),
    karma: ((seed % 120) - 45),
    opportunityAffinity: Number((0.85 + (base - 40) * 0.014 + ((seed % 15) / 100)).toFixed(2))
  };
}

function rarityFromRank(rank: number, isBoss?: boolean): EntityProvidenceSnapshot['rarity'] {
  if (rank >= 10 || (rank >= 9 && isBoss)) return 'IMMORTAL';
  if (rank >= 8 || isBoss) return 'SAINT';
  if (rank >= 6) return 'HEAVEN';
  if (rank >= 4) return 'EARTH';
  return 'MORTAL';
}

// ============================================================
// 1. SPIRIT BEAST STAT SHEET
// ============================================================
export function buildSpiritBeastStatSheet(
  beast: SpiritBeast,
  lang: AppLanguage = 'vi'
): EntityStatSheet {
  const seed = hashStr(beast.id || beast.name);
  const lvl = Math.max(1, beast.level || 1);
  const affinity = Math.max(0, beast.affinity || 0);
  const primaryEl: ElementId = mapLegacyBeastElement(beast.element);

  const growth = 1 + (lvl - 1) * 0.22 + affinity * 0.005;
  const baseATK = Math.max(10, beast.bonusAtk || 15);
  const primary: PrimarySixStats = {
    mentalPower: Math.round((16 + baseATK * 0.55 + (primaryEl === 'YIN_YANG' || primaryEl === 'YIN' ? 8 : 0)) * growth),
    neuralReaction: Math.round((18 + baseATK * 0.5 + (primaryEl === 'WIND' || primaryEl === 'LIGHTNING' ? 9 : 0)) * growth),
    cellularIntensity: Math.round((20 + baseATK * 0.6 + (primaryEl === 'EARTH' || primaryEl === 'FIRE' ? 7 : 0)) * growth),
    qiSea: Math.round((18 + (beast.bonusQiRate || 1) * 10 + (primaryEl === 'WATER' || primaryEl === 'ICE' ? 8 : 0)) * growth),
    wisdom: Math.round((15 + lvl * 1.8 + affinity * 0.15) * (1 + (lvl - 1) * 0.08)),
    luck: Math.round(18 + affinity * 0.28 + (seed % 12))
  };

  const secondary = deriveSecondaryFromPrimary(primary, 1 + (lvl - 1) * 0.06);
  const amp: Partial<Record<ElementId, number>> = {};
  const res: Partial<Record<ElementId, number>> = {};
  addElementalMapValue(amp, primaryEl, Math.round(12 + lvl * 1.6));
  addElementalMapValue(res, primaryEl, Math.round(10 + lvl * 1.2));

  const rarity: EntityProvidenceSnapshot['rarity'] =
    lvl >= 25 ? 'IMMORTAL' : lvl >= 18 ? 'SAINT' : lvl >= 12 ? 'HEAVEN' : lvl >= 6 ? 'EARTH' : 'MORTAL';

  const beastName =
    lang === 'vi' ? beast.vietnameseName : lang === 'de' ? beast.germanName || beast.name : beast.name;

  return {
    kind: 'SPIRIT_BEAST',
    id: beast.id,
    name: beastName,
    subtitle: lang === 'vi' ? beast.title : beast.englishTitle || beast.title,
    tierLabel: `Lv.${lvl}/${beast.maxLevel}`,
    primary,
    secondary,
    elements: {
      primaryElement: primaryEl,
      secondaryElement: null,
      amplification: amp,
      resistance: res
    },
    providence: buildSeededProvidence(seed, rarity),
    effectiveCombatPower: computeEffectiveCombatPower(secondary),
    skillSummary: {
      name: lang === 'vi' ? beast.skillName : beast.englishSkillName || beast.skillName,
      description: lang === 'vi' ? beast.skillDesc : beast.englishSkillDesc || beast.skillDesc
    },
    sourceLabel: lang === 'vi' ? 'Linh Thú Đồng Hành' : lang === 'de' ? 'Geisterbegleiter' : 'Spirit Companion'
  };
}

// ============================================================
// 2. OUTER REALM MONSTER / BOSS STAT SHEET
// ============================================================
export function buildMonsterStatSheet(
  monster: SecretRealm['monsters'][number],
  lang: AppLanguage = 'vi'
): EntityStatSheet {
  const seed = hashStr(monster.id || monster.name);
  const rank = Math.max(1, Math.min(12, monster.beastRank || 1));
  const isBoss = Boolean(monster.isBoss || monster.role === 'BOSS');
  const isElite = Boolean(monster.isElite || monster.role === 'ELITE');
  const trait = monster.combatTrait || 'BALANCED';

  const textHint = `${monster.name} ${monster.vietnameseName} ${monster.elementAbility || ''} ${monster.meatTrait || ''} ${monster.description || ''}`;
  const inferred = inferElementsFromText(textHint);
  const primaryEl: ElementId =
    inferred[0] ||
    (monster.meatTrait === 'FIERY' ? 'FIRE' :
     monster.meatTrait === 'FROST' ? 'ICE' :
     monster.meatTrait === 'VENOMOUS' ? 'WOOD' :
     monster.meatTrait === 'CORRUPT' ? 'YIN' :
     monster.meatTrait === 'DIVINE' ? 'YANG' :
     (['FIRE', 'WATER', 'EARTH', 'WIND', 'LIGHTNING', 'WOOD', 'ICE', 'MAGMA', 'YIN', 'YANG'] as ElementId[])[seed % 10]);
  const secondaryEl: ElementId | null = inferred[1] && inferred[1] !== primaryEl ? inferred[1] : null;

  // Scale primary attributes directly from monster HP/ATK so combat stays balanced with real stats
  const hpFactor = Math.max(1, monster.hp / 160);
  const atkFactor = Math.max(1, monster.atk / 18);
  const roleBoost = isBoss ? 1.25 : isElite ? 1.1 : 1.0;

  const mentalBias = trait === 'DANGEROUS_SOUL' || monster.soulShatterSkill ? 1.45 : 0.92;
  const bodyBias = trait === 'STRONG_SHIELD' || trait === 'HIGH_POWER' ? 1.28 : 1.0;
  const reactBias = trait === 'VENOMOUS' || isBoss ? 1.2 : 0.95;

  const primary: PrimarySixStats = {
    mentalPower: Math.max(10, Math.round((12 + atkFactor * 6.5 * mentalBias) * roleBoost)),
    neuralReaction: Math.max(10, Math.round((12 + atkFactor * 5.8 * reactBias + (seed % 8)) * roleBoost)),
    cellularIntensity: Math.max(14, Math.round((14 + hpFactor * 7.2 * bodyBias) * roleBoost)),
    qiSea: Math.max(10, Math.round((12 + atkFactor * 6.0 + (secondaryEl ? 6 : 0)) * roleBoost)),
    wisdom: Math.max(8, Math.round((10 + rank * 8 + (isBoss ? 16 : isElite ? 8 : 0)))),
    luck: Math.max(8, Math.round((10 + rank * 5 + (seed % 18))))
  };

  const derived = deriveSecondaryFromPrimary(primary, 1.0);
  // Align HP & core attack tightly to authored monster encounters while exposing full unified secondary profile
  const secondary: SecondaryDerivedStats = {
    ...derived,
    maxVitality: Math.max(40, Math.round(monster.hp)),
    physAtk: Math.max(8, Math.round(monster.atk * (trait === 'HIGH_POWER' ? 1.08 : 0.95))),
    dharmaAtk: Math.max(8, Math.round(monster.atk * (primaryEl === 'YIN' || primaryEl === 'LIGHTNING' || primaryEl === 'FIRE' ? 1.06 : 0.88))),
    mentalAtk: Math.max(6, Math.round(monster.atk * (monster.soulShatterSkill || trait === 'DANGEROUS_SOUL' ? 1.15 : 0.72))),
    physDef: Math.max(4, Math.round(monster.atk * (trait === 'STRONG_SHIELD' ? 0.52 : 0.34))),
    dharmaDef: Math.max(4, Math.round(monster.atk * (trait === 'STRONG_SHIELD' ? 0.45 : 0.3)))
  };

  const amp: Partial<Record<ElementId, number>> = {};
  const res: Partial<Record<ElementId, number>> = {};
  const baseAff = 8 + rank * 3 + (isBoss ? 14 : isElite ? 7 : 0);
  addElementalMapValue(amp, primaryEl, baseAff);
  addElementalMapValue(res, primaryEl, Math.round(baseAff * 1.15));
  if (secondaryEl) {
    addElementalMapValue(amp, secondaryEl, Math.round(baseAff * 0.55));
    addElementalMapValue(res, secondaryEl, Math.round(baseAff * 0.65));
  }

  const mName =
    lang === 'vi' ? monster.vietnameseName : lang === 'de' ? monster.germanName || monster.name : monster.name;

  return {
    kind: 'MONSTER',
    id: monster.id,
    name: mName,
    subtitle: isBoss
      ? lang === 'vi' ? 'Chủ Tể / Đại Yêu' : lang === 'de' ? 'Boss / Großbestie' : 'Boss / Sovereign'
      : isElite
      ? lang === 'vi' ? 'Tinh Anh Yêu Thú' : lang === 'de' ? 'Elite-Bestie' : 'Elite Beast'
      : lang === 'vi' ? 'Yêu Thú Ngoại Vực' : lang === 'de' ? 'Außenreich-Bestie' : 'Outer Realm Beast',
    tierLabel: `${lang === 'vi' ? 'Bậc' : lang === 'de' ? 'Rang' : 'Rank'} ${rank}`,
    primary,
    secondary,
    elements: {
      primaryElement: primaryEl,
      secondaryElement: secondaryEl,
      amplification: amp,
      resistance: res
    },
    providence: buildSeededProvidence(seed, rarityFromRank(rank, isBoss)),
    effectiveCombatPower: computeEffectiveCombatPower(secondary),
    skillSummary: monster.elementAbility
      ? {
          name: lang === 'vi' ? 'Dị Năng Yêu Thú' : lang === 'de' ? 'Bestienfähigkeit' : 'Beast Ability',
          description: monster.elementAbility
        }
      : undefined,
    sourceLabel: lang === 'vi' ? 'Sơn Hải Kinh' : lang === 'de' ? 'Shan Hai Jing' : 'Shan Hai Jing'
  };
}

// ============================================================
// 3. SECT NPC / DISCIPLE / ELDER / LEADER / ARENA / TOWER STAT SHEET
// ============================================================
export interface SectNpcInput {
  id: string;
  name: string;
  rankIndex: number;
  rankTitleVi: string;
  rankTitleEn: string;
  rankTitleDe: string;
  power: number;
  maxHp: number;
  atk: number;
  def: number;
  speed?: number;
  reaction?: number;
  reflection?: number;
  isLeader?: boolean;
  isBeastClone?: boolean;
  treasureName?: string;
  treasureSkill?: string;
  sectName?: string;
  sectSpecialtyCore?: 'PHAP_TU' | 'THE_TU' | 'KHI_TU' | 'HON_TU' | null;
}

export function buildSectNpcStatSheet(
  npc: SectNpcInput,
  lang: AppLanguage = 'vi'
): EntityStatSheet {
  const seed = hashStr(npc.id || npc.name);
  const rankIdx = Math.max(0, npc.rankIndex || 0);
  const textHint = `${npc.name} ${npc.sectName || ''} ${npc.treasureName || ''} ${npc.treasureSkill || ''}`;
  const inferred = inferElementsFromText(textHint);

  const poolElements: ElementId[] = [
    'FIRE', 'WATER', 'EARTH', 'WIND', 'LIGHTNING', 'YIN', 'YANG',
    'WOOD', 'ICE', 'MAGMA', 'STORM', 'SCORCH', 'BLAZE', 'MAGNET', 'YIN_YANG'
  ];
  const primaryEl: ElementId = inferred[0] || poolElements[seed % poolElements.length];
  const secondaryEl: ElementId | null = inferred[1] && inferred[1] !== primaryEl ? inferred[1] : null;

  const core = npc.sectSpecialtyCore || null;
  const powerScale = Math.max(1, npc.power / 120);
  const baseStat = Math.max(14, Math.round(14 + Math.pow(powerScale, 0.72) * 10));

  const primary: PrimarySixStats = {
    mentalPower: Math.round(baseStat * (core === 'HON_TU' ? 1.32 : core === 'PHAP_TU' ? 1.12 : 0.94)),
    neuralReaction: Math.round(baseStat * (core === 'KHI_TU' ? 1.2 : 1.0) + (npc.speed ? Math.round(npc.speed * 0.12) : 0)),
    cellularIntensity: Math.round(baseStat * (core === 'THE_TU' ? 1.34 : 0.98)),
    qiSea: Math.round(baseStat * (core === 'PHAP_TU' ? 1.32 : 0.98)),
    wisdom: Math.round(baseStat * (npc.isLeader ? 1.25 : 0.96) + rankIdx * 5),
    luck: Math.max(12, Math.round(16 + rankIdx * 8 + (seed % 22) + (npc.isLeader ? 10 : 0)))
  };

  const derived = deriveSecondaryFromPrimary(primary, 1.0);
  const secondary: SecondaryDerivedStats = {
    ...derived,
    maxVitality: Math.max(100, Math.round(npc.maxHp)),
    physAtk: Math.max(10, Math.round(npc.atk * (core === 'THE_TU' || core === 'KHI_TU' ? 1.1 : 0.92))),
    dharmaAtk: Math.max(10, Math.round(npc.atk * (core === 'PHAP_TU' ? 1.12 : 0.9))),
    mentalAtk: Math.max(8, Math.round(npc.atk * (core === 'HON_TU' ? 1.18 : 0.78))),
    physDef: Math.max(5, Math.round(npc.def * (core === 'THE_TU' ? 1.12 : 0.95))),
    dharmaDef: Math.max(5, Math.round(npc.def * (core === 'PHAP_TU' ? 1.1 : 0.95))),
    speed: Math.max(25, Math.round(npc.speed ?? derived.speed)),
    reflection: Math.max(22, Math.round(npc.reflection ?? derived.reflection))
  };

  const amp: Partial<Record<ElementId, number>> = {};
  const res: Partial<Record<ElementId, number>> = {};
  const affScale = 10 + rankIdx * 5 + (npc.isLeader ? 12 : 0);
  addElementalMapValue(amp, primaryEl, affScale);
  addElementalMapValue(res, primaryEl, Math.round(affScale * 0.9));
  if (secondaryEl) {
    addElementalMapValue(amp, secondaryEl, Math.round(affScale * 0.55));
    addElementalMapValue(res, secondaryEl, Math.round(affScale * 0.5));
  }

  const rarity: EntityProvidenceSnapshot['rarity'] =
    npc.isLeader && npc.power >= 120000 ? 'IMMORTAL' :
    npc.isLeader || rankIdx >= 4 ? 'SAINT' :
    rankIdx >= 3 ? 'HEAVEN' :
    rankIdx >= 1 ? 'EARTH' : 'MORTAL';

  return {
    kind: 'SECT_NPC',
    id: npc.id,
    name: npc.name,
    subtitle: lang === 'vi' ? npc.rankTitleVi : lang === 'de' ? npc.rankTitleDe : npc.rankTitleEn,
    tierLabel: npc.sectName || (lang === 'vi' ? 'Tông Môn' : lang === 'de' ? 'Sekte' : 'Sect'),
    primary,
    secondary,
    elements: {
      primaryElement: primaryEl,
      secondaryElement: secondaryEl,
      amplification: amp,
      resistance: res
    },
    providence: buildSeededProvidence(seed, rarity),
    effectiveCombatPower: Math.max(npc.power, computeEffectiveCombatPower(secondary)),
    skillSummary: npc.treasureName
      ? {
          name: npc.treasureName,
          description: npc.treasureSkill || ''
        }
      : undefined,
    sourceLabel: npc.isBeastClone
      ? lang === 'vi' ? 'Hóa Thân Yêu Thú' : lang === 'de' ? 'Bestien-Klon' : 'Beast Clone'
      : lang === 'vi' ? 'Tu Sĩ Tông Môn' : lang === 'de' ? 'Sekten-Kultivierender' : 'Sect Cultivator'
  };
}

// ============================================================
// 4. JOURNEY ENCOUNTER ENTITY STAT SHEET
// ============================================================
export function buildJourneyEntityStatSheet(params: {
  id: string;
  name: string;
  kind: 'NPC' | 'BEAST';
  mapTier: 'MORTAL' | 'EARTH' | 'HEAVEN' | 'SAINT' | 'IMMORTAL';
  description: string;
  lang?: AppLanguage;
}): EntityStatSheet {
  const { id, name, kind, mapTier, description, lang = 'vi' } = params;
  const seed = hashStr(`${id}_${name}`);
  const tierScale =
    mapTier === 'IMMORTAL' ? 14 :
    mapTier === 'SAINT' ? 8 :
    mapTier === 'HEAVEN' ? 4.5 :
    mapTier === 'EARTH' ? 2.2 : 1.0;

  const inferred = inferElementsFromText(`${name} ${description}`);
  const fallbackPool: ElementId[] = ['WIND', 'FIRE', 'WATER', 'EARTH', 'LIGHTNING', 'WOOD', 'ICE', 'YIN', 'YANG'];
  const primaryEl: ElementId = inferred[0] || fallbackPool[seed % fallbackPool.length];
  const secondaryEl: ElementId | null = inferred[1] && inferred[1] !== primaryEl ? inferred[1] : null;

  const baseVal = Math.round(18 * tierScale);
  const primary: PrimarySixStats = {
    mentalPower: Math.round(baseVal * (kind === 'NPC' ? 1.1 : 0.9) + (seed % 8)),
    neuralReaction: Math.round(baseVal * (kind === 'BEAST' ? 1.12 : 1.0) + ((seed + 3) % 8)),
    cellularIntensity: Math.round(baseVal * (kind === 'BEAST' ? 1.18 : 0.96) + ((seed + 5) % 8)),
    qiSea: Math.round(baseVal * (kind === 'NPC' ? 1.12 : 0.92) + ((seed + 7) % 8)),
    wisdom: Math.round(baseVal * (kind === 'NPC' ? 1.2 : 0.78) + ((seed + 11) % 8)),
    luck: Math.round(18 + tierScale * 4 + ((seed + 13) % 20))
  };

  const secondary = deriveSecondaryFromPrimary(primary, 1 + (tierScale - 1) * 0.25);
  const amp: Partial<Record<ElementId, number>> = {};
  const res: Partial<Record<ElementId, number>> = {};
  const affVal = Math.round(8 + tierScale * 3);
  addElementalMapValue(amp, primaryEl, affVal);
  addElementalMapValue(res, primaryEl, Math.round(affVal * 0.85));
  if (secondaryEl) {
    addElementalMapValue(amp, secondaryEl, Math.round(affVal * 0.5));
    addElementalMapValue(res, secondaryEl, Math.round(affVal * 0.5));
  }

  return {
    kind: 'JOURNEY_ENTITY',
    id,
    name,
    subtitle:
      kind === 'BEAST'
        ? lang === 'vi' ? 'Linh/Yêu Thú Du Hành' : lang === 'de' ? 'Reise-Bestie' : 'Wandering Beast'
        : lang === 'vi' ? 'Kỳ Nhân / Tu Sĩ Hành Đạo' : lang === 'de' ? 'Wander-Kultivierender' : 'Wandering Cultivator',
    tierLabel: mapTier,
    primary,
    secondary,
    elements: {
      primaryElement: primaryEl,
      secondaryElement: secondaryEl,
      amplification: amp,
      resistance: res
    },
    providence: buildSeededProvidence(seed, mapTier),
    effectiveCombatPower: computeEffectiveCombatPower(secondary),
    sourceLabel: lang === 'vi' ? 'Hành Trình Tu Luyện' : lang === 'de' ? 'Kultivierungsreise' : 'Cultivation Journey'
  };
}
