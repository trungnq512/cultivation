import {
  AlchemyRecipe,
  CultivatorState,
  EquipmentSlot,
  HerbSeed,
  InventoryItem,
  ItemQuality,
  Technique,
  WeaponKind
} from '../../types/cultivation';
import { ALCHEMY_RECIPES, HERB_SEEDS } from '../../utils/cultivationData';

export type PavilionGroupId =
  | 'MANUAL'
  | 'BLUEPRINT'
  | 'RECIPE'
  | 'EQUIPMENT'
  | 'SEED'
  | 'PILL'
  | 'BEAST_PARTS'
  | 'MISC';

export interface PavilionLayerDef {
  id: string;
  labelVi: string;
  labelEn: string;
  labelDe: string;
}

export interface PavilionCatalogItem {
  id: string;
  group: PavilionGroupId;
  layer: string;
  unique: boolean;
  priceStones: number;
  priceContrib: number;
  quality: ItemQuality;
  item: InventoryItem;
  recipeDef?: AlchemyRecipe;
  blueprintDef?: ForgeBlueprintDef;
  seedDef?: HerbSeed;
  rank?: number;
  beastPartKind?: 'CORE' | 'MEAT';
}

export interface ForgeBlueprintDef {
  id: string;
  nameVi: string;
  nameEn: string;
  nameDe: string;
  layer: 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  slot: EquipmentSlot;
  weaponKind?: WeaponKind;
  stonesCost: number;
  contribCost: number;
  atk: number;
  def: number;
  vit: number;
  quality: ItemQuality;
}

export const PAVILION_GROUPS: {
  id: PavilionGroupId;
  labelVi: string;
  labelEn: string;
  labelDe: string;
  layers: PavilionLayerDef[];
}[] = [
  {
    id: 'MANUAL',
    labelVi: 'Bí Tịch Công Pháp',
    labelEn: 'Technique Manuals',
    labelDe: 'Technik-Handbücher',
    layers: [
      { id: 'MORTAL', labelVi: 'Phàm Phẩm', labelEn: 'Mortal Tier', labelDe: 'Sterbliche Stufe' },
      { id: 'EARTH', labelVi: 'Địa Phẩm', labelEn: 'Earth Tier', labelDe: 'Erdstufe' },
      { id: 'HEAVEN', labelVi: 'Thiên Phẩm', labelEn: 'Heaven Tier', labelDe: 'Himmelsstufe' }
    ]
  },
  {
    id: 'BLUEPRINT',
    labelVi: 'Bản Vẽ Luyện Khí',
    labelEn: 'Refining Blueprints',
    labelDe: 'Schmiedepläne',
    layers: [
      { id: 'COMMON', labelVi: 'Phàm Phẩm', labelEn: 'Mortal Tier', labelDe: 'Sterbliche Stufe' },
      { id: 'UNCOMMON', labelVi: 'Hoàng Phẩm', labelEn: 'Yellow Tier', labelDe: 'Gelbe Stufe' },
      { id: 'RARE', labelVi: 'Huyền Phẩm', labelEn: 'Mysterious Tier', labelDe: 'Geheimnisvolle Stufe' },
      { id: 'EPIC', labelVi: 'Địa Phẩm', labelEn: 'Earth Tier', labelDe: 'Erdstufe' },
      { id: 'LEGENDARY', labelVi: 'Thiên · Tiên Phẩm', labelEn: 'Heaven / Immortal', labelDe: 'Himmel / Unsterblich' }
    ]
  },
  {
    id: 'RECIPE',
    labelVi: 'Đan Phương',
    labelEn: 'Alchemy Recipes',
    labelDe: 'Alchemie-Rezepte',
    layers: [
      { id: 'BASIC', labelVi: 'Phàm Phẩm', labelEn: 'Mortal Tier', labelDe: 'Sterbliche Stufe' },
      { id: 'MID', labelVi: 'Huyền Phẩm', labelEn: 'Mysterious Tier', labelDe: 'Geheimnisvolle Stufe' },
      { id: 'HIGH', labelVi: 'Địa Phẩm', labelEn: 'Earth Tier', labelDe: 'Erdstufe' },
      { id: 'HEAVENLY', labelVi: 'Thiên Phẩm', labelEn: 'Heaven Tier', labelDe: 'Himmelsstufe' }
    ]
  },
  {
    id: 'EQUIPMENT',
    labelVi: 'Pháp Bảo & Trang Bị',
    labelEn: 'Equipment',
    labelDe: 'Ausrüstung',
    layers: [
      { id: 'COMMON', labelVi: 'Phàm Phẩm', labelEn: 'Mortal Tier', labelDe: 'Sterbliche Stufe' },
      { id: 'UNCOMMON', labelVi: 'Hoàng Phẩm', labelEn: 'Yellow Tier', labelDe: 'Gelbe Stufe' },
      { id: 'RARE', labelVi: 'Huyền Phẩm', labelEn: 'Mysterious Tier', labelDe: 'Geheimnisvolle Stufe' },
      { id: 'EPIC', labelVi: 'Địa Phẩm', labelEn: 'Earth Tier', labelDe: 'Erdstufe' },
      { id: 'LEGENDARY', labelVi: 'Thiên · Tiên Phẩm', labelEn: 'Heaven / Immortal', labelDe: 'Himmel / Unsterblich' }
    ]
  },
  {
    id: 'SEED',
    labelVi: 'Hạt Giống Linh Thảo',
    labelEn: 'Herb Seeds',
    labelDe: 'Kräutersamen',
    layers: [
      { id: 'COMMON', labelVi: 'Phàm Phẩm', labelEn: 'Mortal Tier', labelDe: 'Sterbliche Stufe' },
      { id: 'UNCOMMON', labelVi: 'Hoàng Phẩm', labelEn: 'Yellow Tier', labelDe: 'Gelbe Stufe' },
      { id: 'RARE', labelVi: 'Huyền Phẩm', labelEn: 'Mysterious Tier', labelDe: 'Geheimnisvolle Stufe' },
      { id: 'EPIC', labelVi: 'Địa Phẩm', labelEn: 'Earth Tier', labelDe: 'Erdstufe' },
      { id: 'LEGENDARY', labelVi: 'Tiên Phẩm', labelEn: 'Immortal Tier', labelDe: 'Unsterbliche Stufe' },
      { id: 'EARTHLY', labelVi: 'Địa Phẩm', labelEn: 'Earth Tier', labelDe: 'Erdstufe' },
      { id: 'HEAVENLY', labelVi: 'Thiên Phẩm', labelEn: 'Heaven Tier', labelDe: 'Himmelsstufe' }
    ]
  },
  {
    id: 'PILL',
    labelVi: 'Đan Dược',
    labelEn: 'Pills',
    labelDe: 'Pillen',
    layers: [
      { id: 'BASIC', labelVi: 'Phàm Phẩm', labelEn: 'Mortal Tier', labelDe: 'Sterbliche Stufe' },
      { id: 'MID', labelVi: 'Huyền Phẩm', labelEn: 'Mysterious Tier', labelDe: 'Geheimnisvolle Stufe' },
      { id: 'HIGH', labelVi: 'Địa Phẩm', labelEn: 'Earth Tier', labelDe: 'Erdstufe' },
      { id: 'HEAVENLY', labelVi: 'Thiên Phẩm', labelEn: 'Heaven Tier', labelDe: 'Himmelsstufe' }
    ]
  },
  {
    id: 'BEAST_PARTS',
    labelVi: 'Yêu Đan & Yêu Nhục',
    labelEn: 'Beast Cores & Meat',
    labelDe: 'Bestienkerne & Fleisch',
    layers: [
      { id: 'CORE', labelVi: 'Yêu Đan', labelEn: 'Beast Cores', labelDe: 'Bestienkerne' },
      { id: 'MEAT', labelVi: 'Yêu Nhục', labelEn: 'Beast Meat', labelDe: 'Bestienfleisch' }
    ]
  },
  {
    id: 'MISC',
    labelVi: 'Vật Liệu Yêu Thú',
    labelEn: 'Beast Materials',
    labelDe: 'Bestienmaterialien',
    layers: [
      { id: 'LOW', labelVi: 'Yêu Thú Bậc 1–4', labelEn: 'Beast Rank 1–4', labelDe: 'Bestien Rang 1–4' },
      { id: 'MID', labelVi: 'Yêu Thú Bậc 5–8', labelEn: 'Beast Rank 5–8', labelDe: 'Bestien Rang 5–8' },
      { id: 'HIGH', labelVi: 'Yêu Thú Bậc 9–12', labelEn: 'Beast Rank 9–12', labelDe: 'Bestien Rang 9–12' }
    ]
  }
];

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

