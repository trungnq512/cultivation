import { AppLanguage, InventoryItem, ItemQuality } from '../../types/cultivation';

export const BASE_BREAKTHROUGH_CHANCE_PERCENT = 2;
export const MAX_BREAKTHROUGH_PILLS = 5;

export const PILL_QUALITY_BONUS_PERCENT: Record<ItemQuality, number> = {
  COMMON: 1,
  UNCOMMON: 2,
  RARE: 3,
  EPIC: 4,
  LEGENDARY: 5
};

export type BreakthroughMaterialGroup =
  | 'TREASURE_HEAVEN_EARTH'
  | 'NATURAL_SPIRIT_TREASURE'
  | 'HEAVENLY_HERB_MATERIAL'
  | 'BEAST_CORE';

export interface BreakthroughPillDef {
  baseId: string;
  targetRealmMajor: number; // 1..7 (transition from targetRealmMajor-1 -> targetRealmMajor)
  vietnameseName: string;
  name: string;
  germanName: string;
  description: string;
  englishDescription: string;
}

export function getBreakthroughPillPotencyLabel(quality: ItemQuality, lang: AppLanguage): string {
  switch (quality) {
    case 'LEGENDARY':
      return lang === 'en' ? 'Supreme' : lang === 'de' ? 'Höchste' : 'Cực Phẩm';
    case 'EPIC':
      return lang === 'en' ? 'Profound' : lang === 'de' ? 'Stark' : 'Thượng Phẩm';
    case 'RARE':
      return lang === 'en' ? 'Notable' : lang === 'de' ? 'Deutlich' : 'Trung Phẩm';
    case 'UNCOMMON':
      return lang === 'en' ? 'Moderate' : lang === 'de' ? 'Mäßig' : 'Lương Phẩm';
    case 'COMMON':
    default:
      return lang === 'en' ? 'Minor' : lang === 'de' ? 'Gering' : 'Hạ Phẩm';
  }
}

export const BREAKTHROUGH_PILLS: BreakthroughPillDef[] = [
  {
    baseId: 'pill_break_foundation',
    targetRealmMajor: 1,
    vietnameseName: 'Trúc Cơ Đan',
    name: 'Foundation Establishment Pill',
    germanName: 'Grundlagenpille',
    description: 'Đan dược đột phá đặc biệt giúp tăng cơ duyên vượt Thiên Kiếp lên Trúc Cơ / Đoàn Cốt / Ngự Kiếm / Ngưng Hồn (dùng tối đa 5 viên).',
    englishDescription: 'Special breakthrough pill that improves Realm 0→1 Tribulation fortune (stacks up to 5).'
  },
  {
    baseId: 'pill_break_core',
    targetRealmMajor: 2,
    vietnameseName: 'Kết Đan Đan',
    name: 'Core Formation Pill',
    germanName: 'Kernbildungspille',
    description: 'Đan dược đột phá đặc biệt giúp tăng cơ duyên vượt Thiên Kiếp lên Kim Đan / Kim Thân / Kiếm Tâm / Thức Hải Liên (dùng tối đa 5 viên).',
    englishDescription: 'Special breakthrough pill that improves Realm 1→2 Tribulation fortune (stacks up to 5).'
  },
  {
    baseId: 'pill_break_nascent',
    targetRealmMajor: 3,
    vietnameseName: 'Kết Anh Đan',
    name: 'Nascent Soul Pill',
    germanName: 'Seelengeburtspille',
    description: 'Đan dược đột phá đặc biệt giúp tăng cơ duyên vượt Thiên Kiếp lên Nguyên Anh / Niết Bàn / Kiếm Vực / Hư Thần (dùng tối đa 5 viên).',
    englishDescription: 'Special breakthrough pill that improves Realm 2→3 Tribulation fortune (stacks up to 5).'
  },
  {
    baseId: 'pill_break_soul_trans',
    targetRealmMajor: 4,
    vietnameseName: 'Hóa Thần Đan',
    name: 'Soul Transformation Pill',
    germanName: 'Seelenwandlungspille',
    description: 'Đan dược đột phá đặc biệt giúp tăng cơ duyên vượt Thiên Kiếp lên Hóa Thần / Phá Hư / Kiếm Tiên / Thánh Hồn (dùng tối đa 5 viên).',
    englishDescription: 'Special breakthrough pill that improves Realm 3→4 Tribulation fortune (stacks up to 5).'
  },
  {
    baseId: 'pill_break_void',
    targetRealmMajor: 5,
    vietnameseName: 'Luyện Hư Đan',
    name: 'Void Refinement Pill',
    germanName: 'Leerenläuterungspille',
    description: 'Đan dược đột phá đặc biệt giúp tăng cơ duyên vượt Thiên Kiếp lên Luyện Hư / Tinh Thần Thể / Vạn Kiếm / Hồn Đế (dùng tối đa 5 viên).',
    englishDescription: 'Special breakthrough pill that improves Realm 4→5 Tribulation fortune (stacks up to 5).'
  },
  {
    baseId: 'pill_break_body_int',
    targetRealmMajor: 6,
    vietnameseName: 'Hợp Thể Đan',
    name: 'Body Integration Pill',
    germanName: 'Körperintegrationspille',
    description: 'Đan dược đột phá đặc biệt giúp tăng cơ duyên vượt Thiên Kiếp lên Hợp Thể / Thánh Tủy / Trảm Hư / Thái Sơ Nguyên Thần (dùng tối đa 5 viên).',
    englishDescription: 'Special breakthrough pill that improves Realm 5→6 Tribulation fortune (stacks up to 5).'
  },
  {
    baseId: 'pill_break_tribulation',
    targetRealmMajor: 7,
    vietnameseName: 'Độ Kiếp Đan',
    name: 'Tribulation Transcendence Pill',
    germanName: 'Tribulationspille',
    description: 'Đan dược đột phá đặc biệt giúp tăng cơ duyên vượt Thiên Kiếp lên Đại Thừa / Bất Diệt Đế Thân / Kiếm Đạo Chí Tôn / Vĩnh Hằng Đạo Hồn (dùng tối đa 5 viên).',
    englishDescription: 'Special breakthrough pill that improves Realm 6→7 Tribulation fortune (stacks up to 5).'
  }
];

