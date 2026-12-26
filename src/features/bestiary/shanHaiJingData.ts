import {
  AppLanguage,
  InventoryItem,
  SecretRealm,
  Technique
} from '../../types/cultivation';
import { EXTRA_CREATURES_BY_CHAPTER } from './shanHaiJingExtra';

export interface BeastRankInfo {
  rank: number;
  name: string;
  vietnameseName: string;
  germanName: string;
  minPlayerMajorIndex: number;
  color: string;
  powerFactor: number;
  meatBaseExp: number;
}

export const BEAST_RANKS: BeastRankInfo[] = [
  { rank: 1, name: 'Mortal Beast', vietnameseName: 'Phàm Thú', germanName: 'Gewöhnliche Bestie', minPlayerMajorIndex: 0, color: '#94a3b8', powerFactor: 0.7, meatBaseExp: 180 },
  { rank: 2, name: 'Spirit Beast', vietnameseName: 'Linh Thú', germanName: 'Geisterbestie', minPlayerMajorIndex: 0, color: '#34d399', powerFactor: 0.9, meatBaseExp: 320 },
  { rank: 3, name: 'Demon Beast', vietnameseName: 'Yêu Thú', germanName: 'Dämonenbestie', minPlayerMajorIndex: 1, color: '#38bdf8', powerFactor: 1.05, meatBaseExp: 650 },
  { rank: 4, name: 'Great Demon', vietnameseName: 'Đại Yêu', germanName: 'Großer Dämon', minPlayerMajorIndex: 1, color: '#60a5fa', powerFactor: 1.2, meatBaseExp: 1400 },
  { rank: 5, name: 'Demon General', vietnameseName: 'Yêu Tướng', germanName: 'Dämonengeneral', minPlayerMajorIndex: 2, color: '#a78bfa', powerFactor: 1.35, meatBaseExp: 3200 },
  { rank: 6, name: 'Demon King', vietnameseName: 'Yêu Vương', germanName: 'Dämonenkönig', minPlayerMajorIndex: 3, color: '#c084fc', powerFactor: 1.5, meatBaseExp: 7500 },
  { rank: 7, name: 'Demon Emperor', vietnameseName: 'Yêu Hoàng', germanName: 'Dämonenkaiser', minPlayerMajorIndex: 4, color: '#f472b6', powerFactor: 1.68, meatBaseExp: 18000 },
  { rank: 8, name: 'Demon Sovereign', vietnameseName: 'Yêu Đế', germanName: 'Dämonenherrscher', minPlayerMajorIndex: 5, color: '#fb7185', powerFactor: 1.85, meatBaseExp: 45000 },
  { rank: 9, name: 'Demon Saint', vietnameseName: 'Yêu Thánh', germanName: 'Dämonenheiliger', minPlayerMajorIndex: 5, color: '#f59e0b', powerFactor: 2.05, meatBaseExp: 110000 },
  { rank: 10, name: 'Divine Beast', vietnameseName: 'Thần Thú', germanName: 'Göttliche Bestie', minPlayerMajorIndex: 6, color: '#fbbf24', powerFactor: 2.25, meatBaseExp: 260000 },
  { rank: 11, name: 'Ancient Divine Beast', vietnameseName: 'Thượng Cổ Thần Thú', germanName: 'Uralte Götterbestie', minPlayerMajorIndex: 6, color: '#f97316', powerFactor: 2.55, meatBaseExp: 650000 },
  { rank: 12, name: 'Primordial Fiend Beast', vietnameseName: 'Thái Cổ Hung Thú', germanName: 'Urzeitliche Schreckensbestie', minPlayerMajorIndex: 7, color: '#ef4444', powerFactor: 2.95, meatBaseExp: 1600000 }
];

export function getBeastRankInfo(rank?: number): BeastRankInfo {
  const safe = Math.max(1, Math.min(12, Math.round(rank || 1)));
  return BEAST_RANKS[safe - 1];
}

export function getLocalizedBeastRank(rank: number | undefined, lang: AppLanguage): string {
  const info = getBeastRankInfo(rank);
  if (lang === 'vi') return info.vietnameseName;
  if (lang === 'de') return info.germanName;
  return info.name;
}

export const SHAN_HAI_TECHNIQUES: Technique[] = [
  {
    id: 'tech_basic_qi',
    name: 'Azure Cloud Qi Art',
    vietnameseName: 'Thanh Vân Dẫn Khí Quyết',
    germanName: 'Azurwolken-Qi-Kunst',
    category: 'MENTAL',
    tier: 'MORTAL',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 35,
    description: 'Tâm pháp nhập môn dẫn thiên địa linh khí vào Pháp Tu và phóng thích Thanh Vân Chưởng.',
    bonus: { qiRate: 3.5, dharmaAtk: 14, maxVitality: 50 },
    attackProfile: { qiCost: 14, damageMultiplier: 1.45, coreTarget: 'PHAP_TU', isAggressive: true }
  },
  {
    id: 'tech_iron_body',
    name: 'Iron Bone Manual',
    vietnameseName: 'Thiết Cốt Công',
    germanName: 'Eisenknochen-Handbuch',
    category: 'BODY',
    tier: 'MORTAL',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 35,
    description: 'Công pháp tôi thể giúp tăng cường Sinh Lực, Thể Công và Băng Sơn Thiết Quyền.',
    bonus: { maxVitality: 120, physAtk: 18, defense: 12 },
    attackProfile: { qiCost: 16, damageMultiplier: 1.55, coreTarget: 'THE_TU', isAggressive: true }
  },
  {
    id: 'tech_jade_sword',
    name: 'Jade Gale Sword Scripture',
    vietnameseName: 'Thanh Phong Kiếm Quyết',
    germanName: 'Jadewind-Schwertschrift',
    category: 'COMBAT',
    tier: 'EARTH',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 45,
    description: 'Ngự kiếm chi pháp tăng mạnh sát thương chí mạng và Ngự Phong Kiếm Trảm.',
    bonus: { physAtk: 22, dharmaAtk: 12, critRate: 0.04 },
    attackProfile: { qiCost: 22, damageMultiplier: 1.85, coreTarget: 'KHI_TU', isAggressive: true }
  },
  {
    id: 'tech_astral_soul',
    name: 'Astral Spirit Sutra',
    vietnameseName: 'Tinh Thần Dưỡng Hồn Kinh',
    germanName: 'Sternenseelen-Sutra',
    category: 'DIVINE',
    tier: 'EARTH',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 45,
    description: 'Tĩnh tâm quan tưởng, mở rộng Thần Thức và thi triển Tinh Thần Hồn Kích.',
    bonus: { dharmaAtk: 20, dharmaDef: 14, maxVitality: 60 },
    attackProfile: { qiCost: 24, damageMultiplier: 1.85, coreTarget: 'HON_TU', isAggressive: true }
  },
  {
    id: 'tech_vermilion_flame',
    name: 'Vermilion Flame Palm',
    vietnameseName: 'Chu Yếm Phần Thiên Chưởng',
    germanName: 'Zinnoberflammen-Handfläche',
    category: 'MENTAL',
    tier: 'HEAVEN',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 70,
    description: 'Mô phỏng thần uy hỏa thú Sơn Hải Kinh, thiêu đốt đối thủ bằng Chu Yếm Chi Hỏa.',
    bonus: { qiRate: 6, dharmaAtk: 42, critRate: 0.03 },
    attackProfile: { qiCost: 34, damageMultiplier: 2.25, coreTarget: 'PHAP_TU', isAggressive: true }
  },
  {
    id: 'tech_kuafu_giant',
    name: 'Kuafu Sun-Chasing Fist',
    vietnameseName: 'Khoa Phụ Trục Nhật Quyền',
    germanName: 'Kuafu-Sonnenjagd-Faust',
    category: 'BODY',
    tier: 'HEAVEN',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 75,
    description: 'Thể tu tuyệt học chấn nát sơn hà, mỗi quyền mang sức nặng Thái Cổ cự nhân.',
    bonus: { maxVitality: 260, physAtk: 48, defense: 24 },
    attackProfile: { qiCost: 36, damageMultiplier: 2.35, coreTarget: 'THE_TU', isAggressive: true }
  },
  {
    id: 'tech_yinglong_blade',
    name: 'Yinglong Heavenly Cleave',
    vietnameseName: 'Ứng Long Phá Không Kiếm',
    germanName: 'Yinglong-Himmelshieb',
    category: 'COMBAT',
    tier: 'IMMORTAL',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 95,
    description: 'Kiếm pháp Thượng Cổ Thần Thú triệu hồi lôi vân phi kiếm trảm diệt vạn yêu.',
    bonus: { physAtk: 62, dharmaAtk: 34, critRate: 0.06 },
    attackProfile: { qiCost: 48, damageMultiplier: 2.75, coreTarget: 'KHI_TU', isAggressive: true }
  },
  {
    id: 'tech_torch_dragon_gaze',
    name: 'Torch Dragon Abyssal Gaze',
    vietnameseName: 'Chúc Long Minh Nhãn Kinh',
    germanName: 'Fackeldrachen-Blick',
    category: 'DIVINE',
    tier: 'IMMORTAL',
    currentLayer: 1,
    maxLayer: 9,
    costDaoPoints: 95,
    description: 'Mở mắt thành ngày, nhắm mắt thành đêm; thần thức trấn áp trực tiếp nguyên hồn địch.',
    bonus: { dharmaAtk: 58, dharmaDef: 36, maxVitality: 140 },
    attackProfile: { qiCost: 48, damageMultiplier: 2.75, coreTarget: 'HON_TU', isAggressive: true }
  }
];

