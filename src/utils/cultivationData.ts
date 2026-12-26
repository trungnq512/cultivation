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
  MinorStage,
  AppLanguage,
  CorporiaTrainingState,
  SwordCultivationState,
  SoulCultivationState
} from '../types/cultivation';
import {
  SHAN_HAI_JING_REALMS,
  SHAN_HAI_TECHNIQUES
} from '../features/bestiary/shanHaiJingData';

export const STAGE_EXP_TABLE = [
  1000,
  12000,
  150000,
  1800000,
  22000000,
  270000000,
  3300000000,
  40000000000
];
export const SUB_LEVEL_EXP_TABLE = [100, 150, 220, 310, 430, 580, 760, 980, 1250, 1600];

export const MAGICKA_REALMS: RealmInfo[] = [
  { name: 'Qi Condensation', vietnameseName: 'Luyện Khí', germanName: 'Qi-Kondensation', description: 'Dẫn linh khí nhập thể, khai thông đan điền.', statMultiplier: 1.0 },
  { name: 'Foundation Establishment', vietnameseName: 'Trúc Cơ', germanName: 'Grundlagenbildung', description: 'Ngưng khí thành dịch, đặt nền móng tiên đạo.', statMultiplier: 2.2 },
  { name: 'Golden Core', vietnameseName: 'Kim Đan', germanName: 'Goldener Kern', description: 'Luyện dịch kết đan, tuổi thọ tăng mạnh.', statMultiplier: 4.5 },
  { name: 'Nascent Soul', vietnameseName: 'Nguyên Anh', germanName: 'Nascent Soul', description: 'Phá đan thành anh, thần thức ngao du thiên địa.', statMultiplier: 9.0 },
  { name: 'Soul Formation', vietnameseName: 'Hóa Thần', germanName: 'Seelenformung', description: 'Cảm ứng quy tắc thiên đạo, phi thăng linh giới.', statMultiplier: 18.0 },
  { name: 'Void Refinement', vietnameseName: 'Luyện Hư', germanName: 'Leerenläuterung', description: 'Hợp nhất thần hồn và hư không đại đạo.', statMultiplier: 36.0 },
  { name: 'Body Integration', vietnameseName: 'Hợp Thể', germanName: 'Körperintegration', description: 'Nhất niệm động thiên địa, nguyên thần dung hợp pháp tắc.', statMultiplier: 72.0 },
  { name: 'Mahayana', vietnameseName: 'Đại Thừa', germanName: 'Mahayana', description: 'Bước cuối trước khi độ kiếp phi thăng Tiên Giới.', statMultiplier: 145.0 }
];

export const CORPORIA_REALMS: RealmInfo[] = [
  { name: 'Meridian Opening', vietnameseName: 'Thông Mạch', germanName: 'Meridian-Öffnung', description: 'Khai thông kinh mạch, khí huyết bùng nổ.', statMultiplier: 1.0 },
  { name: 'Bone Forging', vietnameseName: 'Đoàn Cốt', germanName: 'Knochenschmieden', description: 'Tôi luyện cân cốt vững chắc như sắt thép.', statMultiplier: 2.2 },
  { name: 'Golden Body', vietnameseName: 'Kim Thân', germanName: 'Goldener Körper', description: 'Nhục thân bất hoại, đao thương bất nhập.', statMultiplier: 4.5 },
  { name: 'Nirvana', vietnameseName: 'Niết Bàn', germanName: 'Nirwana', description: 'Tái sinh huyết mạch, phá vỡ sinh tử.', statMultiplier: 9.0 },
  { name: 'Ascendant Flesh', vietnameseName: 'Phá Hư', germanName: 'Himmelskörper', description: 'Tay không xé rách hư không.', statMultiplier: 18.0 },
  { name: 'Star Titan', vietnameseName: 'Tinh Thần Thể', germanName: 'Sternentitan', description: 'Mỗi huyệt khiếu tựa một ngôi sao, trấn áp thiên địa.', statMultiplier: 36.0 },
  { name: 'Sacred Marrow', vietnameseName: 'Thánh Tủy', germanName: 'Heiliges Mark', description: 'Hoán huyết tẩy tủy thành thánh, nhỏ máu tái sinh.', statMultiplier: 72.0 },
  { name: 'Immortal Sovereign', vietnameseName: 'Bất Diệt Đế Thân', germanName: 'Unsterblicher Souverän', description: 'Vạn kiếp bất diệt, lực phá vạn pháp.', statMultiplier: 145.0 }
];

