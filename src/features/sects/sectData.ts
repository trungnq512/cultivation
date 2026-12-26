import { CultivatorState, SectAlignment } from '../../types/cultivation';
import { PHYSIQUE_REGISTRY } from '../physique/registry';
import { getAptitudePillBonusInfo } from '../providence/aptitudeSystem';

export type SectTier = 'HEAVENLY' | 'LOWER_HEAVENLY' | 'NORMAL';

export type SectSpecialtyCore = 'PHAP_TU' | 'THE_TU' | 'KHI_TU' | 'HON_TU';

export const SPECIALTY_CORE_META: Record<
  SectSpecialtyCore,
  {
    labelVi: string;
    labelEn: string;
    labelDe: string;
    badgeClass: string;
  }
> = {
  PHAP_TU: {
    labelVi: 'Pháp Tu',
    labelEn: 'Magicka',
    labelDe: 'Magicka',
    badgeClass: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-200'
  },
  THE_TU: {
    labelVi: 'Thể Tu',
    labelEn: 'Corporia',
    labelDe: 'Körper',
    badgeClass: 'border-amber-500/40 bg-amber-500/15 text-amber-200'
  },
  KHI_TU: {
    labelVi: 'Khí Tu',
    labelEn: 'Artifact',
    labelDe: 'Artefakt',
    badgeClass: 'border-rose-500/40 bg-rose-500/15 text-rose-200'
  },
  HON_TU: {
    labelVi: 'Hồn Tu',
    labelEn: 'Soul',
    labelDe: 'Seele',
    badgeClass: 'border-purple-500/40 bg-purple-500/15 text-purple-200'
  }
};

export interface SectDef {
  id: string;
  name: string;
  vietnameseName: string;
  germanName: string;
  alignment: SectAlignment;
  tier: SectTier;
  specialtyCore: SectSpecialtyCore;
  minAptitude: number;
  description: string;
  englishDescription: string;
  germanDescription: string;
  starterManualId: string;
  bonusTag: string;
}

export interface DiscipleRankDef {
  rank: number;
  name: string;
  vietnameseName: string;
  germanName: string;
  contributionCost: number;
}

export type HazardType = 'LAVA' | 'ICE' | 'GRAVITY' | 'THUNDER' | 'POISON' | 'VOID';

export interface TemperingEnvironmentDef {
  id: string;
  index: number;
  name: string;
  vietnameseName: string;
  germanName: string;
  hazardType: HazardType;
  tier: 1 | 2 | 3 | 4 | 5;
  sectAlignmentLock: SectAlignment | null; // null = Open World
  minDiscipleRank: number; // 0..4 (only enforced when sectAlignmentLock != null)
  minCorporiaMajor: number;
  damagePerTick: number;
  bodyExpPerTick: number;
  temperingPointsPerTick: number;
  resistanceGain: number;
  description: string;
  englishDescription: string;
  germanDescription: string;
}

export interface BodyAcupointDef {
  id: string;
  stage: 'SKIN' | 'FLESH' | 'TENDONS' | 'BONES' | 'MARROW' | 'ORGANS';
  name: string;
  vietnameseName: string;
  germanName: string;
  costTemperingPoints: number;
  costDaoPoints: number;
  requiredPredecessor?: string;
  bonusVitality: number;
  bonusPhysAtk: number;
  bonusPhysDef: number;
  meleeSkill: string;
  x: number;
  y: number;
}

export interface RankRequirement {
  rank: number;
  contributionCost: number;
  minPower: number;
  minAptitude: number;
  minRealm: number;
}

export const DISCIPLE_RANKS: DiscipleRankDef[] = [
  { rank: 0, name: 'Handyman Disciple', vietnameseName: 'Tạp Dịch Đệ Tử', germanName: 'Dienerschüler', contributionCost: 0 },
  { rank: 1, name: 'Outer Disciple', vietnameseName: 'Ngoại Môn Đệ Tử', germanName: 'Äußerer Schüler', contributionCost: 1200 },
  { rank: 2, name: 'Inner Disciple', vietnameseName: 'Nội Môn Đệ Tử', germanName: 'Innerer Schüler', contributionCost: 3500 },
  { rank: 3, name: 'Core Disciple', vietnameseName: 'Hạch Tâm Đệ Tử', germanName: 'Kernschüler', contributionCost: 8000 },
  { rank: 4, name: 'True Legacy', vietnameseName: 'Chân Truyền Đệ Tử', germanName: 'Wahrer Erbe', contributionCost: 18000 },
  { rank: 5, name: 'Grand Elder', vietnameseName: 'Thái Thượng Trưởng Lão', germanName: 'Großältester', contributionCost: 40000 }
];