export function getTechniqueAttackProfile(tech: Technique): {
  qiCost: number;
  damageMultiplier: number;
  coreTarget: 'PHAP_TU' | 'THE_TU' | 'KHI_TU' | 'HON_TU';
  isAggressive: boolean;
} {
  if (tech.attackProfile) {
    return tech.attackProfile;
  }
  const tierCost =
    tech.tier === 'IMMORTAL' ? 46 : tech.tier === 'HEAVEN' ? 34 : tech.tier === 'EARTH' ? 22 : 14;
  const tierMult =
    tech.tier === 'IMMORTAL' ? 2.65 : tech.tier === 'HEAVEN' ? 2.2 : tech.tier === 'EARTH' ? 1.8 : 1.5;
  const coreTarget =
    tech.category === 'BODY'
      ? 'THE_TU'
      : tech.category === 'COMBAT'
      ? 'KHI_TU'
      : tech.category === 'DIVINE'
      ? 'HON_TU'
      : 'PHAP_TU';
  const layerBoost = 1 + Math.max(0, (tech.currentLayer || 1) - 1) * 0.08;
  return {
    qiCost: Math.round(tierCost + Math.max(0, (tech.currentLayer || 1) - 1) * 2),
    damageMultiplier: Number((tierMult * layerBoost).toFixed(2)),
    coreTarget,
    isAggressive: true
  };
}

type MeatTrait = 'VENOMOUS' | 'BERSERK' | 'DIVINE' | 'FROST' | 'FIERY' | 'CORRUPT';

interface CreatureSeed {
  id: string;
  vi: string;
  en: string;
  de: string;
  icon: string;
  color: string;
  rank: number;
  isElite?: boolean;
  isBoss?: boolean;
  isPoisonous?: boolean;
  hasSwordStele?: boolean;
  soulShatterSkill?: boolean;
  meatTrait?: MeatTrait;
}

interface ChapterBlueprint {
  id: string;
  chapterNumber: number;
  volume: SecretRealm['volume'];
  vi: string;
  en: string;
  de: string;
  descVi: string;
  descEn: string;
  descDe: string;
  minRealmRequired: number;
  recommendedPower: number;
  baseHp: number;
  baseAtk: number;
  baseExp: number;
  baseStones: number;
  creatures: CreatureSeed[];
}

function makeDropsForCreature(
  c: CreatureSeed,
  chapter: ChapterBlueprint
): SecretRealm['monsters'][number]['drops'] {
  const rankInfo = getBeastRankInfo(c.rank);
  const quality: InventoryItem['quality'] =
    c.rank >= 10 ? 'LEGENDARY' : c.rank >= 7 ? 'EPIC' : c.rank >= 4 ? 'RARE' : c.rank >= 2 ? 'UNCOMMON' : 'COMMON';

  const poisonChance = c.isPoisonous
    ? 0.65
    : c.meatTrait === 'CORRUPT'
    ? 0.45
    : c.rank >= 7
    ? 0.25
    : 0.08;
  const debuffChance = c.rank >= 5 ? 0.35 : c.isPoisonous ? 0.3 : 0.12;
  const realmDropChance = c.rank >= 6 ? 0.22 : c.rank >= 4 ? 0.12 : 0.04;
  const expGain = Math.round(rankInfo.meatBaseExp * (c.isBoss ? 1.45 : c.isElite ? 1.2 : 1));

  const drops: SecretRealm['monsters'][number]['drops'] = [
    {
      itemId: `meat_${c.id}`,
      name: `${c.en} Essence Meat`,
      vietnameseName: `Thịt ${c.vi}`,
      germanName: `${c.de}-Fleisch`,
      category: 'MEAT',
      quality,
      effect: {
        expCorporia: expGain,
        healHpPercent: Math.min(85, 16 + c.rank * 5),
        restoreQiPercent: Math.min(70, 10 + c.rank * 4),
        beastRank: c.rank,
        poisonChance,
        debuffChance,
        realmDropChance,
        meatTrait: c.meatTrait || (c.isPoisonous ? 'VENOMOUS' : c.rank >= 9 ? 'DIVINE' : 'BERSERK'),
        buffAtkPercent: c.rank >= 3 ? Math.min(45, 8 + c.rank * 3) : 6,
        buffDefPercent: c.rank >= 5 ? Math.min(35, 5 + c.rank * 2) : 4,
        buffTurns: 4 + Math.floor(c.rank / 2)
      },
      description: `Thịt [${rankInfo.vietnameseName}]: Bổ Thể Tu (+${expGain} EXP), có thể chứa độc tố hoặc phản phệ cảnh giới.`,
      englishDescription: `[${rankInfo.name}] Meat: +${expGain} Body EXP & buffs, with toxicity or backlash risk if consumed above realm.`,
      chance: 0.62
    },
    {
      itemId: `soul_orb_${c.id}`,
      name: `${c.en} Soul Orb`,
      vietnameseName: `Hồn Châu ${c.vi}`,
      germanName: `${c.de}-Seelenperle`,
      category: 'SOUL_ORB',
      quality,
      effect: {
        soulOrbValue: Math.round(14 + c.rank * 12),
        expSoul: Math.round(expGain * 0.85)
      },
      description: `Tinh phách ${c.vi} mở rộng Thần Thức và tăng tu vi Hồn Tu.`,
      englishDescription: `Soul essence of ${c.en} expanding Divine Sense and Soul Core EXP.`,
      chance: 0.42
    }
  ];

  // Herbs, Ores, Pills & Technique Manuals per chapter tier
  if (chapter.chapterNumber <= 3) {
    drops.push(
      { itemId: 'herb_spirit_grass', name: 'Spirit Grass', vietnameseName: 'Linh Thảo', germanName: 'Geistergras', category: 'HERB', chance: 0.5 },
      { itemId: 'ore_mystic_iron', name: 'Mystic Iron Ore', vietnameseName: 'Huyền Thiết Tinh Khoáng', germanName: 'Mystisches Eisenerz', category: 'ORE', quality: 'COMMON', effect: { swordOreExp: 180, expSword: 160 }, chance: 0.35 },
      { itemId: 'pill_qi_gathering', name: 'Qi Gathering Pill', vietnameseName: 'Tụ Khí Đan', germanName: 'Qi-Sammelpille', category: 'PILL', quality: 'COMMON', effect: { expMagicka: 260, healHpPercent: 25, restoreQiPercent: 35 }, chance: 0.25 }
    );
  } else if (chapter.chapterNumber <= 8) {
    drops.push(
      { itemId: 'herb_jade_lotus', name: 'Jade Lotus', vietnameseName: 'Bích Ngọc Liên', germanName: 'Jadelotus', category: 'HERB', quality: 'UNCOMMON', chance: 0.45 },
      { itemId: 'ore_star_gold', name: 'Starlight Gold Ore', vietnameseName: 'Tinh Quang Kim Khoáng', germanName: 'Sternengold-Erz', category: 'ORE', quality: 'RARE', effect: { swordOreExp: 520, expSword: 480 }, chance: 0.38 },
      { itemId: 'pill_bone_tempering', name: 'Bone Tempering Pill', vietnameseName: 'Thối Cốt Đan', germanName: 'Knochenhärtungspille', category: 'PILL', quality: 'UNCOMMON', effect: { expCorporia: 420, healHpPercent: 40, restoreQiPercent: 30, curePoison: true }, chance: 0.28 }
    );
  } else {
    drops.push(
      { itemId: 'herb_fire_ginseng', name: 'Fire Ginseng', vietnameseName: 'Xích Hỏa Sâm', germanName: 'Feuerginseng', category: 'HERB', quality: 'RARE', chance: 0.45 },
      { itemId: 'ore_primordial_jade', name: 'Primordial Dao Metal', vietnameseName: 'Hỗn Nguyên Đạo Kim', germanName: 'Ur-Dao-Metall', category: 'ORE', quality: 'EPIC', effect: { swordOreExp: 1400, expSword: 1200 }, chance: 0.38 },
      { itemId: 'pill_purifying_jade', name: 'Jade Antidote Elixir', vietnameseName: 'Thanh Tâm Giải Độc Đan', germanName: 'Jade-Gegengift-Elixier', category: 'PILL', quality: 'RARE', effect: { expMagicka: 850, healHpPercent: 60, restoreQiPercent: 60, curePoison: true }, chance: 0.3 }
    );
  }

  // Collectible Technique Manual drops
  const techIdx = (chapter.chapterNumber - 1) % SHAN_HAI_TECHNIQUES.length;
  const tech = SHAN_HAI_TECHNIQUES[techIdx];
  if (c.isElite || c.isBoss || chapter.chapterNumber <= 4) {
    drops.push({
      itemId: `manual_${tech.id}`,
      name: `Manual: ${tech.name}`,
      vietnameseName: `Bí Tịch: ${tech.vietnameseName}`,
      germanName: `Handbuch: ${tech.germanName || tech.name}`,
      category: 'TECHNIQUE',
      quality: tech.tier === 'IMMORTAL' ? 'LEGENDARY' : tech.tier === 'HEAVEN' ? 'EPIC' : tech.tier === 'EARTH' ? 'RARE' : 'UNCOMMON',
      techniqueTemplate: tech,
      description: tech.description,
      englishDescription: `Learn ${tech.name} for Outer Realm combat.`,
      chance: c.isBoss ? 0.35 : 0.2
    });
  }

  if (chapter.chapterNumber === 1 && c.isBoss) {
    drops.push({
      itemId: 'scroll_recipe_qi_pill',
      name: 'Qi Gathering Pill Recipe',
      vietnameseName: 'Đan Phương: Tụ Khí Đan',
      category: 'RECIPE',
      quality: 'UNCOMMON',
      recipeId: 'recipe_qi_pill',
      description: 'Ghi chép phương pháp luyện Tụ Khí Đan.',
      englishDescription: 'Ancient alchemy scroll teaching how to refine Qi Gathering Pills.',
      chance: 0.35
    });
  } else if (chapter.chapterNumber === 2 && c.isBoss) {
    drops.push({
      itemId: 'scroll_recipe_foundation_pill',
      name: 'Foundation Pill Recipe',
      vietnameseName: 'Đan Phương: Trúc Cơ Đan',
      category: 'RECIPE',
      quality: 'RARE',
      recipeId: 'recipe_foundation_pill',
      description: 'Bí phương luyện chế Trúc Cơ Đan.',
      englishDescription: 'Rare alchemy scroll teaching how to refine Foundation Pills.',
      chance: 0.3
    });
  }

  return drops;
}

