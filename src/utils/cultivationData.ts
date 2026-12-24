import {
  RealmInfo,
  Technique,
  HerbSeed,
  AlchemyRecipe,
  InventoryItem,
  SpiritBeast,
  SectMission,
  SecretRealm,
  SpecialPhysique,
  MinorStage
} from '../types/cultivation';

export const STAGE_EXP_TABLE = [100, 260, 620, 1400, 3200, 7500, 16000, 35000];
export const SUB_LEVEL_EXP_TABLE = [100, 150, 220, 310, 430, 580, 760, 980, 1250, 1600];

export const MAGICKA_REALMS: RealmInfo[] = [
  { name: 'Qi Condensation', vietnameseName: 'Luyện Khí', germanName: 'Qi-Kondensation', description: 'Dẫn linh khí nhập thể, khai thông đan điền.', statMultiplier: 1.0 },
  { name: 'Foundation Establishment', vietnameseName: 'Trúc Cơ', germanName: 'Grundlagenbildung', description: 'Ngưng khí thành dịch, đặt nền móng tiên đạo.', statMultiplier: 2.2 },
  { name: 'Golden Core', vietnameseName: 'Kim Đan', germanName: 'Goldener Kern', description: 'Luyện dịch kết đan, tuổi thọ tăng mạnh.', statMultiplier: 4.5 },
  { name: 'Nascent Soul', vietnameseName: 'Nguyên Anh', germanName: 'Nascent Soul', description: 'Phá đan thành anh, thần thức ngao du thiên địa.', statMultiplier: 9.0 },
  { name: 'Soul Formation', vietnameseName: 'Hóa Thần', germanName: 'Seelenformung', description: 'Cảm ứng quy tắc thiên đạo, phi thăng linh giới.', statMultiplier: 18.0 }
];

export const CORPORIA_REALMS: RealmInfo[] = [
  { name: 'Meridian Opening', vietnameseName: 'Thông Mạch', germanName: 'Meridian-Öffnung', description: 'Khai thông kinh mạch, khí huyết bùng nổ.', statMultiplier: 1.0 },
  { name: 'Bone Forging', vietnameseName: 'Đoàn Cốt', germanName: 'Knochenschmieden', description: 'Tôi luyện cân cốt vững chắc như sắt thép.', statMultiplier: 2.2 },
  { name: 'Golden Body', vietnameseName: 'Kim Thân', germanName: 'Goldener Körper', description: 'Nhục thân bất hoại, đao thương bất nhập.', statMultiplier: 4.5 },
  { name: 'Nirvana', vietnameseName: 'Niết Bàn', germanName: 'Nirwana', description: 'Tái sinh huyết mạch, phá vỡ sinh tử.', statMultiplier: 9.0 },
  { name: 'Ascendant Flesh', vietnameseName: 'Phá Hư', germanName: 'Himmelskörper', description: 'Tay không xé rách hư không.', statMultiplier: 18.0 }
];

export const DEFAULT_TECHNIQUES: Technique[] = [
  {
    id: 'tech_basic_qi',
    name: 'Azure Cloud Qi Art',
    vietnameseName: 'Thanh Vân Dẫn Khí Quyết',
    category: 'MENTAL',
    tier: 'MORTAL',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 35,
    description: 'Tâm pháp nhập môn của chính đạo, dẫn thiên địa linh khí vào đan điền.',
    bonus: { qiRate: 2.0, dharmaAtk: 10, maxVitality: 40 }
  },
  {
    id: 'tech_iron_body',
    name: 'Iron Bone Manual',
    vietnameseName: 'Thiết Cốt Công',
    category: 'BODY',
    tier: 'MORTAL',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 35,
    description: 'Công pháp tôi thể cơ bản giúp tăng cường Sinh Lực và Thể Phòng.',
    bonus: { maxVitality: 90, physAtk: 12, defense: 8 }
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'pill_qi_gathering',
    name: 'Qi Gathering Pill',
    vietnameseName: 'Tụ Khí Đan',
    category: 'PILL',
    quality: 'COMMON',
    count: 3,
    description: 'Đan dược nhập môn giúp tăng nhanh tu vi Pháp Tu.',
    effect: { expMagicka: 120, expCorporia: 60 }
  },
  {
    id: 'herb_spirit_grass',
    name: 'Spirit Grass',
    vietnameseName: 'Linh Thảo',
    category: 'HERB',
    quality: 'COMMON',
    count: 5,
    description: 'Dược liệu căn bản dùng để luyện Tụ Khí Đan.'
  },
  {
    id: 'seed_spirit_grass',
    name: 'Spirit Grass Seed',
    vietnameseName: 'Hạt Giống Linh Thảo',
    category: 'SEED',
    quality: 'COMMON',
    count: 4,
    description: 'Có thể gieo trồng tại Dược Viên trong Động Phủ.'
  }
];

