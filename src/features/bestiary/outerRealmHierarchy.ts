import {
  AppLanguage,
  BeastCombatTrait,
  CultivatorState,
  SecretRealm,
  WeaponKind
} from '../../types/cultivation';
import { CoreType } from '../cores/types';
import { SHAN_HAI_JING_REALMS, getBeastRankInfo } from './shanHaiJingData';
import { BEAST_CATALOG, BeastCatalogEntry, CatalogDropEntry } from './beastCatalogData';
import {
  buildTechniqueFromCatalogDrop,
  GRADE_META
} from '../techniques/techniqueSystem';
import { ComputedCultivatorStats } from '../physique/stat-engine';

export interface OuterRealmClassicGroup {
  classicId: string;
  chapterNumber: number;
  volume: NonNullable<SecretRealm['volume']>;
  name: string;
  vietnameseName: string;
  germanName: string;
  minRank: number;
  maxRank: number;
  minPower: number;
  maxPower: number;
  parts: SecretRealm[];
}

// Rank 1-12 Recommended Power baseline (CREEP ×1.0, ELITE ×1.15, BOSS ×1.30, cap 100,000,000)
export const RANK_BASE_POWERS: Record<number, number> = {
  1: 0,
  2: 350,
  3: 1800,
  4: 8500,
  5: 42000,
  6: 180000,
  7: 750000,
  8: 2800000,
  9: 9500000,
  10: 26000000,
  11: 58000000,
  12: 85000000
};

export const ROLE_POWER_MULTIPLIER: Record<'CREEP' | 'ELITE' | 'BOSS', number> = {
  CREEP: 1.0,
  ELITE: 1.15,
  BOSS: 1.3
};

export function computeBeastRecommendedPower(
  rank?: number,
  role?: 'CREEP' | 'ELITE' | 'BOSS'
): number {
  const safeRank = Math.max(1, Math.min(12, Math.round(rank || 1)));
  const safeRole = role || 'CREEP';
  if (safeRank === 1) {
    return safeRole === 'BOSS' ? 200 : safeRole === 'ELITE' ? 120 : 0;
  }
  const base = RANK_BASE_POWERS[safeRank] ?? 0;
  return Math.min(100_000_000, Math.round(base * ROLE_POWER_MULTIPLIER[safeRole]));
}