export const SWORD_QI_REALMS: RealmInfo[] = [
  { name: 'Sword Embryo', vietnameseName: 'Kiếm Thai', germanName: 'Schwert-Embryo', description: 'Ngưng tụ kiếm ý sơ khai trong đan điền.', statMultiplier: 1.0 },
  { name: 'Flying Sword', vietnameseName: 'Ngự Kiếm', germanName: 'Fliegendes Schwert', description: 'Lấy khí ngự kiếm, xuyên thấu trăm trượng.', statMultiplier: 2.2 },
  { name: 'Sword Intent', vietnameseName: 'Kiếm Tâm', germanName: 'Schwert-Wille', description: 'Nhân kiếm hợp nhất, nhất kiếm phá vạn pháp.', statMultiplier: 4.5 },
  { name: 'Sword Domain', vietnameseName: 'Kiếm Vực', germanName: 'Schwert-Domäne', description: 'Vạn kiếm quy tông, phong tỏa hư không.', statMultiplier: 9.0 },
  { name: 'Celestial Edge', vietnameseName: 'Kiếm Tiên', germanName: 'Himmelsklinge', description: 'Nhất kiếm khai thiên, trảm đoạn nhân quả.', statMultiplier: 18.0 },
  { name: 'Myriad Sword', vietnameseName: 'Vạn Kiếm Quy Nhất', germanName: 'Myriaden-Schwert', description: 'Một kiếm phân hóa vạn đạo kiếm quang.', statMultiplier: 36.0 },
  { name: 'Void Severance', vietnameseName: 'Trảm Hư', germanName: 'Leeren-Schnitt', description: 'Kiếm ý chém đứt không gian và thời gian.', statMultiplier: 72.0 },
  { name: 'Dao Sword Sovereign', vietnameseName: 'Kiếm Đạo Chí Tôn', germanName: 'Dao-Schwert-Souverän', description: 'Vạn kiếm triều bái, kiếm tức thiên đạo.', statMultiplier: 145.0 }
];

export const SOUL_REALMS: RealmInfo[] = [
  { name: 'Spirit Sense', vietnameseName: 'Thần Thức', germanName: 'Geistersinn', description: 'Mở rộng linh giác, cảm ứng thiên địa.', statMultiplier: 1.0 },
  { name: 'Dream Weaver', vietnameseName: 'Ngưng Hồn', germanName: 'Seelensammlung', description: 'Thần hồn ngưng thực, kháng cự huyễn cảnh.', statMultiplier: 2.2 },
  { name: 'Astral Lotus', vietnameseName: 'Thức Hải Liên', germanName: 'Astraler Lotus', description: 'Thần thức hóa hải, áp chế tâm thần địch thủ.', statMultiplier: 4.5 },
  { name: 'Void Spirit', vietnameseName: 'Hư Thần', germanName: 'Leerengeist', description: 'Nguyên thần xuất khiếu, khai mở Pháp Tướng Lĩnh Vực.', statMultiplier: 9.0 },
  { name: 'Dao Sovereign', vietnameseName: 'Thánh Hồn', germanName: 'Dao-Seele', description: 'Thần hồn bất diệt, đồng cảm đại đạo.', statMultiplier: 18.0 },
  { name: 'Soul Monarch', vietnameseName: 'Hồn Đế', germanName: 'Seelenmonarch', description: 'Một niệm triệu hồi vạn hồn chiến trận.', statMultiplier: 36.0 },
  { name: 'Primordial Spirit', vietnameseName: 'Thái Sơ Nguyên Thần', germanName: 'Urgeist', description: 'Nguyên thần bất hủ, đoạt xá trùng sinh.', statMultiplier: 72.0 },
  { name: 'Eternal Soul Dao', vietnameseName: 'Vĩnh Hằng Đạo Hồn', germanName: 'Ewige Dao-Seele', description: 'Siêu thoát luân hồi, vĩnh tồn bất diệt.', statMultiplier: 145.0 }
];

