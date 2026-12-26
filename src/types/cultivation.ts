/**
 * Cultivation (Xiulian / Tu Tien) Core Types
 * Clean, structured types without Chinese characters.
 */

import { CharacterPhysiqueState } from '../features/physique/types';

import { CharacterDestiny } from '../features/providence/types';
import { CultivationCoresState } from '../features/cores/types';
import { ElementId } from '../features/stats/elements';
import { EntityStatSheet, PrimarySixStats } from '../features/stats/types';

export type CultivationPath = 'MAGICKA' | 'CORPORIA' | 'DUAL';

export type MinorStage = 'EARLY' | 'MID' | 'LATE' | 'PEAK';

export type AppLanguage = 'vi' | 'en' | 'de';

export type SectAlignment = 'ORTHODOX' | 'DEMONIC';

export interface AutoRestoreConfig {
  enabled: boolean;
  thresholdPct: number; // 10..90
  priority: 'PILLS_FIRST' | 'MEAT_FIRST';
  avoidRiskyMeat: boolean;
}

export interface CorporiaTrainingState {
  activeEnvId: string | null;
  temperingPoints: number;
  nearDeathSurvivedCount: number;
  resistances: {
    lava: number;
    ice: number;
    gravity: number;
    thunder: number;
    poison: number;
    void: number;
  };
  unlockedAcupoints: string[];
  dipperUnlockedCounts?: number[]; // 7 Big Dipper stars (4, 8, 16, 32, 64, 128, 256 nodes)
  dipperMasteredStars?: number[];  // Completed star indices (0..6) after star breakthrough
  passiveTraits: string[];
  unarmedLightningClears: number;
  bathCooldownUntil?: number;
}

export interface SwordCultivationState {
  natalSwordName: string;
  natalSwordGrade: number; // 1..10
  natalSwordExp: number;
  natalSwordMaxExp: number;
  swordIntent: number; // 0..100
  dailySpiritualFeedUsed: boolean;
  dailyFeedDate?: string;
  stelesComprehended: number;
  formationBlades: number; // 1 -> up to hundreds
}

export interface CapturedSpirit {
  id: string;
  name: string;
  vietnameseName: string;
  rarity: ItemQuality;
  atkBonus: number;
  skillDesc: string;
}

export interface SoulCultivationState {
  divineSense: number;
  soulOrbsAbsorbed: number;
  bannerTier: number;
  capturedSpirits: CapturedSpirit[];
  activeSummonId: string | null;
  heartDemonClears: number;
}

export interface RealmInfo {
  name: string;
  vietnameseName: string;
  germanName: string;
  description: string;
  statMultiplier: number;
}

export interface CultivatorRealmState {
  majorIndex: number; // -1 for Mortal (Phàm Nhân), 0 for Tier 1 (Luyện Khí / Thông Mạch), etc.
  subLevel: number;   // 1 to 10 within current major realm (0 for uninitiated mortal)
  stage: MinorStage;  // 'EARLY' (subLevel 1-3), 'MID' (subLevel 4-6), 'LATE' (subLevel 7-9), 'PEAK' (subLevel 10)
  currentExp: number;
  maxExp: number;
}

export interface SpecialPhysique {
  id: string;
  name: string; // Vietnamese name
  englishName: string;
  germanName: string;
  rarity: 'MORTAL' | 'MYSTIC' | 'EARTH' | 'HEAVEN' | 'IMMORTAL';
  description: string;
  modifiers: {
    vitalityBonusPercent: number;
    qiRateBonus: number;
    dharmaAtkBonusPercent: number;
    physAtkBonusPercent: number;
    defenseBonusPercent: number;
    critRateBonus: number;
  };
}

export type TechniqueGrade =
  | 'MORTAL'
  | 'YELLOW'
  | 'MYSTERIOUS'
  | 'SPIRIT'
  | 'EARTH'
  | 'HEAVEN'
  | 'KING_EMPEROR'
  | 'SAINT_GOD'
  | 'IMMORTAL_CHAOS';

export type TechniqueSubRank = 'LOW' | 'MID' | 'HIGH' | 'PEAK';

export type TechniqueArtKind = 'INNER_ART' | 'MARTIAL_SKILL' | 'SECRET_ART';

