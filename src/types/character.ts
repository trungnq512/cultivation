/**
 * Canonical Data Model & Types for CharacterForge Studio
 * 
 * Unifies Stage A (PerfectPixel) and Stage B (ComfyUI_VNCCS)
 */

export type AppLanguage = 'en' | 'vi' | 'de';

export type GenderType = 'MALE' | 'FEMALE' | 'NON_BINARY' | 'UNSPECIFIED';

export type BodyType = 'SLENDER' | 'BALANCED' | 'ATHLETIC' | 'ROBUST' | 'CHIBI';

export type SpriteDirection = 'S' | 'SW' | 'W' | 'NW' | 'N' | 'NE' | 'E' | 'SE';

export type SpriteAction = 'IDLE' | 'WALK' | 'RUN' | 'ATTACK' | 'SPELL' | 'MEDITATE' | 'HURT';

export type VnccsEmotion = 
  | 'NEUTRAL' 
  | 'SMILING' 
  | 'JOYFUL' 
  | 'RESOLUTE' 
  | 'ANGRY' 
  | 'SORROW' 
  | 'SHOCKED' 
  | 'SHY' 
  | 'SMUG' 
  | 'WARY' 
  | 'ENLIGHTENED' 
  | 'BATTLE';

export type VnccsLightingMood = 
  | 'CELESTIAL_AZURE' 
  | 'GOLDEN_RADIANCE' 
  | 'CRIMSON_FLAME' 
  | 'IMPERIAL_PURPLE' 
  | 'MOONLIGHT_SILVER' 
  | 'STUDIO_CLEAN';

export type VnccsCameraFraming = 'BUST' | 'PORTRAIT' | 'COWBOY' | 'FULL_BODY';

export type VnccsCameraAngle = 'FRONT_0' | 'SLIGHT_LEFT_45' | 'SLIGHT_RIGHT_45' | 'SIDE_PROFILE_90';

export type JobStatus = 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';

export type AssetApprovalStatus = 'pending' | 'approved' | 'rejected';

// ---------------------------------------------------------------------------
// 1. Canonical Character Specification
// ---------------------------------------------------------------------------

export interface CharacterIdentity {
  name: string;
  title: string;
  gender: GenderType;
  age: string;
  archetype: string; // e.g. "Immortal Cultivator", "Arcane Mage", "Cyber Samurai", "Ranger"
  backstory: string;
  temperament: string;
  factionOrSect: string;
}

export interface CharacterAppearance {
  bodyType: BodyType;
  height: string;
  skinTone: string;
  face: {
    shape: number; // 0-4
    eyes: number; // 0-4
    eyeColor: string;
    mouth: number; // 0-4
    nose: number; // 0-3
    facialHair?: string;
  };
  hair: {
    style: number; // 0-9
    color: string;
    highlightColor: string;
    accessory: string;
  };
}

export interface CharacterClothing {
  name: string;
  style: string; // e.g. "Daoist Robe", "Battle Armor", "Scholar Silk", "Shadow Cloak"
  mainColor: string;
  trimColor: string;
  collarColor: string;
  accentColor: string;
  description: string;
  layers: {
    innerGown: boolean;
    outerMantle: boolean;
    waistSash: boolean;
    shoulderCape: boolean;
    celestialRibbons: boolean;
  };
}

export interface CharacterEquipment {
  weapons: string[];
  activeWeapon: 'NONE' | 'SWORD' | 'BLADE' | 'TALISMAN' | 'SPEAR' | 'FAN' | 'STAFF';
  items: string[];
  auraGlowColor: string;
}

export interface CharacterVisualReferences {
  canonicalOverviewAssetId?: string;
  canonicalPortraitAssetId?: string;
  overviewPrompt?: string;
  vnccsConditioningPrompt?: string;
  directionSprites: Partial<Record<SpriteDirection, string>>;
  emotionPortraits: Partial<Record<VnccsEmotion, string>>;
}

export interface LockedDNAInvariants {
  gender: GenderType;
  skinTone: string;
  eyeColor: string;
  hairColor: string;
  primaryElement: string;
  checksum: string;
}

export interface Character {
  id: string;
  identity: CharacterIdentity;
  appearance: CharacterAppearance;
  clothing: CharacterClothing;
  equipment: CharacterEquipment;
  visualReferences: CharacterVisualReferences;
  lockedInvariants: LockedDNAInvariants;
  createdAt: number;
  updatedAt: number;
}

// ---------------------------------------------------------------------------
// 2. Generation Jobs & Assets
// ---------------------------------------------------------------------------

export interface GenerationJob {
  id: string;
  characterId: string;
  engine: 'perfectpixel' | 'vnccs';
  type: 'overview' | 'directions' | 'spritesheet' | 'portrait' | 'emotions' | 'poses';
  status: JobStatus;
  progress: number; // 0 - 100
  currentStepDescription?: string;
  resultAssetIds: string[];
  error?: string;
  promptSent?: string;
  startedAt: number;
  finishedAt?: number;
}

export interface CharacterAsset {
  id: string;
  characterId: string;
  engine: 'perfectpixel' | 'vnccs';
  category: 'overview' | 'portrait' | 'expression' | 'pose' | 'spritesheet';
  dataUrl: string;
  metadata: {
    prompt?: string;
    seed?: number;
    model?: string;
    direction?: SpriteDirection;
    action?: SpriteAction;
    emotion?: VnccsEmotion;
    framing?: VnccsCameraFraming;
    width: number;
    height: number;
    generationTimeMs?: number;
  };
  approvalStatus: AssetApprovalStatus;
  createdAt: number;
}

// ---------------------------------------------------------------------------
// 3. Application Settings & ComfyUI Discovery
// ---------------------------------------------------------------------------

export interface AppSettings {
  geminiApiKey: string;
  geminiModel: string;
  comfyUrl: string;
  comfyWsUrl: string;
  comfyConnected: boolean;
  comfyHasVnccsNodes: boolean;
  comfyDiscoveredVnccsNodes: string[];
  comfyModels: string[];
  comfyLoras: string[];
  selectedComfyModel: string;
  selectedComfyLora: string;
  language: AppLanguage;
  autoApproveGenerations: boolean;
}
