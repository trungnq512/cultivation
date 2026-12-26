export interface PhysiquePassiveDef {
  id: string;
  name: string;
  vietnameseName?: string;
  desc: string;
  description?: string;
}

export interface AwakeningStageDef {
  stage: number;
  name: string;
  vietnameseName: string;
  costStones: number;
  costDaoPoints: number;
  requiredDaoPoints: number;
  requiredRealmIndex: number;
  statMultiplierBonus: number;
  bonusDesc: string;
  description: string;
  passiveName?: string;
  passiveDesc?: string;
  unlockedPassives: PhysiquePassiveDef[];
}

export interface TransformationRuleDef {
  targetId: string;
  targetPhysiqueId: string;
  targetName: string;
  targetPhysiqueName: string;
  vietnameseName: string;
  condition: string;
  requiredDaoPoints: number;
  requiredStones: number;
  requiredAwakeningStage: number;
  successRate: number;
  description: string;
  riskDescription: string;
}

export interface DomainEffectDef {
  name: string;
  vietnameseName: string;
  englishName: string;
  desc: string;
  description: string;
  qiCost: number;
  bonusAtkPercent: number;
  bonusDefPercent: number;
  dotPercent: number;
  radiusMeters: number;
  durationSeconds: number;
  cooldownSeconds: number;
  effects: {
    selfBuff: string;
    enemyDebuff: string;
    dotDamage: string;
    selfAtkBoostPercent: number;
    enemySpeedReductionPercent: number;
    selfDmgReductionPercent: number;
  };
}

export interface MasterPhysiqueDefinition {
  id: string;
  name: string;
  vietnameseName: string;
  englishName: string;
  germanName: string;
  rarity: 'MORTAL' | 'MYSTIC' | 'EARTH' | 'HEAVEN' | 'IMMORTAL' | string;
  archetype?: string;
  genderAffinity?: string;
  genderConfig?: {
    preferredGender: 'MALE' | 'FEMALE' | 'ALL';
    maleLabel: string;
    femaleLabel: string;
    harmonyNote: string;
    reconciliationMethod: string;
  };
  potentialRank: number;
  description: string;
  lore: string;
  tags: string[];
  counterTags?: string[];
  compatibleArtTags: string[];
  conflictingArtTags: string[];
  cultivationPathAffinity: {
    magicka: number;
    corporia: number;
    dual: number;
    soul: number;
    magickaEfficiency: number;
    corporiaEfficiency: number;
    breakthroughBonus: number;
    tribulationResistance: number;
  };
  modifiers: {
    vitalityBonusPercent?: number;
    qiRateBonus?: number;
    dharmaAtkBonusPercent?: number;
    physAtkBonusPercent?: number;
    defenseBonusPercent?: number;
    critRateBonus?: number;
  };
  awakeningStages: AwakeningStageDef[];
  transformationRules: TransformationRuleDef[];
  passives?: PhysiquePassiveDef[];
  actives?: PhysiquePassiveDef[];
  domainEffect?: DomainEffectDef;
}

export type PhysiqueDefinition = MasterPhysiqueDefinition;

export interface CharacterPhysiqueState {
  primaryId: string;
  secondaryId: string | null;
  awakeningStage: number;
  awakeningProgress: number;
  conditionState: 'STABLE' | 'UNSTABLE' | 'ASCENDING' | 'DAMAGED' | string;
  unlockedPassives: string[];
  unlockedActives: string[];
  cooldowns: Record<string, number>;
  synergyScore: number;
  conflictPenalty: number;
  isDomainActive?: boolean;
  domainCooldownUntil?: number;
  domainActiveUntil?: number;
}