export type TechniqueMasteryStage =
  | 'BEGINNER'
  | 'MINOR'
  | 'MAJOR'
  | 'PERFECTION'
  | 'TRANSCENDENT';

export type TechniqueCombatRole = 'ATTACK' | 'DEFENSE' | 'MOVEMENT' | 'SUPPORT';

export interface Technique {
  id: string;
  name: string;
  vietnameseName: string;
  germanName?: string;
  category: 'MENTAL' | 'BODY' | 'COMBAT' | 'DIVINE';
  tier: 'MORTAL' | 'EARTH' | 'HEAVEN' | 'IMMORTAL';
  qualityTier?: 'MORTAL' | 'YELLOW' | 'MYSTERIOUS' | 'EARTH' | 'HEAVEN' | 'IMMORTAL';
  coreType?: 'PHAP_TU' | 'THE_TU' | 'KHI_TU' | 'HON_TU';
  artKind?: TechniqueArtKind;
  combatRole?: TechniqueCombatRole;
  elementId?: string;
  isBreathArt?: boolean;
  grade?: TechniqueGrade;
  subRank?: TechniqueSubRank;
  masteryStage?: TechniqueMasteryStage;
  masteryXp?: number;
  masteryMaxXp?: number;
  secretCost?: {
    hpPercent?: number;
    qiPercent?: number;
  };
  currentLayer: number;
  maxLayer: number;
  costDaoPoints: number;
  description: string;
  bonus: {
    qiRate?: number;
    maxVitality?: number;
    dharmaAtk?: number;
    physAtk?: number;
    defense?: number;
    physDef?: number;
    dharmaDef?: number;
    critRate?: number;
  };
  attackProfile?: {
    qiCost: number;
    damageMultiplier: number;
    coreTarget: 'PHAP_TU' | 'THE_TU' | 'KHI_TU' | 'HON_TU';
    isAggressive: boolean;
  };
  skillRole?: 'ATTACK' | 'BUFF' | 'GUARD';
  buffEffect?: {
    atkPercent?: number;
    defPercent?: number;
    speedPercent?: number;
    healHpPercent?: number;
    turns?: number;
  };
  guardEffect?: {
    shieldPercentMaxHp?: number;
    damageReductionPercent?: number;
    reflectPercent?: number;
    turns?: number;
  };
}

export interface HerbSeed {
  id: string;
  name: string;
  vietnameseName: string;
  germanName?: string;
  growthTimeSeconds: number;
  harvestYield: { herbId: string; count: number; name: string; vietnameseName: string };
  cost: number;
}

export interface HerbPlot {
  id: number;
  seedId: string | null;
  plantedAt: number | null; // timestamp ms
  duration: number; // seconds
}

export type ItemCategory =
  | 'HERB'
  | 'PILL'
  | 'MATERIAL'
  | 'EQUIPMENT'
  | 'SEED'
  | 'RECIPE'
  | 'BEAST_TOKEN'
  | 'TECHNIQUE'
  | 'ORE'
  | 'MEAT'
  | 'SOUL_ORB';

export type ItemQuality = 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';

export type EquipmentSlot = 'WEAPON' | 'ROBE' | 'RING' | 'TREASURE';

export type WeaponKind = 'SWORD' | 'SABER' | 'SPEAR' | 'BOW' | 'FAN' | 'AXE' | 'STAFF' | 'NONE';

export type BeastCombatTrait =
  | 'BALANCED'
  | 'HIGH_POWER'
  | 'STRONG_SHIELD'
  | 'DANGEROUS_SOUL'
  | 'VENOMOUS';