export interface BreakthroughMaterialDef {
  id: string;
  group: BreakthroughMaterialGroup;
  tier: number; // 1..7 matching targetRealmMajor
  vietnameseName: string;
  name: string;
  germanName: string;
  quality: ItemQuality;
  description: string;
  englishDescription: string;
}

export const BREAKTHROUGH_MATERIALS: BreakthroughMaterialDef[] = [
  // Tier 1 (0 -> 1)
  { id: 'mat_t1_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', tier: 1, vietnameseName: 'Sương Sớm Huyền Thiên', name: 'Morning Dew Essence', germanName: 'Morgentau-Essenz', quality: 'COMMON', description: 'Thiên Tài Địa Bảo cấp 1 dùng tẩy lễ khi đột phá Trúc Cơ.', englishDescription: 'Tier 1 Treasure of Heaven & Earth for Realm 0→1 breakthrough.' },
  { id: 'mat_t1_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', tier: 1, vietnameseName: 'Mảnh Linh Mạch Cổ', name: 'Spirit Vein Shard', germanName: 'Geistader-Splitter', quality: 'COMMON', description: 'Linh Bảo Thiên Nhiên cấp 1 hỗ trợ ổn định đan điền.', englishDescription: 'Tier 1 Natural Spirit Treasure stabilizing the dantian.' },
  { id: 'mat_t1_herb_material', group: 'HEAVENLY_HERB_MATERIAL', tier: 1, vietnameseName: 'Thanh Linh Thảo Thiên Niên', name: 'Millennium Spirit Grass', germanName: 'Jahrtausend-Geistergras', quality: 'COMMON', description: 'Linh Dược đột phá cấp 1 bồi dưỡng kinh mạch.', englishDescription: 'Tier 1 Spirit Herb nourishing meridians for breakthrough.' },

  // Tier 2 (1 -> 2)
  { id: 'mat_t2_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', tier: 2, vietnameseName: 'Địa Hỏa Liên Tâm', name: 'Earthfire Lotus Heart', germanName: 'Erdfeuer-Lotusherz', quality: 'UNCOMMON', description: 'Thiên Tài Địa Bảo cấp 2 dùng ngưng tụ Kim Đan.', englishDescription: 'Tier 2 Treasure of Heaven & Earth for Realm 1→2 breakthrough.' },
  { id: 'mat_t2_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', tier: 2, vietnameseName: 'Bích Ngọc Linh Phù', name: 'Azure Jade Talisman', germanName: 'Azurjade-Talisman', quality: 'UNCOMMON', description: 'Linh Bảo Thiên Nhiên cấp 2 trấn áp tâm hỏa.', englishDescription: 'Tier 2 Natural Spirit Treasure calming core flames.' },
  { id: 'mat_t2_herb_material', group: 'HEAVENLY_HERB_MATERIAL', tier: 2, vietnameseName: 'Xích Hỏa Nhân Sâm', name: 'Crimson Fire Ginseng', germanName: 'Feuerginseng', quality: 'UNCOMMON', description: 'Linh Dược đột phá cấp 2 tinh luyện chân nguyên.', englishDescription: 'Tier 2 Spirit Herb refining true Qi.' },

  // Tier 3 (2 -> 3)
  { id: 'mat_t3_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', tier: 3, vietnameseName: 'Cửu Chuyển Tinh Lộ', name: 'Nine-Turn Astral Dew', germanName: 'Astraltau', quality: 'RARE', description: 'Thiên Tài Địa Bảo cấp 3 dùng phá đan kết anh.', englishDescription: 'Tier 3 Treasure of Heaven & Earth for Realm 2→3 breakthrough.' },
  { id: 'mat_t3_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', tier: 3, vietnameseName: 'Phong Lôi Châu', name: 'Wind-Thunder Bead', germanName: 'Winddonner-Perle', quality: 'RARE', description: 'Linh Bảo Thiên Nhiên cấp 3 chống lại thiên lôi.', englishDescription: 'Tier 3 Natural Spirit Treasure resisting tribulation lightning.' },
  { id: 'mat_t3_herb_material', group: 'HEAVENLY_HERB_MATERIAL', tier: 3, vietnameseName: 'Thanh Tâm Ngọc Diệp', name: 'Jade Heart Leaf', germanName: 'Jadeherz-Blatt', quality: 'RARE', description: 'Linh Dược đột phá cấp 3 thanh lọc tâm ma.', englishDescription: 'Tier 3 Spirit Herb purifying heart fog.' },

  // Tier 4 (3 -> 4)
  { id: 'mat_t4_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', tier: 4, vietnameseName: 'Thiên Sương Linh Tủy', name: 'Sky-Frost Spirit Marrow', germanName: 'Himmelsfrost-Mark', quality: 'RARE', description: 'Thiên Tài Địa Bảo cấp 4 ngưng hợp Nguyên Thần.', englishDescription: 'Tier 4 Treasure of Heaven & Earth for Realm 3→4 breakthrough.' },
  { id: 'mat_t4_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', tier: 4, vietnameseName: 'Ngũ Hành Linh Châu', name: 'Five-Element Spirit Orb', germanName: 'Fünf-Elemente-Kugel', quality: 'EPIC', description: 'Linh Bảo Thiên Nhiên cấp 4 cân bằng pháp tắc.', englishDescription: 'Tier 4 Natural Spirit Treasure balancing five elements.' },
  { id: 'mat_t4_herb_material', group: 'HEAVENLY_HERB_MATERIAL', tier: 4, vietnameseName: 'Vạn Niên Hàn Liên', name: 'Ten-Thousand-Year Frost Lotus', germanName: 'Frostlotus', quality: 'RARE', description: 'Linh Dược đột phá cấp 4 giữ thần thức thanh minh.', englishDescription: 'Tier 4 Spirit Herb guarding spiritual awareness.' },

  // Tier 5 (4 -> 5)
  { id: 'mat_t5_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', tier: 5, vietnameseName: 'Hỗn Độn Hư Tinh', name: 'Chaos Void Crystal', germanName: 'Chaos-Leerenkristall', quality: 'EPIC', description: 'Thiên Tài Địa Bảo cấp 5 dung hợp hư không.', englishDescription: 'Tier 5 Treasure of Heaven & Earth for Realm 4→5 breakthrough.' },
  { id: 'mat_t5_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', tier: 5, vietnameseName: 'Định Hư Cổ Chung', name: 'Void-Stabilizing Bell', germanName: 'Leerenglocke', quality: 'EPIC', description: 'Linh Bảo Thiên Nhiên cấp 5 trấn giữ không gian.', englishDescription: 'Tier 5 Natural Spirit Treasure stabilizing void fractures.' },
  { id: 'mat_t5_herb_material', group: 'HEAVENLY_HERB_MATERIAL', tier: 5, vietnameseName: 'Cánh Sen Hư Không', name: 'Void-Lotus Petal', germanName: 'Leerenlotus-Blatt', quality: 'EPIC', description: 'Thiên Tài Linh Dược cấp 5 đúc thân Luyện Hư.', englishDescription: 'Tier 5 Heavenly Material for Void Refinement.' },

  // Tier 6 (5 -> 6)
  { id: 'mat_t6_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', tier: 6, vietnameseName: 'Thái Sơ Âm Dương Quả', name: 'Primal Yin-Yang Fruit', germanName: 'Ur-Yin-Yang-Frucht', quality: 'LEGENDARY', description: 'Thiên Tài Địa Bảo cấp 6 hợp nhất thể phách và đại đạo.', englishDescription: 'Tier 6 Treasure of Heaven & Earth for Realm 5→6 breakthrough.' },
  { id: 'mat_t6_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', tier: 6, vietnameseName: 'Bổ Thiên Thần Ngọc', name: 'Heaven-Mending Jade', germanName: 'Himmelsjade', quality: 'LEGENDARY', description: 'Linh Bảo Thiên Nhiên cấp 6 bảo vệ nhục thân bất hoại.', englishDescription: 'Tier 6 Natural Spirit Treasure protecting the mortal vessel.' },
  { id: 'mat_t6_herb_material', group: 'HEAVENLY_HERB_MATERIAL', tier: 6, vietnameseName: 'Cửu Diệp Tiên Thảo', name: 'Nine-Leaf Immortal Herb', germanName: 'Neunblatt-Kraut', quality: 'LEGENDARY', description: 'Thiên Tài Linh Dược cấp 6 tái tạo thần tủy.', englishDescription: 'Tier 6 Heavenly Material forging sacred marrow.' },

  // Tier 7 (6 -> 7)
  { id: 'mat_t7_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', tier: 7, vietnameseName: 'Hồng Mông Đạo Nguyên', name: 'Primordial Dao Source', germanName: 'Ur-Dao-Quelle', quality: 'LEGENDARY', description: 'Thiên Tài Địa Bảo cấp 7 nghịch thiên cải mệnh.', englishDescription: 'Tier 7 Treasure of Heaven & Earth for final transcendence.' },
  { id: 'mat_t7_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', tier: 7, vietnameseName: 'Phi Thăng Tiên Ấn', name: 'Immortal Ascension Seal', germanName: 'Aufstiegssiegel', quality: 'LEGENDARY', description: 'Linh Bảo Thiên Nhiên cấp 7 mở cổng Tiên Giới.', englishDescription: 'Tier 7 Natural Spirit Treasure opening the Immortal Gate.' },
  { id: 'mat_t7_herb_material', group: 'HEAVENLY_HERB_MATERIAL', tier: 7, vietnameseName: 'Niết Bàn Phượng Thảo', name: 'Nirvana Phoenix Grass', germanName: 'Phönixgras', quality: 'LEGENDARY', description: 'Thiên Tài Linh Dược cấp 7 độ qua cửu cửu thiên kiếp.', englishDescription: 'Tier 7 Heavenly Material surviving the Ninefold Tribulation.' }
];