const RANK_POWER_RATIOS = [0, 0.06, 0.14, 0.28, 0.5, 0.85];
const RANK_MIN_APTITUDES = [0, 80, 84, 88, 92, 96];

export function getSectBaseRealmIndex(tier: SectTier): number {
  if (tier === 'HEAVENLY') return 2;
  if (tier === 'LOWER_HEAVENLY') return 1;
  return 0;
}

export function getRankRequirements(
  rank: number,
  sect: Pick<SectDef, 'tier'> | null | undefined,
  sectTotalPower: number
): RankRequirement {
  const safeRank = Math.max(0, Math.min(DISCIPLE_RANKS.length - 1, rank));
  if (safeRank === 0) {
    return { rank: 0, contributionCost: 0, minPower: 0, minAptitude: 0, minRealm: 0 };
  }
  const baseRealm = getSectBaseRealmIndex(sect?.tier || 'NORMAL');
  return {
    rank: safeRank,
    contributionCost: DISCIPLE_RANKS[safeRank].contributionCost,
    minPower: Math.max(200, Math.round(Math.max(1000, sectTotalPower) * (RANK_POWER_RATIOS[safeRank] || 0.85))),
    minAptitude: RANK_MIN_APTITUDES[safeRank] || 80,
    minRealm: Math.min(7, baseRealm + (safeRank - 1))
  };
}

// 50 Sects: 25 Orthodox (5 Heavenly, 10 Lower Heavenly, 10 Normal) + 25 Demonic (5 Heavenly, 10 Lower Heavenly, 10 Normal)
const ORTHODOX_HEAVENLY = [
  ['Azure Sky Immortal Palace', 'Thanh Thiên Tiên Cung', 'Azurhimmel-Unsterblichenpalast'],
  ['Jade Void Sacred Hall', 'Ngọc Hư Thánh Điện', 'Jadeleere-Heilighalle'],
  ['Nine Stars Celestial Pavilion', 'Cửu Tinh Tiên Các', 'Neun-Sterne-Pavillon'],
  ['Primordial Sword Sanctuary', 'Hồng Mông Kiếm Vực', 'Ur-Schwert-Sanktuarium'],
  ['Golden Lotus Pure Land', 'Kim Liên Tịnh Thổ', 'Goldlotus-Reines-Land']
];

const ORTHODOX_LOWER_HEAVENLY = [
  ['Azure Cloud Sect', 'Thanh Vân Tông', 'Azurwolken-Sekte'],
  ['Violet Dawn Academy', 'Tử Tiêu Thư Viện', 'Violettmorgen-Akademie'],
  ['Soaring Crane Peak', 'Phi Hạc Phong', 'Fliegender-Kranich-Gipfel'],
  ['Brocade River Valley', 'Cẩm Giang Cốc', 'Brokatfluss-Tal'],
  ['Clear Moon Pavilion', 'Minh Nguyệt Các', 'Klarmond-Pavillon'],
  ['Wudang Spirit Peak', 'Linh Sơn Đạo Viện', 'Geisterberg-Akademie'],
  ['Emerald Bamboo Court', 'Bích Trúc Viện', 'Smaragdbambus-Hof'],
  ['Frost Jade Sanctuary', 'Băng Ngọc Điện', 'Frostjade-Heiligtum'],
  ['Sunflare Dojo', 'Dương Viêm Tông', 'Sonnenflammen-Sekte'],
  ['Harmonious Bell Abbey', 'Hòa Chung Tự', 'Harmonieglocken-Abtei']
];

const ORTHODOX_NORMAL = [
  ['Stone Bridge Pavilion', 'Thạch Kiều Môn', 'Steinbrücken-Tor'],
  ['White Deer Sect', 'Bạch Lộc Tông', 'Weißhirsch-Sekte'],
  ['Pine Wind Monastery', 'Tùng Phong Quan', 'Kiefernwind-Kloster'],
  ['Spring Mist Manor', 'Xuân Vụ Trang', 'Frühlingsnebel-Gut'],
  ['Iron Will Courtyard', 'Thiết Chí Đường', 'Eisenwille-Halle'],
  ['Riverbend Guild', 'Khúc Thủy Hội', 'Flussbiegung-Gilde'],
  ['Silver Leaf Pavilion', 'Ngân Diệp Các', 'Silberblatt-Pavillon'],
  ['Misty Creek Sect', 'Vân Khê Phái', 'Nebelbach-Sekte'],
  ['Cloud Swallow Gate', 'Vân Yến Môn', 'Wolkenschwalben-Tor'],
  ['Morning Dew Hall', 'Triều Lộ Đường', 'Morgentau-Halle']
];