export interface InventoryItem {
  id: string;
  name: string;
  vietnameseName: string;
  germanName?: string;
  category: ItemCategory;
  quality: ItemQuality;
  qualityTier?: 'MORTAL' | 'YELLOW' | 'MYSTERIOUS' | 'EARTH' | 'HEAVEN' | 'IMMORTAL';
  subRank?: TechniqueSubRank;
  count: number;
  description: string;
  englishDescription?: string;
  germanDescription?: string;
  aptitudePercent?: number;
  imageUrl?: string;
  recipeId?: string;
  blueprintId?: string;
  beastTemplate?: SpiritBeast;
  techniqueTemplate?: Technique;
  isBreakthroughPill?: boolean;
  targetRealmMajor?: number;
  breakthroughChanceBonus?: number;
  effect?: {
    expMagicka?: number;
    expCorporia?: number;
    expSword?: number;
    expSoul?: number;
    healHpPercent?: number;
    restoreQiPercent?: number;
    curePoison?: boolean;
    tribulationProtection?: number;
    breakthroughBonusRate?: number;
    qiRateBoostPercent?: number;
    swordOreExp?: number;
    soulOrbValue?: number;
    beastRank?: number;
    poisonChance?: number;
    debuffChance?: number;
    realmDropChance?: number;
    meatTrait?: 'VENOMOUS' | 'BERSERK' | 'DIVINE' | 'FROST' | 'FIERY' | 'CORRUPT';
    buffAtkPercent?: number;
    buffDefPercent?: number;
    buffTurns?: number;
  };
  equipSlot?: EquipmentSlot;
  weaponKind?: WeaponKind;
  enhanceLevel?: number;
  stats?: {
    dharmaAtk?: number;
    physAtk?: number;
    vitality?: number;
    defense?: number;
    critRate?: number;
  };
}

export interface AlchemyRecipe {
  id: string;
  name: string;
  vietnameseName: string;
  germanName?: string;
  targetPillId: string;
  requiredHerbs: { herbId: string; count: number; name: string; vietnameseName: string }[];
  baseSuccessRate: number;
  difficulty: number;
  description: string;
  englishDescription?: string;
  germanDescription?: string;
}

export interface EquipmentLoadout {
  weapon: InventoryItem | null;
  robe: InventoryItem | null;
  ring: InventoryItem | null;
  treasure: InventoryItem | null;
}

export interface SpiritBeast {
  id: string;
  name: string;
  vietnameseName: string;
  germanName?: string;
  title: string;
  englishTitle?: string;
  level: number;
  maxLevel: number;
  element: 'YIN_YANG' | 'THUNDER' | 'FIRE' | 'ICE' | ElementId;
  primaryElement?: ElementId;
  secondaryElement?: ElementId | null;
  primaryStats?: PrimarySixStats;
  bonusQiRate: number;
  bonusAtk: number;
  affinity: number;
  skillName: string;
  englishSkillName?: string;
  skillDesc: string;
  englishSkillDesc?: string;
  imageUrl?: string;
}

export interface SecretRealm {
  id: string;
  chapterNumber?: number;
  volume?: 'MOUNTAIN' | 'OVERSEAS' | 'WITHIN_SEAS' | 'WILDERNESS';
  parentClassicId?: string;
  parentClassicName?: string;
  parentClassicVietnameseName?: string;
  parentClassicGermanName?: string;
  partNumber?: number;
  partCount?: number;
  partLabel?: string;
  partVietnameseLabel?: string;
  partGermanLabel?: string;
  name: string;
  vietnameseName: string;
  germanName?: string;
  minRealmRequired: number;
  description: string;
  englishDescription?: string;
  germanDescription?: string;
  recommendedPower: number;
  minBeastRank?: number;
  maxBeastRank?: number;
  hasBoss?: boolean;
  landmarkName?: string;
  monsters: {
    id: string;
    name: string;
    vietnameseName: string;
    germanName?: string;
    beastRank?: number;
    combatTrait?: BeastCombatTrait;
    isPoisonous?: boolean;
    meatTrait?: 'VENOMOUS' | 'BERSERK' | 'DIVINE' | 'FROST' | 'FIERY' | 'CORRUPT';
    hp: number;
    atk: number;
    exp: number;
    spiritStones: number;
    color: string;
    icon: string;
    isElite?: boolean;
    isBoss?: boolean;
    role?: 'CREEP' | 'ELITE' | 'BOSS';
    encounterChancePercent?: number;
    elementAbility?: string;
    primaryElement?: ElementId;
    secondaryElement?: ElementId | null;
    statSheet?: EntityStatSheet;
    description?: string;
    hasSwordStele?: boolean;
    soulShatterSkill?: boolean;
    drops: {
      itemId: string;
      name: string;
      vietnameseName: string;
      germanName?: string;
      category?: InventoryItem['category'];
      quality?: InventoryItem['quality'];
      dropKind?: 'MEAT' | 'CORE' | 'EQUIPMENT' | 'MISC' | 'TECHNIQUE';
      recipeId?: string;
      techniqueTemplate?: Technique;
      equipSlot?: EquipmentSlot;
      effect?: InventoryItem['effect'];
      stats?: InventoryItem['stats'];
      description?: string;
      englishDescription?: string;
      chance: number;
    }[];
  }[];
}