// Classic-specific terrain landmark names for unnamed generic classic buckets split by rank band
// Zero "Phần / Part / Teil" prefixes, zero Han characters.
const CLASSIC_TERRAIN_LANDMARKS: Record<number, { vi: string; en: string; de: string }[]> = {
  1: [
    { vi: 'Nam Lĩnh Chân Núi', en: 'South Ridge Foothills', de: 'Südgrat-Ausläufer' },
    { vi: 'Thanh Khê Cốc', en: 'Azure Stream Valley', de: 'Azurstrom-Tal' },
    { vi: 'Xích Thạch Nham', en: 'Crimson Crag', de: 'Purpurklippe' },
    { vi: 'Nam Minh Thâm Uyên', en: 'Southern Abyss', de: 'Südlicher Abgrund' },
    { vi: 'Chu Tước Cổ Đỉnh', en: 'Vermilion Peak', de: 'Zinnobergipfel' },
    { vi: 'Đan Hà Thánh Vực', en: 'Crimson Mist Sanctum', de: 'Nebelheiligtum' }
  ],
  2: [
    { vi: 'Tây Nhạc Tiền Đạo', en: 'West Ridge Trail', de: 'Westgrat-Pfad' },
    { vi: 'Bạch Hổ Khe Núi', en: 'White Tiger Gorge', de: 'Weißtiger-Schlucht' },
    { vi: 'Kim Phong Lĩnh', en: 'Metal Wind Ridge', de: 'Metallwind-Kamm' },
    { vi: 'Tây Hoang Cấm Địa', en: 'West Waste Forbidden', de: 'Westödnis-Sperrzone' },
    { vi: 'Thái Bạch Thiên Nham', en: 'Tai Bai Sky Crag', de: 'Tai-Bai-Himmelsfels' },
    { vi: 'Côn Lôn Đỉnh Vực', en: 'Kunlun Summit Reach', de: 'Kunlun-Gipfelreich' }
  ],
  3: [
    { vi: 'Bắc Nhạc Băng Nguyên', en: 'North Frost Tundra', de: 'Nordfrost-Tundra' },
    { vi: 'Hàn Tuyền Hạp', en: 'Cold Spring Canyon', de: 'Kaltquellen-Canyon' },
    { vi: 'Huyền Phong Nham', en: 'Dark Wind Cliffs', de: 'Dunkelwind-Klippen' },
    { vi: 'U Minh Cấm Cốc', en: 'Nether Gloom Valley', de: 'Düsteres Tal' },
    { vi: 'Bắc Cực Thiên Uyên', en: 'Polar Sky Chasm', de: 'Polare Himmelsschlucht' },
    { vi: 'Huyền Vũ Thánh Đỉnh', en: 'Black Tortoise Peak', de: 'Schildkrötengipfel' }
  ],
  4: [
    { vi: 'Đông Lĩnh Thanh Lâm', en: 'East Ridge Grove', de: 'Ostgrat-Hain' },
    { vi: 'Bích Đào Khê', en: 'Jade Peach Stream', de: 'Jadepfirsich-Bach' },
    { vi: 'Mộc Linh Cổ Cốc', en: 'Wood Spirit Valley', de: 'Holzgeist-Tal' },
    { vi: 'Thanh Sơn Thâm Lĩnh', en: 'Verdant Deep Ridge', de: 'Grüner Tiefenkamm' },
    { vi: 'Đông Nhạc Linh Điện', en: 'East Peak Shrine', de: 'Ostgipfel-Schrein' },
    { vi: 'Thương Long Cổ Đỉnh', en: 'Azure Dragon Peak', de: 'Azurdrachen-Gipfel' }
  ],
  5: [
    { vi: 'Trung Nguyên Cổ Đạo', en: 'Central Old Road', de: 'Zentraler Pfad' },
    { vi: 'Hoàng Thổ Cốc', en: 'Yellow Earth Valley', de: 'Gelberde-Tal' },
    { vi: 'Ngũ Nhạc Tiền Phong', en: 'Five Peaks Foothill', de: 'Fünfgipfel-Vorland' },
    { vi: 'Trung Châu Bí Lĩnh', en: 'Heartland Secret Ridge', de: 'Kernland-Kamm' },
    { vi: 'Thần Đạo Cổ Đỉnh', en: 'Divine Way Summit', de: 'Göttlicher Gipfel' },
    { vi: 'Kỳ Lân Thánh Đài', en: 'Qilin Altar Terrace', de: 'Qilin-Altar' }
  ],
  6: [
    { vi: 'Nam Hải Quần Đảo', en: 'South Sea Isles', de: 'Südsee-Inseln' },
    { vi: 'Viêm Ba Đảo Vực', en: 'Flame Wave Atoll', de: 'Flammenwellen-Atoll' },
    { vi: 'Xích Hải Vụ Châu', en: 'Crimson Mist Isle', de: 'Purpurnebel-Insel' },
    { vi: 'Vũ Dân Cổ Quốc', en: 'Feather Folk Realm', de: 'Federvolk-Reich' },
    { vi: 'Nam Dương Cấm Hải', en: 'Forbidden South Sea', de: 'Verbotenes Südmeer' },
    { vi: 'Hỏa Phượng Thần Đảo', en: 'Phoenix Divine Isle', de: 'Phönix-Götterinsel' }
  ],
  7: [
    { vi: 'Tây Hải Cát Châu', en: 'West Sea Shoals', de: 'Westmeer-Untiefen' },
    { vi: 'Bạch Lãng Cổ Vực', en: 'White Surf Basin', de: 'Weißbrandung-Becken' },
    { vi: 'Trường Tý Cổ Quốc', en: 'Long-Arm Wastes', de: 'Langarm-Ödnis' },
    { vi: 'Tây Dương Ma Hải', en: 'Western Fiend Sea', de: 'Westliches Dämonenmeer' },
    { vi: 'Kim Ô Lạc Hải', en: 'Golden Crow Sea', de: 'Goldraben-Meer' },
    { vi: 'Thái Tây Thần Đảo', en: 'Far West Sanctum', de: 'Fernwest-Heiligtum' }
  ],
  8: [
    { vi: 'Bắc Hải Băng Đảo', en: 'North Sea Ice Isles', de: 'Nordmeer-Eisinseln' },
    { vi: 'Đông Minh Hàn Triều', en: 'Frozen Tide Reach', de: 'Frostgezeiten-Zone' },
    { vi: 'Vô Khải Cổ Vực', en: 'Wukai Ancient Sea', de: 'Wukai-Urmeer' },
    { vi: 'Bắc Dương Hắc Hải', en: 'Black Tide Depths', de: 'Schwarzflut-Tiefe' },
    { vi: 'Bắc Minh Cấm Uyên', en: 'Dark Deep Abyss', de: 'Dunkeltiefe-Abgrund' },
    { vi: 'Huyền Băng Thánh Đảo', en: 'Arcane Ice Sanctum', de: 'Arkanes Eisheiligtum' }
  ],
  9: [
    { vi: 'Đông Hải San Hô Châu', en: 'East Sea Reefs', de: 'Ostmeer-Riffe' },
    { vi: 'Quân Tử Cổ Đảo', en: 'Gentleman Isle', de: 'Ehrenmänner-Insel' },
    { vi: 'Hắc Xỉ Cổ Vực', en: 'Black-Tooth Atoll', de: 'Schwarzzahn-Atoll' },
    { vi: 'Phù Tang Ngoại Hải', en: 'Fusang Outer Sea', de: 'Fusang-Außenmeer' },
    { vi: 'Đông Dương Thần Hải', en: 'Eastern Spirit Sea', de: 'Ost-Geistermeer' },
    { vi: 'Thang Cốc Nhật Đảo', en: 'Sun Valley Isle', de: 'Sonnental-Insel' }
  ],
  10: [
    { vi: 'Nội Hải Nam Tân', en: 'Inner South Haven', de: 'Innerer Südhafen' },
    { vi: 'Quế Lâm Cổ Bến', en: 'Cassia Shoal Quay', de: 'Kassia-Untiefe' },
    { vi: 'Thương Ngô Nội Uyên', en: 'Cangwu Inner Deep', de: 'Cangwu-Innentiefe' },
    { vi: 'Bích Hải Long Đàm', en: 'Jade Sea Dragon Pool', de: 'Jade-Drachenteich' },
    { vi: 'Nam Nội Cấm Thủy', en: 'South Inner Sanctum', de: 'Süd-Innenheiligtum' },
    { vi: 'Viêm Đế Cổ Đảo', en: 'Flame Sovereign Isle', de: 'Flammenkaiser-Insel' }
  ],
  11: [
    { vi: 'Nội Hải Tây Loạn Thạch', en: 'Inner West Reefs', de: 'Innere Westriffe' },
    { vi: 'Lưu Sa Nội Vịnh', en: 'Quicksand Inner Bay', de: 'Treibsand-Bucht' },
    { vi: 'Hắc Thủy Cổ Đầm', en: 'Black Water Fen', de: 'Schwarzwasser-Moor' },
    { vi: 'Thạch Đàm Cấm Vực', en: 'Stone Pool Forbidden', de: 'Steinteich-Sperrzone' },
    { vi: 'Tây Nội Cổ Uyên', en: 'Inner West Trench', de: 'West-Innengraben' },
    { vi: 'Bất Chu Hải Đỉnh', en: 'Buzhou Sea Crown', de: 'Buzhou-Meereskrone' }
  ],
  12: [
    { vi: 'Nội Hải Bắc Sóng Ngầm', en: 'Inner North Shallows', de: 'Innere Nordbucht' },
    { vi: 'Hàn Châu Cổ Ngạn', en: 'Frost Isle Shore', de: 'Frostinsel-Küste' },
    { vi: 'U Hải Hắc Đầm', en: 'Shadow Sea Mire', de: 'Schattenmeer-Tiefe' },
    { vi: 'Bắc Nội Long Uyên', en: 'Inner North Abyss', de: 'Nord-Innenabgrund' },
    { vi: 'Cửu U Băng Thủy', en: 'Nine-Frost Waters', de: 'Neunfrost-Gewässer' },
    { vi: 'Bắc Đế Thần Đài', en: 'North Emperor Altar', de: 'Nordkaiser-Altar' }
  ],
  13: [
    { vi: 'Nội Hải Đông Bãi Cạn', en: 'Inner East Shallows', de: 'Innere Ostbucht' },
    { vi: 'Linh Châu Cổ Độ', en: 'Spirit Isle Ferry', de: 'Geisterinsel-Furt' },
    { vi: 'Thanh Ba Nội Vực', en: 'Azure Wave Basin', de: 'Azurwellen-Becken' },
    { vi: 'Đông Nội Cấm Hải', en: 'Inner East Forbidden', de: 'Ost-Sperrmeer' },
    { vi: 'Lôi Trạch Thần Uyên', en: 'Thunder Marsh Deep', de: 'Donnersumpf-Tiefe' },
    { vi: 'Phục Hy Thánh Châu', en: 'Fuxi Sacred Isle', de: 'Fuxi-Heiliginsel' }
  ],
  14: [
    { vi: 'Đông Hoang Tiền Tuyến', en: 'East Waste Frontier', de: 'Ostwildnis-Grenze' },
    { vi: 'Lưu Ba Cổ Sơn', en: 'Liubo Storm Ridge', de: 'Liubo-Sturmgrat' },
    { vi: 'Hải Đông Hoang Nguyên', en: 'East Sea Badlands', de: 'Ostmeer-Ödland' },
    { vi: 'Đại Hoang Lôi Cốc', en: 'Wild Thunder Valley', de: 'Wildes Donnertal' },
    { vi: 'Đông Hoang Cổ Thần', en: 'Ancient East Sanctum', de: 'Altes Ostheiligtum' },
    { vi: 'Thái Sơ Đế Đài', en: 'Primordial Altar', de: 'Urzeit-Altar' }
  ],
  15: [
    { vi: 'Nam Hoang Xích Địa', en: 'South Waste Barrens', de: 'Südwildnis-Ödland' },
    { vi: 'Hỏa Diệm Hoang Cốc', en: 'Blazing Wild Gorge', de: 'Glutschlucht' },
    { vi: 'Cửu Nghi Ngoại Sơn', en: 'Jiuyi Outer Peaks', de: 'Jiuyi-Außenberge' },
    { vi: 'Nam Hoang Cấm Lâm', en: 'South Forbidden Wood', de: 'Süd-Sperrwald' },
    { vi: 'Chúc Dung Cổ Vực', en: 'Zhurong Domain', de: 'Zhurong-Reich' },
    { vi: 'Nam Hoang Thánh Đỉnh', en: 'South Sanctum Peak', de: 'Süd-Heiligtum' }
  ],
  16: [
    { vi: 'Tây Hoang Sa Mạc', en: 'West Waste Dunes', de: 'Westwildnis-Dünen' },
    { vi: 'Xích Thủy Hoang Ngạn', en: 'Red Water Shore', de: 'Rotwasser-Ufer' },
    { vi: 'Đại Hoang Kim Khâu', en: 'Wild Metal Mound', de: 'Metallhügel' },
    { vi: 'Tây Hoang Thâm Uyên', en: 'West Waste Abyss', de: 'Westwildnis-Abgrund' },
    { vi: 'Ngũ Sắc Thạch Vực', en: 'Five-Color Stone Vale', de: 'Fünffarb-Steintal' },
    { vi: 'Nữ Oa Bổ Thiên Đài', en: 'Nuwa Sky-Mend Terrace', de: 'Nuwa-Himmelsterrasse' }
  ],
  17: [
    { vi: 'Bắc Hoang Băng Nguyên', en: 'North Waste Glaciers', de: 'Nordwildnis-Gletscher' },
    { vi: 'Cộng Công Cổ Đài', en: 'Gonggong Terrace', de: 'Gonggong-Terrasse' },
    { vi: 'U Đô Bắc Cốc', en: 'Dark Capital Gorge', de: 'Schattenstadt-Klamm' },
    { vi: 'Bắc Hoang Cấm Địa', en: 'North Forbidden Waste', de: 'Nord-Sperrgebiet' },
    { vi: 'Cửu Phong Thâm Uyên', en: 'Nine-Wind Abyss', de: 'Neunwind-Abgrund' },
    { vi: 'Đại Hoang Băng Đỉnh', en: 'Glacial Sovereign Peak', de: 'Eiskaiser-Gipfel' }
  ],
  18: [
    { vi: 'Cửu Châu Cổ Dã', en: 'Nine Provinces Wilds', de: 'Neun-Provinzen-Wildnis' },
    { vi: 'Linh Hồ Nội Cảnh', en: 'Spirit Lake Reach', de: 'Geistersee-Gebiet' },
    { vi: 'Vạn Thú Hoang Lâm', en: 'Myriad Beast Grove', de: 'Bestien-Urhain' },
    { vi: 'Tứ Hải Giao Giới', en: 'Four Seas Frontier', de: 'Vier-Meere-Grenze' },
    { vi: 'Tứ Tượng Thần Vực', en: 'Four Symbols Sanctum', de: 'Vier-Symbole-Reich' },
    { vi: 'Hỗn Nguyên Cấm Đỉnh', en: 'Chaos Origin Summit', de: 'Chaos-Ursprungsgipfel' }
  ]
};

