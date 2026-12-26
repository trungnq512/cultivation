/**
 * Unified Six Primary Attributes ("Lục Đại Thuộc Tính")
 * + Complete Derived Secondary Stats + Universal Entity Stat Sheet.
 * Zero Han characters.
 */

import { ElementId } from './elements';

export type PrimaryStatKey =
  | 'mentalPower'
  | 'neuralReaction'
  | 'cellularIntensity'
  | 'qiSea'
  | 'wisdom'
  | 'luck';

/**
 * Lục Đại Thuộc Tính (6 Primary Core Attributes)
 */
export interface PrimarySixStats {
  mentalPower: number;       // Tinh Thần Lực
  neuralReaction: number;    // Phản Ứng Thần Kinh
  cellularIntensity: number; // Cường Độ Tế Bào
  qiSea: number;             // Khí Hải
  wisdom: number;            // Thông Tuệ
  luck: number;              // May Mắn
}

/**
 * Complete Secondary Combat, Survival, Tempo & Utility Stats
 * derived from PrimarySixStats + Core/Physique/Gear/Destiny bonuses.
 */
export interface SecondaryDerivedStats {
  // Offensive
  physAtk: number;                 // Công Kích Vật Lý
  dharmaAtk: number;               // Công Kích Pháp Lực
  mentalAtk: number;               // Công Kích Tinh Thần
  critRate: number;                // Tỉ Lệ Bạo Kích (0..0.95)
  critDamagePercent: number;       // Sát Thương Bạo Kích (%)
  accuracyPercent: number;         // Chính Xác (%)
  armorPenetrationPercent: number; // Xuyên Giáp Vật Lý (%)
  dharmaPenetrationPercent: number;// Xuyên Pháp Lực (%)
  mentalPenetrationPercent: number;// Xuyên Tinh Thần (%)

  // Defensive & Survival
  maxVitality: number;             // Sinh Lực Tối Đa
  hpRegen: number;                 // Hồi Sinh Lực / Lượt
  maxQi: number;                   // Chân Nguyên Tối Đa
  qiRegen: number;                 // Hồi Chân Nguyên / Lượt
  physDef: number;                 // Phòng Thủ Vật Lý
  dharmaDef: number;               // Phòng Thủ Pháp Lực
  mentalDef: number;               // Phòng Thủ Tinh Thần
  soulShield: number;              // Hồn Thuẫn
  critResistancePercent: number;   // Kháng Bạo Kích (%)
  tribulationMitigationPercent: number; // Kháng Thiên Kiếp (%)

  // Tempo & Tactical
  speed: number;                   // Tốc Độ
  evasionPercent: number;          // Tỉ Lệ Né Tránh (%)
  counterRatePercent: number;      // Tỉ Lệ Phản Đòn (%)
  reflection: number;              // Chỉ Số Phản Đòn / Phản Xạ

  // Progression & Utility
  fortuneDropPercent: number;          // Tỉ Lệ Rơi Đồ (%)
  cultivationEfficiencyPercent: number;// Hiệu Suất Tu Luyện (%)
  comprehensionRatePercent: number;    // Tốc Độ Ngộ Đạo (%)
  forgeAlchemyBonusPercent: number;    // Hiệu Suất Luyện Đan & Rèn Khí (%)
  beastAffinityBonusPercent: number;   // Hiệu Suất Linh Thú (%)
}

export interface EntityElementalProfile {
  primaryElement: ElementId;
  secondaryElement: ElementId | null;
  amplification: Partial<Record<ElementId, number>>;
  resistance: Partial<Record<ElementId, number>>;
}

export interface EntityProvidenceSnapshot {
  fateNameVi: string;
  fateNameEn: string;
  fateNameDe: string;
  rarity: 'MORTAL' | 'EARTH' | 'HEAVEN' | 'SAINT' | 'IMMORTAL';
  luck: number;
  fortune: number;
  comprehension: number;
  willpower: number;
  karma: number;
  opportunityAffinity: number;
}

export type EntityKind = 'PLAYER' | 'SPIRIT_BEAST' | 'MONSTER' | 'SECT_NPC' | 'JOURNEY_ENTITY';

export interface EntityStatSheet {
  kind: EntityKind;
  id: string;
  name: string;
  subtitle?: string;
  tierLabel?: string;
  primary: PrimarySixStats;
  secondary: SecondaryDerivedStats;
  elements: EntityElementalProfile;
  providence: EntityProvidenceSnapshot;
  effectiveCombatPower: number;
  skillSummary?: {
    name: string;
    description: string;
  };
  sourceLabel?: string;
}