export interface RealmMaterialRequirement {
  itemId: string;
  group: BreakthroughMaterialGroup;
  count: number;
  minBeastRank?: number; // For BEAST_CORE group
  labelVi: string;
  labelEn: string;
  labelDe: string;
}

export interface RealmBreakthroughSpec {
  targetMajor: number; // 1..7
  pillBaseId: string;
  soulCleanseVi: string;
  soulCleanseEn: string;
  soulCleanseDe: string;
  daoCost: number;
  stoneCost: number;
  rewardMultiplier: number; // 10x to 50x!
  materials: RealmMaterialRequirement[];
}

export const REALM_BREAKTHROUGH_SPECS: RealmBreakthroughSpec[] = [
  {
    targetMajor: 1,
    pillBaseId: 'pill_break_foundation',
    soulCleanseVi: 'Tẩy tủy phàm trần',
    soulCleanseEn: 'Cleanse Mortal Impurities',
    soulCleanseDe: 'Sterbliche Unreinheiten läutern',
    daoCost: 100,
    stoneCost: 200,
    rewardMultiplier: 10,
    materials: [
      { itemId: 'mat_t1_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', count: 1, labelVi: 'Sương Sớm Huyền Thiên', labelEn: 'Morning Dew Essence', labelDe: 'Morgentau-Essenz' },
      { itemId: 'mat_t1_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', count: 1, labelVi: 'Mảnh Linh Mạch Cổ', labelEn: 'Spirit Vein Shard', labelDe: 'Geistader-Splitter' },
      { itemId: 'mat_t1_herb_material', group: 'HEAVENLY_HERB_MATERIAL', count: 2, labelVi: 'Thanh Linh Thảo Thiên Niên', labelEn: 'Millennium Spirit Grass', labelDe: 'Jahrtausend-Geistergras' },
      { itemId: 'beast_core_r1', group: 'BEAST_CORE', count: 2, minBeastRank: 1, labelVi: 'Yêu Đan (Cấp 1+)', labelEn: 'Beast Core (Rank 1+)', labelDe: 'Bestienkern (Rang 1+)' }
    ]
  },
  {
    targetMajor: 2,
    pillBaseId: 'pill_break_core',
    soulCleanseVi: 'Tôi luyện Kim Đan đạo tâm',
    soulCleanseEn: 'Temper Golden Intent',
    soulCleanseDe: 'Goldenen Willen härten',
    daoCost: 250,
    stoneCost: 800,
    rewardMultiplier: 15,
    materials: [
      { itemId: 'mat_t2_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', count: 1, labelVi: 'Địa Hỏa Liên Tâm', labelEn: 'Earthfire Lotus Heart', labelDe: 'Erdfeuer-Lotusherz' },
      { itemId: 'mat_t2_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', count: 1, labelVi: 'Bích Ngọc Linh Phù', labelEn: 'Azure Jade Talisman', labelDe: 'Azurjade-Talisman' },
      { itemId: 'mat_t2_herb_material', group: 'HEAVENLY_HERB_MATERIAL', count: 3, labelVi: 'Xích Hỏa Nhân Sâm', labelEn: 'Crimson Fire Ginseng', labelDe: 'Feuerginseng' },
      { itemId: 'beast_core_r3', group: 'BEAST_CORE', count: 3, minBeastRank: 3, labelVi: 'Yêu Đan (Cấp 3+)', labelEn: 'Beast Core (Rank 3+)', labelDe: 'Bestienkern (Rang 3+)' }
    ]
  },
  {
    targetMajor: 3,
    pillBaseId: 'pill_break_nascent',
    soulCleanseVi: 'Phá trừ tâm chướng Nguyên Anh',
    soulCleanseEn: 'Shatter Core Heart-Fog',
    soulCleanseDe: 'Herznebel brechen',
    daoCost: 600,
    stoneCost: 3000,
    rewardMultiplier: 22,
    materials: [
      { itemId: 'mat_t3_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', count: 1, labelVi: 'Cửu Chuyển Tinh Lộ', labelEn: 'Nine-Turn Astral Dew', labelDe: 'Astraltau' },
      { itemId: 'mat_t3_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', count: 2, labelVi: 'Phong Lôi Châu', labelEn: 'Wind-Thunder Bead', labelDe: 'Winddonner-Perle' },
      { itemId: 'mat_t3_herb_material', group: 'HEAVENLY_HERB_MATERIAL', count: 3, labelVi: 'Thanh Tâm Ngọc Diệp', labelEn: 'Jade Heart Leaf', labelDe: 'Jadeherz-Blatt' },
      { itemId: 'beast_core_r4', group: 'BEAST_CORE', count: 3, minBeastRank: 4, labelVi: 'Yêu Đan (Cấp 4+)', labelEn: 'Beast Core (Rank 4+)', labelDe: 'Bestienkern (Rang 4+)' }
    ]
  },
  {
    targetMajor: 4,
    pillBaseId: 'pill_break_soul_trans',
    soulCleanseVi: 'Hợp nhất Nguyên Anh và Thần Hồn',
    soulCleanseEn: 'Unify Nascent & Spirit',
    soulCleanseDe: 'Geist und Seele vereinen',
    daoCost: 1400,
    stoneCost: 12000,
    rewardMultiplier: 30,
    materials: [
      { itemId: 'mat_t4_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', count: 2, labelVi: 'Thiên Sương Linh Tủy', labelEn: 'Sky-Frost Spirit Marrow', labelDe: 'Himmelsfrost-Mark' },
      { itemId: 'mat_t4_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', count: 2, labelVi: 'Ngũ Hành Linh Châu', labelEn: 'Five-Element Spirit Orb', labelDe: 'Fünf-Elemente-Kugel' },
      { itemId: 'mat_t4_herb_material', group: 'HEAVENLY_HERB_MATERIAL', count: 4, labelVi: 'Vạn Niên Hàn Liên', labelEn: 'Ten-Thousand-Year Frost Lotus', labelDe: 'Frostlotus' },
      { itemId: 'beast_core_r6', group: 'BEAST_CORE', count: 4, minBeastRank: 6, labelVi: 'Yêu Đan (Cấp 6+)', labelEn: 'Beast Core (Rank 6+)', labelDe: 'Bestienkern (Rang 6+)' }
    ]
  },
  {
    targetMajor: 5,
    pillBaseId: 'pill_break_void',
    soulCleanseVi: 'Luyện hóa thức hải hư không',
    soulCleanseEn: 'Refine Void Consciousness',
    soulCleanseDe: 'Leerenbewusstsein läutern',
    daoCost: 3000,
    stoneCost: 40000,
    rewardMultiplier: 38,
    materials: [
      { itemId: 'mat_t5_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', count: 2, labelVi: 'Hỗn Độn Hư Tinh', labelEn: 'Chaos Void Crystal', labelDe: 'Chaos-Leerenkristall' },
      { itemId: 'mat_t5_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', count: 3, labelVi: 'Định Hư Cổ Chung', labelEn: 'Void-Stabilizing Bell', labelDe: 'Leerenglocke' },
      { itemId: 'mat_t5_herb_material', group: 'HEAVENLY_HERB_MATERIAL', count: 4, labelVi: 'Cánh Sen Hư Không', labelEn: 'Void-Lotus Petal', labelDe: 'Leerenlotus-Blatt' },
      { itemId: 'beast_core_r7', group: 'BEAST_CORE', count: 4, minBeastRank: 7, labelVi: 'Yêu Đan (Cấp 7+)', labelEn: 'Beast Core (Rank 7+)', labelDe: 'Bestienkern (Rang 7+)' }
    ]
  },
  {
    targetMajor: 6,
    pillBaseId: 'pill_break_body_int',
    soulCleanseVi: 'Dung hợp Nhục Thân và Pháp Tắc',
    soulCleanseEn: 'Merge Flesh & Law',
    soulCleanseDe: 'Körper und Gesetz verschmelzen',
    daoCost: 6500,
    stoneCost: 120000,
    rewardMultiplier: 44,
    materials: [
      { itemId: 'mat_t6_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', count: 3, labelVi: 'Thái Sơ Âm Dương Quả', labelEn: 'Primal Yin-Yang Fruit', labelDe: 'Ur-Yin-Yang-Frucht' },
      { itemId: 'mat_t6_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', count: 3, labelVi: 'Bổ Thiên Thần Ngọc', labelEn: 'Heaven-Mending Jade', labelDe: 'Himmelsjade' },
      { itemId: 'mat_t6_herb_material', group: 'HEAVENLY_HERB_MATERIAL', count: 5, labelVi: 'Cửu Diệp Tiên Thảo', labelEn: 'Nine-Leaf Immortal Herb', labelDe: 'Neunblatt-Kraut' },
      { itemId: 'beast_core_r9', group: 'BEAST_CORE', count: 5, minBeastRank: 9, labelVi: 'Yêu Đan (Cấp 9+)', labelEn: 'Beast Core (Rank 9+)', labelDe: 'Bestienkern (Rang 9+)' }
    ]
  },
  {
    targetMajor: 7,
    pillBaseId: 'pill_break_tribulation',
    soulCleanseVi: 'Tịnh hóa nhân quả thiên kiếp',
    soulCleanseEn: 'Purify Karmic Sea',
    soulCleanseDe: 'Karmisches Meer reinigen',
    daoCost: 15000,
    stoneCost: 400000,
    rewardMultiplier: 50,
    materials: [
      { itemId: 'mat_t7_heaven_earth', group: 'TREASURE_HEAVEN_EARTH', count: 3, labelVi: 'Hồng Mông Đạo Nguyên', labelEn: 'Primordial Dao Source', labelDe: 'Ur-Dao-Quelle' },
      { itemId: 'mat_t7_spirit_treasure', group: 'NATURAL_SPIRIT_TREASURE', count: 4, labelVi: 'Phi Thăng Tiên Ấn', labelEn: 'Immortal Ascension Seal', labelDe: 'Aufstiegssiegel' },
      { itemId: 'mat_t7_herb_material', group: 'HEAVENLY_HERB_MATERIAL', count: 5, labelVi: 'Niết Bàn Phượng Thảo', labelEn: 'Nirvana Phoenix Grass', labelDe: 'Phönixgras' },
      { itemId: 'beast_core_r10', group: 'BEAST_CORE', count: 6, minBeastRank: 10, labelVi: 'Yêu Đan (Cấp 10+)', labelEn: 'Beast Core (Rank 10+)', labelDe: 'Bestienkern (Rang 10+)' }
    ]
  }
];