// Map Vietnamese landmark names to clean ASCII/EN/DE variants where common
const LANDMARK_EN_MAP: Record<string, string> = {
  'Thanh Khâu': 'Green Hills (Thanh Khau)',
  'Đan Huyệt Sơn': 'Cinnabar Cave Mountain',
  'Chiêu Diêu Sơn': 'Zhaoyao Mountain',
  'Trường Hữu Sơn': 'Changyou Mountain',
  'Ngưu Dương Sơn': 'Ox-Sheep Mountain',
  'Nữu Dương Sơn': 'Niuyang Mountain',
  'Đảo Quá Sơn': 'Daoguo Mountain',
  'Côn Lôn Khâu': 'Kunlun Mound',
  'Hòe Giang Sơn': 'Huaijiang Mountain',
  'Anh Sơn': 'Ying Mountain',
  'Âm Sơn': 'Yin Mountain',
  'Tây Bắc Hải': 'Northwest Sea',
  'Thái Hoa Sơn': 'Taihua Mountain',
  'Chương Nga Sơn': 'Zhang\'e Mountain',
  'Ngọc Sơn': 'Jade Mountain',
  'Thiên Sơn': 'Heavenly Mountain',
  'Chung Sơn': 'Bell Mountain (Zhongshan)',
  'Thiên Đế Sơn': 'Heaven Emperor Peak',
  'Cao Đồ Sơn': 'Gaotu Mountain',
  'Phù Sơn': 'Fu Mountain',
  'Lịch Nhi Sơn': 'Li\'er Mountain',
  'Cao Sơn': 'Gao Mountain',
  'Long Hầu Sơn': 'Dragon Marquis Peak',
  'Câu Ngô Sơn': 'Gouwu Mountain',
  'Bắc Minh': 'Dark North Sea',
  'Quán Đề Sơn': 'Guanti Mountain',
  'Cổ Sơn': 'Gu Mountain',
  'Quang Sơn': 'Guang Mountain',
  'Ngao Sơn': 'Ao Mountain',
  'Tiên Sơn': 'Immortal Mountain',
  'Dương Sơn': 'Yang Mountain',
  'Sài Tang Sơn': 'Chaisang Mountain',
  'Thái Thất Sơn': 'Taishi Mountain',
  'Thiếu Thất Sơn': 'Shaoshi Mountain',
  'Cô Dao Sơn': 'Guyao Mountain',
  'Cổ Chung Sơn': 'Guzhong Mountain',
  'Cẩn Sơn': 'Jin Mountain',
  'Thường Dương Sơn': 'Changyang Mountain',
  'Thành Đô Tải Thiên Sơn': 'Chengdu Sky-Bearer Peak',
  'Triều Dương Cốc': 'Morning Sun Valley',
  'Sơ Chúc Sơn': 'Shuzhu Mountain',
  'Khuê Sơn': 'Kui Mountain',
  'Hồng Hoang Khai Thiên': 'Genesis Wilderness',
  'Đông Vọng Sơn': 'East-Watch Mountain',
  'Thần Dị Hoang Uyên': 'Wonders Fiend Abyss'
};