const DEMONIC_HEAVENLY = [
  ['Nine Nether Abyssal Throne', 'Cửu U Ma Tọa', 'Neun-Unterwelt-Thron'],
  ['Blood Sea Sovereign Palace', 'Huyết Hải Ma Cung', 'Blutmeer-Kaiserpalast'],
  ['Ten-Thousand Soul Citadel', 'Vạn Hồn Ma Thành', 'Zehntausend-Seelen-Zitadelle'],
  ['Heaven-Devouring Demon Sect', 'Thôn Thiên Ma Tông', 'Himmelsverschlinger-Sekte'],
  ['Asura Crimson Sanctum', 'Tu La Huyết Điện', 'Asura-Purpursanktuarium']
];

const DEMONIC_LOWER_HEAVENLY = [
  ['Crimson Night Pavilion', 'Huyết Dạ Các', 'Purpurnacht-Pavillon'],
  ['Venomous Dragon Abyss', 'Độc Long Uyên', 'Giftdrachen-Abgrund'],
  ['Ghostly Bone Sanctuary', 'Bạch Cốt Tông', 'Geisterknochen-Sekte'],
  ['Shadow Moon Cult', 'Ảnh Nguyệt Giáo', 'Schattenmond-Kult'],
  ['Hellfire Forge Sect', 'U Minh Hỏa Tông', 'Höllenfeuer-Sekte'],
  ['Soul-Reaping Manor', 'Đoạt Hồn Trang', 'Seelenernter-Gut'],
  ['Dark Thunder Valley', 'Hắc Lôi Cốc', 'Dunkeldonner-Tal'],
  ['Abyssal Mirror Hall', 'U Kính Ma Đường', 'Abgrundspiegel-Halle'],
  ['Phantom Mist Gate', 'Huyễn Vụ Ma Môn', 'Phantomnebel-Tor'],
  ['Nether Frost Pavilion', 'Hàn U Ma Các', 'Unterweltfrost-Pavillon']
];

const DEMONIC_NORMAL = [
  ['Black Fang Gang', 'Hắc Nha Bang', 'Schwarzzahn-Bande'],
  ['Withered Bone Hall', 'Khô Cốt Đường', 'Verdorrter-Knochen-Halle'],
  ['Red Scorpion Valley', 'Xích Hạt Cốc', 'Rotskorpion-Tal'],
  ['Gloom Raven Sect', 'Ám Nha Phái', 'Düsterkrähen-Sekte'],
  ['Broken Blade Cult', 'Đoạn Đao Giáo', 'Zerbrochene-Klinge-Kult'],
  ['Corpse Mist Cave', 'Thi Vụ Động', 'Leichennebel-Höhle'],
  ['Night Owl Syndicate', 'Dạ Miêu Môn', 'Nachteulen-Tor'],
  ['Blood Wolf Den', 'Huyết Lang Trại', 'Blutwolf-Lager'],
  ['Rust Iron Demon Gate', 'Hắc Thiết Môn', 'Schwarzeisen-Dämonentor'],
  ['Cold Shadow House', 'Lãnh Ảnh Lâu', 'Kalter-Schatten-Haus']
];

function inferSpecialtyCore(enName: string, idx: number): SectSpecialtyCore {
  const lower = enName.toLowerCase();
  if (lower.includes('sword') || lower.includes('blade') || lower.includes('forge') || lower.includes('iron') || lower.includes('bell')) {
    return 'KHI_TU';
  }
  if (lower.includes('soul') || lower.includes('ghost') || lower.includes('phantom') || lower.includes('moon') || lower.includes('mirror') || lower.includes('nether') || lower.includes('shadow')) {
    return 'HON_TU';
  }
  if (lower.includes('blood') || lower.includes('bone') || lower.includes('asura') || lower.includes('wolf') || lower.includes('fang') || lower.includes('scorpion') || lower.includes('venom')) {
    return 'THE_TU';
  }
  if (lower.includes('cloud') || lower.includes('lotus') || lower.includes('sky') || lower.includes('mist') || lower.includes('dew') || lower.includes('river') || lower.includes('frost') || lower.includes('sun')) {
    return 'PHAP_TU';
  }
  const order: SectSpecialtyCore[] = ['PHAP_TU', 'THE_TU', 'KHI_TU', 'HON_TU'];
  return order[idx % order.length];
}