const ELEM_PREF: [string, string, string][] = [
  ['Azure', 'Thanh Vân', 'Azur'],
  ['Crimson', 'Xích Viêm', 'Purpur'],
  ['Frost', 'Hàn Băng', 'Frost'],
  ['Thunder', 'Cửu Lôi', 'Donner'],
  ['Jade', 'Ngọc Hư', 'Jade'],
  ['Obsidian', 'Hắc Diệu', 'Obsidian'],
  ['Starlight', 'Tinh Quang', 'Sternen'],
  ['Golden', 'Kim Cang', 'Gold'],
  ['Abyssal', 'Cửu U', 'Abgrund'],
  ['Solar', 'Thái Dương', 'Sonnen'],
  ['Lunar', 'Thái Âm', 'Mond'],
  ['Wind', 'Cuồng Phong', 'Wind'],
  ['Emerald', 'Bích Lục', 'Smaragd'],
  ['Chaos', 'Hỗn Độn', 'Chaos'],
  ['Lotus', 'Thanh Liên', 'Lotus']
];

const MANUAL_CORE_TYPES: ['PHAP_TU' | 'THE_TU' | 'KHI_TU' | 'HON_TU', string, string, string][] = [
  ['PHAP_TU', 'Dharma Art', 'Pháp Quyết', 'Dharma-Kunst'],
  ['THE_TU', 'Body Scripture', 'Thể Kinh', 'Körperschrift'],
  ['KHI_TU', 'Sword Mantra', 'Kiếm Quyết', 'Schwertmantra'],
  ['HON_TU', 'Soul Classic', 'Hồn Điển', 'Seelenklassiker']
];

const MANUAL_SUFFIX: [string, string, string][] = [
  ['Volume', 'Quyển', 'Band'],
  ['Codex', 'Phổ', 'Kodex'],
  ['Scroll', 'Đồ Lục', 'Rolle'],
  ['Record', 'Chân Kinh', 'Chronik'],
  ['Method', 'Tâm Pháp', 'Methode'],
  ['Doctrine', 'Bí Yếu', 'Doktrin'],
  ['Secret', 'Chân Giải', 'Geheimnis']
];

const EQUIP_SLOTS: EquipmentSlot[] = ['WEAPON', 'ROBE', 'RING', 'TREASURE'];
const WEAPON_KINDS: WeaponKind[] = ['SWORD', 'SABER', 'SPEAR', 'BOW', 'FAN', 'AXE', 'STAFF'];

const EQUIP_NOUNS: Record<EquipmentSlot, [string, string, string][]> = {
  WEAPON: [
    ['Flying Sword', 'Phi Kiếm', 'Flugschwert'],
    ['Battle Saber', 'Trọng Đao', 'Kampfsäbel'],
    ['Spirit Spear', 'Linh Thương', 'Geisterspeer'],
    ['Longbow', 'Linh Cung', 'Langbogen'],
    ['War Fan', 'Chiến Phiến', 'Kriegsfächer'],
    ['Giant Axe', 'Cự Phủ', 'Riesenaxt'],
    ['Dao Staff', 'Đạo Trượng', 'Dao-Stab']
  ],
  ROBE: [
    ['Daoist Robe', 'Đạo Bào', 'Daoistengewand'],
    ['Cloud Vestment', 'Vân Y', 'Wolkenrobe'],
    ['Scale Armor', 'Lân Giáp', 'Schuppenrüstung'],
    ['Silk Mantle', 'Cẩm Bào', 'Seidenmantel'],
    ['War Cloak', 'Chiến Bào', 'Kriegsumhang']
  ],
  RING: [
    ['Jade Ring', 'Ngọc Giới', 'Jadering'],
    ['Spirit Band', 'Linh Giới', 'Geisterreif'],
    ['Star Signet', 'Tinh Giới', 'Sternensiegel'],
    ['Void Loop', 'Hư Giới', 'Leerering']
  ],
  TREASURE: [
    ['Jade Pagoda', 'Ngọc Tháp', 'Jadepagode'],
    ['Mirror Seal', 'Kính Ấn', 'Spiegelsiegel'],
    ['Spirit Bell', 'Linh Chung', 'Geisterglocke'],
    ['Gourd Vessel', 'Hồ Lô', 'Kürbisgefäß'],
    ['Ancient Compass', 'La Bàn', 'Alter Kompass']
  ]
};

const HERB_POOL: [string, string, string][] = [
  ['Spirit Grass', 'Linh Thảo', 'Geistergras'],
  ['Jade Lotus', 'Bích Ngọc Liên', 'Jadelotus'],
  ['Fire Ginseng', 'Xích Hỏa Sâm', 'Feuerginseng'],
  ['Frost Orchid', 'Hàn Băng Lan', 'Frostorchidee'],
  ['Thunder Bamboo', 'Lôi Trúc', 'Donnerbambus'],
  ['Dragon Root', 'Long Tu Căn', 'Drachenwurzel'],
  ['Moon Dew Fruit', 'Nguyệt Lộ Quả', 'Mondtaufrucht'],
  ['Soul Mushroom', 'Tụ Hồn Chi', 'Seelenpilz'],
  ['Golden Marrow Herb', 'Kim Tủy Thảo', 'Goldmarkkraut'],
  ['Starlight Berry', 'Tinh Quang Quả', 'Sternenbeere']
];

