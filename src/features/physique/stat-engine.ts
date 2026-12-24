import { CultivatorState } from '../../types/cultivation';
import { MAGICKA_REALMS, CORPORIA_REALMS, hasActiveTechnique } from '../../utils/cultivationData';
import { PHYSIQUE_REGISTRY } from './registry';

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
  isDomainActive: boolean;
  effectiveCombatPower: number;
  genderHarmonyMultiplier: number;
  genderHarmonyLabel: string;
  isConflicting: boolean;
}

export function calculatePhysiqueStats() {
  return {};
}

export function calculateCultivatorStats(cultivator: CultivatorState): ComputedCultivatorStats {
  const magMult = cultivator?.magicka?.majorIndex >= 0
    ? (MAGICKA_REALMS[cultivator.magicka.majorIndex]?.statMultiplier || 1) + (cultivator.magicka.subLevel || 1) * 0.1
    : 1;
  const corpMult = cultivator?.corporia?.majorIndex >= 0
    ? (CORPORIA_REALMS[cultivator.corporia.majorIndex]?.statMultiplier || 1) + (cultivator.corporia.subLevel || 1) * 0.1
    : 1;
  const avgMult = (magMult + corpMult) / 2;

  const phy = PHYSIQUE_REGISTRY[cultivator?.physiqueState?.primaryId || cultivator?.specialPhysique?.id || 'physique_mortal_none'];
  const mods = phy?.modifiers || {};
  const isDomainActive = Boolean(cultivator?.physiqueState?.isDomainActive);

  const preferredGender = phy?.genderConfig?.preferredGender || 'ALL';
  const genderHarmonyMultiplier =
    preferredGender === 'ALL' || preferredGender === cultivator?.gender ? 1.1 : 1.0;
  const genderHarmonyLabel =
    preferredGender === 'ALL'
      ? 'Cân bằng Âm Dương'
      : preferredGender === cultivator?.gender
      ? 'Tương Hợp (+10%)'
      : 'Bình Thường';

  const secondaryId = cultivator?.physiqueState?.secondaryId;
  const secondaryPhy = secondaryId ? PHYSIQUE_REGISTRY[secondaryId] : null;
  const isConflicting = Boolean(
    secondaryPhy &&
      phy?.conflictingArtTags?.some(tag => secondaryPhy.tags?.includes(tag))
  );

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
  const equipBonus = equipItems.reduce(
    (acc, item) => ({
      vitality: acc.vitality + (item?.stats?.vitality || 0),
      dharmaAtk: acc.dharmaAtk + (item?.stats?.dharmaAtk || 0),
      physAtk: acc.physAtk + (item?.stats?.physAtk || 0),
      defense: acc.defense + (item?.stats?.defense || 0),
      critRate: acc.critRate + (item?.stats?.critRate || 0)
    }),
    { vitality: 0, dharmaAtk: 0, physAtk: 0, defense: 0, critRate: 0 }
  );

  const beastQi = cultivator?.spiritBeast?.bonusQiRate || 0;
  const beastAtk = cultivator?.spiritBeast?.bonusAtk || 0;

  const domainAtkMult = isDomainActive ? 1 + (phy?.domainEffect?.bonusAtkPercent || 0) / 100 : 1;
  const domainDefMult = isDomainActive ? 1 + (phy?.domainEffect?.bonusDefPercent || 0) / 100 : 1;

  const vitality = Math.round(((cultivator?.baseVitality || 100) + techBonus.maxVitality + equipBonus.vitality) * avgMult * (1 + (mods.vitalityBonusPercent || 0) / 100) * genderHarmonyMultiplier);
  const qi = Math.round((cultivator?.baseQi || 50) * magMult);
  const dharmaAtk = Math.round(((cultivator?.baseDharmaAtk || 10) + techBonus.dharmaAtk + equipBonus.dharmaAtk + beastAtk) * magMult * (1 + (mods.dharmaAtkBonusPercent || 0) / 100) * domainAtkMult * genderHarmonyMultiplier);
  const physAtk = Math.round(((cultivator?.basePhysAtk || 10) + techBonus.physAtk + equipBonus.physAtk + beastAtk) * corpMult * (1 + (mods.physAtkBonusPercent || 0) / 100) * domainAtkMult * genderHarmonyMultiplier);
  const dharmaDef = Math.round(((cultivator?.baseDharmaDef || 5) + techBonus.defense + equipBonus.defense) * magMult * (1 + (mods.defenseBonusPercent || 0) / 100) * domainDefMult);
  const physDef = Math.round(((cultivator?.basePhysDef || 5) + techBonus.defense + equipBonus.defense) * corpMult * (1 + (mods.defenseBonusPercent || 0) / 100) * domainDefMult);

  const hasTech = hasActiveTechnique(techs);
  const qiRatePerSec = hasTech
    ? Number((2.0 + (cultivator?.spiritArrayLevel || 1) * 1.5 + techBonus.qiRate + beastQi + (mods.qiRateBonus || 0)).toFixed(1))
    : 0;

  const effectiveCombatPower = Math.round(vitality * 0.25 + dharmaAtk * 2 + physAtk * 2 + dharmaDef + physDef);

  return {
    vitality,
    maxVitality: vitality,
    qi,
    maxQi: qi,
    dharmaAtk,
    physAtk,
    dharmaDef,
    physDef,
    gatherSpeed: qiRatePerSec,
    qiRatePerSec,
    critRate: Math.min(0.95, 0.05 + (mods.critRateBonus || 0) + techBonus.critRate + equipBonus.critRate),
    isDomainActive,
    effectiveCombatPower,
    genderHarmonyMultiplier,
    genderHarmonyLabel,
    isConflicting
  };
}