function buildSectGroup(
  list: string[][],
  alignment: SectAlignment,
  tier: SectTier,
  minAptitude: number,
  prefix: string
): SectDef[] {
  const coreToManual: Record<SectSpecialtyCore, string> = {
    PHAP_TU: 'manual_azure_qi',
    THE_TU: 'manual_iron_bone',
    KHI_TU: 'manual_jade_sword',
    HON_TU: 'manual_astral_soul'
  };
  return list.map(([en, vi, de], idx) => {
    const specialtyCore = inferSpecialtyCore(en, idx + (alignment === 'DEMONIC' ? 1 : 0));
    const reqApt = minAptitude + (tier === 'HEAVENLY' ? idx * 2 : idx);
    const specVi = SPECIALTY_CORE_META[specialtyCore].labelVi;
    const specEn = SPECIALTY_CORE_META[specialtyCore].labelEn;
    return {
      id: `${prefix}_${idx + 1}`,
      name: en,
      vietnameseName: vi,
      germanName: de,
      alignment,
      tier,
      specialtyCore,
      minAptitude: reqApt,
      description:
        alignment === 'ORTHODOX'
          ? `Chính Đạo ${tier === 'HEAVENLY' ? 'Thiên Tông' : tier === 'LOWER_HEAVENLY' ? 'Hạ Thiên Tông' : 'Thường Môn'} · Chuyên ${specVi} · Tư Chất ${reqApt}+.`
          : `Ma Đạo ${tier === 'HEAVENLY' ? 'Thiên Tông' : tier === 'LOWER_HEAVENLY' ? 'Hạ Thiên Tông' : 'Thường Môn'} · Chuyên ${specVi} · Tư Chất ${reqApt}+.`,
      englishDescription: `${alignment === 'ORTHODOX' ? 'Orthodox' : 'Demonic'} ${tier.replace('_', ' ')} Sect · Best for ${specEn} · Min Aptitude ${reqApt}.`,
      germanDescription: `${alignment === 'ORTHODOX' ? 'Orthodoxe' : 'Dämonische'} Sekte · Spezialität ${SPECIALTY_CORE_META[specialtyCore].labelDe} · Min. Begabung ${reqApt}.`,
      starterManualId: coreToManual[specialtyCore],
      bonusTag: specVi
    };
  });
}

export const FIFTY_SECTS: SectDef[] = [
  ...buildSectGroup(ORTHODOX_HEAVENLY, 'ORTHODOX', 'HEAVENLY', 78, 'sect_orth_heaven'),
  ...buildSectGroup(ORTHODOX_LOWER_HEAVENLY, 'ORTHODOX', 'LOWER_HEAVENLY', 52, 'sect_orth_lower'),
  ...buildSectGroup(ORTHODOX_NORMAL, 'ORTHODOX', 'NORMAL', 18, 'sect_orth_norm'),
  ...buildSectGroup(DEMONIC_HEAVENLY, 'DEMONIC', 'HEAVENLY', 78, 'sect_demon_heaven'),
  ...buildSectGroup(DEMONIC_LOWER_HEAVENLY, 'DEMONIC', 'LOWER_HEAVENLY', 52, 'sect_demon_lower'),
  ...buildSectGroup(DEMONIC_NORMAL, 'DEMONIC', 'NORMAL', 18, 'sect_demon_norm')
];

export function calculateCultivatorAptitude(cultivator: CultivatorState): number {
  const phy = PHYSIQUE_REGISTRY[cultivator.specialPhysique?.id || 'physique_mortal_none'];
  const phyRank = phy?.potentialRank || 25;
  const rootPurity = cultivator.destiny?.spiritualRoot?.purity || 40;
  const bloodPurity = cultivator.destiny?.bloodline?.purityPercentage || 40;
  const daoComp = Math.min(100, (cultivator.destiny?.daoBone?.comprehensionBonusPercent || 0.15) * 200);
  const baseScore = Math.max(
    10,
    Math.min(100, Math.round(phyRank * 0.42 + rootPurity * 0.25 + bloodPurity * 0.2 + daoComp * 0.13))
  );
  const pillBonus = getAptitudePillBonusInfo(cultivator.aptitudePillProgressPercent).bonusPoints;
  return Math.min(105, baseScore + pillBonus);
}