export function getBreakthroughSpecForTargetMajor(targetMajor: number): RealmBreakthroughSpec {
  const clamped = Math.max(1, Math.min(7, targetMajor));
  return REALM_BREAKTHROUGH_SPECS[clamped - 1];
}

export function getBreakthroughPillDef(targetMajor: number): BreakthroughPillDef {
  const clamped = Math.max(1, Math.min(7, targetMajor));
  return BREAKTHROUGH_PILLS[clamped - 1];
}

export function extractBeastCoreRank(item: InventoryItem): number {
  const combined = `${item.id || ''} ${item.vietnameseName || ''} ${item.name || ''}`.toLowerCase();
  const m = combined.match(/(?:rank|cấp|cap|rang|_r)\s*(\d+)/);
  if (m) return Math.max(1, parseInt(m[1], 10));
  if (item.quality === 'LEGENDARY') return 10;
  if (item.quality === 'EPIC') return 6;
  if (item.quality === 'RARE') return 4;
  if (item.quality === 'UNCOMMON') return 2;
  return 1;
}

export function isBeastCoreItem(item: InventoryItem): boolean {
  const id = (item.id || '').toLowerCase();
  const name = `${item.vietnameseName || ''} ${item.name || ''}`.toLowerCase();
  return (
    item.category === 'MATERIAL' &&
    (id.includes('core') || name.includes('yêu đan') || name.includes('beast core') || name.includes('nội đan'))
  );
}