export type MissionRank = 'F' | 'E' | 'D' | 'C' | 'B' | 'A' | 'S';
export type MissionRiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'EXTREME' | 'LETHAL';

export interface SectMission {
  id: string;
  title: string;
  vietnameseTitle: string;
  germanTitle?: string;
  type: 'SLAY' | 'COLLECT' | 'MEDITATE';
  rank?: MissionRank;
  riskLevel?: MissionRiskLevel;
  requirements?: {
    minRealm?: number;
    minPower?: number;
    minDiscipleRank?: number;
  };
  target: number;
  progress: number;
  rewardStones: number;
  rewardContribution: number;
  rewardDaoPoints: number;
  completed: boolean;
  claimed: boolean;
}

export interface SectWorldState {
  defeatedSectIds: string[];
  activeSectIds: string[];
  heavenlySectIds: string[];
  visitCount: number;
  towerFloor: number;
  towerCooldownUntil?: number;
  pendingTowerMilestone?: number | null;
  sectRefreshCooldownUntil?: number;
  sectGrowthStep?: number;
  ownedBlueprintIds?: string[];
  purchasedPavilionItemsBySect?: Record<string, string[]>;
  pavilionShelfBySect?: Record<string, Record<string, string[]>>;
  activeLawCaseByTier?: Record<string, string>;
  lawCooldownByTier?: Record<string, number>;
  lastLawResultByTier?: Record<
    string,
    {
      caseId: string;
      correct: boolean;
      chosenVi: string;
      chosenEn: string;
      chosenDe: string;
      correctVi: string;
      correctEn: string;
      correctDe: string;
      deltaVi: string;
      deltaEn: string;
      deltaDe: string;
      at: number;
    }
  >;
  poolBuffUntil?: number;
  cliffCooldownUntil?: number;
  ceremonyCooldownUntil?: number;
  penanceCooldownUntil?: number;
  arenaWins: number;
  karmaScore: number;
  missionRefreshCount: number;
  lastDecreeLabel?: string;
  sectReputation?: number;
  sectJoinInstanceId?: string;
  claimedBreathArtJoinIds?: string[];
  claimedLibraryTechIdsBySect?: Record<string, string[]>;
  donatedLibraryTechsBySect?: Record<
    string,
    Array<{
      id: string;
      floor: number;
      tier: 'MORTAL' | 'YELLOW' | 'MYSTERIOUS' | 'EARTH' | 'HEAVEN' | 'IMMORTAL';
      subRank: TechniqueSubRank;
      combatRole: TechniqueCombatRole;
      elementId: string;
      contribCost: number;
      minDiscipleRank: number;
      donatedAt: number;
      rewardContribution: number;
      rewardStones: number;
      rewardReputation: number;
      technique: Technique;
    }>
  >;
}

export type AvatarSystem = 'SPRITE' | 'MAPLE';

export type MaplePose = 'stand1' | 'walk1' | 'jump' | 'alert';

export type CharacterExpression = 'default' | 'blink' | 'smile' | 'wink' | 'angry' | 'cry';

export interface MapleSelectionState {
  skinId: string;
  skinIndex: number;
  hairId: string;
  faceId: string;
  longcoatId: string | null;
  coatId: string | null;
  pantsId: string | null;
  shoesId: string | null;
  pose: MaplePose;
  expression?: CharacterExpression;
  flipX: boolean;
}

export interface CultivatorAppearance {
  skinTone: string;
  bodyBuild: 'STANDARD' | 'SLENDER' | 'MUSCULAR' | 'ROBUST';
  hairStyle: string;
  hairColor: string;
  eyeStyle: string;
  eyeColor: string;
  noseStyle: string;
  mouthStyle: string;
  robeStyle: string;
  robeColor?: string;
  avatarSystem?: AvatarSystem;
  mapleSelection?: MapleSelectionState;
  /** Kept optional solely so older saved records deserialize safely. */
  lpcSelection?: unknown;
}

