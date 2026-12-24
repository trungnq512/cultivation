/**
 * Cultivation (Xiulian / Tu Tien) Core Types
 * Clean, structured types without Chinese characters.
 */

import { CharacterPhysiqueState } from '../features/physique/types';

import { CharacterDestiny } from '../features/providence/types';
import { CultivationCoresState } from '../features/cores/types';

export type CultivationPath = 'MAGICKA' | 'CORPORIA' | 'DUAL';

export type MinorStage = 'EARLY' | 'MID' | 'LATE' | 'PEAK';

export type AppLanguage = 'vi' | 'en' | 'de';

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

export interface Technique {
  id: string;
  name: string;
  vietnameseName: string;
  germanName?: string;
  category: 'MENTAL' | 'BODY' | 'COMBAT' | 'DIVINE';
  tier: 'MORTAL' | 'EARTH' | 'HEAVEN' | 'IMMORTAL';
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
}

export interface HerbSeed {
  id: string;
  name: string;
  vietnameseName: string;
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

export interface InventoryItem {
  id: string;
  name: string;
  vietnameseName: string;
  category: 'HERB' | 'PILL' | 'MATERIAL' | 'EQUIPMENT' | 'SEED';
  quality: 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  count: number;
  description: string;
  effect?: {
    expMagicka?: number;
    expCorporia?: number;
    healHpPercent?: number;
    tribulationProtection?: number;
    breakthroughBonusRate?: number;
    qiRateBoostPercent?: number;
  };
  equipSlot?: 'WEAPON' | 'ROBE' | 'RING' | 'TREASURE';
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
  targetPillId: string;
  requiredHerbs: { herbId: string; count: number; name: string; vietnameseName: string }[];
  baseSuccessRate: number;
  difficulty: number;
  description: string;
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
  title: string;
  level: number;
  maxLevel: number;
  element: 'YIN_YANG' | 'THUNDER' | 'FIRE' | 'ICE';
  bonusQiRate: number;
  bonusAtk: number;
  affinity: number;
  skillName: string;
  skillDesc: string;
}

export interface SecretRealm {
  id: string;
  name: string;
  vietnameseName: string;
  minRealmRequired: number;
  description: string;
  recommendedPower: number;
  monsters: {
    id: string;
    name: string;
    vietnameseName: string;
    hp: number;
    atk: number;
    exp: number;
    spiritStones: number;
    color: string;
    icon: string;
    drops: { itemId: string; name: string; vietnameseName: string; chance: number }[];
  }[];
}

export interface SectMission {
  id: string;
  title: string;
  vietnameseTitle: string;
  type: 'SLAY' | 'COLLECT' | 'MEDITATE';
  target: number;
  progress: number;
  rewardStones: number;
  rewardContribution: number;
  rewardDaoPoints: number;
  completed: boolean;
  claimed: boolean;
}

import { LpcSelectionState } from '../utils/lpcCatalogHelper';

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
  lpcSelection?: LpcSelectionState;
}

export interface CultivatorState {
  name: string;
  title: string;
  gender: 'MALE' | 'FEMALE';
  appearance?: CultivatorAppearance;
  primaryPath: CultivationPath;
  magicka: CultivatorRealmState;
  corporia: CultivatorRealmState;
  spiritStones: number;
  daoPoints: number;
  sectContribution: number;
  
  // Base attributes (6 core stats)
  baseVitality: number;     // 1. Sinh Lực (HP)
  baseQi: number;           // 2. Chân Nguyên (Qi/MP)
  baseDharmaAtk: number;    // 3. Pháp Công (Dharma Atk)
  basePhysAtk: number;      // 4. Thể Công (Phys Atk)
  baseDharmaDef: number;    // 5. Pháp Phòng (Dharma Def)
  basePhysDef: number;      // 6. Thể Phòng (Phys Def)
  
  // Special Innate Physique (Thể chất đặc thù)
  specialPhysique: SpecialPhysique;
  physiqueState: CharacterPhysiqueState;
  
  // Full Innate Destiny & Providence Profile
  destiny?: CharacterDestiny;
  
  // Cave-Abode (Dongfu)
  spiritArrayLevel: number;
  herbPlots: HerbPlot[];
  
  // Inventory & Equipment
  inventory: InventoryItem[];
  equipment: EquipmentLoadout;
  
  // Techniques & Martial Arts (Tuyệt kĩ võ học)
  techniques: Technique[];
  
  // Companion
  spiritBeast: SpiritBeast;
  
  // Progression & Stats
  totalMonstersSlain: number;
  totalPillsCrafted: number;
  lastOnlineTimestamp: number;
  sectMissions: SectMission[];
  soundEnabled: boolean;
  language: AppLanguage;

  // Four-Core Cultivation System (Pháp Tu, Thể Tu, Khí Tu, Hồn Tu)
  cores?: CultivationCoresState;

  // Destiny Rolls & Access Control
  availableDestinyRolls: number;
  hasPurchasedWorldAccess: boolean;
  lastDailyFreeRollDate?: string;
  isNewCharacter?: boolean;
}