// 50 Tempering Environments (24 Open World + 13 Orthodox Sect-Exclusive + 13 Demonic Sect-Exclusive)
const OPEN_WORLD_ZONES: [string, string, string, HazardType, 1 | 2 | 3 | 4 | 5][] = [
  ['Ember Foothills', 'Chân Núi Tro Tàn', 'Glut-Vorgebirge', 'LAVA', 1],
  ['Cinder Creek', 'Suối Xích Hỏa', 'Aschebach', 'LAVA', 1],
  ['Frostwind Ridge', 'Đỉnh Hàn Phong', 'Frostwindgrat', 'ICE', 1],
  ['Glacier Shallow', 'Băng Xuyên Nông', 'Gletscherfurt', 'ICE', 1],
  ['Heavy Stone Quarry', 'Mỏ Đá Trọng Lực', 'Schwersteinbruch', 'GRAVITY', 1],
  ['Thunderstep Crag', 'Vách Đá Lôi Minh', 'Donnerschritt-Klippe', 'THUNDER', 1],
  ['Mire Poison Bog', 'Đầm Lầy Độc Khí', 'Giftsumpf', 'POISON', 2],
  ['Molten Copper Pit', 'Hố Đồng Nung Chảy', 'Kupferglutgrube', 'LAVA', 2],
  ['Permafrost Canyon', 'Hẻm Băng Vĩnh Cửu', 'Permafrost-Schlucht', 'ICE', 2],
  ['Crushing Mesa', 'Cao Nguyên Trầm Trọng', 'Druck-Tafelberg', 'GRAVITY', 2],
  ['Stormcaller Plateau', 'Bình Nguyên Gọi Sét', 'Sturmrufer-Plateau', 'THUNDER', 2],
  ['Noxious Marsh', 'Đầm Chướng Khí', 'Verpestete Marsch', 'POISON', 2],
  ['Magma Caldera', 'Miệng Núi Lửa Cổ', 'Magma-Caldera', 'LAVA', 3],
  ['Rimeheart Cavern', 'Động Tâm Băng Giá', 'Raureif-Höhle', 'ICE', 3],
  ['Iron Mountain Core', 'Lõi Thiết Sơn', 'Eisenberg-Kern', 'GRAVITY', 3],
  ['Lightning Gorge', 'Hạp Cốc Thiên Lôi', 'Blitzschlucht', 'THUNDER', 3],
  ['Rift Mist Hollow', 'Hố Sương Hư Không', 'Rissnebel-Senke', 'VOID', 3],
  ['Venom Mist Peak', 'Đỉnh Độc Vụ', 'Giftnebel-Gipfel', 'POISON', 3],
  ['Solar Furnace Desert', 'Sa Mạc Lò Mặt trời', 'Sonnenofen-Wüste', 'LAVA', 4],
  ['Absolute Zero Trench', 'Rãnh Không Độ', 'Absolut-Null-Graben', 'ICE', 4],
  ['Titan Gravity Well', 'Giếng Trọng Lực Thái Cổ', 'Titanen-Schwerkraftbrunnen', 'GRAVITY', 4],
  ['Nine-Heaven Thunder Sea', 'Biển Sét Cửu Thiên', 'Neunhimmel-Donnermeer', 'THUNDER', 4],
  ['Astral Rift Abyss', 'Vực Thẳm Tinh Giới', 'Astralriss-Abgrund', 'VOID', 5],
  ['Primordial Chaos Trench', 'Hỗn Độn Cổ Uyên', 'Urchaos-Graben', 'VOID', 5]
];