export function countMatchingMaterialInInventory(
  inventory: InventoryItem[],
  req: RealmMaterialRequirement
): number {
  if (req.group === 'BEAST_CORE') {
    const minRank = req.minBeastRank || 1;
    return inventory.reduce((sum, item) => {
      if (!item || item.count <= 0) return sum;
      if (!isBeastCoreItem(item)) return sum;
      return extractBeastCoreRank(item) >= minRank ? sum + item.count : sum;
    }, 0);
  }
  return inventory.reduce((sum, item) => {
    if (!item || item.count <= 0) return sum;
    return item.id === req.itemId ? sum + item.count : sum;
  }, 0);
}

export function getOwnedBreakthroughPillsForRealm(
  inventory: InventoryItem[],
  targetMajor: number
): (InventoryItem & { bonusPercent: number })[] {
  const def = getBreakthroughPillDef(targetMajor);
  return inventory
    .filter(item => {
      if (!item || item.count <= 0) return false;
      const isMarked =
        Boolean((item as InventoryItem & { isBreakthroughPill?: boolean }).isBreakthroughPill) &&
        (item as InventoryItem & { targetRealmMajor?: number }).targetRealmMajor === targetMajor;
      return (
        isMarked ||
        item.id === def.baseId ||
        item.id.startsWith(`${def.baseId}_`) ||
        (item.vietnameseName || '').toLowerCase().includes(def.vietnameseName.toLowerCase())
      );
    })
    .map(item => ({
      ...item,
      bonusPercent: PILL_QUALITY_BONUS_PERCENT[item.quality] || 1
    }))
    .sort((a, b) => b.bonusPercent - a.bonusPercent);
}