// Rank band index (0..5) for splitting wide generic pools cleanly:
// 0: R1-2 | 1: R3-4 | 2: R5-6 | 3: R7-8 | 4: R9-10 | 5: R11-12
function getRankBand(rank: number): number {
  const safe = Math.max(1, Math.min(12, Math.round(rank || 1)));
  return Math.floor((safe - 1) / 2);
}

// Extract normalized landmark name from a beast's locationLabel (null = generic classic bucket)
function extractLandmarkKey(locationLabel: string | undefined, classicViName: string): string | null {
  if (!locationLabel) return null;
  const raw = locationLabel.trim();
  if (!raw) return null;

  if (/bắc minh/i.test(raw)) return 'Bắc Minh';
  if (/đông vọng sơn/i.test(raw)) return 'Đông Vọng Sơn';
  if (/thần dị kinh/i.test(raw)) return 'Thần Dị Hoang Uyên';
  if (/thần thoại mở rộng/i.test(raw)) return 'Hồng Hoang Khai Thiên';
  if (/di văn/i.test(raw)) return null;

  const paren = raw.match(/\(([^)]+)\)/);
  let extracted = paren ? paren[1].trim() : raw;
  // Normalize Thanh Khâu Sơn -> Thanh Khâu
  if (extracted === 'Thanh Khâu Sơn') extracted = 'Thanh Khâu';

  const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();
  if (norm(extracted) === norm(classicViName)) return null;
  if (/^(nam|tây|bắc|đông|trung)\s+sơn\s+kinh$/i.test(extracted)) return null;
  if (/^hải\s+(ngoại|nội)(\s+(nam|tây|bắc|đông))?\s+kinh$/i.test(extracted)) return null;
  if (/^đại\s+hoang(\s+(nam|tây|bắc|đông))?\s+kinh$/i.test(extracted)) return null;
  if (/^sơn\s+hải\s+kinh$/i.test(extracted)) return null;

  return extracted;
}

function catalogDropToRealmDrop(d: CatalogDropEntry, beastId: string, rank: number, idx: number) {
  const quality =
    d.kind === 'TECHNIQUE' && d.grade
      ? GRADE_META[d.grade].quality
      : rank >= 9
      ? 'LEGENDARY'
      : rank >= 6
      ? 'EPIC'
      : rank >= 4
      ? 'RARE'
      : rank >= 2
      ? 'UNCOMMON'
      : 'COMMON';

  if (d.kind === 'TECHNIQUE') {
    const techTemplate = buildTechniqueFromCatalogDrop(d, rank);
    return {
      itemId: `scroll_${beastId}_${idx}`,
      name: `Scroll: ${d.name}`,
      vietnameseName: `Cổ Tịch: ${d.name}`,
      germanName: `Schriftrolle: ${d.name}`,
      category: 'TECHNIQUE' as const,
      dropKind: 'TECHNIQUE' as const,
      quality,
      techniqueTemplate: techTemplate,
      description: techTemplate.description,
      englishDescription: `Ancient Technique Scroll · ${techTemplate.grade} ${techTemplate.subRank}`,
      chance: Math.max(0.01, Math.min(0.25, d.chance / 100))
    };
  }

  const category =
    d.kind === 'MEAT'
      ? ('MEAT' as const)
      : d.kind === 'CORE'
      ? ('SOUL_ORB' as const)
      : ('MATERIAL' as const);

  return {
    itemId: `drop_${beastId}_${idx}`,
    name: d.name,
    vietnameseName: d.name,
    germanName: d.name,
    category,
    dropKind: d.kind,
    quality,
    effect:
      d.kind === 'MEAT'
        ? {
            expCorporia: Math.round(120 * Math.pow(1.45, Math.max(0, rank - 1))),
            beastRank: rank,
            meatTrait: 'DIVINE' as const
          }
        : d.kind === 'CORE'
        ? {
            soulOrbValue: Math.round(40 * Math.pow(1.38, Math.max(0, rank - 1))),
            beastRank: rank
          }
        : undefined,
    description:
      d.kind === 'MEAT'
        ? `Thịt dị thú Cấp ${rank}. Có thể dùng rèn Thể Tu.`
        : d.kind === 'CORE'
        ? `Yêu Đan / Linh Hạch Cấp ${rank}.`
        : d.kind === 'MISC'
        ? `Bùa / Vật phẩm tạp loại Cấp ${rank}.`
        : `Nguyên liệu / Trang bị dị thú Cấp ${rank}.`,
    chance: Math.max(0.05, Math.min(0.85, d.chance / 100))
  };
}

function catalogEntryToMonster(entry: BeastCatalogEntry): SecretRealm['monsters'][number] {
  const rankInfo = getBeastRankInfo(entry.rank);
  const color = rankInfo.color || '#94a3b8';
  return {
    id: entry.id,
    name: entry.name,
    vietnameseName: entry.name,
    germanName: entry.name,
    beastRank: entry.rank,
    isPoisonous: entry.isPoisonous,
    isBoss: entry.role === 'BOSS',
    isElite: entry.role === 'ELITE',
    role: entry.role,
    elementAbility: entry.elementAbility,
    description: entry.description,
    hp: 100,
    atk: 15,
    exp: 120,
    spiritStones: 30,
    color,
    icon: entry.icon,
    drops: entry.drops.map((d, idx) => catalogDropToRealmDrop(d, entry.id, entry.rank, idx))
  };
}

// Score each creature by actual lore strength (gods/sovereigns/perils much higher than fish/birds/folk)
function scoreCreatureLorePower(m: SecretRealm['monsters'][number]): number {
  const nameLower = `${m.name} ${m.vietnameseName}`.toLowerCase();
  let score = (m.beastRank || 1) * 10;
  if (m.isBoss || m.role === 'BOSS') score += 32;
  else if (m.isElite || m.role === 'ELITE') score += 16;
  if (m.soulShatterSkill) score += 14;
  if (
    /deity|god|sovereign|emperor|titan|primordial|chaos|taotie|taowu|hundun|qiongqi|xiangliu|zhulong|zhuyin|chiyou|yinglong|nuwa|kuafu|xingtian|gonggong|zhurong|leishen|nuba|phoenix|fenghuang|kaiming|luwu|di jun|houyi|houji|shun|yu the|bàn cổ|nữ oa|phục hy|cộng công|chúc âm|thao thiết|cùng kỳ|hỗn độn/i.test(
      nameLower
    )
  ) {
    score += 40;
  }
  if (/fish|carp|sparrow|quail|parrot|duck|crane|magpie|squirrel|rat|wagtail|sheep|goat|boar|cá |chim |sò|cua|tằm|ve /i.test(nameLower)) {
    score -= 10;
  }
  return score;
}

