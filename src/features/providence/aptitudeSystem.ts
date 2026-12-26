import { AppLanguage, InventoryItem, ItemQuality } from '../../types/cultivation';

export type AptitudePillTierPercent = 2 | 4 | 6 | 8 | 10;

export const APTITUDE_PILL_MAX_BONUS = 5;
export const APTITUDE_PILL_MAX_PROGRESS = 500;

export interface AptitudePillDefinition {
  id: string;
  tierPercent: AptitudePillTierPercent;
  quality: ItemQuality;
  priceStones: number;
  nameEn: string;
  nameVi: string;
  nameDe: string;
  descEn: string;
  descVi: string;
  descDe: string;
}

export const APTITUDE_PILL_DEFINITIONS: AptitudePillDefinition[] = [
  {
    id: 'aptitude_pill_2',
    tierPercent: 2,
    quality: 'COMMON',
    priceStones: 180,
    nameEn: 'Marrow-Cleansing Dew',
    nameVi: 'Tẩy Tủy Lộ',
    nameDe: 'Mark-Läuterungstau',
    descEn: 'Adds +2% Aptitude progress (100% = +1 Aptitude, max +5).',
    descVi: 'Tăng +2% tiến độ Tư Chất (đủ 100% tăng +1 Tư Chất, tối đa +5).',
    descDe: '+2% Begabungs-Fortschritt (100% = +1, max. +5).'
  },
  {
    id: 'aptitude_pill_4',
    tierPercent: 4,
    quality: 'UNCOMMON',
    priceStones: 380,
    nameEn: 'Spirit-Opening Pill',
    nameVi: 'Khải Linh Đan',
    nameDe: 'Geistöffnungs-Pille',
    descEn: 'Adds +4% Aptitude progress (100% = +1 Aptitude, max +5).',
    descVi: 'Tăng +4% tiến độ Tư Chất (đủ 100% tăng +1 Tư Chất, tối đa +5).',
    descDe: '+4% Begabungs-Fortschritt (100% = +1, max. +5).'
  },
  {
    id: 'aptitude_pill_6',
    tierPercent: 6,
    quality: 'RARE',
    priceStones: 720,
    nameEn: 'Root-Insight Pill',
    nameVi: 'Ngộ Căn Đan',
    nameDe: 'Wurzel-Einsicht-Pille',
    descEn: 'Adds +6% Aptitude progress (100% = +1 Aptitude, max +5).',
    descVi: 'Tăng +6% tiến độ Tư Chất (đủ 100% tăng +1 Tư Chất, tối đa +5).',
    descDe: '+6% Begabungs-Fortschritt (100% = +1, max. +5).'
  },
  {
    id: 'aptitude_pill_8',
    tierPercent: 8,
    quality: 'EPIC',
    priceStones: 1350,
    nameEn: 'Frame-Refining Immortal Pill',
    nameVi: 'Tố Thể Tiên Đan',
    nameDe: 'Leibläuterungs-Elixier',
    descEn: 'Adds +8% Aptitude progress (100% = +1 Aptitude, max +5).',
    descVi: 'Tăng +8% tiến độ Tư Chất (đủ 100% tăng +1 Tư Chất, tối đa +5).',
    descDe: '+8% Begabungs-Fortschritt (100% = +1, max. +5).'
  },
  {
    id: 'aptitude_pill_10',
    tierPercent: 10,
    quality: 'LEGENDARY',
    priceStones: 2400,
    nameEn: 'Chaos Dao Fruit Pill',
    nameVi: 'Hỗn Độn Đạo Quả Đan',
    nameDe: 'Chaos-Dao-Frucht-Pille',
    descEn: 'Adds +10% Aptitude progress (100% = +1 Aptitude, max +5).',
    descVi: 'Tăng +10% tiến độ Tư Chất (đủ 100% tăng +1 Tư Chất, tối đa +5).',
    descDe: '+10% Begabungs-Fortschritt (100% = +1, max. +5).'
  }
];

export function getAptitudePillDef(percent: AptitudePillTierPercent): AptitudePillDefinition {
  return (
    APTITUDE_PILL_DEFINITIONS.find(d => d.tierPercent === percent) ||
    APTITUDE_PILL_DEFINITIONS[0]
  );
}

export function getAptitudeTierFromRarity(rarity?: string): AptitudePillTierPercent {
  const r = (rarity || '').toUpperCase();
  if (r.includes('IMMORTAL') || r.includes('CHAOS') || r.includes('LEGEND')) return 10;
  if (r.includes('HEAVEN') || r.includes('MYTH') || r.includes('EPIC')) return 8;
  if (r.includes('EARTH') || r.includes('RARE')) return 6;
  if (r.includes('SPIRIT') || r.includes('UNCOMMON') || r.includes('YELLOW')) return 4;
  return 2;
}

