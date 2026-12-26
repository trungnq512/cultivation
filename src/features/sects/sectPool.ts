import {
  AppLanguage,
  CultivatorState,
  ItemQuality,
  MissionRank,
  MissionRiskLevel,
  SectAlignment,
  SectMission,
  SectWorldState,
  WeaponKind
} from '../../types/cultivation';
import { FIFTY_SECTS, SPECIALTY_CORE_META, SectDef, SectSpecialtyCore, SectTier } from './sectData';
import { OUTER_REALM_ZONES } from '../bestiary/outerRealmHierarchy';
import { PAVILION_BY_GROUP } from './pavilionCatalog';
import { EntityStatSheet } from '../stats/types';
import { buildSectNpcStatSheet } from '../stats/entity-stats';

export interface ExtendedSectDef extends SectDef {
  power: number;
}

export type TreasureEffectType =
  | 'SHIELD_BURST'
  | 'LIFE_DRAIN'
  | 'ARMOR_PIERCE'
  | 'THUNDER_STRIKE'
  | 'SOUL_WARD';

export interface SectMemberTreasure {
  id: string;
  name: string;
  vietnameseName: string;
  germanName: string;
  kind: 'DHARMA' | 'MAGIC';
  weaponKind: WeaponKind;
  quality: ItemQuality;
  bonusAtk: number;
  bonusDef: number;
  bonusHp: number;
  effectType: TreasureEffectType;
  effectChance: number; // 0..1
  effectPower: number;
  skillLabelVi: string;
  skillLabelEn: string;
  skillLabelDe: string;
}

export interface SectMemberDefender {
  id: string;
  rankIndex: number; // 0..5 (5 = Sect Leader)
  rankTitleVi: string;
  rankTitleEn: string;
  rankTitleDe: string;
  name: string;
  power: number;
  maxHp: number;
  atk: number;
  def: number;
  speed?: number;
  reflection?: number;
  reaction?: number;
  isLeader: boolean;
  isBeastClone?: boolean;
  beastCloneSourceZone?: string;
  treasure: SectMemberTreasure;
  statSheet?: EntityStatSheet;
}

export interface SectTierBonus {
  alchemyRateBonus: number;
  herbSpeedMultiplier: number;
  beastExpMultiplier: number;
  qiSurgeBonusPercent: number;
  cliffDaoReward: number;
  forgeDiscountPercent: number;
  specialtyCore: SectSpecialtyCore | null;
  specialtyExpBonusPercent: number;
}