const ORTHODOX_SECT_ZONES: [string, string, string, HazardType, number][] = [
  ['Sect Copper Bell Yard', 'Sân Chuông Đồng Tông Môn', 'Kupferglocken-Hof', 'GRAVITY', 0],
  ['Initiate Flame Kiln', 'Lò Lửa Ngoại Môn', 'Novizen-Flammenofen', 'LAVA', 0],
  ['Clear Spring Ice Pool', 'Hồ Băng Thanh Tuyền', 'Klarquell-Eisbecken', 'ICE', 0],
  ['Inner Sect Lightning Pillar', 'Trụ Sét Nội Môn', 'Donnersäule', 'THUNDER', 1],
  ['Jade Gravity Chamber', 'Thất Trọng Lực Ngọc Hư', 'Jadeschwerkraft-Kammer', 'GRAVITY', 1],
  ['Purifying Herbal Spring', 'Suối Dược Tẩy Tủy', 'Reinigungskräuterquelle', 'POISON', 1],
  ['Core Starlight Crucible', 'Lò Tinh Quang Hạch Tâm', 'Sternenlicht-Tiegel', 'LAVA', 2],
  ['Glacial Dao Stele Hall', 'Đài Băng Đạo Hạch Tâm', 'Eis-Dao-Stelenhalle', 'ICE', 2],
  ['Azure Thunder Trial Hall', 'Điện Lôi Đỉnh Chân Truyền', 'Azurdonner-Prüfungshalle', 'THUNDER', 3],
  ['Celestial Sun Forge', 'Thiên Dương Thần Lô', 'Himmelssonnen-Schmiede', 'LAVA', 3],
  ['Immortal Gravity Sanctum', 'Thánh Địa Trọng Lực Tiên Tông', 'Unsterbliche Schwerkraftkammer', 'GRAVITY', 3],
  ['Void Dao Meditation Spire', 'Tháp Hư Không Thái Thượng', 'Leere-Meditationsspitze', 'VOID', 4],
  ['Nine-Heaven Sovereign Altar', 'Tế Đàn Cửu Thiên Thánh Tông', 'Souverän-Altar', 'THUNDER', 4]
];

const DEMONIC_SECT_ZONES: [string, string, string, HazardType, number][] = [
  ['Outer Blood Cauldron', 'Vạc Huyết Ngoại Môn', 'Äußerer Blutkessel', 'POISON', 0],
  ['Black Flame Pit', 'Hố Hắc Viêm Ma Tông', 'Schwarzflammen-Grube', 'LAVA', 0],
  ['Ghostly Chill Crypt', 'Hầm Hàn Khí Ma Điện', 'Geisterkälte-Gruft', 'ICE', 0],
  ['Demon Gravity Cage', 'Lồng Trọng Lực Nội Môn', 'Dämonen-Schwerkraftkäfig', 'GRAVITY', 1],
  ['Venomous Centipede Cavern', 'Động Độc Ngô Công', 'Gift-Tausendfüßler-Höhle', 'POISON', 1],
  ['Nether Thunder Altar', 'Đàn U Lôi Ma Phái', 'Unterweltdonner-Altar', 'THUNDER', 1],
  ['Boiling Blood Sea', 'Biển Huyết Sôi Hạch Tâm', 'Kochendes Blutmeer', 'LAVA', 2],
  ['Nine-Nether Frost Well', 'Giếng Hàn Cửu U', 'Neun-Unterwelt-Frostbrunnen', 'ICE', 2],
  ['Asura War Gravity Field', 'Trường Trọng Lực Tu La', 'Asura-Schwerkraftfeld', 'GRAVITY', 3],
  ['Ten-Thousand Poison Pool', 'Vạn Độc Trì Chân Truyền', 'Zehntausend-Gift-Teich', 'POISON', 3],
  ['Abyssal Crimson Spire', 'Tháp Huyết Uyên Chân Truyền', 'Abgrund-Purpurspitze', 'THUNDER', 3],
  ['Heaven-Devouring Void Rift', 'Khe Thôn Thiên Thái Thượng', 'Himmelsverschlinger-Riss', 'VOID', 4],
  ['Sovereign Hellfire Throne', 'Ma Tọa Địa Ngục Thái Thượng', 'Höllenfeuer-Thron', 'LAVA', 4]
];