export const COLLECTIBLE_TECHNIQUES: Technique[] = SHAN_HAI_TECHNIQUES;

export const DEFAULT_TECHNIQUES: Technique[] = [];

export const DEFAULT_AUTO_RESTORE_CONFIG = {
  enabled: false,
  thresholdPct: 40,
  priority: 'PILLS_FIRST' as const,
  avoidRiskyMeat: true
};

export const DEFAULT_CORPORIA_TRAINING: CorporiaTrainingState = {
  activeEnvId: null,
  temperingPoints: 0,
  nearDeathSurvivedCount: 0,
  resistances: { lava: 0, ice: 0, gravity: 0, thunder: 0, poison: 0, void: 0 },
  unlockedAcupoints: [],
  dipperUnlockedCounts: [0, 0, 0, 0, 0, 0, 0],
  dipperMasteredStars: [],
  passiveTraits: [],
  unarmedLightningClears: 0,
  bathCooldownUntil: 0
};

export const DEFAULT_SWORD_STATE: SwordCultivationState = {
  natalSwordName: 'Thanh Sương Bổn Mệnh Kiếm',
  natalSwordGrade: 1,
  natalSwordExp: 0,
  natalSwordMaxExp: 500,
  swordIntent: 0,
  dailySpiritualFeedUsed: false,
  stelesComprehended: 0,
  formationBlades: 1
};

export const DEFAULT_SOUL_STATE: SoulCultivationState = {
  divineSense: 40,
  soulOrbsAbsorbed: 0,
  bannerTier: 1,
  capturedSpirits: [],
  activeSummonId: null,
  heartDemonClears: 0
};

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'pill_qi_gathering',
    name: 'Qi Gathering Pill',
    vietnameseName: 'Tụ Khí Đan',
    germanName: 'Qi-Sammelpille',
    category: 'PILL',
    quality: 'COMMON',
    count: 3,
    description: 'Đan dược nhập môn giúp tăng nhanh tu vi Pháp Tu.',
    englishDescription: 'Entry-level pill that accelerates Magicka Core EXP.',
    germanDescription: 'Einsteigerpille zur Beschleunigung des Magicka-Fortschritts.',
    effect: { expMagicka: 260, expCorporia: 80 }
  },
  {
    id: 'herb_spirit_grass',
    name: 'Spirit Grass',
    vietnameseName: 'Linh Thảo',
    germanName: 'Geistergras',
    category: 'HERB',
    quality: 'COMMON',
    count: 5,
    description: 'Dược liệu căn bản dùng để luyện Tụ Khí Đan.',
    englishDescription: 'Foundational spirit herb used in basic alchemy.',
    germanDescription: 'Grundlegendes Geistkraut für einfache Alchemie.'
  },
  {
    id: 'seed_spirit_grass',
    name: 'Spirit Grass Seed',
    vietnameseName: 'Hạt Giống Linh Thảo',
    germanName: 'Geistergrassamen',
    category: 'SEED',
    quality: 'COMMON',
    count: 4,
    description: 'Có thể gieo trồng tại Dược Viên trong Động Phủ.',
    englishDescription: 'Can be planted inside your Cave Abode Herb Garden.',
    germanDescription: 'Kann im Kräutergarten deines Höhlenwohnsitzes gepflanzt werden.'
  }
];