const BEAST_PART_NAMES: [string, string, string][] = [
  ['Iron Horn', 'Thiết Giác', 'Eisenhorn'],
  ['Scale Plate', 'Lân Phiến', 'Schuppenplatte'],
  ['Sharp Claw', 'Lợi Trảo', 'Scharfe Klaue'],
  ['Spirit Feather', 'Linh Vũ', 'Geisterfeder'],
  ['Venom Sac', 'Độc Nang', 'Giftbeutel'],
  ['Dragon Tendon', 'Long Cân', 'Drachensehne'],
  ['Soul Bone', 'Hồn Cốt', 'Seelenknochen'],
  ['Abyssal Hide', 'Minh Bì', 'Abgrundhaut']
];

const MANUAL_COUNTS: { layer: 'MORTAL' | 'EARTH' | 'HEAVEN'; count: number; quality: ItemQuality; priceS: number; priceC: number; mult: number }[] = [
  { layer: 'MORTAL', count: 100, quality: 'UNCOMMON', priceS: 180, priceC: 60, mult: 1 },
  { layer: 'EARTH', count: 25, quality: 'RARE', priceS: 1200, priceC: 360, mult: 2.6 },
  { layer: 'HEAVEN', count: 5, quality: 'LEGENDARY', priceS: 8500, priceC: 2400, mult: 6.5 }
];

const BLUEPRINT_COUNTS: { layer: ForgeBlueprintDef['layer']; count: number; quality: ItemQuality; priceS: number; priceC: number; mult: number }[] = [
  { layer: 'COMMON', count: 100, quality: 'COMMON', priceS: 120, priceC: 40, mult: 1 },
  { layer: 'UNCOMMON', count: 50, quality: 'UNCOMMON', priceS: 320, priceC: 110, mult: 1.6 },
  { layer: 'RARE', count: 25, quality: 'RARE', priceS: 980, priceC: 290, mult: 2.5 },
  { layer: 'EPIC', count: 10, quality: 'EPIC', priceS: 3200, priceC: 850, mult: 4.2 },
  { layer: 'LEGENDARY', count: 5, quality: 'LEGENDARY', priceS: 12000, priceC: 3000, mult: 7.2 }
];

const RECIPE_COUNTS: { layer: 'BASIC' | 'MID' | 'HIGH' | 'HEAVENLY'; count: number; quality: ItemQuality; priceS: number; priceC: number; expBase: number; difficulty: number }[] = [
  { layer: 'BASIC', count: 100, quality: 'COMMON', priceS: 140, priceC: 45, expBase: 160, difficulty: 1 },
  { layer: 'MID', count: 25, quality: 'RARE', priceS: 850, priceC: 260, expBase: 680, difficulty: 3 },
  { layer: 'HIGH', count: 10, quality: 'EPIC', priceS: 3600, priceC: 980, expBase: 2400, difficulty: 5 },
  { layer: 'HEAVENLY', count: 5, quality: 'LEGENDARY', priceS: 15000, priceC: 3800, expBase: 9500, difficulty: 7 }
];

const EQUIP_COUNTS: { layer: 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY'; count: number; quality: ItemQuality; priceS: number; priceC: number; mult: number }[] = [
  { layer: 'COMMON', count: 1000, quality: 'COMMON', priceS: 150, priceC: 45, mult: 1 },
  { layer: 'UNCOMMON', count: 500, quality: 'UNCOMMON', priceS: 420, priceC: 120, mult: 1.7 },
  { layer: 'RARE', count: 100, quality: 'RARE', priceS: 1350, priceC: 380, mult: 2.8 },
  { layer: 'EPIC', count: 25, quality: 'EPIC', priceS: 4800, priceC: 1250, mult: 4.8 },
  { layer: 'LEGENDARY', count: 10, quality: 'LEGENDARY', priceS: 18500, priceC: 4500, mult: 8.5 }
];

const SEED_TIERS: { layer: string; quality: ItemQuality; priceS: number; priceC: number; growSec: number; yieldCount: number; herbIdx: number }[] = [
  { layer: 'COMMON', quality: 'COMMON', priceS: 25, priceC: 10, growSec: 30, yieldCount: 3, herbIdx: 0 },
  { layer: 'UNCOMMON', quality: 'UNCOMMON', priceS: 60, priceC: 25, growSec: 60, yieldCount: 2, herbIdx: 1 },
  { layer: 'RARE', quality: 'RARE', priceS: 140, priceC: 55, growSec: 90, yieldCount: 2, herbIdx: 2 },
  { layer: 'EPIC', quality: 'EPIC', priceS: 380, priceC: 140, growSec: 120, yieldCount: 2, herbIdx: 3 },
  { layer: 'LEGENDARY', quality: 'LEGENDARY', priceS: 920, priceC: 320, growSec: 150, yieldCount: 2, herbIdx: 5 },
  { layer: 'EARTHLY', quality: 'EPIC', priceS: 2200, priceC: 680, growSec: 180, yieldCount: 3, herbIdx: 7 },
  { layer: 'HEAVENLY', quality: 'LEGENDARY', priceS: 5800, priceC: 1650, growSec: 210, yieldCount: 3, herbIdx: 9 }
];