export interface CultivatorState {
  name: string;
  title: string;
  gender: 'MALE' | 'FEMALE';
  appearance?: CultivatorAppearance;
  primaryPath?: CultivationPath;
  magicka: CultivatorRealmState;
  corporia: CultivatorRealmState;
  spiritStones: number;
  daoPoints: number;
  sectContribution: number;
  
  // New Six Primary Attributes ("Lục Đại Thuộc Tính")
  basePrimaryStats?: PrimarySixStats;

  // Legacy base attributes kept for backward-compatible migration
  baseVitality: number;     // 1. Sinh Lực (HP)
  baseQi: number;           // 2. Chân Nguyên (Qi/MP)
  currentQi?: number;       // Runtime Qi energy pool
  baseDharmaAtk: number;    // 3. Pháp Công (Dharma Atk)
  basePhysAtk: number;      // 4. Thể Công (Phys Atk)
  baseDharmaDef: number;    // 5. Pháp Phòng (Dharma Def)
  basePhysDef: number;      // 6. Thể Phòng (Phys Def)
  baseSpeed?: number;       // 7. Tốc Độ (Speed)
  baseReaction?: number;    // 8. Phản Ứng (Reaction)
  baseReflection?: number;  // 9. Phản Xạ (Reflection)
  
  // Special Innate Physique (Thể chất đặc thù)
  specialPhysique: SpecialPhysique;
  physiqueState: CharacterPhysiqueState;
  
  // Full Innate Destiny & Providence Profile
  destiny?: CharacterDestiny;
  
  // Cave-Abode (Dongfu)
  spiritArrayLevel: number;
  herbPlots: HerbPlot[];
  
  // Inventory, Recipes & Equipment
  inventory: InventoryItem[];
  unlockedRecipes?: string[];
  equipment: EquipmentLoadout;
  
  // Techniques & Martial Arts (Tuyệt kĩ võ học)
  techniques: Technique[];
  
  // Companion (nullable — starts at 0 pets)
  spiritBeast: SpiritBeast | null;
  
  // Progression & Stats
  hasCirculatedQi?: boolean;
  totalMonstersSlain: number;
  totalPillsCrafted: number;
  lastOnlineTimestamp: number;
  sectMissions: SectMission[];
  soundEnabled: boolean;
  language: AppLanguage;

  // Four-Core Cultivation System (Pháp Tu, Thể Tu, Khí Tu, Hồn Tu)
  cores?: CultivationCoresState;

  // Sect & Disciple Hierarchy (1,000+ Sects & Disciple Ranks)
  sectId?: string | null;
  sectAlignment?: SectAlignment | null;
  discipleRank?: number; // 0 (Outer) .. 4 (Sect Elder)
  sectWorldState?: SectWorldState;

  // Mechanism-specific Core Progress States
  corporiaTraining?: CorporiaTrainingState;
  swordState?: SwordCultivationState;
  soulState?: SoulCultivationState;
  blacksmithState?: {
    masteryExp: number;
    forgedCount: number;
    reforgedCount: number;
    smeltedCount: number;
  };

  // Outer Realm Stamina (100 × sum of 4 core realm stages, +5/hour)
  stamina?: number;
  staminaUpdatedAt?: number;
  clearedOuterRealmZoneIds?: string[];
  autoRestoreConfig?: AutoRestoreConfig;

  // Destiny Rolls & Access Control
  availableDestinyRolls: number;
  hasConvertedRollsToWeapon?: boolean;
  aptitudePillProgressPercent?: number;
  hasPurchasedWorldAccess: boolean;
  lastDailyFreeRollDate?: string;
  isNewCharacter?: boolean;

  // Auto-save, Unlocked Physiques & Cultivation Journey Progression
  lastAutoSaveAt?: number;
  unlockedPhysiqueIds?: string[];
  journeyState?: {
    totalJourneysCompleted: number;
    totalEventsEncountered: number;
    discoveredNodeIds: string[];
    completedOpportunityIds?: string[];
    lastMapId?: string;
    lastJourneyAt?: number;
  };
}