export const HERB_SEEDS: HerbSeed[] = [
  {
    id: 'seed_spirit_grass',
    name: 'Spirit Grass Seed',
    vietnameseName: 'Hạt Linh Thảo',
    germanName: 'Geistergrassamen',
    growthTimeSeconds: 30,
    harvestYield: { herbId: 'herb_spirit_grass', count: 3, name: 'Spirit Grass', vietnameseName: 'Linh Thảo' },
    cost: 20
  },
  {
    id: 'seed_jade_lotus',
    name: 'Jade Lotus Seed',
    vietnameseName: 'Hạt Bích Ngọc Liên',
    germanName: 'Jadelotussamen',
    growthTimeSeconds: 60,
    harvestYield: { herbId: 'herb_jade_lotus', count: 2, name: 'Jade Lotus', vietnameseName: 'Bích Ngọc Liên' },
    cost: 55
  },
  {
    id: 'seed_fire_ginseng',
    name: 'Fire Ginseng Seed',
    vietnameseName: 'Hạt Xích Hỏa Sâm',
    germanName: 'Feuerginsengsamen',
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
    germanName: 'Qi-Sammelpille',
    targetPillId: 'pill_qi_gathering',
    requiredHerbs: [{ herbId: 'herb_spirit_grass', count: 2, name: 'Spirit Grass', vietnameseName: 'Linh Thảo' }],
    baseSuccessRate: 0.9,
    difficulty: 1,
    description: 'Tăng +150 tu vi Pháp Tu và +60 tu vi Thể Tu.',
    englishDescription: 'Grants +150 Magicka EXP and +60 Corporia EXP.',
    germanDescription: 'Gewährt +150 Magicka-EXP und +60 Körper-EXP.'
  },
  {
    id: 'recipe_foundation_pill',
    name: 'Foundation Pill',
    vietnameseName: 'Trúc Cơ Đan',
    germanName: 'Grundlagenpille',
    targetPillId: 'pill_foundation',
    requiredHerbs: [
      { herbId: 'herb_spirit_grass', count: 3, name: 'Spirit Grass', vietnameseName: 'Linh Thảo' },
      { herbId: 'herb_jade_lotus', count: 1, name: 'Jade Lotus', vietnameseName: 'Bích Ngọc Liên' }
    ],
    baseSuccessRate: 0.75,
    difficulty: 2,
    description: 'Tăng +450 tu vi và hỗ trợ đột phá Trúc Cơ.',
    englishDescription: 'Grants +450 EXP and assists Foundation Establishment breakthroughs.',
    germanDescription: 'Gewährt +450 EXP und unterstützt Durchbrüche.'
  }
];

export const DEFAULT_SPIRIT_BEAST: SpiritBeast = {
  id: 'beast_azure_fox',
  name: 'Azure Spirit Fox',
  vietnameseName: 'Thanh Hồ Linh Thú',
  germanName: 'Azur-Geisterfuchs',
  title: 'Linh Sủng Nhập Môn',
  englishTitle: 'Initiate Spirit Companion',
  level: 1,
  maxLevel: 30,
  element: 'YIN_YANG',
  primaryElement: 'YIN_YANG',
  secondaryElement: null,
  primaryStats: {
    mentalPower: 22,
    neuralReaction: 24,
    cellularIntensity: 20,
    qiSea: 24,
    wisdom: 18,
    luck: 22
  },
  bonusQiRate: 1.2,
  bonusAtk: 15,
  affinity: 40,
  skillName: 'Huyền Hồ Hộ Chủ',
  englishSkillName: 'Azure Fox Guardian',
  skillDesc: 'Hỗ trợ tụ linh khí và gia tăng sát thương cơ bản cho chủ nhân.',
  englishSkillDesc: 'Assists ambient Qi gathering and boosts base attack power.',
  imageUrl: '/src/assets/images/overmortal_beast_fox_1791174738917.jpg'
};

