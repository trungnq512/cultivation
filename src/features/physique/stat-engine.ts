import { CultivatorState } from '../../types/cultivation';
import {
  MAGICKA_REALMS,
  CORPORIA_REALMS,
  SWORD_QI_REALMS,
  SOUL_REALMS,
  hasActiveTechnique
} from '../../utils/cultivationData';
import {
  PHYSIQUE_REGISTRY,
  getDomainRequirements,
  getEvilPhysiqueQiModifiers
} from './registry';
import { calculateTotalDipperBonuses } from '../corporia/bigDipperData';
import { evaluateDestinySoulAffinity } from '../providence/registry';
import { getBlacksmithMasteryInfo } from '../cores/core-engine';
import {
  computePlayerElementalProfile,
  mapLegacyBeastElement
} from '../stats/elements';
import {
  EntityElementalProfile,
  PrimarySixStats
} from '../stats/types';
import {
  buildSpiritBeastStatSheet,
  migrateLegacyBaseStatsToPrimary
} from '../stats/entity-stats';
import { QI_ABSORPTION_BALANCE_MULTIPLIER } from '../cultivation/breath-balance';

export interface ActiveStatBreakdownSource {
  id: string;
  labelVi: string;
  labelEn: string;
  labelDe: string;
  summaryVi: string;
  summaryEn: string;
  summaryDe: string;
  active: boolean;
}

export interface ComputedCultivatorStats {
  vitality: number;
  maxVitality: number;
  qi: number;
  maxQi: number;
  dharmaAtk: number;
  physAtk: number;
  dharmaDef: number;
  physDef: number;
  gatherSpeed: number;
  qiRatePerSec: number;
  critRate: number;
  critDamagePercent: number;
  evasionPercent: number;
  armorPenetrationPercent: number;
  dharmaPenetrationPercent: number;
  soulPower: number;
  soulShield: number;
  tribulationMitigationPercent: number;
  cultivationEfficiencyPercent: number;
  comprehensionRatePercent: number;
  forgeAlchemyBonusPercent: number;
  fortuneDropPercent: number;
  soulExpMultiplier: number;
  canAwakenSoul: boolean;
  soulCoreScaleMultiplier: number;
  blacksmithLevel: number;
  activeCoresCount: number;
  isDomainActive: boolean;
  effectiveCombatPower: number;
  genderHarmonyMultiplier: number;
  genderHarmonyLabel: string;
  isConflicting: boolean;
  qiCostMultiplier: number;
  divineSense: number;
  speed: number;
  reflection: number;
  reaction: number;
  awakeningBonusPercent: number;
  secondaryHarmonyPercent: number;
  // New unified Six Primary Attributes & Elemental Profile
  primaryStats: PrimarySixStats;
  mentalAtk: number;
  mentalDef: number;
  mentalPenetrationPercent: number;
  hpRegen: number;
  qiRegen: number;
  accuracyPercent: number;
  critResistancePercent: number;
  counterRatePercent: number;
  beastAffinityBonusPercent: number;
  elements: EntityElementalProfile;
  activeBreakdowns: ActiveStatBreakdownSource[];
}

export function calculatePhysiqueStats() {
  return {};
}