function buildChapter(bp: ChapterBlueprint): SecretRealm {
  const extraCreatures = EXTRA_CREATURES_BY_CHAPTER[bp.chapterNumber] || [];
  const allCreatures = [...bp.creatures, ...extraCreatures];
  return {
    id: bp.id,
    chapterNumber: bp.chapterNumber,
    volume: bp.volume,
    name: bp.en,
    vietnameseName: bp.vi,
    germanName: bp.de,
    minRealmRequired: bp.minRealmRequired,
    description: bp.descVi,
    englishDescription: bp.descEn,
    germanDescription: bp.descDe,
    recommendedPower: bp.recommendedPower,
    monsters: allCreatures.map((c, idx) => {
      const rankInfo = getBeastRankInfo(c.rank);
      const eliteBonus = c.isBoss ? 1.55 : c.isElite ? 1.25 : 1;
      const idxVariance = 0.92 + ((idx % 5) * 0.04);
      const hp = Math.max(60, Math.round(bp.baseHp * rankInfo.powerFactor * eliteBonus * idxVariance));
      const atk = Math.max(8, Math.round(bp.baseAtk * rankInfo.powerFactor * eliteBonus * idxVariance));
      const exp = Math.max(80, Math.round(bp.baseExp * rankInfo.powerFactor * eliteBonus));
      const spiritStones = Math.max(25, Math.round(bp.baseStones * rankInfo.powerFactor * eliteBonus));
      return {
        id: `${bp.id}_${c.id}`,
        name: c.en,
        vietnameseName: c.vi,
        germanName: c.de,
        beastRank: c.rank,
        isPoisonous: c.isPoisonous,
        meatTrait: c.meatTrait,
        hp,
        atk,
        exp,
        spiritStones,
        color: c.color || rankInfo.color,
        icon: c.icon,
        isElite: c.isElite,
        isBoss: c.isBoss,
        hasSwordStele: c.hasSwordStele,
        soulShatterSkill: c.soulShatterSkill,
        drops: makeDropsForCreature(c, bp)
      };
    })
  };
}