export function createAptitudePillItem(
  tierPercent: AptitudePillTierPercent,
  count: number = 1
): InventoryItem {
  const def = getAptitudePillDef(tierPercent);
  const tierMap: Record<AptitudePillTierPercent, 'MORTAL' | 'YELLOW' | 'MYSTERIOUS' | 'EARTH' | 'HEAVEN'> = {
    2: 'MORTAL',
    4: 'YELLOW',
    6: 'MYSTERIOUS',
    8: 'EARTH',
    10: 'HEAVEN'
  };
  return {
    id: def.id,
    name: def.nameEn,
    vietnameseName: def.nameVi,
    germanName: def.nameDe,
    category: 'PILL',
    quality: def.quality,
    qualityTier: tierMap[def.tierPercent],
    subRank: 'MID',
    count: Math.max(1, count),
    aptitudePercent: def.tierPercent,
    description: def.descVi,
    englishDescription: def.descEn,
    germanDescription: def.descDe
  };
}

export function getAptitudePillPercentFromItem(item?: InventoryItem | null): number {
  if (!item) return 0;
  if (typeof item.aptitudePercent === 'number' && item.aptitudePercent > 0) {
    return item.aptitudePercent;
  }
  const match = APTITUDE_PILL_DEFINITIONS.find(d => d.id === item.id);
  return match ? match.tierPercent : 0;
}

export interface AptitudeBonusInfo {
  progressPercent: number;
  bonusPoints: number;
  remainderPercent: number;
  isMaxed: boolean;
}

export function getAptitudePillBonusInfo(rawProgress?: number): AptitudeBonusInfo {
  const progressPercent = Math.max(
    0,
    Math.min(APTITUDE_PILL_MAX_PROGRESS, Math.floor(rawProgress || 0))
  );
  const bonusPoints = Math.min(APTITUDE_PILL_MAX_BONUS, Math.floor(progressPercent / 100));
  const isMaxed = progressPercent >= APTITUDE_PILL_MAX_PROGRESS;
  const remainderPercent = isMaxed ? 0 : progressPercent % 100;
  return { progressPercent, bonusPoints, remainderPercent, isMaxed };
}

export type StarterWeaponTierId =
  | 'IMMORTAL'
  | 'HEAVEN'
  | 'EARTH'
  | 'MYSTERIOUS'
  | 'YELLOW'
  | 'MORTAL';

export interface StarterWeaponTierDef {
  id: StarterWeaponTierId;
  minRolls: number;
  quality: ItemQuality;
  labelVi: string;
  labelEn: string;
  labelDe: string;
  weaponNameVi: string;
  weaponNameEn: string;
  weaponNameDe: string;
  dharmaAtk: number;
  physAtk: number;
  defense: number;
  critRate: number;
}

/**
 * 6-tier starter weapon conversion from remaining Destiny Rolls when Destiny locks:
 * >100: Tiên (highest)
 * 81–100: Thiên
 * 61–80: Địa
 * 41–60: Huyền
 * 21–40: Hoàng
 * 1–20: Phàm
 */