export const DEFAULT_MISSIONS: SectMission[] = [
  {
    id: 'mission_slay_3',
    title: 'Clear 3 Outer Realm Beasts',
    vietnameseTitle: 'Trảm Sát 3 Yêu Thú Ngoại Vực',
    germanTitle: 'Besiege 3 Bestien im Äußeren Reich',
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
    germanTitle: 'Kultiviere im Höhlenwohnsitz',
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

export const SECRET_REALMS: SecretRealm[] = SHAN_HAI_JING_REALMS;

export const MARKET_ITEMS: { item: InventoryItem; buyPrice: number; sellPrice: number }[] = [
  {
    item: {
      id: 'pill_qi_gathering',
      name: 'Qi Gathering Pill',
      vietnameseName: 'Tụ Khí Đan',
      germanName: 'Qi-Sammelpille',
      category: 'PILL',
      quality: 'COMMON',
      count: 1,
      description: 'Tăng +260 tu vi Pháp Tu, hồi 25% Sinh Lực và 35% Chân Nguyên.',
      englishDescription: 'Grants +260 Magicka EXP and restores 25% HP & 35% Qi Energy.',
      germanDescription: 'Verleiht +260 Magicka-EXP und heilt 25% LP & 35% Qi.',
      effect: { expMagicka: 260, healHpPercent: 25, restoreQiPercent: 35 }
    },
    buyPrice: 60,
    sellPrice: 30
  },
  {
    item: {
      id: 'pill_bone_tempering',
      name: 'Bone Tempering Pill',
      vietnameseName: 'Thối Cốt Đan',
      germanName: 'Knochenhärtungspille',
      category: 'PILL',
      quality: 'UNCOMMON',
      count: 1,
      description: 'Tăng +360 Thể Tu, +180 Khí Tu, hồi 40% Sinh Lực và giải độc nhẹ.',
      englishDescription: 'Grants +360 Corporia EXP, +180 Artifact EXP, 40% HP heal & mild detox.',
      germanDescription: 'Verleiht +360 Körper-EXP, heilt 40% LP und lindert Gift.',
      effect: { expCorporia: 360, expSword: 180, healHpPercent: 40, restoreQiPercent: 20, curePoison: true }
    },
    buyPrice: 85,
    sellPrice: 40
  },
  {
    item: {
      id: 'pill_soul_clarity',
      name: 'Soul Clarity Pill',
      vietnameseName: 'Ngưng Hồn Đan',
      germanName: 'Seelenklärpille',
      category: 'PILL',
      quality: 'UNCOMMON',
      count: 1,
      description: 'Tăng +360 Hồn Tu, hồi 50% Chân Nguyên và thanh lọc tâm thần.',
      englishDescription: 'Grants +360 Soul EXP, restores 50% Qi Energy and purifies spirit.',
      germanDescription: 'Verleiht +360 Seelen-EXP und stellt 50% Qi-Energie wieder her.',
      effect: { expSoul: 360, healHpPercent: 20, restoreQiPercent: 50, curePoison: true }
    },
    buyPrice: 95,
    sellPrice: 45
  },
  {
    item: {
      id: 'pill_purifying_jade',
      name: 'Jade Antidote Elixir',
      vietnameseName: 'Thanh Tâm Giải Độc Đan',
      germanName: 'Jade-Gegengift-Elixier',
      category: 'PILL',
      quality: 'RARE',
      count: 1,
      description: 'Hồi 65% Sinh Lực, 65% Chân Nguyên và hóa giải hoàn toàn độc tố yêu thú.',
      englishDescription: 'Restores 65% Vitality, 65% Qi Energy and cures all beast poison.',
      germanDescription: 'Stellt 65% LP & 65% Qi wieder her und heilt alle Bestiengifte.',
      effect: { expMagicka: 520, healHpPercent: 65, restoreQiPercent: 65, curePoison: true }
    },
    buyPrice: 145,
    sellPrice: 70
  },
  {
    item: {
      id: 'manual_azure_qi',
      name: 'Manual: Azure Cloud Qi Art',
      vietnameseName: 'Bí Tịch: Thanh Vân Dẫn Khí Quyết',
      germanName: 'Handbuch: Azurwolken-Qi',
      category: 'TECHNIQUE',
      quality: 'UNCOMMON',
      count: 1,
      techniqueTemplate: COLLECTIBLE_TECHNIQUES[0],
      description: 'Học tâm pháp Thanh Vân Dẫn Khí Quyết để hấp thu linh khí.',
      englishDescription: 'Learn Azure Cloud Qi Art to enable ambient Qi absorption.',
      germanDescription: 'Erlernt Azurwolken-Qi-Kunst für Qi-Aufnahme.'
    },
    buyPrice: 70,
    sellPrice: 35
  },
  {
    item: {
      id: 'manual_iron_bone',
      name: 'Manual: Iron Bone Art',
      vietnameseName: 'Bí Tịch: Thiết Cốt Công',
      germanName: 'Handbuch: Eisenknochen',
      category: 'TECHNIQUE',
      quality: 'UNCOMMON',
      count: 1,
      techniqueTemplate: COLLECTIBLE_TECHNIQUES[1],
      description: 'Học Thiết Cốt Công để cường hóa nhục thân & Thể Phòng.',
      englishDescription: 'Learn Iron Bone Manual to boost Vitality and Body Defense.',
      germanDescription: 'Erlernt Eisenknochen-Handbuch für Vitalität & Verteidigung.'
    },
    buyPrice: 80,
    sellPrice: 40
  },
  {
    item: {
      id: 'manual_jade_sword',
      name: 'Manual: Jade Gale Sword',
      vietnameseName: 'Bí Tịch: Thanh Phong Kiếm Quyết',
      germanName: 'Handbuch: Jadewind-Schwert',
      category: 'TECHNIQUE',
      quality: 'RARE',
      count: 1,
      techniqueTemplate: COLLECTIBLE_TECHNIQUES[2],
      description: 'Học Thanh Phong Kiếm Quyết tăng sát thương & chí mạng.',
      englishDescription: 'Learn Jade Gale Sword Scripture to sharpen Sword Intent.',
      germanDescription: 'Erlernt Jadewind-Schwertschrift für mehr Krit & Schaden.'
    },
    buyPrice: 140,
    sellPrice: 70
  },
  {
    item: {
      id: 'manual_astral_soul',
      name: 'Manual: Astral Spirit Sutra',
      vietnameseName: 'Bí Tịch: Tinh Thần Dưỡng Hồn Kinh',
      germanName: 'Handbuch: Sternenseelen-Sutra',
      category: 'TECHNIQUE',
      quality: 'RARE',
      count: 1,
      techniqueTemplate: COLLECTIBLE_TECHNIQUES[3],
      description: 'Học Tinh Thần Dưỡng Hồn Kinh tăng Pháp Công & Thần Thức.',
      englishDescription: 'Learn Astral Spirit Sutra to refine Divine Sense and Dharma ATK.',
      germanDescription: 'Erlernt Sternenseelen-Sutra für Geistessinn und Dharma-ANG.'
    },
    buyPrice: 150,
    sellPrice: 75
  },
  {
    item: {
      id: 'seed_spirit_grass',
      name: 'Spirit Grass Seed',
      vietnameseName: 'Hạt Linh Thảo',
      germanName: 'Geistergrassamen',
      category: 'SEED',
      quality: 'COMMON',
      count: 1,
      description: 'Hạt giống cơ bản trồng tại Dược Viên.',
      englishDescription: 'Basic herb seed planted in the Cave Abode Herb Garden.',
      germanDescription: 'Basissamen für den Kräutergarten.'
    },
    buyPrice: 20,
    sellPrice: 10
  },
  {
    item: {
      id: 'seed_jade_lotus',
      name: 'Jade Lotus Seed',
      vietnameseName: 'Hạt Bích Ngọc Liên',
      germanName: 'Jadelotussamen',
      category: 'SEED',
      quality: 'UNCOMMON',
      count: 1,
      description: 'Hạt giống Bích Ngọc Liên gieo trồng tại Dược Viên.',
      englishDescription: 'Jade Lotus seed cultivated in your Herb Garden (60s).',
      germanDescription: 'Jadelotussamen für den Kräutergarten (60s).'
    },
    buyPrice: 55,
    sellPrice: 25
  },
  {
    item: {
      id: 'seed_fire_ginseng',
      name: 'Fire Ginseng Seed',
      vietnameseName: 'Hạt Xích Hỏa Sâm',
      germanName: 'Feuerginsengsamen',
      category: 'SEED',
      quality: 'RARE',
      count: 1,
      description: 'Hạt giống Xích Hỏa Sâm quý hiếm (90s).',
      englishDescription: 'Rare Fire Ginseng seed for your Herb Garden (90s).',
      germanDescription: 'Seltener Feuerginsengsamen (90s).'
    },
    buyPrice: 110,
    sellPrice: 55
  },
  {
    item: {
      id: 'scroll_recipe_qi_pill',
      name: 'Qi Gathering Pill Recipe',
      vietnameseName: 'Đan Phương: Tụ Khí Đan',
      germanName: 'Rezept: Qi-Sammelpille',
      category: 'RECIPE',
      quality: 'UNCOMMON',
      count: 1,
      recipeId: 'recipe_qi_pill',
      description: 'Sử dụng để lĩnh ngộ đan phương luyện Tụ Khí Đan.',
      englishDescription: 'Learn this scroll to unlock Qi Gathering Pill alchemy.',
      germanDescription: 'Schaltet das Rezept für Qi-Sammelpillen frei.'
    },
    buyPrice: 90,
    sellPrice: 45
  },
  {
    item: {
      id: 'scroll_recipe_foundation_pill',
      name: 'Foundation Pill Recipe',
      vietnameseName: 'Đan Phương: Trúc Cơ Đan',
      germanName: 'Rezept: Grundlagenpille',
      category: 'RECIPE',
      quality: 'RARE',
      count: 1,
      recipeId: 'recipe_foundation_pill',
      description: 'Sử dụng để lĩnh ngộ đan phương luyện Trúc Cơ Đan.',
      englishDescription: 'Learn this scroll to unlock Foundation Pill alchemy.',
      germanDescription: 'Schaltet das Rezept für Grundlagenpillen frei.'
    },
    buyPrice: 220,
    sellPrice: 110
  },
  {
    item: {
      id: 'beast_token_azure_fox',
      name: 'Azure Spirit Fox Seal',
      vietnameseName: 'Linh Thú Ấn: Thanh Hồ',
      germanName: 'Siegel: Azur-Geisterfuchs',
      category: 'BEAST_TOKEN',
      quality: 'RARE',
      count: 1,
      beastTemplate: DEFAULT_SPIRIT_BEAST,
      description: 'Ấn ký khế ước triệu hồi Thanh Hồ Linh Thú đồng hành.',
      englishDescription: 'Spirit contract seal to bond with an Azure Spirit Fox companion.',
      germanDescription: 'Geistsiegel zum Beschwören eines Azur-Geisterfuchses.'
    },
    buyPrice: 240,
    sellPrice: 120
  },
  {
    item: {
      id: 'equip_azure_sword',
      name: 'Azure Cloud Sword',
      vietnameseName: 'Thanh Vân Linh Kiếm',
      germanName: 'Azurwolkenschwert',
      category: 'EQUIPMENT',
      quality: 'UNCOMMON',
      count: 1,
      equipSlot: 'WEAPON',
      description: 'Phi kiếm nhập môn sắc bén tăng mạnh Công kích.',
      englishDescription: 'Sharp initiate flying sword boosting Dharma & Physical ATK.',
      germanDescription: 'Scharfes Einsteigerschwert zur Steigerung der Angriffskraft.',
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
      germanName: 'Seidenes Dao-Gewand',
      category: 'EQUIPMENT',
      quality: 'UNCOMMON',
      count: 1,
      equipSlot: 'ROBE',
      description: 'Đạo bào hộ thân tăng Sinh Lực và Phòng Ngự.',
      englishDescription: 'Protective silk robe enhancing Vitality and Defense.',
      germanDescription: 'Schützende Seidenrobe für mehr Lebenskraft und Verteidigung.',
      stats: { vitality: 120, defense: 18 }
    },
    buyPrice: 160,
    sellPrice: 80
  },
  {
    item: {
      id: 'ore_mystic_iron',
      name: 'Mystic Iron Ore',
      vietnameseName: 'Huyền Thiết Tinh Khoáng',
      germanName: 'Mystisches Eisenerz',
      category: 'ORE',
      quality: 'COMMON',
      count: 1,
      effect: { swordOreExp: 180, expSword: 160 },
      description: 'Khoáng thạch tinh luyện dùng bồi dưỡng Bổn Mệnh Phi Kiếm.',
      englishDescription: 'Refined spirit ore fed to nurture your Natal Sword.',
      germanDescription: 'Geläutertes Geistererz für das Natalschwert.'
    },
    buyPrice: 75,
    sellPrice: 35
  },
  {
    item: {
      id: 'ore_star_gold',
      name: 'Starlight Gold Ore',
      vietnameseName: 'Tinh Quang Kim Khoáng',
      germanName: 'Sternengold-Erz',
      category: 'ORE',
      quality: 'RARE',
      count: 1,
      effect: { swordOreExp: 480, expSword: 420 },
      description: 'Thiên ngoại tinh kim tăng mạnh phẩm chất Bổn Mệnh Kiếm.',
      englishDescription: 'Celestial Starlight Gold to ascend your Natal Sword.',
      germanDescription: 'Sternengold zur Aufwertung des Natalschwerts.'
    },
    buyPrice: 210,
    sellPrice: 105
  },
  {
    item: {
      id: 'meat_spirit_boar',
      name: 'Spirit Boar Haunch',
      vietnameseName: 'Thịt Linh Nanh Trư',
      germanName: 'Geistereber-Keule',
      category: 'MEAT',
      quality: 'COMMON',
      count: 1,
      effect: {
        expCorporia: 240,
        healHpPercent: 20,
        restoreQiPercent: 15,
        beastRank: 1,
        poisonChance: 0.05,
        debuffChance: 0.08,
        realmDropChance: 0.02,
        buffAtkPercent: 8,
        buffTurns: 4,
        meatTrait: 'BERSERK'
      },
      description: 'Thịt yêu thú Phàm Thú tăng Thể Tu & hồi khí huyết.',
      englishDescription: 'Mortal Beast meat boosting Body EXP & vitality.',
      germanDescription: 'Bestienfleisch für Körper-EXP und Vitalität.'
    },
    buyPrice: 65,
    sellPrice: 30
  },
  {
    item: {
      id: 'soul_orb_wisp',
      name: 'Wandering Soul Orb',
      vietnameseName: 'Du Hồn Châu',
      germanName: 'Wandernde Seelenperle',
      category: 'SOUL_ORB',
      quality: 'UNCOMMON',
      count: 1,
      effect: { soulOrbValue: 20, expSoul: 200 },
      description: 'Hấp thụ để mở rộng Thần Thức và tăng tu vi Hồn Tu.',
      englishDescription: 'Absorb to expand Divine Sense and Soul Core EXP.',
      germanDescription: 'Absorbieren für mehr Geistessinn und Seelen-EXP.'
    },
    buyPrice: 85,
    sellPrice: 40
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

export function getMaxExpForSubLevel(majorIndex: number, subLevel: number = 1, _isDual: boolean = false): number {
  const safeMajor = Math.max(0, majorIndex);
  const baseMajor =
    STAGE_EXP_TABLE[safeMajor] ??
    Math.round(STAGE_EXP_TABLE[STAGE_EXP_TABLE.length - 1] * Math.pow(12, safeMajor - STAGE_EXP_TABLE.length + 1));
  const safeSub = Math.max(1, Math.min(10, subLevel || 1));
  return Math.round(baseMajor * (1 + (safeSub - 1) * 0.25));
}

export function getLocalizedItemName(item: { name: string; vietnameseName?: string; germanName?: string }, lang: AppLanguage): string {
  if (lang === 'vi') return item.vietnameseName || item.name;
  if (lang === 'de') return item.germanName || item.name;
  return item.name;
}

export function getLocalizedItemDesc(
  item: { description: string; englishDescription?: string; germanDescription?: string },
  lang: AppLanguage
): string {
  if (lang === 'de') return item.germanDescription || item.englishDescription || item.description;
  if (lang === 'en') return item.englishDescription || item.description;
  return item.description;
}