export const TEMPERING_ENVIRONMENTS: TemperingEnvironmentDef[] = [
  ...OPEN_WORLD_ZONES.map(([en, vi, de, hazardType, tier], idx) => ({
    id: `env_open_${idx + 1}`,
    index: idx + 1,
    name: en,
    vietnameseName: vi,
    germanName: de,
    hazardType,
    tier,
    sectAlignmentLock: null,
    minDiscipleRank: 0,
    minCorporiaMajor: Math.max(0, tier - 1),
    damagePerTick: 8 * tier + idx * 2,
    bodyExpPerTick: 28 * tier * tier + idx * 12,
    temperingPointsPerTick: 2 + tier,
    resistanceGain: 1 + Math.floor(tier / 2),
    description: `Môi trường rèn thể tự do Cấp ${tier} (${hazardType}).`,
    englishDescription: `Open-world Tier ${tier} ${hazardType.toLowerCase()} tempering zone.`,
    germanDescription: `Offene Stufe-${tier}-${hazardType}-Abhärtungszone.`
  })),
  ...ORTHODOX_SECT_ZONES.map(([en, vi, de, hazardType, minRank], idx) => {
    const tier = (Math.min(5, minRank + 1) as 1 | 2 | 3 | 4 | 5);
    return {
      id: `env_orth_${idx + 1}`,
      index: 25 + idx,
      name: en,
      vietnameseName: vi,
      germanName: de,
      hazardType,
      tier,
      sectAlignmentLock: 'ORTHODOX' as const,
      minDiscipleRank: minRank,
      minCorporiaMajor: Math.max(0, minRank),
      damagePerTick: 14 * tier + idx * 3,
      bodyExpPerTick: 55 * tier * tier + idx * 25,
      temperingPointsPerTick: 4 + tier * 2,
      resistanceGain: 2 + tier,
      description: `Thánh địa Chính Đạo · Yêu cầu ${DISCIPLE_RANKS[minRank].vietnameseName}.`,
      englishDescription: `Orthodox Sect Sanctum · Requires ${DISCIPLE_RANKS[minRank].name}.`,
      germanDescription: `Orthodoxes Heiligtum · Erfordert ${DISCIPLE_RANKS[minRank].germanName}.`
    };
  }),
  ...DEMONIC_SECT_ZONES.map(([en, vi, de, hazardType, minRank], idx) => {
    const tier = (Math.min(5, minRank + 1) as 1 | 2 | 3 | 4 | 5);
    return {
      id: `env_demon_${idx + 1}`,
      index: 38 + idx,
      name: en,
      vietnameseName: vi,
      germanName: de,
      hazardType,
      tier,
      sectAlignmentLock: 'DEMONIC' as const,
      minDiscipleRank: minRank,
      minCorporiaMajor: Math.max(0, minRank),
      damagePerTick: 16 * tier + idx * 3,
      bodyExpPerTick: 60 * tier * tier + idx * 28,
      temperingPointsPerTick: 4 + tier * 2,
      resistanceGain: 2 + tier,
      description: `Cấm địa Ma Tông · Yêu cầu ${DISCIPLE_RANKS[minRank].vietnameseName}.`,
      englishDescription: `Demonic Sect Forbidden Ground · Requires ${DISCIPLE_RANKS[minRank].name}.`,
      germanDescription: `Dämonisches Sperrgebiet · Erfordert ${DISCIPLE_RANKS[minRank].germanName}.`
    };
  })
];

export const BODY_ACUPOINTS: BodyAcupointDef[] = [
  { id: 'acu_skin_1', stage: 'SKIN', name: 'Iron Epidermis', vietnameseName: 'Thiết Bì Huyệt', germanName: 'Eisenhaut-Punkt', costTemperingPoints: 10, costDaoPoints: 10, bonusVitality: 60, bonusPhysAtk: 8, bonusPhysDef: 12, meleeSkill: 'Iron Palm', x: 50, y: 12 },
  { id: 'acu_skin_2', stage: 'SKIN', name: 'Jade Membrane', vietnameseName: 'Ngọc Mô Huyệt', germanName: 'Jadehaut-Punkt', costTemperingPoints: 15, costDaoPoints: 15, requiredPredecessor: 'acu_skin_1', bonusVitality: 90, bonusPhysAtk: 10, bonusPhysDef: 16, meleeSkill: 'Stone Skin', x: 35, y: 24 },
  { id: 'acu_flesh_1', stage: 'FLESH', name: 'Bull Muscle Gate', vietnameseName: 'Ngưu Lực Nhục Huyệt', germanName: 'Stiermuskel-Tor', costTemperingPoints: 25, costDaoPoints: 20, requiredPredecessor: 'acu_skin_2', bonusVitality: 140, bonusPhysAtk: 20, bonusPhysDef: 20, meleeSkill: 'Crushing Fist', x: 65, y: 28 },
  { id: 'acu_flesh_2', stage: 'FLESH', name: 'Crimson Flesh Core', vietnameseName: 'Xích Nhục Đan Huyệt', germanName: 'Purpurfleisch-Kern', costTemperingPoints: 35, costDaoPoints: 25, requiredPredecessor: 'acu_flesh_1', bonusVitality: 180, bonusPhysAtk: 25, bonusPhysDef: 24, meleeSkill: 'Tiger Rush', x: 50, y: 40 },
  { id: 'acu_tendon_1', stage: 'TENDONS', name: 'Coiled Dragon Sinew', vietnameseName: 'Bàn Long Cân Huyệt', germanName: 'Drachensehnen-Punkt', costTemperingPoints: 50, costDaoPoints: 35, requiredPredecessor: 'acu_flesh_2', bonusVitality: 220, bonusPhysAtk: 35, bonusPhysDef: 28, meleeSkill: 'Dragon Whip Kick', x: 32, y: 52 },
  { id: 'acu_bone_1', stage: 'BONES', name: 'Jade Pillar Spine', vietnameseName: 'Ngọc Trụ Cốt Huyệt', germanName: 'Jadesäulen-Knochen', costTemperingPoints: 75, costDaoPoints: 50, requiredPredecessor: 'acu_tendon_1', bonusVitality: 320, bonusPhysAtk: 45, bonusPhysDef: 42, meleeSkill: 'Mountain Breaker', x: 68, y: 56 },
  { id: 'acu_marrow_1', stage: 'MARROW', name: 'Frost-Fire Marrow', vietnameseName: 'Băng Hỏa Tủy Huyệt', germanName: 'Frostfeuer-Mark', costTemperingPoints: 110, costDaoPoints: 75, requiredPredecessor: 'acu_bone_1', bonusVitality: 460, bonusPhysAtk: 65, bonusPhysDef: 55, meleeSkill: 'Marrow Surge', x: 50, y: 70 },
  { id: 'acu_organ_1', stage: 'ORGANS', name: 'Five-Element Viscera', vietnameseName: 'Ngũ Hành Tạng Phủ', germanName: 'Fünf-Elemente-Organe', costTemperingPoints: 160, costDaoPoints: 110, requiredPredecessor: 'acu_marrow_1', bonusVitality: 700, bonusPhysAtk: 95, bonusPhysDef: 85, meleeSkill: 'Immortal Titan Roar', x: 50, y: 86 }
];