function buildCatalog(): {
  items: PavilionCatalogItem[];
  byGroup: Record<PavilionGroupId, PavilionCatalogItem[]>;
  byId: Map<string, PavilionCatalogItem>;
  seeds: HerbSeed[];
  recipes: AlchemyRecipe[];
  blueprints: ForgeBlueprintDef[];
} {
  const items: PavilionCatalogItem[] = [];
  const byGroup: Record<PavilionGroupId, PavilionCatalogItem[]> = {
    MANUAL: [],
    BLUEPRINT: [],
    RECIPE: [],
    EQUIPMENT: [],
    SEED: [],
    PILL: [],
    BEAST_PARTS: [],
    MISC: []
  };
  const seeds: HerbSeed[] = [...HERB_SEEDS];
  const recipes: AlchemyRecipe[] = [...ALCHEMY_RECIPES];
  const blueprints: ForgeBlueprintDef[] = [];

  const push = (entry: PavilionCatalogItem) => {
    items.push(entry);
    byGroup[entry.group].push(entry);
  };

  // 1. Manuals: 100 Mortal / 25 Earth / 5 Heaven = 130
  for (const cfg of MANUAL_COUNTS) {
    for (let i = 0; i < cfg.count; i++) {
      const el = ELEM_PREF[(i + cfg.layer.length) % ELEM_PREF.length];
      const core = MANUAL_CORE_TYPES[i % MANUAL_CORE_TYPES.length];
      const suf = MANUAL_SUFFIX[(i * 3 + cfg.count) % MANUAL_SUFFIX.length];
      const role: 'ATTACK' | 'BUFF' | 'GUARD' =
        i % 3 === 0 ? 'ATTACK' : i % 3 === 1 ? 'BUFF' : 'GUARD';
      const id = `pav_manual_${cfg.layer.toLowerCase()}_${i + 1}`;
      const numTag = i >= 15 ? ` #${i + 1}` : '';
      const nameEn = `${el[0]} ${core[1]} ${suf[0]}${numTag}`;
      const nameVi = `${el[1]} ${core[2]} ${suf[1]}${numTag}`;
      const nameDe = `${el[2]}-${core[3]} ${suf[2]}${numTag}`;
      const baseAtk = Math.round((10 + (i % 9) * 3) * cfg.mult);
      const baseDef = Math.round((8 + (i % 7) * 2) * cfg.mult);
      const baseVit = Math.round((35 + (i % 10) * 8) * cfg.mult);

      const techTemplate: Technique = {
        id: `tech_${id}`,
        name: nameEn,
        vietnameseName: nameVi,
        germanName: nameDe,
        category: role === 'ATTACK' ? 'COMBAT' : role === 'BUFF' ? 'MENTAL' : 'BODY',
        tier: cfg.layer,
        coreType: core[0],
        artKind: role === 'ATTACK' ? 'MARTIAL_SKILL' : 'INNER_ART',
        grade: cfg.layer === 'HEAVEN' ? 'HEAVEN' : cfg.layer === 'EARTH' ? 'EARTH' : 'MORTAL',
        subRank: i % 4 === 0 ? 'PEAK' : i % 4 === 1 ? 'HIGH' : i % 4 === 2 ? 'MID' : 'LOW',
        masteryStage: 'BEGINNER',
        currentLayer: 1,
        maxLayer: cfg.layer === 'HEAVEN' ? 9 : cfg.layer === 'EARTH' ? 7 : 5,
        costDaoPoints: Math.round(45 * cfg.mult),
        skillRole: role,
        description:
          role === 'ATTACK'
            ? `Công pháp ${nameVi} thiên về công kích (${core[2]}).`
            : role === 'BUFF'
            ? `Công pháp ${nameVi} tăng cường khí thế và tốc độ (${core[2]}).`
            : `Công pháp ${nameVi} dựng hộ thuẫn kiên cố (${core[2]}).`,
        bonus: {
          qiRate: Number((0.4 * cfg.mult).toFixed(1)),
          dharmaAtk: core[0] === 'PHAP_TU' || core[0] === 'HON_TU' ? baseAtk : Math.round(baseAtk * 0.4),
          physAtk: core[0] === 'THE_TU' || core[0] === 'KHI_TU' ? baseAtk : Math.round(baseAtk * 0.4),
          defense: baseDef,
          maxVitality: baseVit
        },
        attackProfile: {
          qiCost: Math.round(14 * Math.sqrt(cfg.mult)),
          damageMultiplier: Number((role === 'ATTACK' ? 1.35 + cfg.mult * 0.14 : 0.6).toFixed(2)),
          coreTarget: core[0],
          isAggressive: role === 'ATTACK'
        },
        buffEffect:
          role === 'BUFF'
            ? { atkPercent: Math.round(12 + cfg.mult * 4), speedPercent: Math.round(8 + cfg.mult * 2), turns: 2 }
            : undefined,
        guardEffect:
          role === 'GUARD'
            ? { shieldPercentMaxHp: Math.round(12 + cfg.mult * 3), damageReductionPercent: Math.round(18 + cfg.mult * 3), turns: 2 }
            : undefined
      };

      push({
        id,
        group: 'MANUAL',
        layer: cfg.layer,
        unique: true,
        priceStones: cfg.priceS + (i % 10) * Math.round(cfg.priceS * 0.08),
        priceContrib: cfg.priceC + (i % 10) * Math.round(cfg.priceC * 0.08),
        quality: cfg.quality,
        item: {
          id,
          name: nameEn,
          vietnameseName: nameVi,
          germanName: nameDe,
          category: 'TECHNIQUE',
          quality: cfg.quality,
          count: 1,
          description: techTemplate.description,
          englishDescription: `${cfg.layer} tier ${role.toLowerCase()} manual (${core[1]}).`,
          germanDescription: `${cfg.layer}-Handbuch (${core[3]}).`,
          techniqueTemplate: techTemplate
        }
      });
    }
  }

  // 2. Refining Blueprints: 100 Common / 50 Uncommon / 25 Rare / 10 Epic / 5 Legendary = 190
  for (const cfg of BLUEPRINT_COUNTS) {
    for (let i = 0; i < cfg.count; i++) {
      const slot = EQUIP_SLOTS[i % EQUIP_SLOTS.length];
      const wKind = slot === 'WEAPON' ? WEAPON_KINDS[i % WEAPON_KINDS.length] : undefined;
      const el = ELEM_PREF[(i * 2 + cfg.layer.length) % ELEM_PREF.length];
      const nounList = EQUIP_NOUNS[slot];
      const noun = nounList[i % nounList.length];
      const id = `bp_${cfg.layer.toLowerCase()}_${i + 1}`;
      const numTag = i >= 12 ? ` #${i + 1}` : '';
      const bpNameEn = `${el[0]} ${noun[0]} Blueprint${numTag}`;
      const bpNameVi = `Bản Vẽ ${el[1]} ${noun[1]}${numTag}`;
      const bpNameDe = `${el[2]}-${noun[2]} Plan${numTag}`;
      const atk = Math.round((slot === 'WEAPON' ? 36 : slot === 'TREASURE' ? 24 : 10) * cfg.mult + (i % 7) * 4);
      const def = Math.round((slot === 'ROBE' ? 26 : slot === 'TREASURE' ? 20 : 8) * cfg.mult + (i % 5) * 3);
      const vit = Math.round((slot === 'ROBE' ? 140 : slot === 'TREASURE' ? 120 : 55) * cfg.mult + (i % 8) * 12);

      const bpDef: ForgeBlueprintDef = {
        id,
        nameVi: `${el[1]} ${noun[1]}${numTag}`,
        nameEn: `${el[0]} ${noun[0]}${numTag}`,
        nameDe: `${el[2]}-${noun[2]}${numTag}`,
        layer: cfg.layer,
        slot,
        weaponKind: wKind,
        stonesCost: Math.round(cfg.priceS * 0.65),
        contribCost: Math.round(cfg.priceC * 0.65),
        atk,
        def,
        vit,
        quality: cfg.quality
      };
      blueprints.push(bpDef);

      push({
        id,
        group: 'BLUEPRINT',
        layer: cfg.layer,
        unique: true,
        priceStones: cfg.priceS + (i % 8) * Math.round(cfg.priceS * 0.06),
        priceContrib: cfg.priceC + (i % 8) * Math.round(cfg.priceC * 0.06),
        quality: cfg.quality,
        blueprintDef: bpDef,
        item: {
          id,
          name: bpNameEn,
          vietnameseName: bpNameVi,
          germanName: bpNameDe,
          category: 'RECIPE',
          quality: cfg.quality,
          count: 1,
          blueprintId: id,
          description: `Mở khóa công thức rèn ${bpDef.nameVi} tại Luyện Khí Thất.`,
          englishDescription: `Unlocks forging ${bpDef.nameEn} in the Refining Room.`,
          germanDescription: `Schaltet das Schmieden von ${bpDef.nameDe} frei.`
        }
      });
    }
  }

  // 3. Alchemy Recipes: 100 Basic / 25 Mid / 10 High / 5 Heavenly = 140
  for (const cfg of RECIPE_COUNTS) {
    for (let i = 0; i < cfg.count; i++) {
      // Reuse the two canonical starter recipes in BASIC #1 and #2 so Alchemy Room stays unified
      if (cfg.layer === 'BASIC' && i < ALCHEMY_RECIPES.length) {
        const rec = ALCHEMY_RECIPES[i];
        push({
          id: `pav_${rec.id}`,
          group: 'RECIPE',
          layer: 'BASIC',
          unique: true,
          priceStones: i === 0 ? 100 : 240,
          priceContrib: i === 0 ? 30 : 75,
          quality: i === 0 ? 'COMMON' : 'UNCOMMON',
          recipeDef: rec,
          item: {
            id: `pav_${rec.id}`,
            name: `${rec.name} Recipe`,
            vietnameseName: `Đan Phương ${rec.vietnameseName}`,
            germanName: `${rec.germanName || rec.name} Rezept`,
            category: 'RECIPE',
            quality: i === 0 ? 'COMMON' : 'UNCOMMON',
            count: 1,
            recipeId: rec.id,
            description: `Học đan phương ${rec.vietnameseName} để luyện tại Luyện Đan Thất.`,
            englishDescription: `Learn ${rec.name} recipe for the Alchemy Room.`,
            germanDescription: `Lerne das Rezept ${rec.germanName || rec.name}.`
          }
        });
        continue;
      }

      const herbA = HERB_POOL[i % HERB_POOL.length];
      const herbB = HERB_POOL[(i + 3) % HERB_POOL.length];
      const el = ELEM_PREF[(i + cfg.difficulty) % ELEM_PREF.length];
      const id = `recipe_${cfg.layer.toLowerCase()}_${i + 1}`;
      const pillId = `pill_${cfg.layer.toLowerCase()}_${i + 1}`;
      const numTag = i >= 10 ? ` #${i + 1}` : '';
      const recNameEn = `${el[0]} Cultivation Pill${numTag}`;
      const recNameVi = `${el[1]} Tu Luyện Đan${numTag}`;
      const recNameDe = `${el[2]}-Kultivierungspille${numTag}`;
      const expAmt = Math.round(cfg.expBase * (1 + (i % 6) * 0.14));

      const recDef: AlchemyRecipe = {
        id,
        name: recNameEn,
        vietnameseName: recNameVi,
        germanName: recNameDe,
        targetPillId: pillId,
        requiredHerbs: [
          {
            herbId: i % 3 === 0 ? 'herb_spirit_grass' : i % 3 === 1 ? 'herb_jade_lotus' : 'herb_fire_ginseng',
            count: Math.min(6, 1 + Math.floor(cfg.difficulty / 2) + (i % 2)),
            name: i % 3 === 0 ? 'Spirit Grass' : i % 3 === 1 ? 'Jade Lotus' : 'Fire Ginseng',
            vietnameseName: i % 3 === 0 ? 'Linh Thảo' : i % 3 === 1 ? 'Bích Ngọc Liên' : 'Xích Hỏa Sâm'
          }
        ],
        baseSuccessRate: Math.max(0.45, Number((0.92 - cfg.difficulty * 0.06).toFixed(2))),
        difficulty: cfg.difficulty,
        description: `Tăng +${expAmt.toLocaleString()} tu vi Pháp Tu và +${Math.round(expAmt * 0.45).toLocaleString()} Thể Tu (${herbA[1]}/${herbB[1]}).`,
        englishDescription: `Grants +${expAmt.toLocaleString()} Magicka EXP and +${Math.round(expAmt * 0.45).toLocaleString()} Corporia EXP.`,
        germanDescription: `Gewährt +${expAmt.toLocaleString()} Magicka-EXP.`
      };
      recipes.push(recDef);

      push({
        id: `pav_${id}`,
        group: 'RECIPE',
        layer: cfg.layer,
        unique: true,
        priceStones: cfg.priceS + (i % 8) * Math.round(cfg.priceS * 0.08),
        priceContrib: cfg.priceC + (i % 8) * Math.round(cfg.priceC * 0.08),
        quality: cfg.quality,
        recipeDef: recDef,
        item: {
          id: `pav_${id}`,
          name: `${recNameEn} Recipe`,
          vietnameseName: `Đan Phương ${recNameVi}`,
          germanName: `${recNameDe} Rezept`,
          category: 'RECIPE',
          quality: cfg.quality,
          count: 1,
          recipeId: id,
          description: `Mở khóa đan phương ${recNameVi} tại Luyện Đan Thất.`,
          englishDescription: `Unlocks ${recNameEn} in the Alchemy Room.`,
          germanDescription: `Schaltet ${recNameDe} in der Alchemie frei.`
        }
      });
    }
  }

  // 4. Equipment: 1,000 Common / 500 Uncommon / 100 Rare / 25 Epic / 10 Legendary = 1,635
  for (const cfg of EQUIP_COUNTS) {
    for (let i = 0; i < cfg.count; i++) {
      const slot = EQUIP_SLOTS[i % EQUIP_SLOTS.length];
      const wKind = slot === 'WEAPON' ? WEAPON_KINDS[i % WEAPON_KINDS.length] : undefined;
      const el = ELEM_PREF[(i + slot.length * 3) % ELEM_PREF.length];
      const nounList = EQUIP_NOUNS[slot];
      const noun = nounList[(i + Math.floor(i / 4)) % nounList.length];
      const id = `pav_eq_${cfg.layer.toLowerCase()}_${i + 1}`;
      const numTag = i >= 12 ? ` #${i + 1}` : '';
      const nameEn = `${el[0]} ${noun[0]}${numTag}`;
      const nameVi = `${el[1]} ${noun[1]}${numTag}`;
      const nameDe = `${el[2]}-${noun[2]}${numTag}`;
      const variance = 0.85 + ((i * 17) % 35) / 100;

      push({
        id,
        group: 'EQUIPMENT',
        layer: cfg.layer,
        unique: true,
        priceStones: Math.round(cfg.priceS * variance),
        priceContrib: Math.round(cfg.priceC * variance),
        quality: cfg.quality,
        item: {
          id,
          name: nameEn,
          vietnameseName: nameVi,
          germanName: nameDe,
          category: 'EQUIPMENT',
          quality: cfg.quality,
          count: 1,
          equipSlot: slot,
          weaponKind: wKind,
          description: `Pháp bảo ${cfg.layer === 'LEGENDARY' ? 'Thiên · Tiên Phẩm' : cfg.layer === 'EPIC' ? 'Địa Phẩm' : cfg.layer === 'RARE' ? 'Huyền Phẩm' : cfg.layer === 'UNCOMMON' ? 'Hoàng Phẩm' : 'Phàm Phẩm'} cường hóa thuộc tính tu sĩ.`,
          englishDescription: `${cfg.layer === 'LEGENDARY' ? 'Heaven/Immortal Tier' : cfg.layer === 'EPIC' ? 'Earth Tier' : cfg.layer === 'RARE' ? 'Mysterious Tier' : cfg.layer === 'UNCOMMON' ? 'Yellow Tier' : 'Mortal Tier'} ${slot.toLowerCase()} forged for disciples.`,
          germanDescription: `${cfg.layer === 'LEGENDARY' ? 'Himmels-/Unsterbliche Stufe' : cfg.layer === 'EPIC' ? 'Erdstufe' : cfg.layer === 'RARE' ? 'Geheimnisvolle Stufe' : cfg.layer === 'UNCOMMON' ? 'Gelbe Stufe' : 'Sterbliche Stufe'} Ausrüstung (${slot}).`,
          stats: {
            dharmaAtk: Math.round((slot === 'WEAPON' || slot === 'RING' ? 28 : 10) * cfg.mult * variance),
            physAtk: Math.round((slot === 'WEAPON' ? 32 : 12) * cfg.mult * variance),
            defense: Math.round((slot === 'ROBE' ? 28 : 12) * cfg.mult * variance),
            vitality: Math.round((slot === 'ROBE' || slot === 'TREASURE' ? 160 : 60) * cfg.mult * variance),
            critRate: cfg.layer === 'LEGENDARY' ? 0.08 : cfg.layer === 'EPIC' ? 0.05 : cfg.layer === 'RARE' ? 0.03 : 0.01
          }
        }
      });
    }
  }

  // 5. Seeds (Repeatable, 7 tiers: Common..Heavenly)
  SEED_TIERS.forEach((tier, tIdx) => {
    for (let v = 0; v < 3; v++) {
      const useStarter = tIdx < HERB_SEEDS.length && v === 0;
      if (useStarter) {
        const s = HERB_SEEDS[tIdx];
        push({
          id: `pav_${s.id}`,
          group: 'SEED',
          layer: tier.layer,
          unique: false,
          priceStones: s.cost,
          priceContrib: Math.max(5, Math.round(s.cost * 0.3)),
          quality: tier.quality,
          seedDef: s,
          item: {
            id: s.id,
            name: s.name,
            vietnameseName: s.vietnameseName,
            germanName: s.germanName,
            category: 'SEED',
            quality: tier.quality,
            count: 1,
            description: `Gieo tại Dược Viên (${s.growthTimeSeconds} giây), thu hoạch ${s.harvestYield.count}x ${s.harvestYield.vietnameseName}.`,
            englishDescription: `Plant in Herb Garden (${s.growthTimeSeconds}s) for ${s.harvestYield.count}x ${s.harvestYield.name}.`,
            germanDescription: `Im Kräutergarten pflanzen (${s.growthTimeSeconds}s).`
          }
        });
        continue;
      }
      const herb = HERB_POOL[(tier.herbIdx + v) % HERB_POOL.length];
      const seedId = `seed_${tier.layer.toLowerCase()}_${v + 1}`;
      const yieldHerbId =
        tIdx <= 2 ? 'herb_spirit_grass' : tIdx <= 4 ? 'herb_jade_lotus' : 'herb_fire_ginseng';
      const yieldNameEn =
        yieldHerbId === 'herb_spirit_grass' ? 'Spirit Grass' : yieldHerbId === 'herb_jade_lotus' ? 'Jade Lotus' : 'Fire Ginseng';
      const yieldNameVi =
        yieldHerbId === 'herb_spirit_grass' ? 'Linh Thảo' : yieldHerbId === 'herb_jade_lotus' ? 'Bích Ngọc Liên' : 'Xích Hỏa Sâm';
      const seedDef: HerbSeed = {
        id: seedId,
        name: `${herb[0]} Seed (${tier.layer})`,
        vietnameseName: `Hạt ${herb[1]}`,
        germanName: `${herb[2]}-Samen`,
        growthTimeSeconds: tier.growSec + v * 15,
        harvestYield: {
          herbId: yieldHerbId,
          count: tier.yieldCount + (v === 2 ? 1 : 0),
          name: yieldNameEn,
          vietnameseName: yieldNameVi
        },
        cost: tier.priceS + v * Math.round(tier.priceS * 0.25)
      };
      seeds.push(seedDef);

      push({
        id: `pav_${seedId}`,
        group: 'SEED',
        layer: tier.layer,
        unique: false,
        priceStones: seedDef.cost,
        priceContrib: Math.max(8, Math.round(seedDef.cost * 0.3)),
        quality: tier.quality,
        seedDef,
        item: {
          id: seedId,
          name: seedDef.name,
          vietnameseName: seedDef.vietnameseName,
          germanName: seedDef.germanName,
          category: 'SEED',
          quality: tier.quality,
          count: 1,
          description: `Gieo tại Dược Viên (${seedDef.growthTimeSeconds} giây), thu hoạch ${seedDef.harvestYield.count}x ${seedDef.harvestYield.vietnameseName}.`,
          englishDescription: `Plant in Herb Garden (${seedDef.growthTimeSeconds}s) for ${seedDef.harvestYield.count}x ${seedDef.harvestYield.name}.`,
          germanDescription: `Im Kräutergarten pflanzen (${seedDef.growthTimeSeconds}s).`
        }
      });
    }
  });

  // 6. Pills (Repeatable, following Alchemy Recipe tiers: BASIC/MID/HIGH/HEAVENLY)
  const pillDefs: { layer: 'BASIC' | 'MID' | 'HIGH' | 'HEAVENLY'; quality: ItemQuality; nameVi: string; nameEn: string; nameDe: string; priceS: number; priceC: number; exp: number; heal: number; qi: number }[] = [
    { layer: 'BASIC', quality: 'COMMON', nameVi: 'Tụ Khí Đan', nameEn: 'Qi Gathering Pill', nameDe: 'Qi-Sammelpille', priceS: 80, priceC: 25, exp: 160, heal: 25, qi: 35 },
    { layer: 'BASIC', quality: 'COMMON', nameVi: 'Hồi Xuân Đan', nameEn: 'Vitality Recovery Pill', nameDe: 'Lebenskraftpille', priceS: 65, priceC: 20, exp: 60, heal: 45, qi: 25 },
    { layer: 'BASIC', quality: 'UNCOMMON', nameVi: 'Trúc Cơ Đan', nameEn: 'Foundation Pill', nameDe: 'Grundlagenpille', priceS: 220, priceC: 65, exp: 480, heal: 30, qi: 40 },
    { layer: 'MID', quality: 'RARE', nameVi: 'Ngưng Đan Linh Đan', nameEn: 'Core Condensing Pill', nameDe: 'Kernbildungspille', priceS: 680, priceC: 190, exp: 1400, heal: 45, qi: 55 },
    { layer: 'MID', quality: 'RARE', nameVi: 'Tẩy Tủy Phạt Cốt Đan', nameEn: 'Marrow Cleansing Pill', nameDe: 'Markreinigungspille', priceS: 820, priceC: 230, exp: 1800, heal: 55, qi: 50 },
    { layer: 'HIGH', quality: 'EPIC', nameVi: 'Hóa Thần Bảo Đan', nameEn: 'Soul Formation Pill', nameDe: 'Seelenformungspille', priceS: 2800, priceC: 760, exp: 6800, heal: 70, qi: 70 },
    { layer: 'HIGH', quality: 'EPIC', nameVi: 'Cửu Chuyển Hộ Đan', nameEn: 'Nine-Turn Guard Pill', nameDe: 'Neunfach-Schutzpille', priceS: 3400, priceC: 920, exp: 8400, heal: 85, qi: 80 },
    { layer: 'HEAVENLY', quality: 'LEGENDARY', nameVi: 'Thái Ất Tiên Đan', nameEn: 'Supreme Immortal Pill', nameDe: 'Unsterblichenpille', priceS: 12000, priceC: 3000, exp: 32000, heal: 100, qi: 100 },
    { layer: 'HEAVENLY', quality: 'LEGENDARY', nameVi: 'Hồng Mông Tạo Hóa Đan', nameEn: 'Primordial Creation Pill', nameDe: 'Urschöpfungspille', priceS: 16500, priceC: 4200, exp: 48000, heal: 100, qi: 100 }
  ];
  pillDefs.forEach((p, idx) => {
    const id = `pav_pill_${p.layer.toLowerCase()}_${idx + 1}`;
    push({
      id,
      group: 'PILL',
      layer: p.layer,
      unique: false,
      priceStones: p.priceS,
      priceContrib: p.priceC,
      quality: p.quality,
      item: {
        id,
        name: p.nameEn,
        vietnameseName: p.nameVi,
        germanName: p.nameDe,
        category: 'PILL',
        quality: p.quality,
        count: 1,
        description: `Tăng +${p.exp.toLocaleString()} tu vi, hồi ${p.heal}% Sinh Lực và ${p.qi}% Linh Lực.`,
        englishDescription: `+${p.exp.toLocaleString()} EXP, heals ${p.heal}% HP and ${p.qi}% Qi.`,
        germanDescription: `+${p.exp.toLocaleString()} EXP, heilt ${p.heal}% LP.`,
        effect: { expMagicka: p.exp, expCorporia: Math.round(p.exp * 0.45), healHpPercent: p.heal, restoreQiPercent: p.qi }
      }
    });
  });

  // 7. Beast Cores & Beast Meat (Repeatable, R1–R12)
  for (let rank = 1; rank <= 12; rank++) {
    const q: ItemQuality = rank >= 10 ? 'LEGENDARY' : rank >= 7 ? 'EPIC' : rank >= 4 ? 'RARE' : rank >= 2 ? 'UNCOMMON' : 'COMMON';
    const priceBase = Math.round(90 * Math.pow(1.68, rank - 1));
    const coreId = `pav_beast_core_r${rank}`;
    push({
      id: coreId,
      group: 'BEAST_PARTS',
      layer: 'CORE',
      beastPartKind: 'CORE',
      rank,
      unique: false,
      priceStones: Math.round(priceBase * 1.45),
      priceContrib: Math.round(priceBase * 0.42),
      quality: q,
      item: {
        id: coreId,
        name: `Rank ${rank} Beast Core`,
        vietnameseName: `Yêu Đan Bậc ${rank}`,
        germanName: `Rang-${rank}-Bestienkern`,
        category: 'SOUL_ORB',
        quality: q,
        count: 1,
        description: `Yêu đan tinh thuần bậc ${rank}, bồi bổ tu vi Pháp Tu và Thần Hồn.`,
        englishDescription: `Pure Rank ${rank} beast core that boosts Magicka & Soul EXP.`,
        germanDescription: `Reiner Rang-${rank}-Bestienkern.`,
        effect: {
          beastRank: rank,
          expMagicka: Math.round(220 * Math.pow(1.65, rank - 1)),
          expSoul: Math.round(110 * Math.pow(1.55, rank - 1))
        }
      }
    });

    const meatId = `pav_beast_meat_r${rank}`;
    push({
      id: meatId,
      group: 'BEAST_PARTS',
      layer: 'MEAT',
      beastPartKind: 'MEAT',
      rank,
      unique: false,
      priceStones: priceBase,
      priceContrib: Math.round(priceBase * 0.3),
      quality: q,
      item: {
        id: meatId,
        name: `Rank ${rank} Beast Meat`,
        vietnameseName: `Yêu Nhục Bậc ${rank}`,
        germanName: `Rang-${rank}-Bestienfleisch`,
        category: 'MEAT',
        quality: q,
        count: 1,
        description: `Thịt yêu thú bậc ${rank} giàu huyết khí, cường hóa Thể Tu và hồi phục nhanh.`,
        englishDescription: `Rich Rank ${rank} beast meat for Corporia tempering and recovery.`,
        germanDescription: `Kräftiges Rang-${rank}-Bestienfleisch.`,
        effect: {
          beastRank: rank,
          expCorporia: Math.round(260 * Math.pow(1.62, rank - 1)),
          healHpPercent: Math.min(100, 20 + rank * 6)
        }
      }
    });
  }

  // 8. Misc Beast Materials (Repeatable, R1–R12)
  for (let rank = 1; rank <= 12; rank++) {
    const q: ItemQuality = rank >= 10 ? 'LEGENDARY' : rank >= 7 ? 'EPIC' : rank >= 4 ? 'RARE' : rank >= 2 ? 'UNCOMMON' : 'COMMON';
    const layer = rank <= 4 ? 'LOW' : rank <= 8 ? 'MID' : 'HIGH';
    const part = BEAST_PART_NAMES[(rank - 1) % BEAST_PART_NAMES.length];
    const part2 = BEAST_PART_NAMES[(rank + 2) % BEAST_PART_NAMES.length];
    const priceBase = Math.round(75 * Math.pow(1.62, rank - 1));
    [part, part2].forEach((pt, idx) => {
      const matId = `pav_misc_r${rank}_${idx + 1}`;
      push({
        id: matId,
        group: 'MISC',
        layer,
        rank,
        unique: false,
        priceStones: priceBase + idx * Math.round(priceBase * 0.2),
        priceContrib: Math.max(15, Math.round(priceBase * 0.28)),
        quality: q,
        item: {
          id: matId,
          name: `Rank ${rank} ${pt[0]}`,
          vietnameseName: `${pt[1]} Yêu Thú Bậc ${rank}`,
          germanName: `Rang-${rank} ${pt[2]}`,
          category: 'MATERIAL',
          quality: q,
          count: 1,
          description: `Vật liệu yêu thú bậc ${rank} dùng luyện khí, rèn kiếm và bày trận.`,
          englishDescription: `Rank ${rank} beast material for forging and array work.`,
          germanDescription: `Rang-${rank}-Bestienmaterial zum Schmieden.`,
          effect: {
            beastRank: rank,
            swordOreExp: Math.round(90 * Math.pow(1.5, rank - 1))
          }
        }
      });
    });
  }

  const byId = new Map<string, PavilionCatalogItem>(items.map(it => [it.id, it]));
  return { items, byGroup, byId, seeds, recipes, blueprints };
}