export interface TribulationRewards {
  multiplier: number;
  vitality: number;
  qi: number;
  dharmaAtk: number;
  physAtk: number;
  dharmaDef: number;
  physDef: number;
  speed: number;
  reaction: number;
  reflection: number;
}

/**
 * Enormous 10x–50x stat surge on Heavenly Tribulation breakthrough,
 * including the 3 primary tempo stats: Speed, Reaction, and Reflection.
 */
export function calculateBreakthroughRewards(
  targetMajor: number,
  strikesEndured: number,
  unarmedBonus: boolean = false
): TribulationRewards {
  const spec = getBreakthroughSpecForTargetMajor(targetMajor);
  const mult = spec.rewardMultiplier * (unarmedBonus ? 1.5 : 1.0);
  const s = Math.max(0, Math.min(999, Math.floor(strikesEndured)));

  return {
    multiplier: spec.rewardMultiplier,
    vitality: Math.round((s === 0 ? 45 : 70 + s * 3.8) * mult),
    qi: Math.round((s === 0 ? 30 : 45 + s * 2.6) * mult),
    dharmaAtk: Math.round((s === 0 ? 12 : 18 + s * 0.9) * mult),
    physAtk: Math.round((s === 0 ? 12 : 18 + s * 0.9) * mult),
    dharmaDef: Math.round((s === 0 ? 6 : 8 + s * 0.55) * mult),
    physDef: Math.round((s === 0 ? 6 : 8 + s * 0.55) * mult),
    speed: Math.round((s === 0 ? 8 : 12 + s * 0.45) * mult),
    reaction: Math.round((s === 0 ? 8 : 12 + s * 0.45) * mult),
    reflection: Math.round((s === 0 ? 8 : 12 + s * 0.45) * mult)
  };
}