export const HEART_DEMON_RIDDLES: {
  id: string;
  promptVi: string;
  promptEn: string;
  promptDe: string;
  choices: {
    labelVi: string;
    labelEn: string;
    labelDe: string;
    correct: boolean;
  }[];
}[] = [
  {
    id: 'riddle_mirror',
    promptVi: 'Tâm Ma hóa thân thành chính ngươi, hứa ban cho vạn năm tu vi nếu ngươi từ bỏ Đạo Tâm. Ngươi chọn điều gì?',
    promptEn: 'The Heart Demon mirrors your form, offering ten thousand years of cultivation if you abandon your Dao Heart. What is your answer?',
    promptDe: 'Der Herzdämon bietet dir zehntausend Jahre Kultivierung, wenn du dein Dao-Herz aufgibst. Was wählst du?',
    choices: [
      { labelVi: 'Chấp nhận sức mạnh giả tạo', labelEn: 'Accept the borrowed power', labelDe: 'Die geliehene Macht annehmen', correct: false },
      { labelVi: 'Phá bỏ huyễn ảnh, giữ vững bản tâm', labelEn: 'Shatter the illusion and uphold my Dao Heart', labelDe: 'Die Illusion zerschmettern und das Dao wahren', correct: true },
      { labelVi: 'Trốn tránh vào giấc mộng vô tận', labelEn: 'Retreat into an endless dream', labelDe: 'In einen endlosen Traum fliehen', correct: false }
    ]
  },
  {
    id: 'riddle_karma',
    promptVi: 'Giữa biển oán hồn gào thét đòi báo ân oán, thần thức ngươi nên đối đãi ra sao?',
    promptEn: 'Amidst a sea of wailing karmic phantoms demanding vengeance, how should your Divine Sense respond?',
    promptDe: 'Inmitten eines Meeres aus klagenden Karma-Phantomen: Wie soll dein Geistessinn reagieren?',
    choices: [
      { labelVi: 'Tĩnh tâm quán chiếu, hóa giải chấp niệm', labelEn: 'Observe with stillness and dissolve attachment', labelDe: 'Mit Ruhe beobachten und Anhaftung lösen', correct: true },
      { labelVi: 'Cuồng nộ đồ sát toàn bộ huyễn cảnh', labelEn: 'Slaughter everything in blind rage', labelDe: 'Alles in blinder Wut vernichten', correct: false },
      { labelVi: 'Đầu hàng trước nỗi sợ hãi', labelEn: 'Submit to dread and remorse', labelDe: 'Der Furcht nachgeben', correct: false }
    ]
  }
];