export const SHAN_HAI_JING_REALMS: SecretRealm[] = [
  // 1. Nam Sơn Kinh
  buildChapter({
    id: 'shj_01_nam_son_kinh',
    chapterNumber: 1,
    volume: 'MOUNTAIN',
    vi: '1. Nam Sơn Kinh',
    en: '1. Southern Mountains Classic',
    de: '1. Klassiker der Südlichen Berge',
    descVi: 'Dãy núi phương Nam linh khí sơ khai, nơi cư trú của Tinh Tinh, Lộc Thục, Cửu Vĩ Hồ và Huyền Quy.',
    descEn: 'Southern mountain ranges inhabited by Xingxing, Lushu, the Nine-Tailed Fox, and Black Tortoise.',
    descDe: 'Südliche Bergketten mit Xingxing, Lushu, dem Neunschwänzigen Fuchs und der Schwarzen Schildkröte.',
    minRealmRequired: 0,
    recommendedPower: 80,
    baseHp: 95,
    baseAtk: 13,
    baseExp: 140,
    baseStones: 45,
    creatures: [
      { id: 'tinh_tinh', vi: 'Tinh Tinh', en: 'Xingxing Ape', de: 'Xingxing-Affe', icon: '🐒', color: '#f59e0b', rank: 1, meatTrait: 'BERSERK' },
      { id: 'loc_thuc', vi: 'Lộc Thục', en: 'Lushu Striped Horse', de: 'Lushu-Pferd', icon: '🦌', color: '#fbbf24', rank: 1, meatTrait: 'DIVINE' },
      { id: 'toan_quy', vi: 'Toàn Quy', en: 'Xuan Turtle', de: 'Wirbelschildkröte', icon: '🐢', color: '#10b981', rank: 1 },
      { id: 'luc_ngu', vi: 'Lục Ngư', en: 'Lu Winged Fish', de: 'Flügelfisch Lu', icon: '🐟', color: '#38bdf8', rank: 1 },
      { id: 'tri_ngu', vi: 'Trĩ Ngư', en: 'Zhi Spirit Fish', de: 'Zhi-Geisterfisch', icon: '🐠', color: '#22d3ee', rank: 1 },
      { id: 'loai_thu', vi: 'Loại Thú', en: 'Lei Fox-Cat', de: 'Lei-Fuchskatze', icon: '🦊', color: '#a78bfa', rank: 1 },
      { id: 'bac_di', vi: 'Bác Dị', en: 'Boyi Goat', de: 'Boyi-Ziege', icon: '🐐', color: '#94a3b8', rank: 1 },
      { id: 'cuu_vi_ho', vi: 'Cửu Vĩ Hồ', en: 'Nine-Tailed Fox', de: 'Neunschwänziger Fuchs', icon: '🦊', color: '#f472b6', rank: 2, isElite: true, hasSwordStele: true, meatTrait: 'DIVINE' },
      { id: 'quan_quan', vi: 'Quán Quán', en: 'Guanguan Bird', de: 'Guanguan-Vogel', icon: '🐦', color: '#34d399', rank: 1 },
      { id: 'chu_dieu', vi: 'Chư Điểu', en: 'Zhu Owl', de: 'Zhu-Eule', icon: '🦉', color: '#fb923c', rank: 1 },
      { id: 'trien_thu', vi: 'Triển Thú', en: 'Zhan Four-Horned Sheep', de: 'Vierhornschaf', icon: '🐏', color: '#cbd5e1', rank: 1 },
      { id: 'hoat_hoai', vi: 'Hoạt Hoài', en: 'Huaihuai Man-Ape', de: 'Huaihuai-Wesen', icon: '🦧', color: '#b45309', rank: 2 },
      { id: 'tri_thu', vi: 'Trệ Thú', en: 'Zhi Tiger-Tail Boar', de: 'Zhi-Eber', icon: '🐗', color: '#d97706', rank: 1 },
      { id: 'co_dieu', vi: 'Cổ Điêu', en: 'Gudiao Horned Eagle', de: 'Gudiao-Hornadler', icon: '🦅', color: '#ef4444', rank: 2, isPoisonous: true, meatTrait: 'VENOMOUS' },
      { id: 'cu_nhu', vi: 'Cù Như', en: 'Qurou Crane', de: 'Qurou-Kranich', icon: '🕊️', color: '#e2e8f0', rank: 1 },
      { id: 'phuong_hoang', vi: 'Phượng Hoàng', en: 'Fenghuang Phoenix', de: 'Fenghuang-Phönix', icon: '🔥', color: '#f97316', rank: 3, isBoss: true, hasSwordStele: true, meatTrait: 'FIERY' },
      { id: 'nguong_dieu', vi: 'Ngưỡng Điểu', en: 'Yong Human-Faced Owl', de: 'Yong-Eule', icon: '🦉', color: '#facc15', rank: 2 },
      { id: 'vien_hau', vi: 'Viên Hầu', en: 'Mountain Gibbon', de: 'Berggibbon', icon: '🐒', color: '#a3e635', rank: 1 },
      { id: 'bach_vien', vi: 'Bạch Viên', en: 'White Spirit Ape', de: 'Weißer Geisteraffe', icon: '🦍', color: '#f8fafc', rank: 2, isElite: true, hasSwordStele: true },
      { id: 'huyen_quy', vi: 'Huyền Quy', en: 'Black Mystery Tortoise', de: 'Schwarze Mystikschildkröte', icon: '🐢', color: '#0ea5e9', rank: 2, isElite: true }
    ]
  }),

  // 2. Tây Sơn Kinh
  buildChapter({
    id: 'shj_02_tay_son_kinh',
    chapterNumber: 2,
    volume: 'MOUNTAIN',
    vi: '2. Tây Sơn Kinh',
    en: '2. Western Mountains Classic',
    de: '2. Klassiker der Westlichen Berge',
    descVi: 'Rặng Côn Lôn và Hoa Sơn phương Tây, tụ hội Tất Phương, Cùng Kỳ, Lục Ngô và Khai Minh Thú.',
    descEn: 'Western Kunlun and Hua peaks harboring Bifang, Qiongqi, Luwu, and the Kaiming Guardian.',
    descDe: 'Westliche Gipfel mit Bifang, Qiongqi, Luwu und der Wächterbestie Kaiming.',
    minRealmRequired: 0,
    recommendedPower: 280,
    baseHp: 210,
    baseAtk: 26,
    baseExp: 360,
    baseStones: 95,
    creatures: [
      { id: 'giam_duong', vi: 'Giám Dương', en: 'Jianyang Wild Sheep', de: 'Jianyang-Wildschaf', icon: '🐑', color: '#cbd5e1', rank: 2 },
      { id: 'phi_di', vi: 'Phì Di', en: 'Feiyi Six-Winged Serpent', de: 'Feiyi-Schlange', icon: '🐍', color: '#ef4444', rank: 3, isPoisonous: true, meatTrait: 'VENOMOUS' },
      { id: 'hao_tri', vi: 'Hào Trệ', en: 'Haozhi Quill Boar', de: 'Stacheleber', icon: '🦔', color: '#b45309', rank: 2 },
      { id: 'hieu_thu', vi: 'Hiêu Thú', en: 'Xiao Four-Winged Ape', de: 'Xiao-Affe', icon: '🐒', color: '#fb923c', rank: 2 },
      { id: 'khe_bien', vi: 'Khê Biên', en: 'Xibian Dog-Beast', de: 'Xibian-Hund', icon: '🐕', color: '#94a3b8', rank: 2 },
      { id: 'loai_nhat', vi: 'Lịch Thú', en: 'Li Spirit Badger', de: 'Li-Dachs', icon: '🦡', color: '#a8a29e', rank: 2 },
      { id: 'so_tu', vi: 'Số Tư', en: 'Shusi Falcon', de: 'Shusi-Falke', icon: '🦅', color: '#60a5fa', rank: 2 },
      { id: 'anh_vu', vi: 'Anh Vũ', en: 'Divine Parrot', de: 'Götterpapagei', icon: '🦜', color: '#22c55e', rank: 2 },
      { id: 'loan_dieu', vi: 'Loan Điểu', en: 'Luan Bird', de: 'Luan-Vogel', icon: '🦚', color: '#f472b6', rank: 3, isElite: true, meatTrait: 'DIVINE' },
      { id: 'phu_he', vi: 'Phù Hệ', en: 'Fuxi Cock-Bird', de: 'Fuxi-Hahn', icon: '🐓', color: '#f59e0b', rank: 2 },
      { id: 'chu_yem', vi: 'Chu Yếm', en: 'Zhuyan Crimson Ape', de: 'Zhuyan-Feueraffe', icon: '🦍', color: '#dc2626', rank: 3, isElite: true, meatTrait: 'FIERY' },
      { id: 'cu_phu', vi: 'Cử Phụ', en: 'Jufu Stone-Thrower Ape', de: 'Jufu-Affe', icon: '🐒', color: '#78716c', rank: 2 },
      { id: 'man_man', vi: 'Man Man', en: 'Manman One-Winged Bird', de: 'Manman-Vogel', icon: '🕊️', color: '#38bdf8', rank: 2 },
      { id: 'tho_lau', vi: 'Thổ Lâu', en: 'Tulou Four-Horned Ram', de: 'Tulou-Widder', icon: '🐏', color: '#ef4444', rank: 3, meatTrait: 'BERSERK' },
      { id: 'kham_nguyen', vi: 'Khâm Nguyên', en: 'Qinyuan Venomous Bee', de: 'Qinyuan-Giftbiene', icon: '🐝', color: '#eab308', rank: 3, isPoisonous: true, meatTrait: 'VENOMOUS' },
      { id: 'giao_thu', vi: 'Giảo Thú', en: 'Jiao Spotted Hound', de: 'Jiao-Hund', icon: '🐕', color: '#facc15', rank: 2 },
      { id: 'thang_ngo', vi: 'Thắng Ngộ', en: 'Shengyu Horned Stag', de: 'Shengyu-Hirsch', icon: '🦌', color: '#34d399', rank: 2 },
      { id: 'tat_phuong', vi: 'Tất Phương', en: 'Bifang Fire Crane', de: 'Bifang-Feuerkranich', icon: '🦩', color: '#f97316', rank: 3, isElite: true, meatTrait: 'FIERY' },
      { id: 'thien_cau', vi: 'Thiên Cẩu', en: 'Tiangou Celestial Hound', de: 'Tiangou-Himmelshund', icon: '🐺', color: '#f8fafc', rank: 3, hasSwordStele: true },
      { id: 'hoan_thu', vi: 'Hoan Thú', en: 'Huan One-Eyed Wildcat', de: 'Huan-Wildkatze', icon: '🐈', color: '#a78bfa', rank: 2 },
      { id: 'bac_thu', vi: 'Bác Thú', en: 'Bo Horned Charger', de: 'Bo-Kampfross', icon: '🐎', color: '#f43f5e', rank: 3, hasSwordStele: true },
      { id: 'cung_ky', vi: 'Cùng Kỳ', en: 'Qiongqi Winged Tiger', de: 'Qiongqi-Flügeltiger', icon: '🐯', color: '#e11d48', rank: 4, isBoss: true, soulShatterSkill: true, meatTrait: 'CORRUPT' },
      { id: 'thuc_ho', vi: 'Thục Hồ', en: 'Shuhu Winged Steed', de: 'Shuhu-Pferd', icon: '🦄', color: '#38bdf8', rank: 3 },
      { id: 'luc_ngo', vi: 'Lục Ngô', en: 'Luwu Kunlun Tiger-Deity', de: 'Luwu-Wächter', icon: '🐅', color: '#f59e0b', rank: 4, isBoss: true, hasSwordStele: true },
      { id: 'anh_chieu', vi: 'Anh Chiêu', en: 'Yingzhao Winged Centaur', de: 'Yingzhao-Wächter', icon: '🦁', color: '#fbbf24', rank: 4, isElite: true },
      { id: 'khai_minh_thu', vi: 'Khai Minh Thú', en: 'Kaiming Nine-Headed Beast', de: 'Kaiming-Neunkopf', icon: '🦁', color: '#f97316', rank: 4, isBoss: true, soulShatterSkill: true },
      // Aquatic Section V - Western Mountains
      { id: 'van_dieu_ngu', vi: 'Văn Dao Ngư', en: 'Wenyao Flying Fish', de: 'Wenyao-Flugfisch', icon: '🐠', color: '#06b6d4', rank: 2 },
      { id: 'nhiem_di_ngu', vi: 'Nhiễm Di Ngư', en: 'Ranyi Six-Footed Fish', de: 'Ranyi-Sechsfußfisch', icon: '🐟', color: '#14b8a6', rank: 2 },
      { id: 'tao_ngu', vi: 'Táo Ngư', en: 'Sao Armored Fish', de: 'Sao-Panzerfisch', icon: '🐡', color: '#64748b', rank: 2 }
    ]
  }),

  // 3. Bắc Sơn Kinh
  buildChapter({
    id: 'shj_03_bac_son_kinh',
    chapterNumber: 3,
    volume: 'MOUNTAIN',
    vi: '3. Bắc Sơn Kinh',
    en: '3. Northern Mountains Classic',
    de: '3. Klassiker der Nördlichen Berge',
    descVi: 'Vùng băng tuyết phương Bắc, xuất hiện Thao Thiết (Bào Hiêu), Áp Dũ, Tinh Vệ, Thiên Mã và Khoa Phụ.',
    descEn: 'Frozen northern peaks where Taotie, Yayu, Jingwei, Sky Steed, and Kuafu roam.',
    descDe: 'Eisige Nordgipfel mit Taotie, Yayu, Jingwei, Himmelspferd und dem Riesen Kuafu.',
    minRealmRequired: 1,
    recommendedPower: 750,
    baseHp: 520,
    baseAtk: 56,
    baseExp: 920,
    baseStones: 220,
    creatures: [
      { id: 'nhi_thu', vi: 'Nhĩ Thử', en: 'Ershu Flying Squirrel', de: 'Ershu-Gleithörnchen', icon: '🐿️', color: '#94a3b8', rank: 2 },
      { id: 'manh_cuc', vi: 'Mạnh Cực', en: 'Mengji Snow Leopard', de: 'Mengji-Schneeleopard', icon: '🐆', color: '#e2e8f0', rank: 3, meatTrait: 'FROST' },
      { id: 'chu_kien', vi: 'Chư Kiền', en: 'Zhujian Leopard-Ox', de: 'Zhujian-Leopard', icon: '🐆', color: '#f59e0b', rank: 3 },
      { id: 'ap_du', vi: 'Áp Dũ', en: 'Yayu Dragon-Headed Beast', de: 'Yayu-Drachenbestie', icon: '🐉', color: '#a855f7', rank: 4, isElite: true, soulShatterSkill: true },
      { id: 'chu_hoai', vi: 'Chư Hoài', en: 'Zhuhuai Four-Horned Ox', de: 'Zhuhuai-Ochse', icon: '🐂', color: '#b45309', rank: 3 },
      { id: 'bao_hieu', vi: 'Bào Hiêu (Thao Thiết)', en: 'Taotie Glutton Fiend', de: 'Taotie-Vielfraß', icon: '👹', color: '#ef4444', rank: 5, isBoss: true, soulShatterSkill: true, meatTrait: 'CORRUPT' },
      { id: 'thien_ma', vi: 'Thiên Mã', en: 'Tianma Winged Horse', de: 'Tianma-Himmelspferd', icon: '🦄', color: '#38bdf8', rank: 4, isElite: true, hasSwordStele: true },
      { id: 'toan_du', vi: 'Toan Dữ', en: 'Suanyu Six-Winged Bird', de: 'Suanyu-Vogel', icon: '🦅', color: '#fbbf24', rank: 3 },
      { id: 'tinh_ve', vi: 'Tinh Vệ', en: 'Jingwei Sea-Filling Bird', de: 'Jingwei-Vogel', icon: '🐦', color: '#38bdf8', rank: 4, isElite: true, meatTrait: 'DIVINE' },
      { id: 'truong_xa', vi: 'Trường Xà', en: 'Changshe Giant Serpent', de: 'Riesenschlange', icon: '🐍', color: '#22c55e', rank: 3, isPoisonous: true, meatTrait: 'VENOMOUS' },
      { id: 'khoa_phu', vi: 'Khoa Phụ', en: 'Kuafu Sun-Chasing Giant', de: 'Kuafu der Riese', icon: '🗿', color: '#f97316', rank: 5, isBoss: true, hasSwordStele: true, meatTrait: 'BERSERK' },
      // Aquatic Section V - Northern Mountains
      { id: 'ha_la_ngu', vi: 'Hà La Ngư', en: 'Heluo Ten-Bodied Fish', de: 'Heluo-Zehnleibfisch', icon: '🐟', color: '#0ea5e9', rank: 3 },
      { id: 'tap_tap_ngu', vi: 'Tập Tập Ngư', en: 'Xixi Magpie-Wing Fish', de: 'Xixi-Flügelfisch', icon: '🐠', color: '#14b8a6', rank: 3 }
    ]
  }),

  // 4. Đông Sơn Kinh
  buildChapter({
    id: 'shj_04_dong_son_kinh',
    chapterNumber: 4,
    volume: 'MOUNTAIN',
    vi: '4. Đông Sơn Kinh',
    en: '4. Eastern Mountains Classic',
    de: '4. Klassiker der Östlichen Berge',
    descVi: 'Biển Đông sấm sét, nơi trú ngụ của Đương Khang, Phỉ, Hợp Dũ và Thần Thú Quỳ Ngưu một chân.',
    descEn: 'Thunderous eastern shores guarded by Dangkang, Fei the Plague Beast, and the One-Legged Kui Ox.',
    descDe: 'Donnernde Ostküsten mit Dangkang, dem Seuchenwesen Fei und dem Einbeinigen Kui-Stier.',
    minRealmRequired: 1,
    recommendedPower: 1800,
    baseHp: 1150,
    baseAtk: 118,
    baseExp: 2200,
    baseStones: 480,
    creatures: [
      { id: 'tung_tung', vi: 'Tòng Tòng', en: 'Congcong Six-Legged Hound', de: 'Congcong-Hund', icon: '🐕', color: '#f59e0b', rank: 3 },
      { id: 'cuu_du', vi: 'Cừu Dư', en: 'Qiuyu Bird-Headed Snake', de: 'Qiuyu-Schlange', icon: '🐍', color: '#84cc16', rank: 3, isPoisonous: true },
      { id: 'chu_nhu', vi: 'Chu Nhụ', en: 'Zhuru Fox-Fish Beast', de: 'Zhuru-Bestie', icon: '🦊', color: '#ef4444', rank: 3 },
      { id: 'long_diep', vi: 'Long Điệp', en: 'Longzhi Nine-Tailed Wolf', de: 'Longzhi-Wolf', icon: '🐺', color: '#a78bfa', rank: 4, isElite: true },
      { id: 'duong_khang', vi: 'Đương Khang', en: 'Dangkang Harvest Boar', de: 'Dangkang-Ernteeber', icon: '🐗', color: '#10b981', rank: 4, isElite: true, meatTrait: 'DIVINE' },
      { id: 'hop_du', vi: 'Hợp Dũ', en: 'Heyu Human-Faced Swine', de: 'Heyu-Eber', icon: '🐗', color: '#fb7185', rank: 4 },
      { id: 'phi_thu', vi: 'Phỉ Thú (Tai Thú)', en: 'Fei One-Eyed Plague Ox', de: 'Fei-Seuchenstier', icon: '🐂', color: '#8b5cf6', rank: 5, isBoss: true, isPoisonous: true, soulShatterSkill: true, meatTrait: 'CORRUPT' },
      { id: 'quy_nguu', vi: 'Quỳ Ngưu', en: 'Kui One-Legged Thunder Ox', de: 'Kui-Donnerstier', icon: '⚡', color: '#38bdf8', rank: 5, isBoss: true, hasSwordStele: true, meatTrait: 'DIVINE' },
      // Aquatic Section V - Eastern Mountains
      { id: 'cham_ngu', vi: 'Châm Ngư', en: 'Zhen Needle-Beaked Fish', de: 'Zhen-Nadelfisch', icon: '🐟', color: '#22d3ee', rank: 3 },
      { id: 'chu_miet_ngu', vi: 'Châu Miết Ngư', en: 'Zhubie Pearl Turtle-Fish', de: 'Zhubie-Perlfisch', icon: '🐢', color: '#f472b6', rank: 4 }
    ]
  }),

  // 5. Trung Sơn Kinh
  buildChapter({
    id: 'shj_05_trung_son_kinh',
    chapterNumber: 5,
    volume: 'MOUNTAIN',
    vi: '5. Trung Sơn Kinh',
    en: '5. Central Mountains Classic',
    de: '5. Klassiker der Zentralen Berge',
    descVi: 'Trung Nguyên cổ địa linh mạch trùng điệp với Phỉ Phỉ, Phu Chư, Mã Phúc, Trậm Điểu và Giao Long.',
    descEn: 'Ancient Central Plains rich in spirit veins, home to Feifei, Fuzhu, Mafu, and Poison Zhen Birds.',
    descDe: 'Uralte Zentralebene voller Geistadern mit Feifei, Fuzhu, Mafu und dem Giftvogel Zhen.',
    minRealmRequired: 2,
    recommendedPower: 4200,
    baseHp: 2600,
    baseAtk: 240,
    baseExp: 5400,
    baseStones: 950,
    creatures: [
      { id: 'phi_phi', vi: 'Phỉ Phỉ', en: 'Feifei Worry-Banishing Lynx', de: 'Feifei-Luchs', icon: '🐈', color: '#f472b6', rank: 4, meatTrait: 'DIVINE' },
      { id: 'ma_phuc', vi: 'Mã Phúc', en: 'Mafu Tiger-Bodied Man-Eater', de: 'Mafu-Menschfresser', icon: '🐅', color: '#ef4444', rank: 4, isElite: true, meatTrait: 'BERSERK' },
      { id: 'phu_chu', vi: 'Phu Chư', en: 'Fuzhu Four-Horned White Deer', de: 'Fuzhu-Weißhirsch', icon: '🦌', color: '#38bdf8', rank: 5, isElite: true, hasSwordStele: true, meatTrait: 'DIVINE' },
      { id: 'te_cu', vi: 'Tê Cừ', en: 'Xiqu Black Ox', de: 'Xiqu-Rind', icon: '🐃', color: '#475569', rank: 4 },
      { id: 'son_cao', vi: 'Sơn Cao', en: 'Shangao Scarlet-Fur Swine', de: 'Shangao-Wildschwein', icon: '🐗', color: '#dc2626', rank: 4 },
      { id: 'tram_dieu', vi: 'Trậm Điểu', en: 'Zhen Venomous Falcon', de: 'Zhen-Giftfalke', icon: '🦅', color: '#a855f7', rank: 5, isBoss: true, isPoisonous: true, meatTrait: 'VENOMOUS' },
      { id: 'ung_hoa', vi: 'Ung Hòa', en: 'Yonghe Yellow Apeman', de: 'Yonghe-Ape', icon: '🦧', color: '#eab308', rank: 4 },
      { id: 'thanh_canh', vi: 'Thanh Canh', en: 'Qinggeng Plague-Repelling Magpie', de: 'Qinggeng-Elster', icon: '🐦', color: '#22c55e', rank: 4 },
      { id: 'luong_cu', vi: 'Lương Cừ', en: 'Liangqu Cat-Headed Hound', de: 'Liangqu-Katze', icon: '🐱', color: '#fb923c', rank: 4 },
      // Aquatic Section V - Central Mountains
      { id: 'giao_ngu', vi: 'Giao Ngư', en: 'Jiao Shark-Dragon Fish', de: 'Jiao-Haifisch', icon: '🦈', color: '#0284c7', rank: 5, isBoss: true, hasSwordStele: true },
      { id: 'van_ngu', vi: 'Văn Ngư', en: 'Wen Spirit Carp', de: 'Wen-Geisterkarpfen', icon: '🐟', color: '#f59e0b', rank: 4 }
    ]
  }),

  // 6. Hải Ngoại Nam Kinh
  buildChapter({
    id: 'shj_06_hai_ngoai_nam',
    chapterNumber: 6,
    volume: 'OVERSEAS',
    vi: '6. Hải Ngoại Nam Kinh',
    en: '6. Overseas South Classic',
    de: '6. Klassiker des Südlichen Überseereichs',
    descVi: 'Vùng biển cực Nam thần bí của Vũ Dân, Bất Tử Dân, Tam Thủ Quốc và Hỏa Thần Chúc Dung.',
    descEn: 'Southern seas of the Winged Folk, Deathless Clan, Three-Headed Tribe, and Fire God Zhurong.',
    descDe: 'Südliche Meere des Geflügelten Volkes, der Unsterblichen und des Feuergottes Zhurong.',
    minRealmRequired: 2,
    recommendedPower: 9500,
    baseHp: 5600,
    baseAtk: 480,
    baseExp: 13000,
    baseStones: 1850,
    creatures: [
      { id: 'vu_dan', vi: 'Vũ Dân', en: 'Winged Folk', de: 'Geflügeltes Volk', icon: '🪽', color: '#38bdf8', rank: 5 },
      { id: 'hoan_dau', vi: 'Hoan Đầu', en: 'Huantou Bird-Beaked Clan', de: 'Huantou-Wesen', icon: '🦜', color: '#fbbf24', rank: 5 },
      { id: 'yem_hoa_dan', vi: 'Yếm Hỏa Dân', en: 'Fire-Breathing Folk', de: 'Feueratmendes Volk', icon: '🔥', color: '#f97316', rank: 5, meatTrait: 'FIERY' },
      { id: 'quan_hung_dan', vi: 'Quán Hung Dân', en: 'Pierced-Chest Folk', de: 'Durchbohrtes Volk', icon: '🛡️', color: '#94a3b8', rank: 5 },
      { id: 'bat_tu_dan', vi: 'Bất Tử Dân', en: 'Deathless Folk', de: 'Unsterbliches Volk', icon: '✨', color: '#34d399', rank: 6, isElite: true, meatTrait: 'DIVINE' },
      { id: 'tam_thu_dan', vi: 'Tam Thủ Dân', en: 'Three-Headed Folk', de: 'Dreiköpfiges Volk', icon: '🔱', color: '#a855f7', rank: 6, isElite: true },
      { id: 'chuc_dung', vi: 'Chúc Dung', en: 'Zhurong Sovereign of Fire', de: 'Zhurong Gott des Feuers', icon: '🔥', color: '#ef4444', rank: 6, isBoss: true, hasSwordStele: true, soulShatterSkill: true, meatTrait: 'FIERY' }
    ]
  }),

  // 7. Hải Ngoại Tây Kinh
  buildChapter({
    id: 'shj_07_hai_ngoai_tay',
    chapterNumber: 7,
    volume: 'OVERSEAS',
    vi: '7. Hải Ngoại Tây Kinh',
    en: '7. Overseas West Classic',
    de: '7. Klassiker des Westlichen Überseereichs',
    descVi: 'Vùng đất dị nhân phương Tây với Nhất Tí Dân, Kỳ Hoành Dân, Hiên Viên Dân và Chiến Thần Hình Thiên.',
    descEn: 'Western overseas realms of the One-Armed Folk, Flying-Chariot Clan, and Headless Titan Xingtian.',
    descDe: 'Westliche Übersee-Lande mit den Einarmigen, Streitwagenbauern und dem kopflosen Krieger Xingtian.',
    minRealmRequired: 3,
    recommendedPower: 20000,
    baseHp: 11500,
    baseAtk: 920,
    baseExp: 31000,
    baseStones: 3600,
    creatures: [
      { id: 'nhat_ti_dan', vi: 'Nhất Tí Dân', en: 'One-Armed Folk', de: 'Einarmiges Volk', icon: '💪', color: '#f59e0b', rank: 5 },
      { id: 'ky_hoanh_dan', vi: 'Kỳ Hoành Dân', en: 'Qigong Chariot Clan', de: 'Qigong-Wagenbauer', icon: '🪁', color: '#38bdf8', rank: 6 },
      { id: 'hien_vien_dan', vi: 'Hiên Viên Dân', en: 'Xuanyuan Tortoise Folk', de: 'Xuanyuan-Volk', icon: '🐉', color: '#fbbf24', rank: 6, isElite: true },
      { id: 'bach_dan', vi: 'Bạch Dân (Thừa Hoàng)', en: 'White Folk & Chenghuang', de: 'Weißes Volk & Chenghuang', icon: '🦊', color: '#f8fafc', rank: 6, isElite: true, meatTrait: 'DIVINE' },
      { id: 'ha_hau_khai', vi: 'Hạ Hậu Khải', en: 'Xiahou Qi Dragon-Rider', de: 'Xiahou Qi Drachenreiter', icon: '🐲', color: '#10b981', rank: 7, isElite: true, hasSwordStele: true },
      { id: 'hinh_thien', vi: 'Hình Thiên', en: 'Xingtian the Headless Titan', de: 'Xingtian der Kopflose', icon: '🪓', color: '#ef4444', rank: 7, isBoss: true, hasSwordStele: true, soulShatterSkill: true, meatTrait: 'BERSERK' }
    ]
  }),

  // 8. Hải Ngoại Bắc Kinh
  buildChapter({
    id: 'shj_08_hai_ngoai_bac',
    chapterNumber: 8,
    volume: 'OVERSEAS',
    vi: '8. Hải Ngoại Bắc Kinh',
    en: '8. Overseas North Classic',
    de: '8. Klassiker des Nördlichen Überseereichs',
    descVi: 'Cực Bắc u minh, nơi Chúc Âm mở mắt làm ngày, Cộng Công húc gãy Bất Chu Sơn và Tương Liễu chín đầu phun độc.',
    descEn: 'Abyssal north of Zhuyin, Gonggong the Water Titan, Nine-Headed Xiangliu, and Sea God Yuqiang.',
    descDe: 'Eisiger Norden mit Zhuyin, Wassergott Gonggong, dem neunköpfigen Xiangliu und Meeresgott Yuqiang.',
    minRealmRequired: 3,
    recommendedPower: 42000,
    baseHp: 23000,
    baseAtk: 1750,
    baseExp: 72000,
    baseStones: 7000,
    creatures: [
      { id: 'nhat_muc_dan', vi: 'Nhất Mục Dân', en: 'Cyclops Clan', de: 'Zyklopen-Volk', icon: '👁️', color: '#a78bfa', rank: 6 },
      { id: 'nhiep_nhi_dan', vi: 'Nhiếp Nhĩ Dân', en: 'Long-Eared Tiger-Tamers', de: 'Langohr-Tigerbändiger', icon: '🐯', color: '#fbbf24', rank: 6 },
      { id: 'chuc_am', vi: 'Chúc Âm', en: 'Zhuyin Candle Dragon', de: 'Zhuyin Lichtdrache', icon: '🐉', color: '#f97316', rank: 7, isBoss: true, soulShatterSkill: true, meatTrait: 'FIERY' },
      { id: 'cong_cong', vi: 'Cộng Công', en: 'Gonggong Water Titan', de: 'Gonggong Wassertitan', icon: '🌊', color: '#0284c7', rank: 7, isBoss: true, hasSwordStele: true },
      { id: 'tuong_lieu', vi: 'Tương Liễu', en: 'Xiangliu Nine-Headed Serpent', de: 'Xiangliu Neunkopfschlange', icon: '🐍', color: '#22c55e', rank: 8, isBoss: true, isPoisonous: true, soulShatterSkill: true, meatTrait: 'VENOMOUS' },
      { id: 'ngu_cuong', vi: 'Ngu Cường', en: 'Yuqiang Northern Wind God', de: 'Yuqiang Nordwindgott', icon: '🌪️', color: '#38bdf8', rank: 7, isElite: true }
    ]
  }),

  // 9. Hải Ngoại Đông Kinh
  buildChapter({
    id: 'shj_09_hai_ngoai_dong',
    chapterNumber: 9,
    volume: 'OVERSEAS',
    vi: '9. Hải Ngoại Đông Kinh',
    en: '9. Overseas East Classic',
    de: '9. Klassiker des Östlichen Überseereichs',
    descVi: 'Đông Hải nhật xuất với Đại Nhân Quốc, Quân Tử Quốc, Thanh Khâu Hồ, Thủy Thần Thiên Ngô và Mộc Thần Câu Mang.',
    descEn: 'Eastern sunrise realms of Giants, Thanh Khau Nine-Tailed Foxes, Eight-Headed Tianwu, and Jumang.',
    descDe: 'Östliche Meere der Riesen, Thanh Khau Füchse, des achtköpfigen Tianwu und des Frühlingsgottes Jumang.',
    minRealmRequired: 4,
    recommendedPower: 85000,
    baseHp: 46000,
    baseAtk: 3200,
    baseExp: 170000,
    baseStones: 13500,
    creatures: [
      { id: 'dai_nhan', vi: 'Đại Nhân', en: 'Giant Folk of the East', de: 'Riesenvolk des Ostens', icon: '🗿', color: '#fbbf24', rank: 7 },
      { id: 'thanh_khau_ho', vi: 'Thanh Khâu Cửu Vĩ Hồ', en: 'Qingqiu Nine-Tailed Fox', de: 'Qingqiu Neunschwanzfuchs', icon: '🦊', color: '#f472b6', rank: 7, isElite: true, meatTrait: 'DIVINE' },
      { id: 'vu_su_thiep', vi: 'Vũ Sư Thiếp', en: 'Rain Master Serpent-Tamer', de: 'Regenmeisterin', icon: '🐍', color: '#38bdf8', rank: 7, isPoisonous: true },
      { id: 'thien_ngo', vi: 'Thiên Ngô', en: 'Tianwu Eight-Headed Water God', de: 'Tianwu Achtkopf-Wassergott', icon: '🌊', color: '#06b6d4', rank: 8, isBoss: true, soulShatterSkill: true },
      { id: 'cau_mang', vi: 'Câu Mang', en: 'Jumang Sovereign of Spring', de: 'Jumang Gott des Frühlings', icon: '🌿', color: '#10b981', rank: 8, isBoss: true, hasSwordStele: true, meatTrait: 'DIVINE' }
    ]
  }),

  // 10. Hải Nội Nam Kinh
  buildChapter({
    id: 'shj_10_hai_noi_nam',
    chapterNumber: 10,
    volume: 'WITHIN_SEAS',
    vi: '10. Hải Nội Nam Kinh',
    en: '10. Within the Seas South Classic',
    de: '10. Klassiker des Südlichen Binnenmeeres',
    descVi: 'Lĩnh Nam cổ địa Thương Ngô, Trường Sa, Giao Chỉ với chiến linh Đế Thuấn, Ba Xà nuốt voi và Băng Di.',
    descEn: 'Southern interior lands of Cangwu and Jiaozhi guarded by Bashe Serpent, Bingyi, and Emperor Shun echoes.',
    descDe: 'Südliches Binnenmeer mit der Riesenschlange Bashe, Flussgott Bingyi und Kaiser-Shun-Geistern.',
    minRealmRequired: 4,
    recommendedPower: 165000,
    baseHp: 88000,
    baseAtk: 5900,
    baseExp: 400000,
    baseStones: 26000,
    creatures: [
      { id: 'thuong_ngo_dan', vi: 'Thương Ngô Chi Dân', en: 'Cangwu Spirit Tribe', de: 'Cangwu-Geisterstamm', icon: '🛡️', color: '#34d399', rank: 7 },
      { id: 'truong_sa_dan', vi: 'Trường Sa Chi Dân', en: 'Changsha Riverfolk', de: 'Changsha-Flussvolk', icon: '⛵', color: '#38bdf8', rank: 7 },
      { id: 'giao_chi_dan', vi: 'Giao Chỉ Chi Dân', en: 'Jiaozhi Ancient Wardens', de: 'Jiaozhi-Wächter', icon: '⚔️', color: '#f59e0b', rank: 8, hasSwordStele: true },
      { id: 'ba_xa', vi: 'Ba Xà', en: 'Bashe Elephant-Swallowing Serpent', de: 'Bashe-Riesenschlange', icon: '🐍', color: '#22c55e', rank: 8, isBoss: true, isPoisonous: true, meatTrait: 'VENOMOUS' },
      { id: 'bang_di', vi: 'Băng Di', en: 'Bingyi River Sovereign', de: 'Bingyi Flussgott', icon: '❄️', color: '#60a5fa', rank: 8, isElite: true, meatTrait: 'FROST' },
      { id: 'de_thuan_linh', vi: 'Đế Thuấn Thánh Linh', en: 'Emperor Shun Remnant Spirit', de: 'Kaiser-Shun-Geist', icon: '👑', color: '#fbbf24', rank: 9, isBoss: true, soulShatterSkill: true, meatTrait: 'DIVINE' }
    ]
  }),

  // 11. Hải Nội Tây Kinh
  buildChapter({
    id: 'shj_11_hai_noi_tay',
    chapterNumber: 11,
    volume: 'WITHIN_SEAS',
    vi: '11. Hải Nội Tây Kinh',
    en: '11. Within the Seas West Classic',
    de: '11. Klassiker des Westlichen Binnenmeeres',
    descVi: 'Côn Lôn Đế Đô chi hạ, nơi Nhị Phụ, Áp Dũ, Lục Ngô, Anh Chiêu và Khai Minh Thú trấn giữ Thiên Môn.',
    descEn: 'Kunlun Celestial Gate guarded by Erfu, Yayu, Luwu, Yingzhao, Tulou, Qinyuan, and Kaiming.',
    descDe: 'Himmelstor von Kunlun mit Erfu, Yayu, Luwu, Yingzhao, Tulou und dem Kaiming-Wächter.',
    minRealmRequired: 5,
    recommendedPower: 310000,
    baseHp: 165000,
    baseAtk: 10500,
    baseExp: 920000,
    baseStones: 48000,
    creatures: [
      { id: 'nhi_phu', vi: 'Nhị Phụ', en: 'Erfu Serpent-Bodied Deity', de: 'Erfu Schlangengottheit', icon: '🐍', color: '#a855f7', rank: 8, isPoisonous: true },
      { id: 'ap_du_tay', vi: 'Áp Dũ Côn Lôn', en: 'Kunlun Yayu Fiend', de: 'Kunlun-Yayu', icon: '👹', color: '#ef4444', rank: 8, isElite: true, soulShatterSkill: true },
      { id: 'tho_lau_tay', vi: 'Thổ Lâu Hộ Pháp', en: 'Guardian Tulou', de: 'Wächter-Tulou', icon: '🐏', color: '#f97316', rank: 8 },
      { id: 'kham_nguyen_tay', vi: 'Khâm Nguyên Độc Phong', en: 'Giant Qinyuan Wasp', de: 'Riesen-Qinyuan-Wespe', icon: '🐝', color: '#eab308', rank: 8, isPoisonous: true },
      { id: 'khai_minh_de_mon', vi: 'Khai Minh Đế Môn Thú', en: 'Celestial Gate Kaiming', de: 'Himmelstor-Kaiming', icon: '🦁', color: '#fbbf24', rank: 9, isBoss: true, hasSwordStele: true, soulShatterSkill: true }
    ]
  }),

  // 12. Hải Nội Bắc Kinh
  buildChapter({
    id: 'shj_12_hai_noi_bac',
    chapterNumber: 12,
    volume: 'WITHIN_SEAS',
    vi: '12. Hải Nội Bắc Kinh',
    en: '12. Within the Seas North Classic',
    de: '12. Klassiker des Nördlichen Binnenmeeres',
    descVi: 'Quỷ Quốc âm u và Bắc Minh hải vực, nơi Đằng Xà, Long Ngư, Nhân Diện Xà, Hỗn Độn và Đạo Ngột ẩn nấp.',
    descEn: 'Shadow realms of Ghost Kingdom, Flying Serpent Tengshe, Dragon-Fish, Hundun Chaos, and Taowu.',
    descDe: 'Schattenreich mit der Flugschlange Tengshe, dem Drachenfisch, Hundun-Chaoswesen und Taowu.',
    minRealmRequired: 5,
    recommendedPower: 580000,
    baseHp: 310000,
    baseAtk: 18500,
    baseExp: 2100000,
    baseStones: 88000,
    creatures: [
      { id: 'khuyen_phong', vi: 'Khuyển Phong Thần Khuyển', en: 'Quanfeng Sacred Hound', de: 'Quanfeng-Hund', icon: '🐕', color: '#fbbf24', rank: 8 },
      { id: 'quy_quoc_ma', vi: 'Quỷ Quốc U Linh', en: 'Ghost Kingdom Wraith', de: 'Geisterreich-Gespenst', icon: '👻', color: '#a855f7', rank: 8, soulShatterSkill: true },
      { id: 'long_ngu_bac', vi: 'Long Ngư', en: 'Dragon-Fish of Lingshou', de: 'Drachenfisch', icon: '🐲', color: '#38bdf8', rank: 9, isElite: true },
      { id: 'nhan_dien_xa', vi: 'Nhân Diện Xà', en: 'Human-Faced Serpent', de: 'Menschengesichtsschlange', icon: '🐍', color: '#22c55e', rank: 8, isPoisonous: true },
      { id: 'dang_xa', vi: 'Đằng Xà', en: 'Tengshe Cloud Serpent', de: 'Tengshe-Wolkenschlange', icon: '🐉', color: '#06b6d4', rank: 9, isElite: true, hasSwordStele: true },
      { id: 'hon_don', vi: 'Hỗn Độn', en: 'Hundun Primordial Chaos', de: 'Hundun Urchaos-Bestie', icon: '🌀', color: '#f43f5e', rank: 10, isBoss: true, soulShatterSkill: true, meatTrait: 'CORRUPT' },
      { id: 'dao_ngot', vi: 'Đào Ngột', en: 'Taowu Untameable Fiend', de: 'Taowu-Schreckensbestie', icon: '👹', color: '#ef4444', rank: 10, isBoss: true, meatTrait: 'BERSERK' }
    ]
  }),

  // 13. Hải Nội Đông Kinh
  buildChapter({
    id: 'shj_13_hai_noi_dong',
    chapterNumber: 13,
    volume: 'WITHIN_SEAS',
    vi: '13. Hải Nội Đông Kinh',
    en: '13. Within the Seas East Classic',
    de: '13. Klassiker des Östlichen Binnenmeeres',
    descVi: 'Lôi Trạch lôi đình cổ vực, nơi Ngư Phụ, Lôi Thần, Giao Long và Lăng Ngư ngự trị sóng dữ.',
    descEn: 'Thunder Marsh and Eastern Inland Seas ruled by Thunder God Leishen, Jiaolong, and Lingyu.',
    descDe: 'Donnersumpf mit Donnergott Leishen, Jiaolong-Seedrachen und der Meerjungfrau Lingyu.',
    minRealmRequired: 6,
    recommendedPower: 1050000,
    baseHp: 580000,
    baseAtk: 33000,
    baseExp: 4800000,
    baseStones: 165000,
    creatures: [
      { id: 'ngu_phu', vi: 'Ngư Phụ', en: 'Yufu Fish-Spirit Maiden', de: 'Yufu-Fischgeist', icon: '🧜‍♀️', color: '#38bdf8', rank: 9 },
      { id: 'giao_long', vi: 'Giao Long', en: 'Jiaolong Flood Dragon', de: 'Jiaolong-Flutdrache', icon: '🐉', color: '#0ea5e9', rank: 9, isElite: true, hasSwordStele: true },
      { id: 'lang_ngu', vi: 'Lăng Ngư', en: 'Lingyu Human-Faced Fish', de: 'Lingyu-Fischmensch', icon: '🧜', color: '#22d3ee', rank: 9 },
      { id: 'loi_than', vi: 'Lôi Thần', en: 'Leishen Thunder Dragon Deity', de: 'Leishen Donnergottheit', icon: '⚡', color: '#facc15', rank: 10, isBoss: true, hasSwordStele: true, soulShatterSkill: true, meatTrait: 'DIVINE' }
    ]
  }),

  // 14. Đại Hoang Đông Kinh
  buildChapter({
    id: 'shj_14_dai_hoang_dong',
    chapterNumber: 14,
    volume: 'WILDERNESS',
    vi: '14. Đại Hoang Đông Kinh',
    en: '14. Great Wilderness East Classic',
    de: '14. Klassiker der Östlichen Großen Wildnis',
    descVi: 'Đại Hoang phương Đông tận cùng hồng hoang: Thiếu Hạo, Hy Hòa, Đế Tuấn, Xa Tỉ Thi, Ứng Long và Xi Vưu.',
    descEn: 'Primordial Eastern Wilderness of Xihe, Di Jun, Winged Dragon Yinglong, and War God Chiyou.',
    descDe: 'Östliche Urwildnis mit Sonnengöttin Xihe, Himmelsdrache Yinglong und Kriegsgott Chiyou.',
    minRealmRequired: 6,
    recommendedPower: 1900000,
    baseHp: 1100000,
    baseAtk: 58000,
    baseExp: 11000000,
    baseStones: 310000,
    creatures: [
      { id: 'thieu_hao', vi: 'Thiếu Hạo', en: 'Shaohao White Emperor', de: 'Shaohao Weißer Kaiser', icon: '🦅', color: '#f8fafc', rank: 10, hasSwordStele: true },
      { id: 'hy_hoa', vi: 'Hy Hòa', en: 'Xihe Mother of Ten Suns', de: 'Xihe Sonnenmutter', icon: '☀️', color: '#f59e0b', rank: 10, isElite: true, meatTrait: 'FIERY' },
      { id: 'xa_ti_thi', vi: 'Xa Tỉ Thi', en: 'Shebishi Dog-Eared Deity', de: 'Shebishi-Gottheit', icon: '🐍', color: '#a855f7', rank: 10, isPoisonous: true },
      { id: 'ung_long', vi: 'Ứng Long', en: 'Yinglong Celestial Winged Dragon', de: 'Yinglong Himmelsdrache', icon: '🐉', color: '#fbbf24', rank: 11, isBoss: true, hasSwordStele: true, soulShatterSkill: true, meatTrait: 'DIVINE' },
      { id: 'xi_vuu', vi: 'Xi Vưu', en: 'Chiyou Sovereign of War', de: 'Chiyou Kriegsgott', icon: '⚔️', color: '#ef4444', rank: 11, isBoss: true, hasSwordStele: true, soulShatterSkill: true, meatTrait: 'BERSERK' }
    ]
  }),

  // 15. Đại Hoang Nam Kinh
  buildChapter({
    id: 'shj_15_dai_hoang_nam',
    chapterNumber: 15,
    volume: 'WILDERNESS',
    vi: '15. Đại Hoang Nam Kinh',
    en: '15. Great Wilderness South Classic',
    de: '15. Klassiker der Südlichen Großen Wildnis',
    descVi: 'Nam Hoang dị vực với Thúc Quân, Quý Ngu, Noãn Dân, Tiêu Nghiêu và Thần Trùng Trọng Lê.',
    descEn: 'Southern Great Wilderness of Shujun, Egg-Born Folk, Jiaoyao Pygmies, and Heaven-Sealer Chong.',
    descDe: 'Südliche Urwildnis mit Shujun, dem Eier-Volk und Himmelswächter Chong.',
    minRealmRequired: 6,
    recommendedPower: 3400000,
    baseHp: 1950000,
    baseAtk: 96000,
    baseExp: 25000000,
    baseStones: 560000,
    creatures: [
      { id: 'thuc_quan', vi: 'Thúc Quân', en: 'Shujun Lord of Harvest', de: 'Shujun Ernteherr', icon: '🌾', color: '#22c55e', rank: 10 },
      { id: 'trong_le', vi: 'Trọng (Thần Trùng)', en: 'Chong Heaven-Pillar Deity', de: 'Chong Himmelswächter', icon: '🏛️', color: '#f59e0b', rank: 10, isElite: true },
      { id: 'noan_dan', vi: 'Noãn Dân Quốc', en: 'Egg-Born Tribe', de: 'Eier-Volk', icon: '🥚', color: '#fbbf24', rank: 10 },
      { id: 'vuc_dan', vi: 'Vực Dân', en: 'Yu Shadow-Archers', de: 'Yu-Schattenschützen', icon: '🏹', color: '#a855f7', rank: 11, isPoisonous: true },
      { id: 'cuu_phuong_nam', vi: 'Cửu Phượng', en: 'Nine-Headed Phoenix', de: 'Neunköpfiger Phönix', icon: '🦚', color: '#f472b6', rank: 11, isBoss: true, soulShatterSkill: true, meatTrait: 'FIERY' }
    ]
  }),

  // 16. Đại Hoang Tây Kinh
  buildChapter({
    id: 'shj_16_dai_hoang_tay',
    chapterNumber: 16,
    volume: 'WILDERNESS',
    vi: '16. Đại Hoang Tây Kinh',
    en: '16. Great Wilderness West Classic',
    de: '16. Klassiker der Westlichen Großen Wildnis',
    descVi: 'Tây Hoang thánh địa nơi Nữ Oa vá trời, Thường Hy tắm trăng và Tam Thanh Điểu hầu cận Tây Vương Mẫu.',
    descEn: 'Western Great Wilderness of Goddess Nuwa, Moon Mother Changxi, and Three Azure Birds.',
    descDe: 'Westliche Urwildnis der Schöpfergöttin Nuwa, Mondmutter Changxi und den Drei Azurvögeln.',
    minRealmRequired: 7,
    recommendedPower: 6000000,
    baseHp: 3500000,
    baseAtk: 165000,
    baseExp: 58000000,
    baseStones: 980000,
    creatures: [
      { id: 'thuong_hy', vi: 'Thường Hy', en: 'Changxi Mother of Twelve Moons', de: 'Changxi Mondmutter', icon: '🌙', color: '#38bdf8', rank: 11, isElite: true, meatTrait: 'FROST' },
      { id: 'tam_thanh_dieu', vi: 'Tam Thanh Điểu', en: 'Three Azure Messenger Birds', de: 'Drei Azurvögel', icon: '🕊️', color: '#06b6d4', rank: 11, isElite: true, hasSwordStele: true },
      { id: 'ngu_phu_tay', vi: 'Ngư Phụ Tây Hoang', en: 'Reincarnated Yufu Spirit', de: 'Wiedergeborene Yufu', icon: '🧜‍♀️', color: '#14b8a6', rank: 11 },
      { id: 'nu_oa_huyen_anh', vi: 'Nữ Oa Thánh Ảnh', en: 'Nuwa Primordial Echo', de: 'Nuwa Ur-Abbild', icon: '🐍', color: '#fbbf24', rank: 12, isBoss: true, soulShatterSkill: true, meatTrait: 'DIVINE' }
    ]
  }),

  // 17. Đại Hoang Bắc Kinh
  buildChapter({
    id: 'shj_17_dai_hoang_bac',
    chapterNumber: 17,
    volume: 'WILDERNESS',
    vi: '17. Đại Hoang Bắc Kinh',
    en: '17. Great Wilderness North Classic',
    de: '17. Klassiker der Nördlichen Großen Wildnis',
    descVi: 'Bắc Hoang tuyệt địa của Cường Lương, Hậu Thổ, Nữ Bạt, Vũ Sư và Thái Cổ Chúc Long.',
    descEn: 'Northern Great Wilderness of Qiangliang, Houtu, Drought Goddess Nuba, and Primordial Torch Dragon.',
    descDe: 'Nördliche Urwildnis mit Qiangliang, Erdgöttin Houtu, Dürregöttin Nuba und Ur-Fackeldrache.',
    minRealmRequired: 7,
    recommendedPower: 10500000,
    baseHp: 6200000,
    baseAtk: 280000,
    baseExp: 135000000,
    baseStones: 1750000,
    creatures: [
      { id: 'cuong_luong', vi: 'Cường Lương', en: 'Qiangliang Tiger-Headed Storm God', de: 'Qiangliang Sturmgott', icon: '🐯', color: '#f97316', rank: 11, isElite: true, hasSwordStele: true },
      { id: 'hau_tho', vi: 'Hậu Thổ', en: 'Houtu Sovereign of Earth', de: 'Houtu Erdgöttin', icon: '🪨', color: '#b45309', rank: 11, isElite: true },
      { id: 'nu_bat', vi: 'Nữ Bạt', en: 'Nuba Goddess of Drought', de: 'Nuba Dürregöttin', icon: '☀️', color: '#ef4444', rank: 12, isBoss: true, soulShatterSkill: true, meatTrait: 'FIERY' },
      { id: 'chuc_long_hoang', vi: 'Chúc Long (Thái Cổ)', en: 'Zhulong Primordial Torch Dragon', de: 'Zhulong Ur-Fackeldrache', icon: '🐉', color: '#dc2626', rank: 12, isBoss: true, hasSwordStele: true, soulShatterSkill: true, meatTrait: 'DIVINE' }
    ]
  }),

  // 18. Hải Nội Kinh
  buildChapter({
    id: 'shj_18_hai_noi_kinh',
    chapterNumber: 18,
    volume: 'WITHIN_SEAS',
    vi: '18. Hải Nội Kinh',
    en: '18. Classic Within the Seas',
    de: '18. Großer Klassiker der Binnenmeere',
    descVi: 'Thiên cuối Sơn Hải Kinh hội tụ Cổn, Đại Vũ, Đế Tuấn, Hậu Tắc, Hậu Nghệ, Thừa Hoàng và Tứ Đại Hung Thú.',
    descEn: 'Final chapter uniting Gun, Yu the Great, Houyi, Chenghuang, and the Four Primordial Perils.',
    descDe: 'Schlusskapitel mit Gun, Yu dem Großen, Houyi, Chenghuang und den Vier Urzeitlichen Übeln.',
    minRealmRequired: 7,
    recommendedPower: 18000000,
    baseHp: 11000000,
    baseAtk: 480000,
    baseExp: 320000000,
    baseStones: 3200000,
    creatures: [
      { id: 'thua_hoang', vi: 'Thừa Hoàng (Cát Quang)', en: 'Chenghuang Longevity Fox-Steed', de: 'Chenghuang-Fuchspferd', icon: '🦊', color: '#fbbf24', rank: 11, isElite: true, meatTrait: 'DIVINE' },
      { id: 'hau_nghe', vi: 'Hậu Nghệ', en: 'Houyi Divine Sun-Archer', de: 'Houyi Sonnenschütze', icon: '🏹', color: '#f97316', rank: 11, isElite: true, hasSwordStele: true },
      { id: 'ta_trai', vi: 'Giải Trãi', en: 'Xiezhi One-Horned Justice Beast', de: 'Xiezhi-Einhorn', icon: '🦄', color: '#38bdf8', rank: 11, isElite: true, hasSwordStele: true },
      { id: 'de_tuan_cuoi', vi: 'Đế Tuấn', en: 'Di Jun Celestial Ancestor', de: 'Di Jun Himmelsahnherr', icon: '👑', color: '#facc15', rank: 12, isBoss: true, soulShatterSkill: true, meatTrait: 'DIVINE' },
      { id: 'dai_vu_hoa_than', vi: 'Đại Vũ Hóa Thân', en: 'Yu the Flood-Tamer Sovereign', de: 'Yu der Flutbändiger', icon: '🔱', color: '#06b6d4', rank: 12, isBoss: true, hasSwordStele: true, soulShatterSkill: true },
      { id: 'thai_co_thao_thiet', vi: 'Thái Cổ Thao Thiết', en: 'Primordial Taotie Apex Fiend', de: 'Urzeitliches Taotie', icon: '👹', color: '#dc2626', rank: 12, isBoss: true, soulShatterSkill: true, meatTrait: 'CORRUPT' }
    ]
  })
];