export function createBreakthroughPillItem(
  targetMajor: number,
  quality: ItemQuality,
  count: number = 1
): InventoryItem {
  const def = getBreakthroughPillDef(targetMajor);
  const bonus = PILL_QUALITY_BONUS_PERCENT[quality] || 1;
  return {
    id: `${def.baseId}_${quality.toLowerCase()}`,
    name: `${def.name} (${quality})`,
    vietnameseName: `${def.vietnameseName}`,
    germanName: def.germanName,
    category: 'PILL',
    quality,
    count,
    description: `${def.description} [Dược hiệu: ${getBreakthroughPillPotencyLabel(quality, 'vi')}]`,
    englishDescription: `${def.englishDescription} [Potency: ${getBreakthroughPillPotencyLabel(quality, 'en')}]`,
    isBreakthroughPill: true,
    targetRealmMajor: def.targetRealmMajor,
    breakthroughChanceBonus: bonus
  };
}

export function createBreakthroughMaterialItem(
  mat: BreakthroughMaterialDef,
  count: number = 1
): InventoryItem {
  return {
    id: mat.id,
    name: mat.name,
    vietnameseName: mat.vietnameseName,
    germanName: mat.germanName,
    category: 'MATERIAL',
    quality: mat.quality,
    count,
    description: mat.description,
    englishDescription: mat.englishDescription
  };
}