export const HERB_SEEDS: HerbSeed[] = [
  {
    id: 'seed_spirit_grass',
    name: 'Spirit Grass Seed',
    vietnameseName: 'Hạt Linh Thảo',
    growthTimeSeconds: 30,
    harvestYield: { herbId: 'herb_spirit_grass', count: 3, name: 'Spirit Grass', vietnameseName: 'Linh Thảo' },
    cost: 20
  },
  {
    id: 'seed_jade_lotus',
    name: 'Jade Lotus Seed',
    vietnameseName: 'Hạt Bích Ngọc Liên',
    growthTimeSeconds: 60,
    harvestYield: { herbId: 'herb_jade_lotus', count: 2, name: 'Jade Lotus', vietnameseName: 'Bích Ngọc Liên' },
    cost: 55
  },
  {
    id: 'seed_fire_ginseng',
    name: 'Fire Ginseng Seed',
    vietnameseName: 'Hạt Xích Hỏa Sâm',
    growthTimeSeconds: 90,
    harvestYield: { herbId: 'herb_fire_ginseng', count: 2, name: 'Fire Ginseng', vietnameseName: 'Xích Hỏa Sâm' },
    cost: 110
  }
];

export const ALCHEMY_RECIPES: AlchemyRecipe[] = [
  {
    id: 'recipe_qi_pill',
    name: 'Qi Gathering Pill',
    vietnameseName: 'Tụ Khí Đan',
    targetPillId: 'pill_qi_gathering',
    requiredHerbs: [{ herbId: 'herb_spirit_grass', count: 2, name: 'Spirit Grass', vietnameseName: 'Linh Thảo' }],
    baseSuccessRate: 0.9,
    difficulty: 1,
    description: 'Tăng +150 tu vi Pháp Tu và +60 tu vi Thể Tu.'
  },
  {
    id: 'recipe_foundation_pill',
    name: 'Foundation Pill',
    vietnameseName: 'Trúc Cơ Đan',
    targetPillId: 'pill_foundation',
    requiredHerbs: [
      { herbId: 'herb_spirit_grass', count: 3, name: 'Spirit Grass', vietnameseName: 'Linh Thảo' },
      { herbId: 'herb_jade_lotus', count: 1, name: 'Jade Lotus', vietnameseName: 'Bích Ngọc Liên' }
    ],
    baseSuccessRate: 0.75,
    difficulty: 2,
    description: 'Tăng +450 tu vi và hỗ trợ đột phá Trúc Cơ.'
  }
];

export const DEFAULT_SPIRIT_BEAST: SpiritBeast = {
  id: 'beast_azure_fox',
  name: 'Azure Spirit Fox',
  vietnameseName: 'Thanh Hồ Linh Thú',
  title: 'Linh Sủng Nhập Môn',
  level: 1,
  maxLevel: 30,
  element: 'YIN_YANG',
  bonusQiRate: 1.2,
  bonusAtk: 15,
  affinity: 40,
  skillName: 'Huyền Hồ Hộ Chủ',
  skillDesc: 'Hỗ trợ tụ linh khí và gia tăng sát thương cơ bản cho chủ nhân.'
};