const CATALOG = buildCatalog();

export const PAVILION_ITEMS = CATALOG.items;
export const PAVILION_BY_GROUP = CATALOG.byGroup;
export const ALL_PAVILION_SEEDS = CATALOG.seeds;
export const ALL_PAVILION_RECIPES = CATALOG.recipes;
export const ALL_PAVILION_BLUEPRINTS = CATALOG.blueprints;

export function getPavilionItemById(id: string): PavilionCatalogItem | null {
  return CATALOG.byId.get(id) || null;
}

export function getPavilionRecipeById(recipeId: string): AlchemyRecipe | null {
  return CATALOG.recipes.find(r => r.id === recipeId) || null;
}

export function getPavilionBlueprintById(bpId: string): ForgeBlueprintDef | null {
  return CATALOG.blueprints.find(b => b.id === bpId) || null;
}

export function getPavilionSeedById(seedId: string): HerbSeed | null {
  return CATALOG.seeds.find(s => s.id === seedId) || null;
}

export function getPavilionCounts() {
  const countByLayer = (group: PavilionGroupId) => {
    const out: Record<string, number> = {};
    for (const item of CATALOG.byGroup[group]) {
      out[item.layer] = (out[item.layer] || 0) + 1;
    }
    return out;
  };
  return {
    MANUAL: { total: CATALOG.byGroup.MANUAL.length, layers: countByLayer('MANUAL') },
    BLUEPRINT: { total: CATALOG.byGroup.BLUEPRINT.length, layers: countByLayer('BLUEPRINT') },
    RECIPE: { total: CATALOG.byGroup.RECIPE.length, layers: countByLayer('RECIPE') },
    EQUIPMENT: { total: CATALOG.byGroup.EQUIPMENT.length, layers: countByLayer('EQUIPMENT') },
    SEED: { total: CATALOG.byGroup.SEED.length, layers: countByLayer('SEED') },
    PILL: { total: CATALOG.byGroup.PILL.length, layers: countByLayer('PILL') },
    BEAST_PARTS: { total: CATALOG.byGroup.BEAST_PARTS.length, layers: countByLayer('BEAST_PARTS') },
    MISC: { total: CATALOG.byGroup.MISC.length, layers: countByLayer('MISC') }
  };
}