/**
 * Bonus drops for randomly promoted Elite (15%) and Boss (5%) beasts.
 */
export function rollPromotionBreakthroughLoot(
  beastRank: number,
  variant: 'ELITE' | 'BOSS',
  _lang: AppLanguage
): InventoryItem[] {
  const tier = Math.max(1, Math.min(7, Math.ceil(beastRank / 1.7)));
  const pool = BREAKTHROUGH_MATERIALS.filter(m => m.tier === tier);
  const drops: InventoryItem[] = [];

  if (pool.length > 0) {
    const count = variant === 'BOSS' ? 2 : 1;
    for (let i = 0; i < count; i++) {
      if (variant === 'BOSS' || Math.random() < 0.65) {
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        drops.push(createBreakthroughMaterialItem(chosen, 1));
      }
    }
  }

  // Chance to drop matching Realm Breakthrough Pill
  const pillChance = variant === 'BOSS' ? 0.35 : 0.14;
  if (Math.random() < pillChance) {
    const qRoll = Math.random();
    const quality: ItemQuality =
      variant === 'BOSS'
        ? qRoll < 0.08 ? 'LEGENDARY' : qRoll < 0.28 ? 'EPIC' : qRoll < 0.65 ? 'RARE' : 'UNCOMMON'
        : qRoll < 0.15 ? 'RARE' : qRoll < 0.55 ? 'UNCOMMON' : 'COMMON';
    drops.push(createBreakthroughPillItem(tier, quality, 1));
  }

  // Always drop a Beast Core matching the beast's rank on Boss (50% on Elite)
  if (variant === 'BOSS' || Math.random() < 0.5) {
    const rank = Math.max(1, Math.min(12, beastRank));
    const quality: ItemQuality =
      rank >= 8 ? 'LEGENDARY' : rank >= 6 ? 'EPIC' : rank >= 4 ? 'RARE' : rank >= 2 ? 'UNCOMMON' : 'COMMON';
    drops.push({
      id: `beast_core_r${rank}`,
      name: `Beast Core (Rank ${rank})`,
      vietnameseName: `Yêu Đan (Cấp ${rank})`,
      germanName: `Bestienkern (Rang ${rank})`,
      category: 'MATERIAL',
      quality,
      count: 1,
      description: `Nội đan yêu thú Cấp ${rank}, dùng làm nguyên liệu đột phá cảnh giới.`,
      englishDescription: `Rank ${rank} beast core used for realm breakthroughs.`
    });
  }

  return drops;
}

export function consumeBreakthroughOfferings(
  inventory: InventoryItem[],
  spec: RealmBreakthroughSpec,
  selectedPillCounts: Record<string, number>
): InventoryItem[] {
  const remaining = inventory.map(i => ({ ...i }));

  // 1. Deduct selected breakthrough pills
  for (const [pillId, qty] of Object.entries(selectedPillCounts)) {
    let toTake = Math.max(0, Math.floor(qty));
    if (toTake <= 0) continue;
    for (const item of remaining) {
      if (toTake <= 0) break;
      if (item.id === pillId && item.count > 0) {
        const take = Math.min(item.count, toTake);
        item.count -= take;
        toTake -= take;
      }
    }
  }

  // 2. Deduct required materials
  for (const req of spec.materials) {
    let toTake = req.count;
    if (req.group === 'BEAST_CORE') {
      const minRank = req.minBeastRank || 1;
      // Consume lowest qualifying rank cores first
      const candidates = remaining
        .filter(item => item.count > 0 && isBeastCoreItem(item) && extractBeastCoreRank(item) >= minRank)
        .sort((a, b) => extractBeastCoreRank(a) - extractBeastCoreRank(b));
      for (const item of candidates) {
        if (toTake <= 0) break;
        const take = Math.min(item.count, toTake);
        item.count -= take;
        toTake -= take;
      }
    } else {
      for (const item of remaining) {
        if (toTake <= 0) break;
        if (item.id === req.itemId && item.count > 0) {
          const take = Math.min(item.count, toTake);
          item.count -= take;
          toTake -= take;
        }
      }
    }
  }

  return remaining.filter(i => i.count > 0);
}