export const DEFAULT_MISSIONS: SectMission[] = [
  {
    id: 'mission_slay_3',
    title: 'Clear 3 Secret Realm Beasts',
    vietnameseTitle: 'Trảm Sát 3 Yêu Thú Bí Cảnh',
    type: 'SLAY',
    target: 3,
    progress: 0,
    rewardStones: 180,
    rewardContribution: 50,
    rewardDaoPoints: 40,
    completed: false,
    claimed: false
  },
  {
    id: 'mission_meditate_1',
    title: 'Cultivate in Dongfu',
    vietnameseTitle: 'Thổ Nạp Tu Luyện Tại Động Phủ',
    type: 'MEDITATE',
    target: 1,
    progress: 1,
    rewardStones: 100,
    rewardContribution: 30,
    rewardDaoPoints: 30,
    completed: true,
    claimed: false
  }
];

export const SPECIAL_PHYSIQUES: SpecialPhysique[] = [
  {
    id: 'physique_mortal_none',
    name: 'Phàm Thân',
    englishName: 'Mortal Body',
    germanName: 'Sterblicher Körper',
    rarity: 'MORTAL',
    description: 'Thân thể phàm nhân thuần khiết, dễ dàng chuyển hóa theo công pháp tu luyện.',
    modifiers: {
      vitalityBonusPercent: 5,
      qiRateBonus: 0.5,
      dharmaAtkBonusPercent: 5,
      physAtkBonusPercent: 5,
      defenseBonusPercent: 5,
      critRateBonus: 0.02
    }
  },
  {
    id: 'physique_nine_yang',
    name: 'Cửu Dương Thánh Thể',
    englishName: 'Nine Yang Sacred Body',
    germanName: 'Neun-Yang-Heiliger-Körper',
    rarity: 'IMMORTAL',
    description: 'Chí dương chí cương thánh thể, vạn tà bất xâm.',
    modifiers: {
      vitalityBonusPercent: 35,
      qiRateBonus: 3.5,
      dharmaAtkBonusPercent: 20,
      physAtkBonusPercent: 35,
      defenseBonusPercent: 25,
      critRateBonus: 0.08
    }
  },
  {
    id: 'physique_glacial_lotus',
    name: 'Huyền Băng Liên Thể',
    englishName: 'Glacial Lotus Physique',
    germanName: 'Gletscher-Lotus-Körper',
    rarity: 'HEAVEN',
    description: 'Linh thể băng hàn tăng mạnh Pháp Công và tốc độ tụ khí.',
    modifiers: {
      vitalityBonusPercent: 20,
      qiRateBonus: 4.0,
      dharmaAtkBonusPercent: 40,
      physAtkBonusPercent: 10,
      defenseBonusPercent: 20,
      critRateBonus: 0.06
    }
  }
];

export const SECRET_REALMS: SecretRealm[] = [
  {
    id: 'realm_misty_bamboo',
    name: 'Misty Bamboo Forest',
    vietnameseName: 'Trúc Lâm Mê Vụ',
    minRealmRequired: -1,
    description: 'Khu rừng linh trúc quanh tông môn, thích hợp cho tân thủ rèn luyện thực chiến.',
    recommendedPower: 80,
    monsters: [
      {
        id: 'mon_spirit_boar',
        name: 'Spirit Tusk Boar',
        vietnameseName: 'Linh Nanh Trư',
        hp: 90,
        atk: 12,
        exp: 65,
        spiritStones: 35,
        color: '#f59e0b',
        icon: '🐗',
        drops: [{ itemId: 'herb_spirit_grass', name: 'Spirit Grass', vietnameseName: 'Linh Thảo', chance: 0.65 }]
      },
      {
        id: 'mon_mist_viper',
        name: 'Mist Jade Viper',
        vietnameseName: 'Bích Vụ Xà',
        hp: 120,
        atk: 16,
        exp: 85,
        spiritStones: 48,
        color: '#10b981',
        icon: '🐍',
        drops: [{ itemId: 'herb_jade_lotus', name: 'Jade Lotus', vietnameseName: 'Bích Ngọc Liên', chance: 0.35 }]
      }
    ]
  },
  {
    id: 'realm_crimson_gorge',
    name: 'Crimson Spirit Gorge',
    vietnameseName: 'Xích Viêm Hạp Cốc',
    minRealmRequired: 0,
    description: 'Hẻm núi hỏa linh sôi sục, yêu thú hung hãn nhưng rơi nhiều dược liệu quý.',
    recommendedPower: 260,
    monsters: [
      {
        id: 'mon_flame_wolf',
        name: 'Ember Fang Wolf',
        vietnameseName: 'Viêm Nha Lang',
        hp: 260,
        atk: 32,
        exp: 180,
        spiritStones: 95,
        color: '#ef4444',
        icon: '🐺',
        drops: [{ itemId: 'herb_fire_ginseng', name: 'Fire Ginseng', vietnameseName: 'Xích Hỏa Sâm', chance: 0.45 }]
      }
    ]
  }
];