function assignCombatTrait(m: SecretRealm['monsters'][number]): BeastCombatTrait {
  if (m.isPoisonous) return 'VENOMOUS';
  if (m.soulShatterSkill) return 'DANGEROUS_SOUL';
  const nameLower = `${m.name} ${m.vietnameseName}`.toLowerCase();
  if (/turtle|tortoise|armored|ox|bull|titan|giant|earth|houtu|gun|shield|bear|boar|stone|quy|giáp|thạch|ngưu|trâu/.test(nameLower)) {
    return 'STRONG_SHIELD';
  }
  if (/tiger|wolf|ape|taotie|chiyou|xingtian|dragon|yinglong|fiend|war|berserk|phoenix|fire|flame|sun|hổ|long|hỏa|phượng|sát/.test(nameLower)) {
    return 'HIGH_POWER';
  }
  if (/spirit|ghost|wraith|fox|owl|dream|moon|astral|deity|sovereign|hồ|quỷ|hồn|âm|huyễn|thần/.test(nameLower)) {
    return 'DANGEROUS_SOUL';
  }
  return 'BALANCED';
}

export function getBeastTraitLabel(trait: BeastCombatTrait | undefined, lang: AppLanguage): string {
  switch (trait) {
    case 'HIGH_POWER':
      return lang === 'vi' ? 'Cự Lực Cuồng Bạo' : lang === 'de' ? 'Enorme Kraft' : 'Enormous Power';
    case 'STRONG_SHIELD':
      return lang === 'vi' ? 'Hộ Giáp Kiên Cố' : lang === 'de' ? 'Starker Schild' : 'Strong Shield';
    case 'DANGEROUS_SOUL':
      return lang === 'vi' ? 'Tà Hồn Cực Nguy' : lang === 'de' ? 'Gefährliche Seele' : 'Dangerous Soul';
    case 'VENOMOUS':
      return lang === 'vi' ? 'Độc Tố Xâm Thực' : lang === 'de' ? 'Giftig' : 'Venomous';
    case 'BALANCED':
    default:
      return lang === 'vi' ? 'Cân Bằng' : lang === 'de' ? 'Ausgewogen' : 'Balanced';
  }
}

export function getRecommendedCounterCore(trait: BeastCombatTrait | undefined): CoreType {
  switch (trait) {
    case 'STRONG_SHIELD':
      return 'KHI_TU';
    case 'HIGH_POWER':
      return 'HON_TU';
    case 'VENOMOUS':
      return 'THE_TU';
    case 'DANGEROUS_SOUL':
      return 'PHAP_TU';
    case 'BALANCED':
    default:
      return 'PHAP_TU';
  }
}

// Compute normalized encounter weights: Creeps high chance, Elites moderate, Bosses rare!
function assignEncounterRates(monsters: SecretRealm['monsters']): SecretRealm['monsters'] {
  const weights = monsters.map(m => {
    const role = m.role || (m.isBoss ? 'BOSS' : m.isElite ? 'ELITE' : 'CREEP');
    const rankPenalty = 1 / Math.max(1, 1 + Math.max(0, (m.beastRank || 1) - 1) * 0.14);
    const baseWeight = role === 'BOSS' ? 1.2 : role === 'ELITE' ? 4.5 : 12.0;
    return baseWeight * rankPenalty;
  });
  const totalWeight = weights.reduce((acc, w) => acc + w, 0) || 1;
  return monsters.map((m, i) => ({
    ...m,
    role: m.role || (m.isBoss ? 'BOSS' : m.isElite ? 'ELITE' : 'CREEP'),
    encounterChancePercent: Number(((weights[i] / totalWeight) * 100).toFixed(1))
  }));
}

// Weighted random monster pick matching the displayed encounter rates
export function pickWeightedMonster(monsters: SecretRealm['monsters']): SecretRealm['monsters'][number] {
  if (monsters.length <= 1) return monsters[0];
  const total = monsters.reduce((acc, m) => acc + (m.encounterChancePercent || 10), 0);
  let r = Math.random() * total;
  for (const m of monsters) {
    r -= m.encounterChancePercent || 10;
    if (r <= 0) return m;
  }
  return monsters[0];
}

// Providence-weighted boon wave interval: 1 to 10 waves
export function rollNextBoonWaveInterval(cultivator: CultivatorState): number {
  const prov = cultivator.destiny?.providence;
  const luck = prov?.luck ?? 50; // 0..99
  const karma = prov?.karma ?? 10; // -20..100
  const heavenAttn = prov?.heavenlyAttention ?? 20; // 0..99
  const oppAff = prov?.opportunityAffinity ?? 1.0; // ~0.95..2.2
  const calAff = prov?.calamityAffinity ?? 1.0; // ~0.6..1.5

  // Higher favor pulls interval closer to 1-3 waves; higher calamity/heaven scrutiny pushes toward 6-10
  const favor =
    (luck - 50) * 0.04 +
    Math.min(40, Math.max(-20, karma)) * 0.025 +
    (oppAff - 1.0) * 2.2 -
    (heavenAttn - 35) * 0.02 -
    (calAff - 1.0) * 1.8;

  const avgInterval = Math.max(1.8, Math.min(8.5, 5.2 - favor));
  const jitter = (Math.random() - 0.5) * 4.5;
  return Math.max(1, Math.min(10, Math.round(avgInterval + jitter)));
}

export type RoguelikeBoonStat = 'DHARMA_ATK' | 'PHYS_ATK' | 'DHARMA_DEF' | 'PHYS_DEF' | 'VITALITY';

export interface RoguelikeBoonCard {
  id: string;
  stat: RoguelikeBoonStat;
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  percentBonus: number;
  labelVi: string;
  labelEn: string;
  labelDe: string;
}

export function generateRoguelikeBoonCards(
  wave: number,
  cultivator: CultivatorState
): RoguelikeBoonCard[] {
  const prov = cultivator.destiny?.providence;
  const luck = prov?.luck ?? 50;
  const oppAff = prov?.opportunityAffinity ?? 1.0;
  const calAff = prov?.calamityAffinity ?? 1.0;
  const rarityBoost = (luck - 40) * 0.005 + (oppAff - 1.0) * 0.12 - (calAff - 1.0) * 0.05;

  const pool: { stat: RoguelikeBoonStat; vi: string; en: string; de: string }[] = [
    { stat: 'DHARMA_ATK', vi: 'Pháp Công', en: 'Dharma ATK', de: 'Dharma-ANG' },
    { stat: 'PHYS_ATK', vi: 'Thể Công', en: 'Phys ATK', de: 'Körper-ANG' },
    { stat: 'DHARMA_DEF', vi: 'Pháp Phòng', en: 'Dharma DEF', de: 'Dharma-VER' },
    { stat: 'PHYS_DEF', vi: 'Thể Phòng', en: 'Phys DEF', de: 'Körper-VER' },
    { stat: 'VITALITY', vi: 'Sinh Lực', en: 'Vitality', de: 'Vitalität' }
  ];

  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
  return shuffled.map((item, idx) => {
    const roll = Math.random() + rarityBoost;
    const rarity: RoguelikeBoonCard['rarity'] =
      roll > 0.96 ? 'LEGENDARY' : roll > 0.78 ? 'EPIC' : roll > 0.45 ? 'RARE' : 'COMMON';
    const basePct =
      rarity === 'LEGENDARY' ? 28 : rarity === 'EPIC' ? 18 : rarity === 'RARE' ? 12 : 7;
    const waveBonus = Math.min(12, Math.floor(wave / 6));
    const percentBonus = basePct + waveBonus;
    return {
      id: `boon_w${wave}_${item.stat}_${idx}`,
      stat: item.stat,
      rarity,
      percentBonus,
      labelVi: `${item.vi} +${percentBonus}%`,
      labelEn: `${item.en} +${percentBonus}%`,
      labelDe: `${item.de} +${percentBonus}%`
    };
  });
}