export const STARTER_WEAPON_TIERS: StarterWeaponTierDef[] = [
  {
    id: 'IMMORTAL',
    minRolls: 101,
    quality: 'LEGENDARY',
    labelVi: 'Tiên Phẩm',
    labelEn: 'Immortal Tier',
    labelDe: 'Unsterbliche Stufe',
    weaponNameVi: 'Hồng Mông Khai Thiên Kiếm',
    weaponNameEn: 'Primordial Sky-Opening Sword',
    weaponNameDe: 'Urzeit-Himmelsschwert',
    dharmaAtk: 145,
    physAtk: 165,
    defense: 48,
    critRate: 0.14
  },
  {
    id: 'HEAVEN',
    minRolls: 81,
    quality: 'LEGENDARY',
    labelVi: 'Thiên Phẩm',
    labelEn: 'Heaven Tier',
    labelDe: 'Himmelsstufe',
    weaponNameVi: 'Cửu Tiêu Thiên Lôi Kiếm',
    weaponNameEn: 'Nine-Heavens Thunder Blade',
    weaponNameDe: 'Neunhimmel-Donnerklinge',
    dharmaAtk: 108,
    physAtk: 122,
    defense: 36,
    critRate: 0.11
  },
  {
    id: 'EARTH',
    minRolls: 61,
    quality: 'EPIC',
    labelVi: 'Địa Phẩm',
    labelEn: 'Earth Tier',
    labelDe: 'Erdstufe',
    weaponNameVi: 'Trấn Nhạc Huyền Trọng Kiếm',
    weaponNameEn: 'Peak-Sealing Heavy Blade',
    weaponNameDe: 'Bergsiegel-Schwerklinge',
    dharmaAtk: 76,
    physAtk: 88,
    defense: 26,
    critRate: 0.08
  },
  {
    id: 'MYSTERIOUS',
    minRolls: 41,
    quality: 'RARE',
    labelVi: 'Huyền Phẩm',
    labelEn: 'Mysterious Tier',
    labelDe: 'Geheimnisvolle Stufe',
    weaponNameVi: 'Thanh Sương Huyền Thiết Kiếm',
    weaponNameEn: 'Azure Frost Iron Sword',
    weaponNameDe: 'Azur-Frost-Eisenschwert',
    dharmaAtk: 50,
    physAtk: 58,
    defense: 18,
    critRate: 0.06
  },
  {
    id: 'YELLOW',
    minRolls: 21,
    quality: 'UNCOMMON',
    labelVi: 'Hoàng Phẩm',
    labelEn: 'Yellow Tier',
    labelDe: 'Gelbe Stufe',
    weaponNameVi: 'Kim Phong Trường Kiếm',
    weaponNameEn: 'Golden Gale Longsword',
    weaponNameDe: 'Goldwind-Langschwert',
    dharmaAtk: 30,
    physAtk: 36,
    defense: 11,
    critRate: 0.04
  },
  {
    id: 'MORTAL',
    minRolls: 1,
    quality: 'COMMON',
    labelVi: 'Phàm Phẩm',
    labelEn: 'Mortal Tier',
    labelDe: 'Sterbliche Stufe',
    weaponNameVi: 'Tinh Cương Nhập Môn Kiếm',
    weaponNameEn: 'Tempered Initiate Sword',
    weaponNameDe: 'Gehärtetes Novizenschwert',
    dharmaAtk: 16,
    physAtk: 20,
    defense: 6,
    critRate: 0.02
  }
];

export function resolveStarterWeaponTier(rollCount: number): StarterWeaponTierDef | null {
  const safe = Math.max(0, Math.floor(rollCount || 0));
  if (safe <= 0) return null;
  for (const tier of STARTER_WEAPON_TIERS) {
    if (safe >= tier.minRolls) return tier;
  }
  return STARTER_WEAPON_TIERS[STARTER_WEAPON_TIERS.length - 1];
}

export function convertRemainingRollsToStarterWeapon(
  rollCount: number,
  _lang: AppLanguage = 'vi'
): { tier: StarterWeaponTierDef; item: InventoryItem } | null {
  const tier = resolveStarterWeaponTier(rollCount);
  if (!tier) return null;
  const safeRolls = Math.floor(rollCount);

  const item: InventoryItem = {
    id: `starter_destiny_weapon_${tier.id.toLowerCase()}`,
    name: `${tier.weaponNameEn} (${tier.labelEn})`,
    vietnameseName: `${tier.weaponNameVi} (${tier.labelVi})`,
    germanName: `${tier.weaponNameDe} (${tier.labelDe})`,
    category: 'EQUIPMENT',
    equipSlot: 'WEAPON',
    weaponKind: 'SWORD',
    quality: tier.quality,
    qualityTier: tier.id,
    subRank: 'HIGH',
    count: 1,
    stats: {
      dharmaAtk: tier.dharmaAtk,
      physAtk: tier.physAtk,
      defense: tier.defense,
      critRate: tier.critRate
    },
    description: `Vũ khí khởi đầu ${tier.labelVi} quy đổi từ ${safeRolls} lượt Thiên Mệnh còn lại khi khoá số mệnh.`,
    englishDescription: `${tier.labelEn} starter weapon converted from ${safeRolls} remaining Destiny Rolls upon Destiny lock.`,
    germanDescription: `${tier.labelDe} Startwaffe, umgewandelt aus ${safeRolls} verbleibenden Schicksalswürfen.`
  };

  return { tier, item };
}

/**
 * Helper to stack an aptitude pill (or starter weapon) safely into inventory.
 */
export function addInventoryItemStack(
  inventory: InventoryItem[],
  newItem: InventoryItem
): InventoryItem[] {
  const list = Array.isArray(inventory) ? [...inventory] : [];
  if (newItem.category === 'EQUIPMENT') {
    if (list.some(i => i.id === newItem.id)) {
      return list.map(i => (i.id === newItem.id ? { ...i, count: i.count + newItem.count } : i));
    }
    return [...list, newItem];
  }
  const existingIdx = list.findIndex(i => i.id === newItem.id);
  if (existingIdx >= 0) {
    list[existingIdx] = { ...list[existingIdx], count: list[existingIdx].count + newItem.count };
    return list;
  }
  return [...list, newItem];
}