// Deterministic hash helper so all 1,000+ sects & rosters stay stable across saves
function hashStr(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

// Base power calculation for the 50 curated sects
function basePowerForSect(tier: SectTier, seed: number): number {
  const variance = (seed % 1000) / 1000;
  if (tier === 'HEAVENLY') return Math.round(180000 + variance * 950000);
  if (tier === 'LOWER_HEAVENLY') return Math.round(28000 + variance * 140000);
  return Math.round(1800 + variance * 19000);
}

// Curated trilingual matrices (Proper Vietnamese diacritics, Zero Han characters)
const ORTH_PREFIXES: [string, string, string][] = [
  ['Azure', 'Thanh', 'Azur'],
  ['Jade', 'Ngọc', 'Jade'],
  ['Golden', 'Kim', 'Gold'],
  ['Celestial', 'Thiên', 'Himmels'],
  ['Cloud', 'Vân', 'Wolken'],
  ['Lotus', 'Liên', 'Lotus'],
  ['Silver', 'Ngân', 'Silber'],
  ['Starlight', 'Tinh', 'Sternen'],
  ['Dawn', 'Thăng', 'Morgen'],
  ['Breeze', 'Phong', 'Wind'],
  ['Frost', 'Băng', 'Frost'],
  ['Clear', 'Minh', 'Klar'],
  ['Pine', 'Tùng', 'Kiefern'],
  ['Emerald', 'Bích', 'Smaragd'],
  ['Harmony', 'Hòa', 'Harmonie'],
  ['Radiant', 'Quang', 'Strahlen']
];

const ORTH_ROOTS: [string, string, string][] = [
  ['Peak', 'Phong', 'Gipfel'],
  ['River', 'Giang', 'Fluss'],
  ['Artifact', 'Khí', 'Artefakt'],
  ['Moon', 'Nguyệt', 'Mond'],
  ['Bamboo', 'Trúc', 'Bambus'],
  ['Crane', 'Hạc', 'Kranich'],
  ['Sun', 'Dương', 'Sonnen'],
  ['Bell', 'Chung', 'Glocken'],
  ['Spring', 'Tuyền', 'Quell'],
  ['Blossom', 'Hoa', 'Blüten']
];

const ORTH_SUFFIXES: [string, string, string][] = [
  ['Sect', 'Tông', 'Sekte'],
  ['Pavilion', 'Các', 'Pavillon'],
  ['Palace', 'Cung', 'Palast'],
  ['Hall', 'Đường', 'Halle'],
  ['Academy', 'Viện', 'Akademie'],
  ['Gate', 'Môn', 'Tor']
];

const DEMON_PREFIXES: [string, string, string][] = [
  ['Crimson', 'Huyết', 'Purpur'],
  ['Nether', 'Cửu U', 'Unterwelt'],
  ['Shadow', 'Ảnh', 'Schatten'],
  ['Venom', 'Độc', 'Gift'],
  ['Abyssal', 'U Minh', 'Abgrund'],
  ['Scarlet', 'Xích', 'Blut'],
  ['Phantom', 'Huyễn', 'Phantom'],
  ['Asura', 'Tu La', 'Asura'],
  ['Bone', 'Cốt', 'Knochen'],
  ['Obsidian', 'Hắc', 'Obsidian'],
  ['Void', 'Hư', 'Leere'],
  ['Raven', 'Ám Nha', 'Krähen'],
  ['Night', 'Dạ', 'Nacht'],
  ['Black Thunder', 'Hắc Lôi', 'Donner'],
  ['Iron', 'Thiết', 'Eisen'],
  ['Scorpion', 'Hạt', 'Skorpion']
];

const DEMON_ROOTS: [string, string, string][] = [
  ['Soul', 'Hồn', 'Seelen'],
  ['Fang', 'Nha', 'Zahn'],
  ['Flame', 'Viêm', 'Flammen'],
  ['Frost', 'Hàn', 'Frost'],
  ['Blade', 'Đao', 'Klingen'],
  ['Skull', 'Lâu', 'Schädel'],
  ['Dragon', 'Long', 'Drachen'],
  ['Mirror', 'Kính', 'Spiegel'],
  ['Mist', 'Vụ', 'Nebel'],
  ['Wolf', 'Lang', 'Wolf']
];

const DEMON_SUFFIXES: [string, string, string][] = [
  ['Cult', 'Giáo', 'Kult'],
  ['Citadel', 'Thành', 'Zitadelle'],
  ['Demon Sect', 'Ma Tông', 'Sekte'],
  ['Stronghold', 'Trại', 'Lager'],
  ['Sanctum', 'Ma Điện', 'Sanktuarium'],
  ['Valley', 'Cốc', 'Tal']
];

const LEADER_SURNAMES = ['Lâm', 'Tô', 'Diệp', 'Cố', 'Tiêu', 'Hàn', 'Trần', 'Mạc', 'Sở', 'Tần', 'Bạch', 'Long', 'Thẩm', 'Nghiêm', 'La', 'Phong'];
const LEADER_GIVEN = ['Vô Kỵ', 'Thiên Minh', 'Thanh Phong', 'Tử Vân', 'Huyền', 'Minh Nguyệt', 'Kiếm Tâm', 'Phi Vũ', 'Dịch Thần', 'Linh', 'Hạo', 'Vinh', 'Khoa', 'Minh', 'Khải', 'Tùng'];

const TREASURE_PREFIX: [string, string, string, TreasureEffectType, string, string, string][] = [
  ['Astral Mirror', 'Kính Tinh Thần', 'Astralspiegel', 'SOUL_WARD', 'Kháng Sát Thương Hồn', 'Soul Ward Shield', 'Seelenschutzschild'],
  ['Blood Fang', 'Huyết Nha', 'Blutzahn', 'LIFE_DRAIN', 'Hút Huyết Khí', 'Crimson Life Drain', 'Lebensraub'],
  ['Heaven Breaker', 'Phá Thiên', 'Himmelsbrecher', 'ARMOR_PIERCE', 'Phá Giáp Hộ Thể', 'Armor Pierce Strike', 'Rüstungsbrecher'],
  ['Thunder Seal', 'Lôi Ấn', 'Donnersiegel', 'THUNDER_STRIKE', 'Kích Phát Thiên Lôi', 'Thunder Chain Surge', 'Donnerschlag'],
  ['Jade Pagoda', 'Ngọc Tháp', 'Jadepagode', 'SHIELD_BURST', 'Bộc Phát Linh Thuẫn', 'Jade Shield Burst', 'Jadeschild-Stoß']
];

const TREASURE_FORMS: [string, string, string, 'DHARMA' | 'MAGIC', WeaponKind][] = [
  ['Sword', 'Kiếm', 'Schwert', 'MAGIC', 'SWORD'],
  ['Saber', 'Đao', 'Säbel', 'MAGIC', 'SABER'],
  ['Spear', 'Thương', 'Speer', 'MAGIC', 'SPEAR'],
  ['Bell', 'Chung', 'Glocke', 'DHARMA', 'STAFF'],
  ['Banner', 'Phiên', 'Banner', 'DHARMA', 'FAN'],
  ['Gourd', 'Hồ Lô', 'Kürbis', 'DHARMA', 'NONE'],
  ['Seal', 'Bảo Ấn', 'Siegel', 'DHARMA', 'NONE'],
  ['Bow', 'Cung', 'Bogen', 'MAGIC', 'BOW']
];

const CORE_LIST: SectSpecialtyCore[] = ['PHAP_TU', 'THE_TU', 'KHI_TU', 'HON_TU'];
const CORE_TO_MANUAL: Record<SectSpecialtyCore, string> = {
  PHAP_TU: 'manual_azure_qi',
  THE_TU: 'manual_iron_bone',
  KHI_TU: 'manual_jade_sword',
  HON_TU: 'manual_astral_soul'
};

function generateAllSects(): ExtendedSectDef[] {
  const result: ExtendedSectDef[] = FIFTY_SECTS.map(s => ({
    ...s,
    power: basePowerForSect(s.tier, hashStr(s.id))
  }));

  let idx = 0;
  // Generate 576 Orthodox + 576 Demonic = 1,152 procedural sects -> 1,202 TOTAL sects
  const generateAlignment = (
    alignment: SectAlignment,
    prefixes: [string, string, string][],
    roots: [string, string, string][],
    suffixes: [string, string, string][]
  ) => {
    for (let p = 0; p < prefixes.length; p++) {
      for (let r = 0; r < roots.length; r++) {
        for (let s = 0; s < 3; s++) {
          const suf = suffixes[(p + r + s) % suffixes.length];
          idx += 1;
          const id = `sect_gen_${alignment === 'ORTHODOX' ? 'o' : 'd'}_${idx}`;
          const h = hashStr(id);
          const roll = h % 100;
          const tier: SectTier = roll < 8 ? 'HEAVENLY' : roll < 40 ? 'LOWER_HEAVENLY' : 'NORMAL';
          const specialtyCore = CORE_LIST[h % CORE_LIST.length];
          const specMeta = SPECIALTY_CORE_META[specialtyCore];
          const minAptitude =
            tier === 'HEAVENLY' ? 76 + (h % 16) : tier === 'LOWER_HEAVENLY' ? 48 + (h % 20) : 14 + (h % 22);
          const pre = prefixes[p];
          const root = roots[r];
          const ordTag = s === 0 ? '' : s === 1 ? ' Branch' : ' Order';
          const ordTagDe = s === 0 ? '' : s === 1 ? ' Zweig' : ' Hoch';

          const enName = `${pre[0]} ${root[0]} ${suf[0]}${ordTag}`;
          const viName =
            s === 0
              ? `${pre[1]} ${root[1]} ${suf[1]}`
              : s === 1
              ? `${pre[1]} ${root[1]} ${suf[1]} (Phân Đà)`
              : `${alignment === 'ORTHODOX' ? 'Thượng' : 'Đại'} ${pre[1]} ${root[1]} ${suf[1]}`;
          const deName = `${pre[2]}-${root[2]}-${suf[2]}${ordTagDe}`;
          const power = basePowerForSect(tier, h);

          result.push({
            id,
            name: enName,
            vietnameseName: viName,
            germanName: deName,
            alignment,
            tier,
            specialtyCore,
            minAptitude,
            power,
            description:
              alignment === 'ORTHODOX'
                ? `Chính Đạo ${tier === 'HEAVENLY' ? 'Thiên Tông' : tier === 'LOWER_HEAVENLY' ? 'Hạ Thiên Tông' : 'Thường Môn'} · Chuyên ${specMeta.labelVi} · Tư Chất ${minAptitude}+ · Lực Chiến ${power.toLocaleString()}.`
                : `Ma Đạo ${tier === 'HEAVENLY' ? 'Thiên Tông' : tier === 'LOWER_HEAVENLY' ? 'Hạ Thiên Tông' : 'Thường Môn'} · Chuyên ${specMeta.labelVi} · Tư Chất ${minAptitude}+ · Lực Chiến ${power.toLocaleString()}.`,
            englishDescription: `${alignment === 'ORTHODOX' ? 'Orthodox' : 'Demonic'} ${tier.replace('_', ' ')} Sect · Best for ${specMeta.labelEn} · Min Aptitude ${minAptitude} · Power ${power.toLocaleString()}.`,
            germanDescription: `${alignment === 'ORTHODOX' ? 'Orthodoxe' : 'Dämonische'} Sekte · Spezialität ${specMeta.labelDe} · Begabung ${minAptitude}+ · Kraft ${power.toLocaleString()}.`,
            starterManualId: CORE_TO_MANUAL[specialtyCore],
            bonusTag: specMeta.labelVi
          });
        }
      }
    }
  };

  generateAlignment('ORTHODOX', ORTH_PREFIXES, ORTH_ROOTS, ORTH_SUFFIXES);
  generateAlignment('DEMONIC', DEMON_PREFIXES, DEMON_ROOTS, DEMON_SUFFIXES);
  return result;
}

export const ALL_SECTS: ExtendedSectDef[] = generateAllSects();
const SECT_BY_ID = new Map<string, ExtendedSectDef>(ALL_SECTS.map(s => [s.id, s]));

export function getSectById(id: string | null | undefined): ExtendedSectDef | null {
  if (!id) return null;
  return SECT_BY_ID.get(id) || null;
}

export function getDefaultSectWorldState(): SectWorldState {
  return {
    defeatedSectIds: [],
    activeSectIds: [],
    heavenlySectIds: [],
    visitCount: 0,
    towerFloor: 1,
    arenaWins: 0,
    karmaScore: 0,
    missionRefreshCount: 0
  };
}

function pickRandomIds(pool: ExtendedSectDef[], count: number, exclude: Set<string>, seed: number): string[] {
  const candidates = pool.filter(s => !exclude.has(s.id));
  if (candidates.length === 0) return [];
  const chosen: string[] = [];
  const used = new Set<string>();
  let cursor = seed % candidates.length;
  const step = Math.max(1, 7 + (seed % 31));
  let guard = 0;
  while (chosen.length < Math.min(count, candidates.length) && guard < candidates.length * 3) {
    const pick = candidates[cursor % candidates.length];
    if (!used.has(pick.id)) {
      used.add(pick.id);
      chosen.push(pick.id);
    }
    cursor += step;
    guard += 1;
  }
  return chosen;
}

const HEAVENLY_SLOTS_PER_ALIGN = 3;
const LOWER_SLOTS_PER_ALIGN = 5;
const NORMAL_SLOTS_PER_ALIGN = 6;

// Rotates Sect Hall lineup on every entry. Joined sect is ALWAYS pinned first. Heavenly sects rarely rotate (12%).
export function rotateSectHallState(
  cultivator: CultivatorState,
  nowSeed = Date.now()
): SectWorldState {
  const prev = cultivator.sectWorldState || getDefaultSectWorldState();
  const defeated = new Set(prev.defeatedSectIds || []);
  const visitCount = (prev.visitCount || 0) + 1;
  const seed = Math.abs(Math.floor(nowSeed / 100) + visitCount * 97);

  const joinedId = cultivator.sectId || null;
  const alignments: SectAlignment[] = ['ORTHODOX', 'DEMONIC'];

  let nextHeavenlyIds: string[] = [];
  let nextActiveIds: string[] = [];

  for (const align of alignments) {
    const alignPool = ALL_SECTS.filter(s => s.alignment === align && !defeated.has(s.id));
    const heavenlyPool = alignPool.filter(s => s.tier === 'HEAVENLY');
    const lowerPool = alignPool.filter(s => s.tier === 'LOWER_HEAVENLY');
    const normalPool = alignPool.filter(s => s.tier === 'NORMAL');

    // Keep previous Heavenly Sects unless destroyed or rare 12% swap triggers
    const keptHeavenly = (prev.heavenlySectIds || []).filter(id => {
      const s = getSectById(id);
      return s && s.alignment === align && s.tier === 'HEAVENLY' && !defeated.has(id);
    });

    let alignHeavenly = keptHeavenly.slice(0, HEAVENLY_SLOTS_PER_ALIGN);
    const shouldRareRotate = visitCount > 1 && seed % 100 < 12;
    if (shouldRareRotate && alignHeavenly.length >= HEAVENLY_SLOTS_PER_ALIGN) {
      const replaceIdx = seed % alignHeavenly.length;
      const excludeH = new Set([...alignHeavenly, ...(joinedId ? [joinedId] : [])]);
      const swapped = pickRandomIds(heavenlyPool, 1, excludeH, seed + 13);
      if (swapped[0] && alignHeavenly[replaceIdx] !== joinedId) {
        alignHeavenly[replaceIdx] = swapped[0];
      }
    }

    if (alignHeavenly.length < HEAVENLY_SLOTS_PER_ALIGN) {
      const needed = HEAVENLY_SLOTS_PER_ALIGN - alignHeavenly.length;
      const extra = pickRandomIds(heavenlyPool, needed, new Set(alignHeavenly), seed + 29);
      alignHeavenly = [...alignHeavenly, ...extra];
    }

    const excludeSet = new Set<string>([...alignHeavenly, ...(joinedId ? [joinedId] : [])]);
    const alignLower = pickRandomIds(lowerPool, LOWER_SLOTS_PER_ALIGN, excludeSet, seed + 47);
    alignLower.forEach(id => excludeSet.add(id));
    const alignNormal = pickRandomIds(normalPool, NORMAL_SLOTS_PER_ALIGN, excludeSet, seed + 71);

    nextHeavenlyIds = [...nextHeavenlyIds, ...alignHeavenly];
    nextActiveIds = [...nextActiveIds, ...alignHeavenly, ...alignLower, ...alignNormal];
  }

  // Pin joined sect strictly at index 0
  if (joinedId && getSectById(joinedId)) {
    nextActiveIds = [joinedId, ...nextActiveIds.filter(id => id !== joinedId)];
  }

  return {
    ...prev,
    defeatedSectIds: prev.defeatedSectIds || [],
    activeSectIds: nextActiveIds,
    heavenlySectIds: nextHeavenlyIds,
    visitCount
  };
}

// Mark a conquered sect destroyed and replace it immediately from the 1,000+ pool
export function replaceConqueredSect(
  prevState: SectWorldState | undefined,
  defeatedSectId: string,
  joinedSectId: string | null | undefined
): { nextState: SectWorldState; replacementSect: ExtendedSectDef | null } {
  const state = prevState || getDefaultSectWorldState();
  const defeatedSect = getSectById(defeatedSectId);
  const defeatedSet = new Set([...(state.defeatedSectIds || []), defeatedSectId]);
  // Keep bounded array (most recent 300 IDs for compact Firestore docs)
  const defeatedList = Array.from(defeatedSet).slice(-300);

  const usedSet = new Set<string>([...defeatedList, ...(state.activeSectIds || []), ...(joinedSectId ? [joinedSectId] : [])]);
  const pool = ALL_SECTS.filter(s => {
    if (usedSet.has(s.id)) return false;
    if (defeatedSect) {
      return s.alignment === defeatedSect.alignment && s.tier === defeatedSect.tier;
    }
    return true;
  });
  const fallbackPool = ALL_SECTS.filter(s => !usedSet.has(s.id));
  const candidates = pool.length > 0 ? pool : fallbackPool;
  const replacement = candidates.length > 0 ? candidates[hashStr(defeatedSectId + '_' + defeatedList.length) % candidates.length] : null;

  let nextActive = (state.activeSectIds || []).filter(id => id !== defeatedSectId);
  let nextHeavenly = (state.heavenlySectIds || []).filter(id => id !== defeatedSectId);

  if (replacement) {
    nextActive = [...nextActive, replacement.id];
    if (replacement.tier === 'HEAVENLY') {
      nextHeavenly = [...nextHeavenly, replacement.id];
    }
  }

  if (joinedSectId && getSectById(joinedSectId)) {
    nextActive = [joinedSectId, ...nextActive.filter(id => id !== joinedSectId)];
  }

  return {
    nextState: {
      ...state,
      defeatedSectIds: defeatedList,
      activeSectIds: nextActive,
      heavenlySectIds: nextHeavenly
    },
    replacementSect: replacement
  };
}

// Build 6-stage Turn-Based Defender Gauntlet (Outer -> Inner -> Core -> Legacy -> Elder -> Sect Leader)
const RANK_TITLES: { vi: string; en: string; de: string; mult: number }[] = [
  { vi: 'Ngoại Môn Đệ Tử', en: 'Outer Disciple', de: 'Äußerer Schüler', mult: 0.14 },
  { vi: 'Nội Môn Đệ Tử', en: 'Inner Disciple', de: 'Innerer Schüler', mult: 0.24 },
  { vi: 'Hạch Tâm Đệ Tử', en: 'Core Disciple', de: 'Kernschüler', mult: 0.38 },
  { vi: 'Chân Truyền Đệ Tử', en: 'True Legacy', de: 'Wahrer Erbe', mult: 0.56 },
  { vi: 'Thái Thượng Trưởng Lão', en: 'Sect Elder', de: 'Sektenältester', mult: 0.78 },
  { vi: 'Chưởng Môn (Tông Chủ)', en: 'Sect Leader', de: 'Sektenführer', mult: 1.1 }
];

export function buildSectRoster(sect: ExtendedSectDef): SectMemberDefender[] {
  const baseSeed = hashStr(sect.id);
  return RANK_TITLES.map((rankMeta, rIdx) => {
    const memberSeed = baseSeed + rIdx * 131;
    const isLeader = rIdx === RANK_TITLES.length - 1;
    const power = Math.max(120, Math.round(sect.power * rankMeta.mult));
    const maxHp = Math.max(180, Math.round(power * (isLeader ? 1.45 : 1.05)));
    const atk = Math.max(22, Math.round(power * (isLeader ? 0.16 : 0.12)));
    const def = Math.max(10, Math.round(power * (isLeader ? 0.09 : 0.065)));

    const tPre = TREASURE_PREFIX[memberSeed % TREASURE_PREFIX.length];
    const tForm = TREASURE_FORMS[(memberSeed + rIdx * 3) % TREASURE_FORMS.length];
    const quality: ItemQuality =
      isLeader && sect.tier === 'HEAVENLY'
        ? 'LEGENDARY'
        : rIdx >= 4 || sect.tier === 'HEAVENLY'
        ? 'EPIC'
        : rIdx >= 2 || sect.tier === 'LOWER_HEAVENLY'
        ? 'RARE'
        : rIdx >= 1
        ? 'UNCOMMON'
        : 'COMMON';

    const tMult = quality === 'LEGENDARY' ? 0.28 : quality === 'EPIC' ? 0.2 : quality === 'RARE' ? 0.14 : 0.09;
    const treasure: SectMemberTreasure = {
      id: `tr_${sect.id}_${rIdx}`,
      name: `${tPre[0]} ${tForm[0]}`,
      vietnameseName: `${tPre[1]} ${tForm[1]}`,
      germanName: `${tPre[2]}-${tForm[2]}`,
      kind: tForm[3],
      weaponKind: tForm[4],
      quality,
      bonusAtk: Math.max(8, Math.round(atk * tMult)),
      bonusDef: Math.max(5, Math.round(def * tMult)),
      bonusHp: Math.max(30, Math.round(maxHp * tMult * 0.6)),
      effectType: tPre[3],
      effectChance: isLeader ? 0.45 : 0.25 + rIdx * 0.03,
      effectPower: Math.max(12, Math.round(atk * (0.28 + tMult))),
      skillLabelVi: tPre[4],
      skillLabelEn: tPre[5],
      skillLabelDe: tPre[6]
    };

    const surname = LEADER_SURNAMES[memberSeed % LEADER_SURNAMES.length];
    const given = LEADER_GIVEN[(memberSeed + 7) % LEADER_GIVEN.length];

    const memberSpeed = Math.round(45 + rIdx * 24 + (power / 12000) * 18 + (memberSeed % 20));
    const memberRefl = Math.round(42 + rIdx * 22 + (power / 13000) * 16 + (memberSeed % 18));
    const memberReac = Math.round(44 + rIdx * 23 + (power / 12500) * 17 + (memberSeed % 19));
    const fullName = `${surname} ${given}`;
    const totalHp = maxHp + treasure.bonusHp;
    const totalAtk = atk + treasure.bonusAtk;
    const totalDef = def + treasure.bonusDef;

    return {
      id: `mem_${sect.id}_${rIdx}`,
      rankIndex: rIdx,
      rankTitleVi: rankMeta.vi,
      rankTitleEn: rankMeta.en,
      rankTitleDe: rankMeta.de,
      name: fullName,
      power,
      maxHp: totalHp,
      atk: totalAtk,
      def: totalDef,
      speed: memberSpeed,
      reflection: memberRefl,
      reaction: memberReac,
      isLeader,
      treasure,
      statSheet: buildSectNpcStatSheet({
        id: `mem_${sect.id}_${rIdx}`,
        name: fullName,
        rankIndex: rIdx,
        rankTitleVi: rankMeta.vi,
        rankTitleEn: rankMeta.en,
        rankTitleDe: rankMeta.de,
        power,
        maxHp: totalHp,
        atk: totalAtk,
        def: totalDef,
        speed: memberSpeed,
        reaction: memberReac,
        reflection: memberRefl,
        isLeader,
        treasureName: treasure.vietnameseName,
        treasureSkill: treasure.skillLabelVi,
        sectName: sect.vietnameseName,
        sectSpecialtyCore: sect.specialtyCore
      })
    };
  });
}

export function getSectTierBonus(sect: ExtendedSectDef | null, discipleRank = 0): SectTierBonus {
  const tierFactor = !sect ? 0 : sect.tier === 'HEAVENLY' ? 3 : sect.tier === 'LOWER_HEAVENLY' ? 2 : 1;
  const rankFactor = Math.max(0, discipleRank);
  const baseSpecBonus = !sect ? 0 : sect.tier === 'HEAVENLY' ? 40 : sect.tier === 'LOWER_HEAVENLY' ? 25 : 15;
  return {
    alchemyRateBonus: tierFactor * 6 + rankFactor * 3,
    herbSpeedMultiplier: 1 + tierFactor * 0.25 + rankFactor * 0.1,
    beastExpMultiplier: 1 + tierFactor * 0.3 + rankFactor * 0.12,
    qiSurgeBonusPercent: 25 + tierFactor * 20 + rankFactor * 10,
    cliffDaoReward: 40 + tierFactor * 35 + rankFactor * 20,
    forgeDiscountPercent: tierFactor * 6 + rankFactor * 4,
    specialtyCore: sect?.specialtyCore || null,
    specialtyExpBonusPercent: sect ? baseSpecBonus + rankFactor * 3 : 0
  };
}

// Ranked Sect Missions with Risk Levels, Requirements & Scaled Rewards (only Mission Hall refreshes these)
const MISSION_CONFIGS: {
  rank: MissionRank;
  risk: MissionRiskLevel;
  type: 'SLAY' | 'COLLECT' | 'MEDITATE';
  target: number;
  minRealm: number;
  minPower: number;
  minDiscipleRank: number;
  stones: number;
  contrib: number;
  dao: number;
  vi: string;
  en: string;
  de: string;
}[] = [
  {
    rank: 'F',
    risk: 'LOW',
    type: 'MEDITATE',
    target: 1,
    minRealm: 0,
    minPower: 0,
    minDiscipleRank: 0,
    stones: 120,
    contrib: 35,
    dao: 30,
    vi: 'Tuần Tra Linh Mạch Tông Môn',
    en: 'Patrol Sect Spirit Veins',
    de: 'Sekten-Geisteradern patrouillieren'
  },
  {
    rank: 'E',
    risk: 'LOW',
    type: 'SLAY',
    target: 2,
    minRealm: 0,
    minPower: 150,
    minDiscipleRank: 0,
    stones: 260,
    contrib: 70,
    dao: 55,
    vi: 'Trừ Diệt Yêu Thú Ngoại Vi',
    en: 'Clear Outer Fringe Beasts',
    de: 'Außenbereich-Bestien besiegen'
  },
  {
    rank: 'D',
    risk: 'MODERATE',
    type: 'SLAY',
    target: 4,
    minRealm: 1,
    minPower: 800,
    minDiscipleRank: 0,
    stones: 550,
    contrib: 140,
    dao: 110,
    vi: 'Hộ Tống Linh Dược Qua Thâm Cốc',
    en: 'Escort Herbs Through Inner Valley',
    de: 'Kräuter durch das innere Tal eskortieren'
  },
  {
    rank: 'C',
    risk: 'MODERATE',
    type: 'SLAY',
    target: 6,
    minRealm: 2,
    minPower: 4000,
    minDiscipleRank: 1,
    stones: 1200,
    contrib: 280,
    dao: 220,
    vi: 'Trấn Áp Yêu Triều Cổ Lâm',
    en: 'Suppress Ancient Woods Tide',
    de: 'Bestienflut im uralten Wald stoppen'
  },
  {
    rank: 'B',
    risk: 'HIGH',
    type: 'SLAY',
    target: 8,
    minRealm: 3,
    minPower: 25000,
    minDiscipleRank: 2,
    stones: 3200,
    contrib: 560,
    dao: 440,
    vi: 'Săn Lùng Đại Yêu Ngoại Vực',
    en: 'Hunt Outer Realm Elder Beasts',
    de: 'Ältestenbestien im Äußeren Reich jagen'
  },
  {
    rank: 'A',
    risk: 'EXTREME',
    type: 'SLAY',
    target: 10,
    minRealm: 4,
    minPower: 180000,
    minDiscipleRank: 3,
    stones: 9500,
    contrib: 1150,
    dao: 900,
    vi: 'Thanh Trừng Ma Vực Cấm Địa',
    en: 'Purge Forbidden Sanctum Fiends',
    de: 'Dämonen im Sperrgebiet läutern'
  },
  {
    rank: 'S',
    risk: 'LETHAL',
    type: 'SLAY',
    target: 12,
    minRealm: 5,
    minPower: 1200000,
    minDiscipleRank: 4,
    stones: 28000,
    contrib: 2600,
    dao: 2200,
    vi: 'Trảm Thần Ma Cổ Thái Hoang',
    en: 'Slay Primordial Sovereign Beasts',
    de: 'Urzeitliche Herrscherbestien erschlagen'
  }
];

export function generateRankedMissions(refreshCount: number): SectMission[] {
  const seed = Math.max(1, refreshCount + 1);
  // Rotate 6 contracts including guaranteed accessible low ranks and lucrative high-risk contracts
  return MISSION_CONFIGS.map((cfg, i) => {
    const mult = 0.9 + (((seed * 17 + i * 23) % 35) / 100);
    return {
      id: `m_r${seed}_${cfg.rank}_${i}`,
      title: cfg.en,
      vietnameseTitle: cfg.vi,
      germanTitle: cfg.de,
      type: cfg.type,
      rank: cfg.rank,
      riskLevel: cfg.risk,
      requirements: {
        minRealm: cfg.minRealm,
        minPower: cfg.minPower,
        minDiscipleRank: cfg.minDiscipleRank
      },
      target: cfg.target,
      progress: cfg.type === 'MEDITATE' ? 1 : 0,
      rewardStones: Math.round(cfg.stones * mult),
      rewardContribution: Math.round(cfg.contrib * mult),
      rewardDaoPoints: Math.round(cfg.dao * mult),
      completed: cfg.type === 'MEDITATE',
      claimed: false
    };
  });
}

export function getLocalizedTreasureName(tr: SectMemberTreasure, lang: AppLanguage): string {
  return lang === 'vi' ? tr.vietnameseName : lang === 'de' ? tr.germanName : tr.name;
}

/**
 * Computes a Sect's current growing combat power.
 * Joined Sect adds player's effective combat power on top of the Sect's growing base power.
 */
export function getDisplayedSectPower(
  sect: ExtendedSectDef,
  growthStep = 0,
  isJoined = false,
  playerPower = 0
): number {
  const safeStep = Math.max(0, growthStep);
  const grownBase = Math.round(sect.power * (1 + safeStep * 0.06));
  return isJoined ? grownBase + Math.max(0, Math.round(playerPower)) : grownBase;
}

/**
 * Trial Tower rank step-size formula:
 * - Floors 1..499: +1 rank per 100 floors (1-100 R1, 101-200 R2, 201-300 R3, 301-400 R4, 401-499 R5)
 * - Floors 500..2499: +1 rank per 500 floors (500-999 R6, 1000-1499 R7, 1500-1999 R8, 2000-2499 R9)
 * - Floors 2500+: +1 rank per 1000 floors (2500-3499 R10, 3500-4499 R11, 4500+ R12)
 */
export function getTowerFloorRank(floor: number): number {
  const f = Math.max(1, Math.floor(floor));
  if (f <= 499) return Math.min(5, Math.floor((f - 1) / 100) + 1);
  if (f <= 2499) return Math.min(9, 6 + Math.floor((f - 500) / 500));
  return Math.min(12, 10 + Math.floor((f - 2500) / 1000));
}

export function isTowerMilestoneFloor(floor: number): boolean {
  const f = Math.max(1, Math.floor(floor));
  if (f < 100) return false;
  if (f <= 400) return f % 100 === 0;
  if (f <= 2000) return f % 500 === 0;
  return f >= 2500 && (f - 2500) % 1000 === 0;
}

export function cloneOuterRealmBeastForFloor(floor: number): SectMemberDefender {
  const f = Math.max(1, Math.floor(floor));
  const targetRank = getTowerFloorRank(f);

  const matching: { zoneName: string; beast: (typeof OUTER_REALM_ZONES)[number]['monsters'][number] }[] = [];
  const allBeasts: { zoneName: string; beast: (typeof OUTER_REALM_ZONES)[number]['monsters'][number] }[] = [];

  for (const zone of OUTER_REALM_ZONES) {
    for (const beast of zone.monsters) {
      allBeasts.push({ zoneName: zone.vietnameseName || zone.name, beast });
      if ((beast.beastRank || 1) === targetRank) {
        matching.push({ zoneName: zone.vietnameseName || zone.name, beast });
      }
    }
  }

  const pool =
    matching.length > 0
      ? matching
      : allBeasts.sort(
          (a, b) =>
            Math.abs((a.beast.beastRank || 1) - targetRank) -
            Math.abs((b.beast.beastRank || 1) - targetRank)
        ).slice(0, 12);

  const pick = pool[(f * 7 + hashStr(`tower_${f}`)) % pool.length];
  const beast = pick.beast;
  const rankSpanStart = f <= 499 ? (targetRank - 1) * 100 + 1 : f <= 2499 ? 500 + (targetRank - 6) * 500 : 2500 + (targetRank - 10) * 1000;
  const localScale = 1 + Math.max(0, f - rankSpanStart) * 0.004;
  const maxHp = Math.max(220, Math.round(beast.hp * localScale * 0.85));
  const atk = Math.max(28, Math.round(beast.atk * localScale * 0.9));
  const def = Math.max(12, Math.round(atk * 0.45));
  const power = Math.round(maxHp * 0.35 + atk * 3.8 + def * 2);

  const trPre = TREASURE_PREFIX[f % TREASURE_PREFIX.length];
  const cloneSpeed = Math.round(48 + targetRank * 26 + (f % 15));
  const cloneRefl = Math.round(44 + targetRank * 22 + (f % 12));
  const cloneReac = Math.round(46 + targetRank * 24 + (f % 14));
  const cloneName = `${beast.vietnameseName || beast.name} (Phân Thân)`;
  const cloneRankIdx = Math.min(5, Math.floor((targetRank - 1) / 2));
  const cloneId = `tower_clone_${f}_${beast.id}`;
  return {
    id: cloneId,
    rankIndex: cloneRankIdx,
    rankTitleVi: `Huyễn Ảnh Bậc ${targetRank} (${pick.zoneName})`,
    rankTitleEn: `Rank ${targetRank} Clone (${pick.zoneName})`,
    rankTitleDe: `Rang-${targetRank}-Klon (${pick.zoneName})`,
    name: cloneName,
    power,
    maxHp,
    atk,
    def,
    speed: cloneSpeed,
    reflection: cloneRefl,
    reaction: cloneReac,
    isLeader: isTowerMilestoneFloor(f),
    isBeastClone: true,
    beastCloneSourceZone: pick.zoneName,
    treasure: {
      id: `tower_tr_${f}`,
      name: `${trPre[0]} Fang`,
      vietnameseName: `${trPre[1]} Ấn`,
      germanName: `${trPre[2]}-Siegel`,
      kind: 'MAGIC',
      weaponKind: 'NONE',
      quality: targetRank >= 10 ? 'LEGENDARY' : targetRank >= 7 ? 'EPIC' : targetRank >= 4 ? 'RARE' : 'UNCOMMON',
      bonusAtk: Math.round(atk * 0.1),
      bonusDef: Math.round(def * 0.1),
      bonusHp: Math.round(maxHp * 0.08),
      effectType: trPre[3],
      effectChance: 0.28,
      effectPower: Math.round(atk * 0.35),
      skillLabelVi: trPre[4],
      skillLabelEn: trPre[5],
      skillLabelDe: trPre[6]
    },
    statSheet: buildSectNpcStatSheet({
      id: cloneId,
      name: cloneName,
      rankIndex: cloneRankIdx,
      rankTitleVi: `Huyễn Ảnh Bậc ${targetRank}`,
      rankTitleEn: `Rank ${targetRank} Clone`,
      rankTitleDe: `Rang-${targetRank}-Klon`,
      power,
      maxHp,
      atk,
      def,
      speed: cloneSpeed,
      reaction: cloneReac,
      reflection: cloneRefl,
      isLeader: isTowerMilestoneFloor(f),
      isBeastClone: true,
      treasureName: `${trPre[1]} Ấn`,
      treasureSkill: trPre[4],
      sectName: pick.zoneName
    })
  };
}

export interface TowerMilestoneReward {
  id: string;
  kind: 'MANUAL' | 'BLUEPRINT' | 'RECIPE' | 'EQUIPMENT' | 'BUNDLE';
  labelVi: string;
  labelEn: string;
  labelDe: string;
  descVi: string;
  descEn: string;
  descDe: string;
  stones?: number;
  dao?: number;
  contrib?: number;
  catalogItemId?: string;
}

export function buildTowerMilestoneChoices(floor: number): TowerMilestoneReward[] {
  const rank = getTowerFloorRank(floor);
  const seed = hashStr(`milestone_${floor}`);

  const pickByQuality = (group: 'MANUAL' | 'BLUEPRINT' | 'RECIPE' | 'EQUIPMENT') => {
    const pool = PAVILION_BY_GROUP[group];
    const desired = rank >= 9 ? ['LEGENDARY', 'EPIC'] : rank >= 5 ? ['EPIC', 'RARE'] : ['RARE', 'UNCOMMON'];
    const preferred = pool.filter(it => desired.includes(it.quality));
    const list = preferred.length > 0 ? preferred : pool;
    return list[seed % list.length];
  };

  const manual = pickByQuality('MANUAL');
  const bp = pickByQuality('BLUEPRINT');
  const recipe = pickByQuality('RECIPE');
  const equip = pickByQuality('EQUIPMENT');

  return [
    {
      id: `tm_${floor}_manual`,
      kind: 'MANUAL',
      labelVi: manual.item.vietnameseName,
      labelEn: manual.item.name,
      labelDe: manual.item.germanName || manual.item.name,
      descVi: `Bí tịch ${manual.layer} ban thưởng tại tầng ${floor}.`,
      descEn: `${manual.layer} Technique Manual milestone reward.`,
      descDe: `${manual.layer}-Technik-Handbuch.`,
      catalogItemId: manual.id
    },
    {
      id: `tm_${floor}_bp`,
      kind: 'BLUEPRINT',
      labelVi: bp.item.vietnameseName,
      labelEn: bp.item.name,
      labelDe: bp.item.germanName || bp.item.name,
      descVi: `Bản vẽ Luyện Khí bậc ${bp.layer}.`,
      descEn: `${bp.layer} Refining Blueprint.`,
      descDe: `${bp.layer}-Schmiedeplan.`,
      catalogItemId: bp.id
    },
    {
      id: `tm_${floor}_recipe`,
      kind: 'RECIPE',
      labelVi: recipe.item.vietnameseName,
      labelEn: recipe.item.name,
      labelDe: recipe.item.germanName || recipe.item.name,
      descVi: `Đan phương bậc ${recipe.layer}.`,
      descEn: `${recipe.layer} Alchemy Recipe.`,
      descDe: `${recipe.layer}-Alchemie-Rezept.`,
      catalogItemId: recipe.id
    },
    {
      id: `tm_${floor}_eq`,
      kind: 'EQUIPMENT',
      labelVi: equip.item.vietnameseName,
      labelEn: equip.item.name,
      labelDe: equip.item.germanName || equip.item.name,
      descVi: `Pháp bảo ${equip.layer} cường hóa chiến lực.`,
      descEn: `${equip.layer} Equipment reward.`,
      descDe: `${equip.layer}-Ausrüstung.`,
      catalogItemId: equip.id
    },
    {
      id: `tm_${floor}_bundle`,
      kind: 'BUNDLE',
      labelVi: `Túi Tài Nguyên Tháp Tầng ${floor}`,
      labelEn: `Floor ${floor} Resource Bundle`,
      labelDe: `Etage ${floor} Ressourcenpaket`,
      descVi: `+${(rank * 600).toLocaleString()} Linh Thạch · +${(rank * 280).toLocaleString()} Đạo Điểm · +${(rank * 240).toLocaleString()} Cống Hiến.`,
      descEn: `+${(rank * 600).toLocaleString()} Stones · +${(rank * 280).toLocaleString()} Dao · +${(rank * 240).toLocaleString()} Contribution.`,
      descDe: `+${(rank * 600).toLocaleString()} Steine · +${(rank * 280).toLocaleString()} Dao.`,
      stones: rank * 600,
      dao: rank * 280,
      contrib: rank * 240
    }
  ];
}

export const ARENA_TIER_META: { tierIdx: number; labelVi: string; labelEn: string; labelDe: string; mult: number }[] = [
  { tierIdx: 0, labelVi: 'Tạp Dịch / Nhập Môn', labelEn: 'Handyman Tier', labelDe: 'Diener-Stufe', mult: 0.14 },
  { tierIdx: 1, labelVi: 'Ngoại Môn', labelEn: 'Outer Tier', labelDe: 'Äußere Stufe', mult: 0.25 },
  { tierIdx: 2, labelVi: 'Nội Môn', labelEn: 'Inner Tier', labelDe: 'Innere Stufe', mult: 0.42 },
  { tierIdx: 3, labelVi: 'Hạch Tâm', labelEn: 'Core Tier', labelDe: 'Kern-Stufe', mult: 0.65 },
  { tierIdx: 4, labelVi: 'Chân Truyền / Trưởng Lão', labelEn: 'Legacy & Elder Tier', labelDe: 'Erben & Älteste', mult: 0.96 }
];

/**
 * Generates exactly 6 opponents for a given Martial Arena rank tier (5 tiers × 6 = 30 total).
 */
export function buildArenaTierRoster(sect: ExtendedSectDef, tierIdx: number): SectMemberDefender[] {
  const safeTier = Math.max(0, Math.min(4, tierIdx));
  const tierMeta = ARENA_TIER_META[safeTier];
  const baseSeed = hashStr(`arena_${sect.id}_${safeTier}`);

  return Array.from({ length: 6 }, (_, i) => {
    const memberSeed = baseSeed + i * 79;
    const stepMult = 0.85 + i * 0.08;
    const power = Math.max(150, Math.round(sect.power * tierMeta.mult * stepMult));
    const maxHp = Math.max(220, Math.round(power * 1.15));
    const atk = Math.max(25, Math.round(power * 0.13));
    const def = Math.max(12, Math.round(power * 0.07));
    const tPre = TREASURE_PREFIX[memberSeed % TREASURE_PREFIX.length];
    const tForm = TREASURE_FORMS[(memberSeed + i) % TREASURE_FORMS.length];
    const surname = LEADER_SURNAMES[memberSeed % LEADER_SURNAMES.length];
    const given = LEADER_GIVEN[(memberSeed + 11) % LEADER_GIVEN.length];
    const quality: ItemQuality =
      safeTier >= 4 ? 'LEGENDARY' : safeTier >= 3 ? 'EPIC' : safeTier >= 2 ? 'RARE' : safeTier >= 1 ? 'UNCOMMON' : 'COMMON';

    const arenaId = `arena_${sect.id}_t${safeTier}_${i + 1}`;
    const arenaName = `${surname} ${given}`;
    const arenaSpeed = Math.round(46 + safeTier * 26 + i * 6 + (memberSeed % 12));
    const arenaRefl = Math.round(42 + safeTier * 24 + i * 5 + (memberSeed % 12));
    const arenaReac = Math.round(44 + safeTier * 25 + i * 6 + (memberSeed % 12));
    const arenaTreasure = {
      id: `arena_tr_${sect.id}_${safeTier}_${i}`,
      name: `${tPre[0]} ${tForm[0]}`,
      vietnameseName: `${tPre[1]} ${tForm[1]}`,
      germanName: `${tPre[2]}-${tForm[2]}`,
      kind: tForm[3],
      weaponKind: tForm[4],
      quality,
      bonusAtk: Math.round(atk * 0.14),
      bonusDef: Math.round(def * 0.14),
      bonusHp: Math.round(maxHp * 0.1),
      effectType: tPre[3],
      effectChance: 0.25 + safeTier * 0.04,
      effectPower: Math.round(atk * 0.32),
      skillLabelVi: tPre[4],
      skillLabelEn: tPre[5],
      skillLabelDe: tPre[6]
    };

    return {
      id: arenaId,
      rankIndex: safeTier,
      rankTitleVi: `${tierMeta.labelVi} #${i + 1}`,
      rankTitleEn: `${tierMeta.labelEn} #${i + 1}`,
      rankTitleDe: `${tierMeta.labelDe} #${i + 1}`,
      name: arenaName,
      power,
      maxHp,
      atk,
      def,
      speed: arenaSpeed,
      reflection: arenaRefl,
      reaction: arenaReac,
      isLeader: i === 5,
      treasure: arenaTreasure,
      statSheet: buildSectNpcStatSheet({
        id: arenaId,
        name: arenaName,
        rankIndex: safeTier,
        rankTitleVi: `${tierMeta.labelVi} #${i + 1}`,
        rankTitleEn: `${tierMeta.labelEn} #${i + 1}`,
        rankTitleDe: `${tierMeta.labelDe} #${i + 1}`,
        power,
        maxHp,
        atk,
        def,
        speed: arenaSpeed,
        reaction: arenaReac,
        reflection: arenaRefl,
        isLeader: i === 5,
        treasureName: arenaTreasure.vietnameseName,
        treasureSkill: arenaTreasure.skillLabelVi,
        sectName: sect.vietnameseName,
        sectSpecialtyCore: sect.specialtyCore
      })
    };
  });
}