// Build 18 classics grouped by LORE LOCATION first, then RANK BAND second,
// with Recommended Power strictly derived from the STRONGEST beast in each zone!
function buildOuterRealmGroups(): OuterRealmClassicGroup[] {
  const catalogByChapter = new Map<number, BeastCatalogEntry[]>();
  for (const entry of BEAST_CATALOG) {
    const arr = catalogByChapter.get(entry.chapterNumber) || [];
    arr.push(entry);
    catalogByChapter.set(entry.chapterNumber, arr);
  }

  const elevatedSuffixes: { vi: string; en: string; de: string }[] = [
    { vi: 'Ngoại Vi', en: 'Lower Slope', de: 'Unterhang' },
    { vi: 'Trung Cảnh', en: 'Mid Reach', de: 'Mittelhang' },
    { vi: 'Thâm Cốc', en: 'Deep Valley', de: 'Tiefes Tal' },
    { vi: 'Nội Cấm', en: 'Inner Forbidden', de: 'Sperrbereich' },
    { vi: 'Thiên Đỉnh', en: 'Sky Summit', de: 'Himmelsgipfel' },
    { vi: 'Thái Cổ Đỉnh', en: 'Primordial Peak', de: 'Urzeitgipfel' }
  ];

  return SHAN_HAI_JING_REALMS.map(chapter => {
    const chNum = chapter.chapterNumber || 1;
    const cleanVi = chapter.vietnameseName.replace(/^\d+\.\s*/, '');
    const cleanEn = chapter.name.replace(/^\d+\.\s*/, '');
    const cleanDe = (chapter.germanName || chapter.name).replace(/^\d+\.\s*/, '');

    const importedEntries = catalogByChapter.get(chNum) || [];
    const rawWithLocations: Array<{
      monster: SecretRealm['monsters'][number];
      locationLabel?: string;
    }> =
      importedEntries.length >= 2
        ? importedEntries.map(e => ({
            monster: catalogEntryToMonster(e),
            locationLabel: e.locationLabel
          }))
        : chapter.monsters.map(m => ({
            monster: {
              ...m,
              role: m.isBoss ? ('BOSS' as const) : m.isElite ? ('ELITE' as const) : ('CREEP' as const)
            },
            locationLabel: undefined
          }));

    // Step 1: Group by authentic extracted landmark (or null for generic classic-only bucket)
    const byLandmark = new Map<string, typeof rawWithLocations>();
    for (const item of rawWithLocations) {
      const lm = extractLandmarkKey(item.locationLabel, cleanVi);
      const key = lm ? `LM:${lm}` : 'GENERIC';
      const arr = byLandmark.get(key) || [];
      arr.push(item);
      byLandmark.set(key, arr);
    }

    // Step 2: Split generic bucket by Rank Band (R1-2..R11-12); also split named landmarks if rank span > 3
    interface ZoneDraft {
      viName: string;
      enName: string;
      deName: string;
      items: SecretRealm['monsters'];
    }
    const drafts: ZoneDraft[] = [];
    const terrainPalette = CLASSIC_TERRAIN_LANDMARKS[chNum] || CLASSIC_TERRAIN_LANDMARKS[1];

    for (const [key, list] of byLandmark.entries()) {
      if (key === 'GENERIC') {
        const byBand = new Map<number, SecretRealm['monsters']>();
        for (const it of list) {
          const band = getRankBand(it.monster.beastRank || 1);
          const bArr = byBand.get(band) || [];
          bArr.push(it.monster);
          byBand.set(band, bArr);
        }
        for (const band of [...byBand.keys()].sort((a, b) => a - b)) {
          const tName = terrainPalette[band] || terrainPalette[terrainPalette.length - 1];
          drafts.push({
            viName: tName.vi,
            enName: tName.en,
            deName: tName.de,
            items: byBand.get(band)!
          });
        }
      } else {
        const lmVi = key.slice(3);
        const lmEn = LANDMARK_EN_MAP[lmVi] || lmVi;
        const ranks = list.map(it => it.monster.beastRank || 1);
        const span = Math.max(...ranks) - Math.min(...ranks);

        if (span > 3 && list.length >= 2) {
          const byBand = new Map<number, SecretRealm['monsters']>();
          for (const it of list) {
            const band = getRankBand(it.monster.beastRank || 1);
            const bArr = byBand.get(band) || [];
            bArr.push(it.monster);
            byBand.set(band, bArr);
          }
          const bands = [...byBand.keys()].sort((a, b) => a - b);
          bands.forEach((band, bIdx) => {
            const suf = elevatedSuffixes[Math.min(elevatedSuffixes.length - 1, band)];
            const suffixVi = bands.length > 1 ? ` · ${suf.vi}` : '';
            const suffixEn = bands.length > 1 ? ` · ${suf.en}` : '';
            const suffixDe = bands.length > 1 ? ` · ${suf.de}` : '';
            drafts.push({
              viName: `${lmVi}${suffixVi}`,
              enName: `${lmEn}${suffixEn}`,
              deName: `${lmEn}${suffixDe}`,
              items: byBand.get(band)!
            });
            void bIdx;
          });
        } else {
          drafts.push({
            viName: lmVi,
            enName: lmEn,
            deName: lmEn,
            items: list.map(it => it.monster)
          });
        }
      }
    }

    // Step 3: Scale EACH creature strictly from its own Rank & Role,
    // and set zone Recommended Power from the STRONGEST creature in the zone!
    const partsUnsorted: SecretRealm[] = drafts.map((draft, idx) => {
      const sorted = draft.items
        .map(m => ({ ...m, combatTrait: assignCombatTrait(m), _score: scoreCreatureLorePower(m) }))
        .sort((a, b) => a._score - b._score);

      const scaledMonsters = assignEncounterRates(
        sorted.map(({ _score: _s, ...m }, mIdx) => {
          const role = m.role || (m.isBoss ? 'BOSS' : m.isElite ? 'ELITE' : 'CREEP');
          const safeRank = Math.max(1, Math.min(12, Math.round(m.beastRank || 1)));
          const rankInfo = getBeastRankInfo(safeRank);
          const beastPower = computeBeastRecommendedPower(safeRank, role);
          const baseScale = beastPower === 0 ? 45 : Math.max(85, beastPower);
          const spread = 0.92 + (mIdx % 4) * 0.05;
          const roleHpFactor = role === 'BOSS' ? 1.25 : role === 'ELITE' ? 1.08 : 0.95;
          const roleAtkFactor = role === 'BOSS' ? 1.15 : role === 'ELITE' ? 1.05 : 0.95;

          const hp = Math.max(45, Math.round(baseScale * 0.9 * roleHpFactor * spread));
          const atk = Math.max(6, Math.round(baseScale * 0.1 * roleAtkFactor * spread));
          const exp = Math.max(
            120,
            Math.round(
              (80 + Math.pow(Math.max(1, beastPower), 0.78) * 1.4) *
                (rankInfo.powerFactor * 0.65)
            )
          );
          const spiritStones = Math.max(
            25,
            Math.round((20 + Math.pow(Math.max(1, beastPower), 0.58) * 1.25) * (role === 'BOSS' ? 1.5 : role === 'ELITE' ? 1.2 : 1.0))
          );

          return {
            ...m,
            beastRank: safeRank,
            role,
            hp,
            atk,
            exp,
            spiritStones
          };
        })
      );

      const maxBeastPower = Math.max(
        ...scaledMonsters.map(m => computeBeastRecommendedPower(m.beastRank, m.role))
      );
      const minBeastRank = Math.min(...scaledMonsters.map(m => m.beastRank || 1));
      const maxBeastRank = Math.max(...scaledMonsters.map(m => m.beastRank || 1));
      const hasBoss = scaledMonsters.some(m => m.role === 'BOSS' || m.isBoss);

      return {
        id: `${chapter.id}_z${idx + 1}`,
        chapterNumber: chNum,
        volume: chapter.volume,
        parentClassicId: chapter.id,
        parentClassicName: cleanEn,
        parentClassicVietnameseName: cleanVi,
        parentClassicGermanName: cleanDe,
        partNumber: idx + 1,
        partCount: drafts.length,
        partLabel: draft.enName,
        partVietnameseLabel: draft.viName,
        partGermanLabel: draft.deName,
        landmarkName: draft.viName,
        name: `${cleanEn} · ${draft.enName}`,
        vietnameseName: `${cleanVi} · ${draft.viName}`,
        germanName: `${cleanDe} · ${draft.deName}`,
        minRealmRequired: Math.min(7, getBeastRankInfo(maxBeastRank).minPlayerMajorIndex),
        description: chapter.description,
        englishDescription: chapter.englishDescription,
        germanDescription: chapter.germanDescription,
        recommendedPower: maxBeastPower,
        minBeastRank,
        maxBeastRank,
        hasBoss,
        monsters: scaledMonsters
      };
    });

    // Step 4: Sort ascending by (recommendedPower, maxBeastRank, minBeastRank) so deeper = stronger!
    const parts = partsUnsorted
      .sort(
        (a, b) =>
          a.recommendedPower - b.recommendedPower ||
          (a.maxBeastRank || 1) - (b.maxBeastRank || 1) ||
          (a.minBeastRank || 1) - (b.minBeastRank || 1)
      )
      .map((p, idx) => ({
        ...p,
        partNumber: idx + 1,
        partCount: partsUnsorted.length
      }));

    return {
      classicId: chapter.id,
      chapterNumber: chNum,
      volume: chapter.volume || 'MOUNTAIN',
      name: cleanEn,
      vietnameseName: cleanVi,
      germanName: cleanDe,
      minRank: Math.min(...parts.map(p => p.minBeastRank || 1)),
      maxRank: Math.max(...parts.map(p => p.maxBeastRank || 1)),
      minPower: parts[0]?.recommendedPower ?? 0,
      maxPower: parts[parts.length - 1]?.recommendedPower ?? 0,
      parts
    };
  });
}