export function calculateCultivatorStats(cultivator: CultivatorState): ComputedCultivatorStats {
  const lang = cultivator?.language || 'vi';
  const cores = cultivator?.cores?.cores;

  const isMagActive = cores?.PHAP_TU?.state === 'ACTIVE';
  const isCorpActive = cores?.THE_TU?.state === 'ACTIVE';
  const isKhiActive = cores?.KHI_TU?.state === 'ACTIVE';
  const isHonActive = cores?.HON_TU?.state === 'ACTIVE';
  const activeCoresCount = [isMagActive, isCorpActive, isKhiActive, isHonActive].filter(Boolean).length;

  const magMajor = Math.max(0, cultivator?.magicka?.majorIndex ?? 0);
  const magSub = Math.max(1, cultivator?.magicka?.subLevel ?? 1);
  const corpMajor = Math.max(0, cultivator?.corporia?.majorIndex ?? 0);
  const corpSub = Math.max(1, cultivator?.corporia?.subLevel ?? 1);

  const khiCore = cores?.KHI_TU;
  const honCore = cores?.HON_TU;
  const khiMajor = Math.max(0, khiCore?.majorIndex ?? 0);
  const khiSub = Math.max(1, khiCore?.subLevel ?? 1);
  const honMajor = Math.max(0, honCore?.majorIndex ?? 0);
  const honSub = Math.max(1, honCore?.subLevel ?? 1);

  // Locked cores do not grant realm progression multipliers
  const magMult = isMagActive ? (MAGICKA_REALMS[magMajor]?.statMultiplier || 1) + magSub * 0.1 : 1.0;
  const corpMult = isCorpActive ? (CORPORIA_REALMS[corpMajor]?.statMultiplier || 1) + corpSub * 0.1 : 1.0;
  const khiMult = isKhiActive ? (SWORD_QI_REALMS[khiMajor]?.statMultiplier || 1) + khiSub * 0.1 : 1.0;
  const honMult = isHonActive ? (SOUL_REALMS[honMajor]?.statMultiplier || 1) + honSub * 0.1 : 1.0;

  const activeMults = [
    ...(isMagActive ? [magMult] : []),
    ...(isCorpActive ? [corpMult] : []),
    ...(isKhiActive ? [khiMult] : []),
    ...(isHonActive ? [honMult] : [])
  ];
  const avgMult = activeMults.length > 0
    ? activeMults.reduce((sum, val) => sum + val, 0) / activeMults.length
    : 1.0;

  // 1. Primary Physique & Awakening Stages
  const phy = PHYSIQUE_REGISTRY[cultivator?.physiqueState?.primaryId || cultivator?.specialPhysique?.id || 'physique_mortal_none'];
  const mods = phy?.modifiers || {};
  const isDomainActive = Boolean(cultivator?.physiqueState?.isDomainActive);
  const evilMods = getEvilPhysiqueQiModifiers(phy);
  const domainReqs = getDomainRequirements(phy, isHonActive ? honMajor : 0, isMagActive ? magMajor : 0);

  const awakeningStage = Math.max(0, cultivator?.physiqueState?.awakeningStage ?? 1);
  const unlockedAwakeningStages = Array.isArray(phy?.awakeningStages)
    ? phy.awakeningStages.filter(s => s.stage <= awakeningStage)
    : [];
  const awakeningBonusRatio = unlockedAwakeningStages.reduce(
    (sum, s) => sum + (s.statMultiplierBonus || 0),
    0
  );
  const awakeningBonusPercent = Math.round(awakeningBonusRatio * 100);
  const awakeningMult = 1 + awakeningBonusRatio;

  const preferredGender = phy?.genderConfig?.preferredGender || 'ALL';
  const genderHarmonyMultiplier =
    preferredGender === 'ALL' || preferredGender === cultivator?.gender ? 1.1 : 1.0;
  const genderHarmonyLabel =
    preferredGender === 'ALL'
      ? lang === 'en'
        ? 'Yin-Yang Balanced'
        : lang === 'de'
        ? 'Yin-Yang Ausgeglichen'
        : 'Cân bằng Âm Dương'
      : preferredGender === cultivator?.gender
      ? lang === 'en'
        ? 'Harmonious (+10%)'
        : lang === 'de'
        ? 'Harmonisch (+10%)'
        : 'Tương Hợp (+10%)'
      : lang === 'en'
      ? 'Neutral'
      : lang === 'de'
      ? 'Neutral'
      : 'Bình Thường';

  // 2. Secondary Physique
  const secondaryId = cultivator?.physiqueState?.secondaryId;
  const secondaryPhy = secondaryId ? PHYSIQUE_REGISTRY[secondaryId] : null;
  const secMods = secondaryPhy?.modifiers || {};
  const isConflicting = Boolean(
    secondaryPhy &&
      phy?.conflictingArtTags?.some(tag => secondaryPhy.tags?.includes(tag))
  );
  const secondaryHarmonyPercent = secondaryPhy ? (isConflicting ? -25 : 15) : 0;
  const secondaryHarmonyMult = secondaryPhy ? (isConflicting ? 0.75 : 1.15) : 1.0;

  const combinedVitalityPct = (mods.vitalityBonusPercent || 0) + (secMods.vitalityBonusPercent || 0) * 0.5;
  const combinedDharmaAtkPct = (mods.dharmaAtkBonusPercent || 0) + (secMods.dharmaAtkBonusPercent || 0) * 0.5;
  const combinedPhysAtkPct = (mods.physAtkBonusPercent || 0) + (secMods.physAtkBonusPercent || 0) * 0.5;
  const combinedDefPct = (mods.defenseBonusPercent || 0) + (secMods.defenseBonusPercent || 0) * 0.5;
  const combinedQiRateFlat = (mods.qiRateBonus || 0) + (secMods.qiRateBonus || 0) * 0.5;
  const combinedCritBonus = (mods.critRateBonus || 0) + (secMods.critRateBonus || 0) * 0.5;

  // 3. Innate Destiny Traits & Full Providence Attributes
  const destiny = cultivator?.destiny;
  const prov = destiny?.providence;
  const provLuck = Math.max(0, prov?.luck ?? 50);
  const provFortune = Math.max(0, prov?.fortune ?? 50);
  const provComp = Math.max(0, prov?.comprehension ?? 50);
  const provKarma = prov?.karma ?? 0;
  const provWill = Math.max(0, prov?.willpower ?? 50);
  const provLongevity = Math.max(0, prov?.longevity ?? 50);
  const provAffinity = Math.max(0, prov?.affinity ?? 50);
  const provOpp = Math.max(0.5, prov?.opportunityAffinity ?? 1.0);

  const rootAbsorption = Math.max(0, destiny?.spiritualRoot?.absorptionRateBonus ?? 0);
  const rootPurity = Math.max(0, destiny?.spiritualRoot?.purity ?? 50);
  const bloodlinePurity = Math.max(0, destiny?.bloodline?.purityPercentage ?? 0);
  const daoBoneComp = Math.max(0, destiny?.daoBone?.comprehensionBonusPercent ?? 0);
  const soulRangeBonus = Math.max(0, Math.round(((destiny?.soulAptitude?.divineSenseRangeMeters ?? 60) - 60) * 0.35));
  const illusionResDef = Math.max(0, Math.round((destiny?.soulAptitude?.illusionResistancePercent ?? 0) * 0.4));
  const bloodlineBodyPct = bloodlinePurity * 0.15;
  const longevityVitalityPct = Math.max(0, (provLongevity - 50) * 0.25);

  const soulAffinity = evaluateDestinySoulAffinity(destiny);
  const soulExpMultiplier = soulAffinity.soulExpMultiplier;
  const canAwakenSoul = soulAffinity.canAwakenSoul;

  // 4. Techniques & Equipment (including Blacksmith enhanceLevel scaling)
  const techs = cultivator?.techniques || [];
  const techBonus = techs.reduce(
    (acc, t) => ({
      qiRate: acc.qiRate + (t.bonus?.qiRate || 0) * (t.currentLayer || 1),
      maxVitality: acc.maxVitality + (t.bonus?.maxVitality || 0) * (t.currentLayer || 1),
      dharmaAtk: acc.dharmaAtk + (t.bonus?.dharmaAtk || 0) * (t.currentLayer || 1),
      physAtk: acc.physAtk + (t.bonus?.physAtk || 0) * (t.currentLayer || 1),
      defense: acc.defense + (t.bonus?.defense || 0) * (t.currentLayer || 1),
      critRate: acc.critRate + (t.bonus?.critRate || 0) * (t.currentLayer || 1)
    }),
    { qiRate: 0, maxVitality: 0, dharmaAtk: 0, physAtk: 0, defense: 0, critRate: 0 }
  );

  const equipItems = Object.values(cultivator?.equipment || {}).filter(Boolean);
  const totalEnhanceLevels = equipItems.reduce((sum, item) => sum + Math.max(0, item?.enhanceLevel || 0), 0);
  const equipBonus = equipItems.reduce(
    (acc, item) => {
      const enhMult = 1 + Math.max(0, item?.enhanceLevel || 0) * 0.15;
      return {
        vitality: acc.vitality + Math.round((item?.stats?.vitality || 0) * enhMult),
        dharmaAtk: acc.dharmaAtk + Math.round((item?.stats?.dharmaAtk || 0) * enhMult),
        physAtk: acc.physAtk + Math.round((item?.stats?.physAtk || 0) * enhMult),
        defense: acc.defense + Math.round((item?.stats?.defense || 0) * enhMult),
        critRate: acc.critRate + (item?.stats?.critRate || 0) * (1 + Math.max(0, item?.enhanceLevel || 0) * 0.05)
      };
    },
    { vitality: 0, dharmaAtk: 0, physAtk: 0, defense: 0, critRate: 0 }
  );

  // 5. Big Dipper Formation + Body Passive Traits + Elemental Resistances
  const dipperTotals = calculateTotalDipperBonuses(cultivator?.corporiaTraining);
  const passiveTraits = cultivator?.corporiaTraining?.passiveTraits || [];
  const hasLightningBody = passiveTraits.includes('Unarmed Lightning Body');
  const hasHerbalBody = passiveTraits.includes('Herbal Body Tempered');
  const extraTraitCount = passiveTraits.filter(
    t => t !== 'Unarmed Lightning Body' && t !== 'Herbal Body Tempered'
  ).length;

  const res = cultivator?.corporiaTraining?.resistances || {
    lava: 0,
    ice: 0,
    gravity: 0,
    thunder: 0,
    poison: 0,
    void: 0
  };
  const avgResistance =
    ((res.lava || 0) + (res.ice || 0) + (res.gravity || 0) + (res.thunder || 0) + (res.poison || 0) + (res.void || 0)) / 6;

  const traitVitalityFlat = (hasLightningBody ? 120 : 0) + (hasHerbalBody ? 160 : 0) + extraTraitCount * 75;
  const traitPhysAtkPct = (hasLightningBody ? 12 : 0) + extraTraitCount * 4;
  const traitDefPct = (hasLightningBody ? 12 : 0) + (hasHerbalBody ? 8 : 0) + extraTraitCount * 4 + Math.round(avgResistance * 0.12);
  const traitVitalityPct = (hasHerbalBody ? 10 : 0) + extraTraitCount * 5;
  const traitQiRegenFlat = hasHerbalBody ? 1.2 : 0;

  const acupointBonus = {
    vitality: dipperTotals.vitality + traitVitalityFlat,
    physAtk: dipperTotals.physAtk,
    physDef: dipperTotals.physDef
  };

  // 6. Weapon Core & Sect Blacksmith Mastery
  const blacksmithInfo = getBlacksmithMasteryInfo(cultivator?.blacksmithState?.masteryExp || 0);
  const swordGrade = Math.max(1, cultivator?.swordState?.natalSwordGrade || 1);
  const stelesComprehended = Math.max(0, cultivator?.swordState?.stelesComprehended || 0);
  const formationBlades = Math.max(1, cultivator?.swordState?.formationBlades || 1);
  const swordIntent = Math.max(0, cultivator?.swordState?.swordIntent || 0);

  const weaponActiveFactor = isKhiActive ? 1 : 0.25;
  const natalSwordPhysAtk = Math.round(
    ((swordGrade - 1) * 18 +
      stelesComprehended * 12 +
      Math.round((formationBlades - 1) * 2.5) +
      Math.round(swordIntent * 0.6) +
      (blacksmithInfo.level - 1) * 6) *
      weaponActiveFactor
  );
  const natalSwordDharmaAtk = Math.round(
    ((swordGrade - 1) * 10 + stelesComprehended * 6 + Math.round((formationBlades - 1) * 1.2)) *
      weaponActiveFactor
  );
  const natalSwordCrit = ((swordGrade - 1) * 0.015 + stelesComprehended * 0.005) * weaponActiveFactor;

  // 7. Soul Core (10x - 50x Additional Stats Overhaul when HON_TU is ACTIVE!)
  const capturedSpirits = cultivator?.soulState?.capturedSpirits || [];
  const activeSpirit = capturedSpirits.find(s => s.id === cultivator?.soulState?.activeSummonId) || null;
  const bannerTier = Math.max(1, cultivator?.soulState?.bannerTier || 1);
  const heartDemonClears = Math.max(0, cultivator?.soulState?.heartDemonClears || 0);

  const rawSoulScale =
    10 +
    honMajor * 4.5 +
    (honSub - 1) * 0.35 +
    (bannerTier - 1) * 2.5 +
    heartDemonClears * 1.5;
  const soulCoreScaleMultiplier = isHonActive
    ? Number(Math.min(50, Math.max(10, rawSoulScale)).toFixed(2))
    : 1;

  const baseSpiritAtk = activeSpirit ? activeSpirit.atkBonus : 0;
  const baseSpiritSense = activeSpirit
    ? activeSpirit.rarity === 'EPIC' || activeSpirit.rarity === 'LEGENDARY'
      ? 25
      : 12
    : 0;
  const baseBannerDharmaAtk = (bannerTier - 1) * 14;
  const baseBannerDharmaDef = (bannerTier - 1) * 18;
  const baseBannerQiBonus = (bannerTier - 1) * 35;
  const baseBannerSenseBonus = (bannerTier - 1) * 10;

  const baseDivineSense = Math.max(40, cultivator?.soulState?.divineSense || 40);
  const rawAdditionalSense =
    Math.max(0, baseDivineSense - 40) + soulRangeBonus + baseBannerSenseBonus + baseSpiritSense;
  const scaledAdditionalSense = Math.round(rawAdditionalSense * soulCoreScaleMultiplier);
  const divineSense = 40 + scaledAdditionalSense;

  const baseSoulBonusStat = Math.round((baseDivineSense - 40) * 0.45) + (isHonActive ? 12 + honMajor * 8 + honSub * 2 : 0);
  const baseSoulBonusQi = Math.round((baseDivineSense - 40) * 0.8) + baseBannerQiBonus + (isHonActive ? 25 + honMajor * 20 : 0);

  const spiritAtkBonus = Math.round(baseSpiritAtk * soulCoreScaleMultiplier);
  const bannerDharmaAtk = Math.round(baseBannerDharmaAtk * soulCoreScaleMultiplier);
  const bannerDharmaDef = Math.round(baseBannerDharmaDef * soulCoreScaleMultiplier);
  const soulBonusStat = Math.round(baseSoulBonusStat * soulCoreScaleMultiplier);
  const soulBonusQi = Math.round(baseSoulBonusQi * soulCoreScaleMultiplier);

  const beastQi = cultivator?.spiritBeast?.bonusQiRate || 0;
  const beastAtk = cultivator?.spiritBeast?.bonusAtk || 0;

  const dharmaSynergy = isMagActive && isHonActive ? 1.15 : 1.0;
  const physSynergy = isCorpActive && isKhiActive ? 1.15 : 1.0;
  const fourCoreBonusMult = activeCoresCount === 4 ? 1.12 : 1.0;

  const swordCritBonus = isKhiActive
    ? 0.03 + khiSub * 0.004 + natalSwordCrit + heartDemonClears * (isHonActive ? 0.012 : 0.004)
    : natalSwordCrit;
  const swordAtkFlat = isKhiActive
    ? 8 + (khiMajor + 1) * 12 + khiSub * 3 + natalSwordPhysAtk
    : natalSwordPhysAtk;

  const baseSoulDefFlat =
    (isHonActive ? 8 + (honMajor + 1) * 10 + honSub * 2 + heartDemonClears * 12 : 0) +
    illusionResDef;
  const soulDefFlat =
    Math.round(baseSoulDefFlat * soulCoreScaleMultiplier) + soulBonusStat + bannerDharmaDef;

  const domainAtkMult = isDomainActive ? 1 + domainReqs.scaledBonusAtkPercent / 100 : 1;
  const domainDefMult = isDomainActive ? 1 + domainReqs.scaledBonusDefPercent / 100 : 1;

  const vitality = Math.round(
    ((cultivator?.baseVitality || 100) + techBonus.maxVitality + equipBonus.vitality + acupointBonus.vitality) *
      avgMult *
      (1 + (combinedVitalityPct + traitVitalityPct + bloodlineBodyPct + longevityVitalityPct) / 100) *
      awakeningMult *
      secondaryHarmonyMult *
      genderHarmonyMultiplier *
      fourCoreBonusMult
  );
  const maxQi = Math.round(
    ((cultivator?.baseQi || 50) + soulBonusQi) * Math.max(magMult, honMult) * awakeningMult * fourCoreBonusMult
  );
  const currentQi =
    typeof cultivator?.currentQi === 'number'
      ? Math.max(0, Math.min(maxQi, Math.round(cultivator.currentQi)))
      : maxQi;
  const dharmaAtk = Math.round(
    ((cultivator?.baseDharmaAtk || 10) +
      techBonus.dharmaAtk +
      equipBonus.dharmaAtk +
      beastAtk +
      natalSwordDharmaAtk +
      soulBonusStat +
      spiritAtkBonus +
      bannerDharmaAtk +
      Math.round(swordAtkFlat * 0.4)) *
      Math.max(magMult, honMult) *
      (1 + combinedDharmaAtkPct / 100) *
      awakeningMult *
      secondaryHarmonyMult *
      domainAtkMult *
      dharmaSynergy *
      genderHarmonyMultiplier *
      fourCoreBonusMult
  );
  const physAtk = Math.round(
    ((cultivator?.basePhysAtk || 10) +
      techBonus.physAtk +
      equipBonus.physAtk +
      beastAtk +
      acupointBonus.physAtk +
      swordAtkFlat) *
      Math.max(corpMult, khiMult) *
      (1 + (combinedPhysAtkPct + traitPhysAtkPct + bloodlineBodyPct * 0.6) / 100) *
      awakeningMult *
      secondaryHarmonyMult *
      domainAtkMult *
      physSynergy *
      genderHarmonyMultiplier *
      fourCoreBonusMult
  );
  const dharmaDef = Math.round(
    ((cultivator?.baseDharmaDef || 5) + techBonus.defense + equipBonus.defense + soulDefFlat) *
      Math.max(magMult, honMult) *
      (1 + (combinedDefPct + traitDefPct) / 100) *
      awakeningMult *
      secondaryHarmonyMult *
      domainDefMult *
      fourCoreBonusMult
  );
  const physDef = Math.round(
    ((cultivator?.basePhysDef || 5) + techBonus.defense + equipBonus.defense + acupointBonus.physDef) *
      Math.max(corpMult, khiMult) *
      (1 + (combinedDefPct + traitDefPct) / 100) *
      awakeningMult *
      secondaryHarmonyMult *
      domainDefMult *
      fourCoreBonusMult
  );

  // Sect Buffs & Rank
  const hasPoolBuff = (cultivator?.sectWorldState?.poolBuffUntil || 0) > Date.now();
  const discipleRank = Math.max(0, cultivator?.discipleRank || 0);

  // Derived Efficiency & Mastery Stats (New Unified Stat Set)
  const cultivationEfficiencyPercent = Math.round(
    (100 +
      rootAbsorption * 45 +
      (rootPurity - 50) * 0.5 +
      (provAffinity - 50) * 0.6 +
      ((cultivator?.spiritArrayLevel || 1) - 1) * 12 +
      discipleRank * 4 +
      (hasPoolBuff ? 18 : 0)) *
      (1 + (activeCoresCount >= 2 ? 0.05 * (activeCoresCount - 1) : 0))
  );

  const comprehensionRatePercent = Math.round(
    100 +
      (provComp - 50) * 0.8 +
      daoBoneComp * 100 +
      Math.min(45, Math.round((divineSense - 40) * 0.06)) +
      discipleRank * 3
  );

  const forgeAlchemyBonusPercent = Math.min(
    65,
    Math.max(
      0,
      Math.round(
        blacksmithInfo.forgeBonusPercent +
          (provComp - 50) * 0.2 +
          discipleRank * 4 +
          (isKhiActive ? 6 : 0) +
          Math.min(12, Math.round((divineSense - 40) * 0.02))
      )
    )
  );

  const fortuneDropPercent = Math.min(
    85,
    Math.max(
      0,
      Math.round(
        (provLuck - 50) * 0.55 +
          (provFortune - 50) * 0.35 +
          Math.max(-10, Math.min(20, provKarma * 0.18)) +
          Math.max(0, (provOpp - 1.0) * 15)
      )
    )
  );

  const hasTech = hasActiveTechnique(techs);
  const rawQiRate =
    (2.0 +
      (cultivator?.spiritArrayLevel || 1) * 1.5 +
      techBonus.qiRate +
      beastQi +
      combinedQiRateFlat +
      traitQiRegenFlat) *
    (cultivationEfficiencyPercent / 100) *
    evilMods.qiCultivationMultiplier *
    QI_ABSORPTION_BALANCE_MULTIPLIER;
  // Ambient Qi Rate feeds Magicka Core when awakened and >= 1 learned technique
  const qiRatePerSec = hasTech && isMagActive ? Number(rawQiRate.toFixed(1)) : 0;

  const daoBoneTempo = Math.round(daoBoneComp * 25);
  const soulTempoBonus = isHonActive ? Math.round((divineSense - 40) * 0.14) : 0;

  const speed = Math.round(
    (40 +
      (cultivator?.baseSpeed || 0) +
      corpMult * 28 +
      magMult * 22 +
      honMult * 14 +
      khiMult * 14 +
      swordGrade * 5 +
      Math.round((formationBlades - 1) * 1.5) +
      daoBoneTempo +
      acupointBonus.physAtk * 0.35 +
      equipBonus.defense * 0.12) *
      (1 + combinedCritBonus * 1.2 + (provLuck - 50) * 0.002) *
      genderHarmonyMultiplier
  );
  const reaction = Math.round(
    (38 +
      (cultivator?.baseReaction || 0) +
      honMult * 28 +
      magMult * 22 +
      corpMult * 14 +
      khiMult * 12 +
      soulTempoBonus +
      (activeSpirit ? Math.round(spiritAtkBonus * 0.06) : 0) +
      heartDemonClears * (isHonActive ? 35 : 10) +
      Math.round(swordIntent * 0.4) +
      daoBoneTempo +
      provLuck * 0.3 +
      equipBonus.dharmaAtk * 0.1) *
      genderHarmonyMultiplier
  );
  const reflection = Math.round(
    (35 +
      (cultivator?.baseReflection || 0) +
      corpMult * 22 +
      honMult * 22 +
      magMult * 18 +
      khiMult * 12 +
      soulTempoBonus * 0.8 +
      swordGrade * 4 +
      stelesComprehended * 8 +
      heartDemonClears * (isHonActive ? 30 : 10) +
      (hasLightningBody ? 18 : 0) +
      equipBonus.physAtk * 0.12) *
      (1 + (provOpp - 1.0) * 0.08) *
      genderHarmonyMultiplier
  );

  // Combat Advanced Stats
  const critRate = Math.min(
    0.95,
    0.05 +
      combinedCritBonus +
      techBonus.critRate +
      equipBonus.critRate +
      swordCritBonus +
      Math.max(0, (provLuck - 50) * 0.0015)
  );
  const critDamagePercent = Math.round(
    165 +
      swordIntent * 0.65 +
      stelesComprehended * 4 +
      (isKhiActive ? khiMajor * 10 + khiSub * 1.5 : 0) +
      totalEnhanceLevels * 2.5 +
      bloodlinePurity * 0.35 +
      (isHonActive ? Math.min(45, Math.round(soulCoreScaleMultiplier * 0.8)) : 0)
  );
  const evasionPercent = Math.min(
    55,
    Math.max(
      3,
      Math.round(
        3 +
          Math.sqrt(Math.max(0, speed + reaction - 70)) * 0.75 +
          daoBoneComp * 18 +
          (provLuck - 50) * 0.1
      )
    )
  );
  const armorPenetrationPercent = Math.min(
    65,
    Math.max(
      0,
      Math.round(
        (isKhiActive ? 6 + khiMajor * 4 + khiSub * 0.6 : 0) +
          swordIntent * 0.25 +
          Math.min(18, formationBlades * 0.6) +
          (blacksmithInfo.level - 1) * 2 +
          totalEnhanceLevels * 1.2
      )
    )
  );
  const dharmaPenetrationPercent = Math.min(
    65,
    Math.max(
      0,
      Math.round(
        (isMagActive ? 5 + magMajor * 3.5 + magSub * 0.5 : 0) +
          (isHonActive ? 6 + honMajor * 4 : 0) +
          Math.min(20, Math.round((divineSense - 40) * 0.02)) +
          techs.length * 1.5
      )
    )
  );

  // Soul Combat Power & Soul Barrier (10x - 50x Soul Core scaling)
  const soulPower = isHonActive
    ? Math.round(
        (soulBonusStat * 1.6 + spiritAtkBonus * 1.4 + bannerDharmaAtk * 1.3 + scaledAdditionalSense * 1.5) *
          awakeningMult *
          genderHarmonyMultiplier
      )
    : Math.round(Math.max(0, soulRangeBonus) * 2);

  const soulShield = isHonActive
    ? Math.round((soulDefFlat * 1.35 + maxQi * 0.22 + illusionResDef * 12) * awakeningMult)
    : Math.round(illusionResDef * 2 + (provWill - 50) * 1.5);

  const tribulationMitigationPercent = Math.min(
    75,
    Math.max(
      0,
      Math.round(
        (res.thunder || 0) * 0.45 +
          (res.void || 0) * 0.25 +
          avgResistance * 0.2 +
          (hasLightningBody ? 10 : 0) +
          (provWill - 50) * 0.25 +
          Math.max(0, provKarma * 0.08) +
          (isCorpActive ? 4 + corpMajor * 2.5 : 0) +
          (isHonActive ? Math.min(18, Math.round(soulCoreScaleMultiplier * 0.35)) : 0)
      )
    )
  );

  // Compute 6 Primary Attributes ("Lục Đại Thuộc Tính") from migrated base + all active systems
  const migratedBasePrimary = migrateLegacyBaseStatsToPrimary(cultivator);
  const beastPrimarySheet = cultivator?.spiritBeast
    ? buildSpiritBeastStatSheet(cultivator.spiritBeast, lang)
    : null;
  const beastPrimaryShare = 0.12;

  const primaryStats: PrimarySixStats = {
    mentalPower: Math.max(
      1,
      Math.round(
        (migratedBasePrimary.mentalPower +
          (isHonActive ? 14 + honMajor * 12 + honSub * 3 : 0) +
          Math.round((divineSense - 40) * 0.18) +
          bannerTier * 4 +
          heartDemonClears * 6 +
          (provWill - 50) * 0.25 +
          (beastPrimarySheet ? beastPrimarySheet.primary.mentalPower * beastPrimaryShare : 0)) *
          (1 + awakeningBonusRatio * 0.5)
      )
    ),
    neuralReaction: Math.max(
      1,
      Math.round(
        (migratedBasePrimary.neuralReaction +
          (isCorpActive ? corpMajor * 8 + corpSub * 2 : 0) +
          (isKhiActive ? khiMajor * 7 + khiSub * 2 : 0) +
          daoBoneComp * 35 +
          Math.round(swordIntent * 0.22) +
          (beastPrimarySheet ? beastPrimarySheet.primary.neuralReaction * beastPrimaryShare : 0)) *
          (1 + awakeningBonusRatio * 0.45)
      )
    ),
    cellularIntensity: Math.max(
      1,
      Math.round(
        (migratedBasePrimary.cellularIntensity +
          (isCorpActive ? 12 + corpMajor * 12 + corpSub * 3 : 0) +
          Math.round((acupointBonus.vitality + acupointBonus.physDef) * 0.04) +
          bloodlinePurity * 0.22 +
          (provLongevity - 50) * 0.2 +
          (beastPrimarySheet ? beastPrimarySheet.primary.cellularIntensity * beastPrimaryShare : 0)) *
          (1 + awakeningBonusRatio * 0.5)
      )
    ),
    qiSea: Math.max(
      1,
      Math.round(
        (migratedBasePrimary.qiSea +
          (isMagActive ? 12 + magMajor * 12 + magSub * 3 : 0) +
          ((cultivator?.spiritArrayLevel || 1) - 1) * 5 +
          (rootPurity - 50) * 0.25 +
          (provAffinity - 50) * 0.2 +
          (beastPrimarySheet ? beastPrimarySheet.primary.qiSea * beastPrimaryShare : 0)) *
          (1 + awakeningBonusRatio * 0.5)
      )
    ),
    wisdom: Math.max(
      1,
      Math.round(
        migratedBasePrimary.wisdom +
          (provComp - 50) * 0.35 +
          daoBoneComp * 45 +
          stelesComprehended * 4 +
          (blacksmithInfo.level - 1) * 3 +
          techs.length * 3 +
          (beastPrimarySheet ? beastPrimarySheet.primary.wisdom * beastPrimaryShare : 0)
      )
    ),
    luck: Math.max(
      1,
      Math.round(
        migratedBasePrimary.luck +
          (provLuck - 50) * 0.45 +
          (provFortune - 50) * 0.25 +
          Math.max(-8, Math.min(18, provKarma * 0.14)) +
          Math.max(0, (provOpp - 1.0) * 14) +
          (beastPrimarySheet ? beastPrimarySheet.primary.luck * beastPrimaryShare : 0)
      )
    )
  };

  // Derive 18-element profile from Destiny, Primary/Secondary Physiques, Corporia Resistances & Spirit Beast
  const beastElementId = cultivator?.spiritBeast
    ? cultivator.spiritBeast.primaryElement || mapLegacyBeastElement(cultivator.spiritBeast.element)
    : null;
  const elements: EntityElementalProfile = computePlayerElementalProfile({
    destiny,
    primaryPhysique: phy,
    secondaryPhysique: secondaryPhy,
    corporiaResistances: res,
    spiritBeastElement: beastElementId,
    spiritBeastLevel: cultivator?.spiritBeast?.level || 1
  });

  // Additional derived secondary stats tightly tied to the 6 Primary Attributes
  const mentalAtk = Math.max(
    soulPower,
    Math.round((primaryStats.mentalPower * 1.9 + primaryStats.wisdom * 0.4 + soulPower * 0.65) * awakeningMult)
  );
  const mentalDef = Math.max(
    Math.round(dharmaDef * 0.35),
    Math.round((primaryStats.mentalPower * 1.35 + primaryStats.wisdom * 0.3 + illusionResDef * 4) * awakeningMult)
  );
  const mentalPenetrationPercent = Math.min(
    65,
    Math.max(
      0,
      Math.round(
        (isHonActive ? 7 + honMajor * 4.5 : 0) +
          primaryStats.mentalPower * 0.1 +
          primaryStats.wisdom * 0.08 +
          Math.min(15, Math.round((divineSense - 40) * 0.02))
      )
    )
  );
  const hpRegen = Math.max(
    3,
    Math.round(vitality * 0.015 + primaryStats.cellularIntensity * 0.25 + (hasHerbalBody ? 18 : 0))
  );
  const qiRegen = Math.max(
    3,
    Math.round(maxQi * 0.035 + primaryStats.qiSea * 0.22 + qiRatePerSec * 1.5)
  );
  const accuracyPercent = Math.min(
    140,
    Math.round(94 + primaryStats.wisdom * 0.14 + primaryStats.neuralReaction * 0.1 + swordIntent * 0.12)
  );
  const critResistancePercent = Math.min(
    60,
    Math.max(0, Math.round(primaryStats.cellularIntensity * 0.06 + primaryStats.luck * 0.1 + (provWill - 50) * 0.12))
  );
  const counterRatePercent = Math.min(
    55,
    Math.max(
      3,
      Math.round(
        3 +
          Math.sqrt(Math.max(0, primaryStats.neuralReaction + reflection * 0.35)) * 1.15 +
          (hasLightningBody ? 5 : 0)
      )
    )
  );
  const beastAffinityBonusPercent = Math.min(
    75,
    Math.max(0, Math.round(primaryStats.mentalPower * 0.18 + primaryStats.luck * 0.2 + (cultivator?.spiritBeast?.affinity || 0) * 0.25))
  );

  // Subtle harmony nudge from the 6 primary stats into effective combat power
  const effectiveCombatPower = Math.round(
    vitality * 0.25 +
      dharmaAtk * 2 +
      physAtk * 2 +
      dharmaDef +
      physDef +
      mentalAtk * 0.85 +
      soulPower * 0.4 +
      soulShield * 0.85
  );

  const activeBreakdowns: ActiveStatBreakdownSource[] = [
    {
      id: 'cores_awakening',
      labelVi: `Đạo Cơ Thức Tỉnh (${activeCoresCount}/4)`,
      labelEn: `Awakened Cores (${activeCoresCount}/4)`,
      labelDe: `Erweckte Kerne (${activeCoresCount}/4)`,
      summaryVi: `Pháp:${isMagActive ? 'Mở' : 'Khóa'} · Thể:${isCorpActive ? 'Mở' : 'Khóa'} · Khí:${isKhiActive ? 'Mở' : 'Khóa'} · Hồn:${isHonActive ? `Mở (${soulCoreScaleMultiplier.toFixed(0)}×)` : 'Khóa'}`,
      summaryEn: `Mag:${isMagActive ? 'Active' : 'Locked'} · Corp:${isCorpActive ? 'Active' : 'Locked'} · Wpn:${isKhiActive ? 'Active' : 'Locked'} · Soul:${isHonActive ? `Active (${soulCoreScaleMultiplier.toFixed(0)}×)` : 'Locked'}`,
      summaryDe: `Mag:${isMagActive ? 'Aktiv' : 'Zu'} · Kör:${isCorpActive ? 'Aktiv' : 'Zu'} · Waf:${isKhiActive ? 'Aktiv' : 'Zu'} · Seele:${isHonActive ? `Aktiv (${soulCoreScaleMultiplier.toFixed(0)}×)` : 'Zu'}`,
      active: activeCoresCount > 0
    },
    {
      id: 'awakening',
      labelVi: `Thức Tỉnh Thể Chất (Tầng ${awakeningStage})`,
      labelEn: `Physique Awakening (Stage ${awakeningStage})`,
      labelDe: `Körper-Erwachen (Stufe ${awakeningStage})`,
      summaryVi: `+${awakeningBonusPercent}% Toàn Chỉ Số & Chân Nguyên`,
      summaryEn: `+${awakeningBonusPercent}% All Core Stats & Max Qi`,
      summaryDe: `+${awakeningBonusPercent}% Alle Werte & Qi`,
      active: awakeningBonusPercent > 0
    },
    {
      id: 'secondary_physique',
      labelVi: secondaryPhy ? `Phụ Thể: ${secondaryPhy.vietnameseName}` : 'Phụ Thể (Chưa Khảm)',
      labelEn: secondaryPhy ? `Secondary: ${secondaryPhy.englishName}` : 'Secondary Physique',
      labelDe: secondaryPhy ? `Zweitkörper: ${secondaryPhy.germanName}` : 'Zweitkörper',
      summaryVi: secondaryPhy
        ? `${secondaryHarmonyPercent >= 0 ? `+${secondaryHarmonyPercent}% Cộng Hưởng` : `${secondaryHarmonyPercent}% Xung Đột`} · 50% Thuộc Tính`
        : 'Chưa trang bị',
      summaryEn: secondaryPhy
        ? `${secondaryHarmonyPercent >= 0 ? `+${secondaryHarmonyPercent}% Resonance` : `${secondaryHarmonyPercent}% Conflict`} · 50% Base Mods`
        : 'None equipped',
      summaryDe: secondaryPhy
        ? `${secondaryHarmonyPercent >= 0 ? `+${secondaryHarmonyPercent}% Resonanz` : `${secondaryHarmonyPercent}% Konflikt`} · 50% Basis`
        : 'Nicht ausgerüstet',
      active: Boolean(secondaryPhy)
    },
    {
      id: 'soul_summon',
      labelVi: activeSpirit ? `Hồn Đạo (${soulCoreScaleMultiplier.toFixed(0)}×): ${activeSpirit.vietnameseName}` : `Chiêu Hồn Phiên & Hồn Lực (${soulCoreScaleMultiplier.toFixed(0)}×)`,
      labelEn: activeSpirit ? `Soul Path (${soulCoreScaleMultiplier.toFixed(0)}×): ${activeSpirit.name}` : `Soul Banner & Power (${soulCoreScaleMultiplier.toFixed(0)}×)`,
      labelDe: activeSpirit ? `Seelenpfad (${soulCoreScaleMultiplier.toFixed(0)}×): ${activeSpirit.name}` : `Seelenbanner (${soulCoreScaleMultiplier.toFixed(0)}×)`,
      summaryVi: `Hồn Công +${soulPower.toLocaleString()} · Hồn Thuẫn +${soulShield.toLocaleString()} · Hồn EXP ×${soulExpMultiplier.toFixed(2)}`,
      summaryEn: `Soul Power +${soulPower.toLocaleString()} · Shield +${soulShield.toLocaleString()} · Soul EXP ×${soulExpMultiplier.toFixed(2)}`,
      summaryDe: `Seelenkraft +${soulPower.toLocaleString()} · Schild +${soulShield.toLocaleString()} · EXP ×${soulExpMultiplier.toFixed(2)}`,
      active: isHonActive || Boolean(activeSpirit) || bannerTier > 1 || heartDemonClears > 0
    },
    {
      id: 'sword_unlocks',
      labelVi: `Khí Đạo & Lò Rèn Tông Môn (Lv.${blacksmithInfo.level})`,
      labelEn: `Weapon Path & Sect Blacksmith (Lv.${blacksmithInfo.level})`,
      labelDe: `Waffenpfad & Schmiede (St.${blacksmithInfo.level})`,
      summaryVi: `Xuyên Giáp ${armorPenetrationPercent}% · Sát Thương Chí Mạng ${critDamagePercent}% · Cường Hóa +${totalEnhanceLevels}`,
      summaryEn: `Armor Pen ${armorPenetrationPercent}% · Crit DMG ${critDamagePercent}% · Gear +${totalEnhanceLevels}`,
      summaryDe: `Rüstungsdurchdr. ${armorPenetrationPercent}% · Krit-SCH ${critDamagePercent}% · +${totalEnhanceLevels}`,
      active: isKhiActive || swordGrade > 1 || totalEnhanceLevels > 0 || blacksmithInfo.level > 1
    },
    {
      id: 'body_traits',
      labelVi: 'Nhục Thân · Bắc Đẩu · Kháng Nguyên Tố',
      labelEn: 'Corporia · Big Dipper · Resistances',
      labelDe: 'Körper · Großer Wagen · Resistenzen',
      summaryVi: `Giảm Lôi Kiếp ${tribulationMitigationPercent}% · Bắc Đẩu (+${acupointBonus.vitality} HP · +${acupointBonus.physAtk} ATK)`,
      summaryEn: `Tribulation Mitigation ${tribulationMitigationPercent}% · Dipper (+${acupointBonus.vitality} HP · +${acupointBonus.physAtk} ATK)`,
      summaryDe: `Tribulationsschutz ${tribulationMitigationPercent}% · Wagen (+${acupointBonus.vitality} LP)`,
      active: isCorpActive || passiveTraits.length > 0 || acupointBonus.vitality > 0 || avgResistance > 0
    },
    {
      id: 'destiny_aptitudes',
      labelVi: 'Mệnh Cách · Linh Căn · Khí Vận',
      labelEn: 'Destiny · Roots · Fortune',
      labelDe: 'Schicksal · Wurzeln · Glück',
      summaryVi: `Hiệu Suất Tu ${cultivationEfficiencyPercent}% · Ngộ Tính ${comprehensionRatePercent}% · Cơ Duyên Rơi Đồ +${fortuneDropPercent}%`,
      summaryEn: `Cultivation ${cultivationEfficiencyPercent}% · Comprehension ${comprehensionRatePercent}% · Drop Luck +${fortuneDropPercent}%`,
      summaryDe: `Kultivierung ${cultivationEfficiencyPercent}% · Verständnis ${comprehensionRatePercent}% · Beute +${fortuneDropPercent}%`,
      active: true
    }
  ];

  return {
    vitality,
    maxVitality: vitality,
    qi: currentQi,
    maxQi,
    dharmaAtk,
    physAtk,
    dharmaDef,
    physDef,
    gatherSpeed: qiRatePerSec,
    qiRatePerSec,
    critRate,
    critDamagePercent,
    evasionPercent,
    armorPenetrationPercent,
    dharmaPenetrationPercent,
    soulPower,
    soulShield,
    tribulationMitigationPercent,
    cultivationEfficiencyPercent,
    comprehensionRatePercent,
    forgeAlchemyBonusPercent,
    fortuneDropPercent,
    soulExpMultiplier,
    canAwakenSoul,
    soulCoreScaleMultiplier,
    blacksmithLevel: blacksmithInfo.level,
    activeCoresCount,
    isDomainActive,
    effectiveCombatPower,
    genderHarmonyMultiplier,
    genderHarmonyLabel,
    isConflicting,
    qiCostMultiplier: evilMods.qiCostMultiplier,
    divineSense,
    speed: Math.max(10, speed),
    reflection: Math.max(10, reflection),
    reaction: Math.max(10, reaction),
    awakeningBonusPercent,
    secondaryHarmonyPercent,
    primaryStats,
    mentalAtk,
    mentalDef,
    mentalPenetrationPercent,
    hpRegen,
    qiRegen,
    accuracyPercent,
    critResistancePercent,
    counterRatePercent,
    beastAffinityBonusPercent,
    elements,
    activeBreakdowns
  };
}
