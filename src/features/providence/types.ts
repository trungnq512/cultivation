export interface DestinyTrait {
  name: string;
  vietnameseName: string;
  rarity: string;
  description: string;
  bonusText?: string;
  purity?: number;
  purityPercentage?: number;
  absorptionRateBonus?: number;
  bloodlinePressure?: string;
  innateTechniqueName?: string;
  comprehensionBonusPercent?: number;
  divineSenseRangeMeters?: number;
  illusionResistancePercent?: number;
}

export interface DestinySoulAffinity {
  canAwakenSoul: boolean;
  soulExpMultiplier: number;
  traitId?: string;
  traitNameVi: string;
  traitNameEn: string;
  traitNameDe: string;
  reasonVi?: string;
  reasonEn?: string;
  reasonDe?: string;
}

export interface CharacterDestiny {
  physiqueId: string;
  physiqueName: string;
  physiqueTier: string;
  description: string;
  fatePattern: {
    name: string;
    vietnameseName: string;
    englishName?: string;
    archetypeName?: string;
    corePhilosophy?: string;
    rarity: string;
    description: string;
  };
  providence: {
    score?: number;
    luck?: number;
    fortune: number;
    comprehension: number;
    karma: number;
    willpower: number;
    longevity: number;
    affinity: number;
    heavenlyAttention?: number;
    opportunityAffinity?: number;
    calamityAffinity?: number;
  };
  spiritualRoot: DestinyTrait;
  bloodline: DestinyTrait;
  daoBone: DestinyTrait;
  soulAptitude: DestinyTrait;
  soulAffinity?: DestinySoulAffinity;
  startingArtifact?: {
    id: string;
    name: string;
    vietnameseName: string;
    rarity: string;
    visibleRarity?: string;
    isSealed?: boolean;
    unsealCondition?: string;
    description: string;
  };
  startingOpportunity?: {
    id: string;
    name: string;
    vietnameseName: string;
    rarity: string;
    dangerLevel?: string;
    locationHint?: string;
    description: string;
  };
  startingCultivationArt?: {
    id: string;
    englishName: string;
    vietnameseName: string;
    rarity: string;
    description: string;
    initialBonus: { qiRate?: number; dharmaAtk?: number; vitality?: number };
  };
  startingCombatArt?: {
    id: string;
    englishName: string;
    vietnameseName: string;
    rarity: string;
    description: string;
    initialBonus: { physAtk?: number; vitality?: number };
  };
}