export const OUTER_REALM_GROUPS: OuterRealmClassicGroup[] = buildOuterRealmGroups();
export const OUTER_REALM_ZONES: SecretRealm[] = OUTER_REALM_GROUPS.flatMap(g => g.parts);

// Dynamic Weapon Core (KHI_TU) detection from equipped weapon
export function detectEquippedWeaponKind(cultivator: CultivatorState): WeaponKind {
  const weapon = cultivator.equipment?.weapon;
  if (!weapon) return 'NONE';
  if (weapon.weaponKind) return weapon.weaponKind;
  const label = `${weapon.name} ${weapon.vietnameseName} ${weapon.germanName || ''}`.toLowerCase();
  if (/sword|blade|kiếm|schwert/.test(label)) return 'SWORD';
  if (/saber|sabre|đao|säbel/.test(label)) return 'SABER';
  if (/spear|halberd|thương|kích|speer/.test(label)) return 'SPEAR';
  if (/bow|arrow|cung|bogen/.test(label)) return 'BOW';
  if (/fan|quạt|fächer/.test(label)) return 'FAN';
  if (/axe|búa|phủ|axt/.test(label)) return 'AXE';
  if (/staff|rod|trượng|côn|stab/.test(label)) return 'STAFF';
  return 'SWORD';
}

export function getWeaponCoreLabel(kind: WeaponKind, lang: AppLanguage): string {
  switch (kind) {
    case 'SWORD':
      return lang === 'vi' ? 'Kiếm Tu' : lang === 'de' ? 'Schwert' : 'Sword';
    case 'SABER':
      return lang === 'vi' ? 'Đao Tu' : lang === 'de' ? 'Säbel' : 'Saber';
    case 'SPEAR':
      return lang === 'vi' ? 'Thương Tu' : lang === 'de' ? 'Speer' : 'Spear';
    case 'BOW':
      return lang === 'vi' ? 'Cung Tu' : lang === 'de' ? 'Bogen' : 'Bow';
    case 'FAN':
      return lang === 'vi' ? 'Phiến Tu' : lang === 'de' ? 'Fächer' : 'Fan';
    case 'AXE':
      return lang === 'vi' ? 'Phủ Tu' : lang === 'de' ? 'Axt' : 'Axe';
    case 'STAFF':
      return lang === 'vi' ? 'Trượng Tu' : lang === 'de' ? 'Stab' : 'Staff';
    case 'NONE':
    default:
      return lang === 'vi' ? 'Binh Khí (Trống)' : lang === 'de' ? 'Waffe (Leer)' : 'Weapon (None)';
  }
}

export interface CoreBasicStrikeInfo {
  id: string;
  coreType: CoreType;
  name: string;
  requiresWeapon: boolean;
  isAvailable: boolean;
  weaponKind: WeaponKind;
  damage: number;
  description: string;
}