/**
 * Rolls a random rotating Treasure Pavilion shelf:
 * EACH group shows strictly 3 to 6 items, weighted by the cultivator's
 * Luck, Karma, Heavenly Attention, Opportunity Affinity, and Calamity Affinity.
 */
export function rollPavilionShelf(
  cultivator: CultivatorState,
  sectId: string,
  salt = 0
): Record<PavilionGroupId, string[]> {
  const prov = cultivator.destiny?.providence;
  const luck = prov?.luck ?? 50;
  const karma = prov?.karma ?? 50;
  const heavenAttn = prov?.heavenlyAttention ?? 50;
  const opportunity = prov?.opportunityAffinity ?? 50;
  const calamity = prov?.calamityAffinity ?? 50;

  // Determine how many items per group appear (strictly 3..6)
  const providenceScore = luck * 0.35 + opportunity * 0.35 + heavenAttn * 0.2 + karma * 0.1 - calamity * 0.22;
  const baseCount = providenceScore >= 66 ? 6 : providenceScore >= 52 ? 5 : providenceScore >= 36 ? 4 : 3;

  const qualityScore = (q: ItemQuality): number => {
    const base =
      q === 'LEGENDARY' ? 6 : q === 'EPIC' ? 18 : q === 'RARE' ? 40 : q === 'UNCOMMON' ? 75 : 110;
    const highBoost = (luck + opportunity + heavenAttn) / 300; // 0..1
    const calamityRisk = calamity / 200; // 0..0.5
    if (q === 'LEGENDARY') return Math.max(2, Math.round(base * (0.4 + highBoost * 2.2 - calamityRisk * 0.2)));
    if (q === 'EPIC') return Math.max(4, Math.round(base * (0.6 + highBoost * 1.6)));
    if (q === 'RARE') return Math.max(8, Math.round(base * (0.8 + highBoost * 0.9)));
    if (q === 'UNCOMMON') return Math.max(12, Math.round(base * (1.0 - highBoost * 0.2 + calamityRisk * 0.3)));
    return Math.max(10, Math.round(base * (1.0 - highBoost * 0.45 + calamityRisk * 0.55)));
  };

  const result = {} as Record<PavilionGroupId, string[]>;

  for (const grp of PAVILION_GROUPS) {
    const pool = CATALOG.byGroup[grp.id];
    const seedBase = hashSeed(`${sectId}_${grp.id}_${salt}_${Math.round(providenceScore)}`);
    // Subtle ±1 per group while clamping strictly to [3, 6]
    const slotCount = Math.max(3, Math.min(6, baseCount + ((seedBase % 3) - 1)));
    const picked: string[] = [];
    const used = new Set<string>();

    let state = seedBase || 1337;
    const nextRand = () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 0xffffffff;
    };

    const weighted = pool.map(it => ({ id: it.id, w: qualityScore(it.quality) }));
    const totalWeight = weighted.reduce((acc, x) => acc + x.w, 0);

    let guard = 0;
    while (picked.length < Math.min(slotCount, pool.length) && guard < 120) {
      guard += 1;
      let target = nextRand() * totalWeight;
      let chosenId = weighted[weighted.length - 1].id;
      for (const entry of weighted) {
        target -= entry.w;
        if (target <= 0) {
          chosenId = entry.id;
          break;
        }
      }
      if (!used.has(chosenId)) {
        used.add(chosenId);
        picked.push(chosenId);
      }
    }

    result[grp.id] = picked;
  }

  return result;
}