export interface PrimaryStatMeta {
  key: PrimaryStatKey;
  nameVi: string;
  nameEn: string;
  nameDe: string;
  shortVi: string;
  shortEn: string;
  shortDe: string;
  descVi: string;
  descEn: string;
  descDe: string;
  textColorClass: string;
  borderColorClass: string;
}

export const PRIMARY_SIX_META: PrimaryStatMeta[] = [
  {
    key: 'mentalPower',
    nameVi: 'Tinh Thần Lực',
    nameEn: 'Mental Power',
    nameDe: 'Geisteskraft',
    shortVi: 'Tinh Thần',
    shortEn: 'Mental',
    shortDe: 'Geist',
    descVi: 'Công/Thủ Tinh Thần, Hồn Thuẫn, Xuyên Hồn',
    descEn: 'Mental ATK/DEF, Soul Shield, Soul Pen.',
    descDe: 'Geistes-ANG/VER, Seelenschild',
    textColorClass: 'text-purple-300',
    borderColorClass: 'border-purple-500/25'
  },
  {
    key: 'neuralReaction',
    nameVi: 'Phản Ứng Thần Kinh',
    nameEn: 'Neural Reaction',
    nameDe: 'Nervenreaktion',
    shortVi: 'Phản Ứng',
    shortEn: 'Reaction',
    shortDe: 'Reaktion',
    descVi: 'Tốc Độ, Né Tránh, Phản Đòn, Ổn định chuỗi chiêu',
    descEn: 'Speed, Evasion, Counter Rate, Combo Flow',
    descDe: 'Tempo, Ausweichen, Konterrate',
    textColorClass: 'text-sky-300',
    borderColorClass: 'border-sky-500/25'
  },
  {
    key: 'cellularIntensity',
    nameVi: 'Cường Độ Tế Bào',
    nameEn: 'Cellular Intensity',
    nameDe: 'Zellstärke',
    shortVi: 'Tế Bào',
    shortEn: 'Cellular',
    shortDe: 'Zelle',
    descVi: 'Sinh Lực, Hồi Máu, Công/Thủ Vật Lý, Kháng Kiếp',
    descEn: 'HP, Regen, Physical ATK/DEF, Tribulation',
    descDe: 'LP, Reg., Physischer ANG/VER',
    textColorClass: 'text-rose-300',
    borderColorClass: 'border-rose-500/25'
  },
  {
    key: 'qiSea',
    nameVi: 'Khí Hải',
    nameEn: 'Qi Sea',
    nameDe: 'Qi-Meer',
    shortVi: 'Khí Hải',
    shortEn: 'Qi Sea',
    shortDe: 'Qi-Meer',
    descVi: 'Chân Nguyên, Hồi Khí, Công/Thủ Pháp Lực',
    descEn: 'Max Qi, Qi Regen, Dharma ATK/DEF',
    descDe: 'Max. Qi, Qi-Reg., Dharma-ANG/VER',
    textColorClass: 'text-cyan-300',
    borderColorClass: 'border-cyan-500/25'
  },
  {
    key: 'wisdom',
    nameVi: 'Thông Tuệ',
    nameEn: 'Wisdom',
    nameDe: 'Weisheit',
    shortVi: 'Thông Tuệ',
    shortEn: 'Wisdom',
    shortDe: 'Weisheit',
    descVi: 'Tu Luyện, Ngộ Đạo, Luyện Đan/Rèn, Chính Xác',
    descEn: 'Cultivation, Comprehension, Crafting, Acc.',
    descDe: 'Kultivierung, Verständnis, Schmiede',
    textColorClass: 'text-emerald-300',
    borderColorClass: 'border-emerald-500/25'
  },
  {
    key: 'luck',
    nameVi: 'May Mắn',
    nameEn: 'Luck',
    nameDe: 'Glück',
    shortVi: 'May Mắn',
    shortEn: 'Luck',
    shortDe: 'Glück',
    descVi: 'Rơi Đồ, Bạo Kích, Cơ Duyên, Né & Kháng Bạo',
    descEn: 'Drop Rate, Crit, Opportunity, Evasion',
    descDe: 'Beute, Krit, Gelegenheit, Ausweichen',
    textColorClass: 'text-amber-300',
    borderColorClass: 'border-amber-500/25'
  }
];