// Compute all 4 Core Basic Strikes dynamically scaled by core realm level + cultivator stats
export function getCoreBasicStrikes(
  cultivator: CultivatorState,
  stats: ComputedCultivatorStats,
  lang: AppLanguage
): CoreBasicStrikeInfo[] {
  const cores = cultivator.cores?.cores;
  const magMaj = Math.max(0, cores?.PHAP_TU?.majorIndex ?? cultivator.magicka?.majorIndex ?? 0);
  const magSub = Math.max(1, cores?.PHAP_TU?.subLevel ?? cultivator.magicka?.subLevel ?? 1);
  const corpMaj = Math.max(0, cores?.THE_TU?.majorIndex ?? cultivator.corporia?.majorIndex ?? 0);
  const corpSub = Math.max(1, cores?.THE_TU?.subLevel ?? cultivator.corporia?.subLevel ?? 1);
  const khiMaj = Math.max(0, cores?.KHI_TU?.majorIndex ?? 0);
  const khiSub = Math.max(1, cores?.KHI_TU?.subLevel ?? 1);
  const honMaj = Math.max(0, cores?.HON_TU?.majorIndex ?? 0);
  const honSub = Math.max(1, cores?.HON_TU?.subLevel ?? 1);

  const weaponKind = detectEquippedWeaponKind(cultivator);
  const hasWeapon = weaponKind !== 'NONE';
  const weaponLabel = getWeaponCoreLabel(weaponKind, lang);

  const magScale = 1 + magMaj * 0.35 + (magSub - 1) * 0.04;
  const corpScale = 1 + corpMaj * 0.35 + (corpSub - 1) * 0.04;
  const khiScale = 1 + khiMaj * 0.4 + (khiSub - 1) * 0.045;
  const honScale = 1 + honMaj * 0.35 + (honSub - 1) * 0.04;

  const weaponStrikeName =
    weaponKind === 'SWORD'
      ? lang === 'vi' ? 'Phi Kiếm Phổ Thông' : lang === 'de' ? 'Fliegende Klinge' : 'Flying Blade'
      : weaponKind === 'SABER'
      ? lang === 'vi' ? 'Trảm Đao Cơ Bản' : lang === 'de' ? 'Säbelhieb' : 'Saber Cleave'
      : weaponKind === 'SPEAR'
      ? lang === 'vi' ? 'Phá Thiên Thương' : lang === 'de' ? 'Himmelsspeer' : 'Sky Spear Thrust'
      : weaponKind === 'BOW'
      ? lang === 'vi' ? 'Linh Tiễn Xạ' : lang === 'de' ? 'Geisterpfeil' : 'Spirit Arrow'
      : weaponKind === 'FAN'
      ? lang === 'vi' ? 'Phong Phiến Kích' : lang === 'de' ? 'Jadefächer-Stoß' : 'Jade Fan Gust'
      : weaponKind === 'AXE'
      ? lang === 'vi' ? 'Khai Sơn Phủ' : lang === 'de' ? 'Bergaxt-Schlag' : 'Mountain Axe Chop'
      : weaponKind === 'STAFF'
      ? lang === 'vi' ? 'Linh Trượng Kích' : lang === 'de' ? 'Geisterstab-Stoß' : 'Spirit Staff Strike'
      : lang === 'vi' ? 'Phi Kiếm (Cần Trang Bị)' : lang === 'de' ? 'Fliegende Klinge (Waffe fehlt)' : 'Flying Blade (Equip Weapon)';

  return [
    {
      id: 'basic_PHAP_TU',
      coreType: 'PHAP_TU',
      name: lang === 'vi' ? 'Linh Khí Đạn (Pháp Tu)' : lang === 'de' ? 'Magicka-Bolzen' : 'Magicka Bolt',
      requiresWeapon: false,
      isAvailable: true,
      weaponKind,
      damage: Math.max(12, Math.round(stats.dharmaAtk * 0.62 * magScale)),
      description:
        lang === 'vi'
          ? 'Công kích cơ bản dựa trên Pháp Công & cảnh giới Pháp Tu. Khắc chế Tà Hồn.'
          : lang === 'de'
          ? 'Skaliert mit Dharma-ANG & Magicka-Reich. Stark gegen gefährliche Seelen.'
          : 'Scales with Dharma ATK & Magicka realm. Counters Dangerous Soul traits.'
    },
    {
      id: 'basic_THE_TU',
      coreType: 'THE_TU',
      name: lang === 'vi' ? 'Trọng Quyền (Thể Tu)' : lang === 'de' ? 'Körperschlag' : 'Body Strike',
      requiresWeapon: false,
      isAvailable: true,
      weaponKind,
      damage: Math.max(12, Math.round((stats.physAtk * 0.58 + stats.maxVitality * 0.03) * corpScale)),
      description:
        lang === 'vi'
          ? 'Công kích cơ bản dựa trên Thể Công, Sinh Lực & cảnh giới Thể Tu. Khắc chế Độc Tố.'
          : lang === 'de'
          ? 'Skaliert mit Körper-ANG, Vitalität & Körper-Reich. Stark gegen Gift.'
          : 'Scales with Body ATK, Vitality & Corporia realm. Counters Venomous traits.'
    },
    {
      id: 'basic_KHI_TU',
      coreType: 'KHI_TU',
      name: `${weaponStrikeName} (${weaponLabel})`,
      requiresWeapon: true,
      isAvailable: hasWeapon,
      weaponKind,
      damage: hasWeapon
        ? Math.max(15, Math.round((stats.physAtk * 0.52 + stats.dharmaAtk * 0.35) * khiScale))
        : 0,
      description: hasWeapon
        ? lang === 'vi'
          ? 'Tự động thích ứng theo binh khí đang trang bị. Phá mạnh Hộ Giáp.'
          : lang === 'de'
          ? 'Passt sich automatisch der ausgerüsteten Waffe an. Durchbricht Schilde.'
          : 'Dynamically adapts to your equipped weapon. Pierces Strong Shield traits.'
        : lang === 'vi'
        ? 'Yêu cầu trang bị Kiếm hoặc Binh Khí để kích hoạt chiêu thức này!'
        : lang === 'de'
        ? 'Erfordert ein ausgerüstetes Schwert oder eine Waffe!'
        : 'Requires an equipped Sword or weapon to activate this strike!'
    },
    {
      id: 'basic_HON_TU',
      coreType: 'HON_TU',
      name: lang === 'vi' ? 'Thần Thức Ba (Hồn Tu)' : lang === 'de' ? 'Geistesimpuls' : 'Spirit Pulse',
      requiresWeapon: false,
      isAvailable: true,
      weaponKind,
      damage: Math.max(12, Math.round((stats.dharmaAtk * 0.45 + stats.divineSense * 0.7) * honScale)),
      description:
        lang === 'vi'
          ? 'Công kích cơ bản dựa trên Thần Thức, Pháp Công & cảnh giới Hồn Tu. Khắc chế Cự Lực.'
          : lang === 'de'
          ? 'Skaliert mit Geistessinn, Dharma-ANG & Seelen-Reich. Stark gegen enorme Kraft.'
          : 'Scales with Divine Sense, Dharma ATK & Soul realm. Counters Enormous Power traits.'
    }
  ];
}