export const MARKET_ITEMS: { item: InventoryItem; buyPrice: number; sellPrice: number }[] = [
  {
    item: {
      id: 'pill_qi_gathering',
      name: 'Qi Gathering Pill',
      vietnameseName: 'Tụ Khí Đan',
      category: 'PILL',
      quality: 'COMMON',
      count: 1,
      description: 'Tăng +120 tu vi Pháp Tu và +60 Thể Tu.',
      effect: { expMagicka: 120, expCorporia: 60 }
    },
    buyPrice: 60,
    sellPrice: 30
  },
  {
    item: {
      id: 'seed_spirit_grass',
      name: 'Spirit Grass Seed',
      vietnameseName: 'Hạt Linh Thảo',
      category: 'SEED',
      quality: 'COMMON',
      count: 1,
      description: 'Hạt giống cơ bản trồng tại Dược Viên.'
    },
    buyPrice: 20,
    sellPrice: 10
  },
  {
    item: {
      id: 'equip_azure_sword',
      name: 'Azure Cloud Sword',
      vietnameseName: 'Thanh Vân Linh Kiếm',
      category: 'EQUIPMENT',
      quality: 'UNCOMMON',
      count: 1,
      equipSlot: 'WEAPON',
      description: 'Phi kiếm nhập môn sắc bén tăng mạnh Công kích.',
      stats: { dharmaAtk: 28, physAtk: 22, critRate: 0.04 }
    },
    buyPrice: 180,
    sellPrice: 90
  },
  {
    item: {
      id: 'equip_daoist_robe',
      name: 'Silk Daoist Robe',
      vietnameseName: 'Thanh Vân Đạo Bào',
      category: 'EQUIPMENT',
      quality: 'UNCOMMON',
      count: 1,
      equipSlot: 'ROBE',
      description: 'Đạo bào hộ thân tăng Sinh Lực và Phòng Ngự.',
      stats: { vitality: 120, defense: 18 }
    },
    buyPrice: 160,
    sellPrice: 80
  }
];

export function hasActiveTechnique(techniques?: Technique[]): boolean {
  return Array.isArray(techniques) && techniques.length > 0;
}

export function getStageFromSubLevel(subLevel: number): MinorStage {
  if (subLevel >= 10) return 'PEAK';
  if (subLevel >= 7) return 'LATE';
  if (subLevel >= 4) return 'MID';
  return 'EARLY';
}

export function getMaxExpForSubLevel(majorIndex: number, subLevel: number = 1, isDual: boolean = false): number {
  const safeMajor = Math.max(0, majorIndex);
  const baseMajor = STAGE_EXP_TABLE[safeMajor] || STAGE_EXP_TABLE[STAGE_EXP_TABLE.length - 1];
  const subIdx = Math.max(0, Math.min(SUB_LEVEL_EXP_TABLE.length - 1, (subLevel || 1) - 1));
  const raw = Math.round(baseMajor * (0.6 + subIdx * 0.18));
  return isDual ? raw * 2 : raw;
}
