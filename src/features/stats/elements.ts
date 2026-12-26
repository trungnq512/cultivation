/**
 * Curated 18-Element Xianxia System (7 Base + 11 Fusion / High-Tier)
 * Explicitly excludes non-xianxia anime/movie terms per design spec.
 * Zero Han characters. Full VI / EN / DE localization.
 */

import { AppLanguage, CorporiaTrainingState } from '../../types/cultivation';
import { CharacterDestiny } from '../providence/types';
import { MasterPhysiqueDefinition } from '../physique/types';

export type BaseElementId =
  | 'FIRE'
  | 'WATER'
  | 'EARTH'
  | 'WIND'
  | 'LIGHTNING'
  | 'YIN'
  | 'YANG';

export type FusionElementId =
  | 'WOOD'
  | 'ICE'
  | 'MAGMA'
  | 'STEAM'
  | 'SCORCH'
  | 'STORM'
  | 'BLAST'
  | 'MAGNET'
  | 'BLAZE'
  | 'DUST'
  | 'YIN_YANG';

export type ElementId = BaseElementId | FusionElementId;

export type ElementCategory = 'BASE' | 'FUSION';

export interface ElementDefinition {
  id: ElementId;
  category: ElementCategory;
  nameVi: string;
  nameEn: string;
  nameDe: string;
  shortVi: string;
  shortEn: string;
  shortDe: string;
  constituents: BaseElementId[];
  formulaVi: string;
  formulaEn: string;
  formulaDe: string;
  textColorClass: string;
  borderColorClass: string;
  bgTintClass: string;
  barColorClass: string;
}

export const ALL_ELEMENT_IDS: ElementId[] = [
  // 7 Base Elements
  'FIRE',
  'WATER',
  'EARTH',
  'WIND',
  'LIGHTNING',
  'YIN',
  'YANG',
  // 11 Fusion / High-Tier Xianxia Elements
  'WOOD',
  'ICE',
  'MAGMA',
  'STEAM',
  'SCORCH',
  'STORM',
  'BLAST',
  'MAGNET',
  'BLAZE',
  'DUST',
  'YIN_YANG'
];

export const BASE_ELEMENT_IDS: BaseElementId[] = [
  'FIRE',
  'WATER',
  'EARTH',
  'WIND',
  'LIGHTNING',
  'YIN',
  'YANG'
];

export const FUSION_ELEMENT_IDS: FusionElementId[] = [
  'WOOD',
  'ICE',
  'MAGMA',
  'STEAM',
  'SCORCH',
  'STORM',
  'BLAST',
  'MAGNET',
  'BLAZE',
  'DUST',
  'YIN_YANG'
];

export const ELEMENT_REGISTRY: Record<ElementId, ElementDefinition> = {
  FIRE: {
    id: 'FIRE',
    category: 'BASE',
    nameVi: 'Hỏa',
    nameEn: 'Fire',
    nameDe: 'Feuer',
    shortVi: 'Hỏa',
    shortEn: 'Fire',
    shortDe: 'Feuer',
    constituents: ['FIRE'],
    formulaVi: 'Nguyên tố cơ bản',
    formulaEn: 'Base Element',
    formulaDe: 'Grundelement',
    textColorClass: 'text-orange-400',
    borderColorClass: 'border-orange-500/35',
    bgTintClass: 'bg-orange-500/10',
    barColorClass: 'bg-orange-500'
  },
  WATER: {
    id: 'WATER',
    category: 'BASE',
    nameVi: 'Thủy',
    nameEn: 'Water',
    nameDe: 'Wasser',
    shortVi: 'Thủy',
    shortEn: 'Water',
    shortDe: 'Wasser',
    constituents: ['WATER'],
    formulaVi: 'Nguyên tố cơ bản',
    formulaEn: 'Base Element',
    formulaDe: 'Grundelement',
    textColorClass: 'text-sky-400',
    borderColorClass: 'border-sky-500/35',
    bgTintClass: 'bg-sky-500/10',
    barColorClass: 'bg-sky-500'
  },
  EARTH: {
    id: 'EARTH',
    category: 'BASE',
    nameVi: 'Thổ',
    nameEn: 'Earth',
    nameDe: 'Erde',
    shortVi: 'Thổ',
    shortEn: 'Earth',
    shortDe: 'Erde',
    constituents: ['EARTH'],
    formulaVi: 'Nguyên tố cơ bản',
    formulaEn: 'Base Element',
    formulaDe: 'Grundelement',
    textColorClass: 'text-amber-500',
    borderColorClass: 'border-amber-600/35',
    bgTintClass: 'bg-amber-600/10',
    barColorClass: 'bg-amber-500'
  },
  WIND: {
    id: 'WIND',
    category: 'BASE',
    nameVi: 'Phong',
    nameEn: 'Wind',
    nameDe: 'Wind',
    shortVi: 'Phong',
    shortEn: 'Wind',
    shortDe: 'Wind',
    constituents: ['WIND'],
    formulaVi: 'Nguyên tố cơ bản',
    formulaEn: 'Base Element',
    formulaDe: 'Grundelement',
    textColorClass: 'text-teal-300',
    borderColorClass: 'border-teal-500/35',
    bgTintClass: 'bg-teal-500/10',
    barColorClass: 'bg-teal-400'
  },
  LIGHTNING: {
    id: 'LIGHTNING',
    category: 'BASE',
    nameVi: 'Lôi',
    nameEn: 'Lightning',
    nameDe: 'Blitz',
    shortVi: 'Lôi',
    shortEn: 'Bolt',
    shortDe: 'Blitz',
    constituents: ['LIGHTNING'],
    formulaVi: 'Nguyên tố cơ bản',
    formulaEn: 'Base Element',
    formulaDe: 'Grundelement',
    textColorClass: 'text-violet-400',
    borderColorClass: 'border-violet-500/35',
    bgTintClass: 'bg-violet-500/10',
    barColorClass: 'bg-violet-500'
  },
  YIN: {
    id: 'YIN',
    category: 'BASE',
    nameVi: 'Âm',
    nameEn: 'Yin',
    nameDe: 'Yin',
    shortVi: 'Âm',
    shortEn: 'Yin',
    shortDe: 'Yin',
    constituents: ['YIN'],
    formulaVi: 'Nguyên tố cơ bản',
    formulaEn: 'Base Element',
    formulaDe: 'Grundelement',
    textColorClass: 'text-indigo-300',
    borderColorClass: 'border-indigo-500/35',
    bgTintClass: 'bg-indigo-500/10',
    barColorClass: 'bg-indigo-400'
  },
  YANG: {
    id: 'YANG',
    category: 'BASE',
    nameVi: 'Dương',
    nameEn: 'Yang',
    nameDe: 'Yang',
    shortVi: 'Dương',
    shortEn: 'Yang',
    shortDe: 'Yang',
    constituents: ['YANG'],
    formulaVi: 'Nguyên tố cơ bản',
    formulaEn: 'Base Element',
    formulaDe: 'Grundelement',
    textColorClass: 'text-amber-300',
    borderColorClass: 'border-amber-400/35',
    bgTintClass: 'bg-amber-400/10',
    barColorClass: 'bg-amber-300'
  },
  WOOD: {
    id: 'WOOD',
    category: 'FUSION',
    nameVi: 'Mộc',
    nameEn: 'Wood',
    nameDe: 'Holz',
    shortVi: 'Mộc',
    shortEn: 'Wood',
    shortDe: 'Holz',
    constituents: ['EARTH', 'WATER'],
    formulaVi: 'Thổ + Thủy',
    formulaEn: 'Earth + Water',
    formulaDe: 'Erde + Wasser',
    textColorClass: 'text-emerald-400',
    borderColorClass: 'border-emerald-500/35',
    bgTintClass: 'bg-emerald-500/10',
    barColorClass: 'bg-emerald-500'
  },
  ICE: {
    id: 'ICE',
    category: 'FUSION',
    nameVi: 'Băng / Hàn',
    nameEn: 'Ice / Frost',
    nameDe: 'Eis / Frost',
    shortVi: 'Băng',
    shortEn: 'Ice',
    shortDe: 'Eis',
    constituents: ['WATER', 'WIND'],
    formulaVi: 'Thủy + Phong',
    formulaEn: 'Water + Wind',
    formulaDe: 'Wasser + Wind',
    textColorClass: 'text-cyan-300',
    borderColorClass: 'border-cyan-400/35',
    bgTintClass: 'bg-cyan-500/10',
    barColorClass: 'bg-cyan-400'
  },
  MAGMA: {
    id: 'MAGMA',
    category: 'FUSION',
    nameVi: 'Dung (Dung Nham)',
    nameEn: 'Magma',
    nameDe: 'Magma',
    shortVi: 'Dung',
    shortEn: 'Magma',
    shortDe: 'Magma',
    constituents: ['FIRE', 'EARTH'],
    formulaVi: 'Hỏa + Thổ',
    formulaEn: 'Fire + Earth',
    formulaDe: 'Feuer + Erde',
    textColorClass: 'text-red-400',
    borderColorClass: 'border-red-500/35',
    bgTintClass: 'bg-red-500/10',
    barColorClass: 'bg-red-500'
  },
  STEAM: {
    id: 'STEAM',
    category: 'FUSION',
    nameVi: 'Phí (Hơi Nóng)',
    nameEn: 'Steam / Boil',
    nameDe: 'Dampf',
    shortVi: 'Phí',
    shortEn: 'Steam',
    shortDe: 'Dampf',
    constituents: ['FIRE', 'WATER'],
    formulaVi: 'Hỏa + Thủy',
    formulaEn: 'Fire + Water',
    formulaDe: 'Feuer + Wasser',
    textColorClass: 'text-slate-300',
    borderColorClass: 'border-slate-500/40',
    bgTintClass: 'bg-slate-500/10',
    barColorClass: 'bg-slate-400'
  },
  SCORCH: {
    id: 'SCORCH',
    category: 'FUSION',
    nameVi: 'Chước (Chước Nhiệt)',
    nameEn: 'Scorch',
    nameDe: 'Versengung',
    shortVi: 'Chước',
    shortEn: 'Scorch',
    shortDe: 'Gluthitze',
    constituents: ['FIRE', 'WIND'],
    formulaVi: 'Hỏa + Phong',
    formulaEn: 'Fire + Wind',
    formulaDe: 'Feuer + Wind',
    textColorClass: 'text-amber-400',
    borderColorClass: 'border-orange-400/35',
    bgTintClass: 'bg-orange-400/10',
    barColorClass: 'bg-orange-400'
  },
  STORM: {
    id: 'STORM',
    category: 'FUSION',
    nameVi: 'Lam (Lôi Thủy)',
    nameEn: 'Storm',
    nameDe: 'Sturm',
    shortVi: 'Lam',
    shortEn: 'Storm',
    shortDe: 'Sturm',
    constituents: ['WATER', 'LIGHTNING'],
    formulaVi: 'Thủy + Lôi',
    formulaEn: 'Water + Lightning',
    formulaDe: 'Wasser + Blitz',
    textColorClass: 'text-blue-300',
    borderColorClass: 'border-blue-500/35',
    bgTintClass: 'bg-blue-500/10',
    barColorClass: 'bg-blue-400'
  },
  BLAST: {
    id: 'BLAST',
    category: 'FUSION',
    nameVi: 'Bộc (Bộc Liệt)',
    nameEn: 'Blast',
    nameDe: 'Explosion',
    shortVi: 'Bộc',
    shortEn: 'Blast',
    shortDe: 'Bruch',
    constituents: ['EARTH', 'LIGHTNING'],
    formulaVi: 'Thổ + Lôi',
    formulaEn: 'Earth + Lightning',
    formulaDe: 'Erde + Blitz',
    textColorClass: 'text-yellow-400',
    borderColorClass: 'border-yellow-500/35',
    bgTintClass: 'bg-yellow-500/10',
    barColorClass: 'bg-yellow-500'
  },
  MAGNET: {
    id: 'MAGNET',
    category: 'FUSION',
    nameVi: 'Từ (Từ Lực)',
    nameEn: 'Magnetism',
    nameDe: 'Magnetismus',
    shortVi: 'Từ',
    shortEn: 'Mag',
    shortDe: 'Mag',
    constituents: ['WIND', 'EARTH'],
    formulaVi: 'Phong + Thổ',
    formulaEn: 'Wind + Earth',
    formulaDe: 'Wind + Erde',
    textColorClass: 'text-slate-200',
    borderColorClass: 'border-slate-400/35',
    bgTintClass: 'bg-slate-400/10',
    barColorClass: 'bg-slate-300'
  },
  BLAZE: {
    id: 'BLAZE',
    category: 'FUSION',
    nameVi: 'Viêm (Chân Hỏa)',
    nameEn: 'Supreme Flame',
    nameDe: 'Urflamme',
    shortVi: 'Viêm',
    shortEn: 'Blaze',
    shortDe: 'Flamme',
    constituents: ['FIRE'],
    formulaVi: 'Hỏa bậc cao',
    formulaEn: 'High-Tier Fire',
    formulaDe: 'Hohes Feuer',
    textColorClass: 'text-rose-400',
    borderColorClass: 'border-rose-500/40',
    bgTintClass: 'bg-rose-500/10',
    barColorClass: 'bg-rose-500'
  },
  DUST: {
    id: 'DUST',
    category: 'FUSION',
    nameVi: 'Trần (Trần Độn)',
    nameEn: 'Dust / Particle',
    nameDe: 'Staub',
    shortVi: 'Trần',
    shortEn: 'Dust',
    shortDe: 'Staub',
    constituents: ['FIRE', 'EARTH', 'WIND'],
    formulaVi: 'Hỏa + Thổ + Phong',
    formulaEn: 'Fire + Earth + Wind',
    formulaDe: 'Feuer + Erde + Wind',
    textColorClass: 'text-stone-300',
    borderColorClass: 'border-stone-400/35',
    bgTintClass: 'bg-stone-500/10',
    barColorClass: 'bg-stone-400'
  },
  YIN_YANG: {
    id: 'YIN_YANG',
    category: 'FUSION',
    nameVi: 'Âm Dương',
    nameEn: 'Yin-Yang',
    nameDe: 'Yin-Yang',
    shortVi: 'Âm Dương',
    shortEn: 'Yin-Yang',
    shortDe: 'Yin-Yang',
    constituents: ['YIN', 'YANG'],
    formulaVi: 'Âm + Dương',
    formulaEn: 'Yin + Yang',
    formulaDe: 'Yin + Yang',
    textColorClass: 'text-purple-300',
    borderColorClass: 'border-purple-400/35',
    bgTintClass: 'bg-purple-500/10',
    barColorClass: 'bg-purple-400'
  }
};

export function getLocalizedElementName(id: ElementId, lang: AppLanguage = 'vi'): string {
  const def = ELEMENT_REGISTRY[id] || ELEMENT_REGISTRY.FIRE;
  if (lang === 'en') return def.nameEn;
  if (lang === 'de') return def.nameDe;
  return def.nameVi;
}

export function getLocalizedElementFormula(id: ElementId, lang: AppLanguage = 'vi'): string {
  const def = ELEMENT_REGISTRY[id] || ELEMENT_REGISTRY.FIRE;
  if (lang === 'en') return def.formulaEn;
  if (lang === 'de') return def.formulaDe;
  return def.formulaVi;
}

export function mapLegacyBeastElement(raw?: string): ElementId {
  switch (raw) {
    case 'THUNDER':
    case 'LIGHTNING':
      return 'LIGHTNING';
    case 'ICE':
      return 'ICE';
    case 'FIRE':
      return 'FIRE';
    case 'YIN_YANG':
      return 'YIN_YANG';
    default:
      if (raw && raw in ELEMENT_REGISTRY) {
        return raw as ElementId;
      }
      return 'YIN_YANG';
  }
}

/**
 * Base Counter Cycle:
 * - FIRE > WIND > EARTH > WATER > FIRE
 * - LIGHTNING > WATER, EARTH > LIGHTNING
 * - YIN <-> YANG (mutual counter)
 * High-tier BLAZE beats FIRE directly.
 */
const BASE_ADVANTAGES: Record<BaseElementId, BaseElementId[]> = {
  FIRE: ['WIND'],
  WIND: ['EARTH'],
  EARTH: ['WATER', 'LIGHTNING'],
  WATER: ['FIRE'],
  LIGHTNING: ['WATER'],
  YIN: ['YANG'],
  YANG: ['YIN']
};

export type ElementRelation = 'ADVANTAGE' | 'DISADVANTAGE' | 'NEUTRAL';

/**
 * Returns counter multiplier between two elements:
 * +25% (1.25) on Advantage, -20% (0.80) on Disadvantage, 1.0 on Neutral.
 */
export function getElementCounterMultiplier(
  attackerElement: ElementId,
  defenderElement: ElementId
): { multiplier: number; relation: ElementRelation } {
  if (attackerElement === defenderElement) {
    return { multiplier: 1.0, relation: 'NEUTRAL' };
  }
  // Supreme Flame (BLAZE) suppresses standard Fire
  if (attackerElement === 'BLAZE' && defenderElement === 'FIRE') {
    return { multiplier: 1.25, relation: 'ADVANTAGE' };
  }
  if (attackerElement === 'FIRE' && defenderElement === 'BLAZE') {
    return { multiplier: 0.8, relation: 'DISADVANTAGE' };
  }
  // Dust disintegrates base Earth/Wind/Fire constructs mildly
  if (attackerElement === 'DUST' && (defenderElement === 'EARTH' || defenderElement === 'WIND')) {
    return { multiplier: 1.25, relation: 'ADVANTAGE' };
  }

  const atkBases = ELEMENT_REGISTRY[attackerElement]?.constituents || ['FIRE'];
  const defBases = ELEMENT_REGISTRY[defenderElement]?.constituents || ['EARTH'];

  let advCount = 0;
  let disCount = 0;

  for (const a of atkBases) {
    for (const d of defBases) {
      if (BASE_ADVANTAGES[a]?.includes(d)) advCount += 1;
      if (BASE_ADVANTAGES[d]?.includes(a)) disCount += 1;
    }
  }

  // Yin-Yang transcendent balance avoids mutual pole penalty against pure Yin or Yang
  if (attackerElement === 'YIN_YANG' && (defenderElement === 'YIN' || defenderElement === 'YANG')) {
    return { multiplier: 1.25, relation: 'ADVANTAGE' };
  }
  if ((attackerElement === 'YIN' || attackerElement === 'YANG') && defenderElement === 'YIN_YANG') {
    return { multiplier: 0.8, relation: 'DISADVANTAGE' };
  }

  if (advCount > disCount) {
    return { multiplier: 1.25, relation: 'ADVANTAGE' };
  }
  if (disCount > advCount) {
    return { multiplier: 0.8, relation: 'DISADVANTAGE' };
  }
  return { multiplier: 1.0, relation: 'NEUTRAL' };
}

export interface ElementalDamageResult {
  finalDamage: number;
  counterMultiplier: number;
  netAffinityPercent: number;
  totalMultiplier: number;
  relation: ElementRelation;
  attackElement: ElementId;
  defenderElement: ElementId;
}

/**
 * Confirmed formula:
 * finalDamage = baseDamage * counterMult * clamp(1 + (attackerAmp - defenderRes) / 100, 0.35, 2.50)
 */
export function calculateElementalDamage(params: {
  baseDamage: number;
  attackElement: ElementId;
  attackerAmpMap?: Partial<Record<ElementId, number>>;
  defenderElement: ElementId;
  defenderResMap?: Partial<Record<ElementId, number>>;
}): ElementalDamageResult {
  const { baseDamage, attackElement, attackerAmpMap, defenderElement, defenderResMap } = params;
  const counter = getElementCounterMultiplier(attackElement, defenderElement);
  const atkAmp = attackerAmpMap?.[attackElement] ?? 0;
  const defRes = defenderResMap?.[attackElement] ?? 0;
  const netAffinityPercent = Math.round(atkAmp - defRes);
  const affMult = Math.max(0.35, Math.min(2.5, 1 + netAffinityPercent / 100));
  const totalMultiplier = Number((counter.multiplier * affMult).toFixed(3));
  const finalDamage = Math.max(1, Math.round(baseDamage * totalMultiplier));

  return {
    finalDamage,
    counterMultiplier: counter.multiplier,
    netAffinityPercent,
    totalMultiplier,
    relation: counter.relation,
    attackElement,
    defenderElement
  };
}

export function getElementCounterTargets(id: ElementId): {
  strongAgainst: ElementId[];
  weakAgainst: ElementId[];
} {
  const strongAgainst: ElementId[] = [];
  const weakAgainst: ElementId[] = [];
  for (const other of ALL_ELEMENT_IDS) {
    if (other === id) continue;
    const rel = getElementCounterMultiplier(id, other).relation;
    if (rel === 'ADVANTAGE') strongAgainst.push(other);
    else if (rel === 'DISADVANTAGE') weakAgainst.push(other);
  }
  return { strongAgainst, weakAgainst };
}

/**
 * Extracts elemental affinities deterministically from Vietnamese/English trait strings.
 */
export function inferElementsFromText(text: string): ElementId[] {
  const s = (text || '').toLowerCase();
  const hits = new Set<ElementId>();

  if (/(yin.?yang|âm dương|taiji|thái cực|hỗn độn|chaos|myriad|vạn đạo|băng hỏa)/i.test(s)) hits.add('YIN_YANG');
  if (/(supreme flame|chân hỏa|thánh hỏa|liệt nhật|solar|viêm đế|chu tước|phượng|phượng hoàng|niết bàn|phoenix|xích viêm|viêm)/i.test(s)) hits.add('BLAZE');
  if (/(magma|dung nham|nham thạch|núi lửa|lava|volcan)/i.test(s)) hits.add('MAGMA');
  if (/(steam|hơi nóng|phí|suối nước nóng|nhiệt vụ|vapor)/i.test(s)) hits.add('STEAM');
  if (/(scorch|chước|thiêu đốt|liệt phong|khô nóng)/i.test(s)) hits.add('SCORCH');
  if (/(storm|bão|cuồng phong|lôi thủy|phong lôi|lam|tempest)/i.test(s)) hits.add('STORM');
  if (/(blast|bộc|bùng nổ|nổ|sấm sét đất)/i.test(s)) hits.add('BLAST');
  if (/(magnet|từ lực|canh kim|kim loại|kim khí|kiếm kim|kiếm|metal|sword)/i.test(s)) hits.add('MAGNET');
  if (/(dust|trần|cát|bụi|hư không|void|không gian|space)/i.test(s)) hits.add('DUST');
  if (/(ice|frost|băng|hàn|tuyệt tuyết|tuyết|cold|freeze)/i.test(s)) hits.add('ICE');
  if (/(wood|mộc|liên|sen|thảo|dược|lâm|cây|đào|thanh long|lotus|verdant|herb)/i.test(s)) hits.add('WOOD');
  if (/(lightning|thunder|lôi|sét|điện|tử tiêu|lôi ưng|thunder)/i.test(s)) hits.add('LIGHTNING');
  if (/(fire|flame|hỏa|lửa|xích|ly hỏa|hồng)/i.test(s)) hits.add('FIRE');
  if (/(water|tide|river|sea|thủy|nước|hải|giang|khê|tuyền|nguyệt|hồ)/i.test(s)) hits.add('WATER');
  if (/(earth|stone|mountain|rock|soil|thổ|đất|sơn|nham|nhạc|quy|đá|hoàng thổ)/i.test(s)) hits.add('EARTH');
  if (/(wind|gale|breeze|air|phong|gió|vân|mây|hạc)/i.test(s)) hits.add('WIND');
  if (/(yin|shadow|dark|moon|nether|ghost|soul|u minh|âm|nguyệt|hắc|ma|ảnh|tử|hồn|tâm ma)/i.test(s)) hits.add('YIN');
  if (/(yang|sun|light|gold|radiant|star|dương|nhật|quang|thái dương|kim ô|tinh|sáng|chính)/i.test(s)) hits.add('YANG');

  return Array.from(hits);
}

function tierBonusScale(rarity?: string): number {
  switch ((rarity || '').toUpperCase()) {
    case 'IMMORTAL':
    case 'LEGENDARY':
      return 32;
    case 'SAINT':
    case 'EPIC':
      return 24;
    case 'HEAVEN':
    case 'RARE':
      return 16;
    case 'MYSTIC':
    case 'PROFOUND':
    case 'EARTH':
    case 'UNCOMMON':
      return 10;
    default:
      return 5;
  }
}

export function addElementalMapValue(
  map: Partial<Record<ElementId, number>>,
  el: ElementId,
  delta: number
): void {
  if (!delta) return;
  const next = Math.round(((map[el] ?? 0) + delta) * 10) / 10;
  map[el] = Math.max(-35, Math.min(180, next));
}

export function buildEmptyElementMap(): Partial<Record<ElementId, number>> {
  return {};
}

export interface PlayerElementalInput {
  destiny?: CharacterDestiny;
  primaryPhysique?: MasterPhysiqueDefinition | null;
  secondaryPhysique?: MasterPhysiqueDefinition | null;
  corporiaResistances?: CorporiaTrainingState['resistances'];
  spiritBeastElement?: ElementId | null;
  spiritBeastLevel?: number;
}

/**
 * Computes player Elemental Amplification & Resistance from:
 * - Destiny (Spiritual Root, Bloodline, Fate Pattern)
 * - Primary & Secondary Special Physiques
 * - Corporia Tempering Resistances
 * - Bonded Spirit Beast element
 */
export function computePlayerElementalProfile(input: PlayerElementalInput): {
  primaryElement: ElementId;
  secondaryElement: ElementId | null;
  amplification: Partial<Record<ElementId, number>>;
  resistance: Partial<Record<ElementId, number>>;
} {
  const amp: Partial<Record<ElementId, number>> = {};
  const res: Partial<Record<ElementId, number>> = {};

  const { destiny, primaryPhysique, secondaryPhysique, corporiaResistances, spiritBeastElement, spiritBeastLevel = 1 } = input;

  // 1. Spiritual Root
  const rootText = `${destiny?.spiritualRoot?.name || ''} ${destiny?.spiritualRoot?.vietnameseName || ''} ${destiny?.spiritualRoot?.description || ''}`;
  const rootElements = inferElementsFromText(rootText);
  const rootScale = tierBonusScale(destiny?.spiritualRoot?.rarity);
  const rootPurityFactor = 0.7 + ((destiny?.spiritualRoot?.purity ?? 50) / 100) * 0.6;
  for (const el of rootElements) {
    addElementalMapValue(amp, el, Math.round(rootScale * rootPurityFactor));
    addElementalMapValue(res, el, Math.round(rootScale * 0.55 * rootPurityFactor));
  }

  // 2. Bloodline
  const bloodText = `${destiny?.bloodline?.name || ''} ${destiny?.bloodline?.vietnameseName || ''} ${destiny?.bloodline?.description || ''}`;
  const bloodElements = inferElementsFromText(bloodText);
  const bloodScale = tierBonusScale(destiny?.bloodline?.rarity);
  const bloodPurityFactor = 0.65 + ((destiny?.bloodline?.purityPercentage ?? 30) / 100) * 0.7;
  for (const el of bloodElements) {
    addElementalMapValue(amp, el, Math.round(bloodScale * 0.75 * bloodPurityFactor));
    addElementalMapValue(res, el, Math.round(bloodScale * 0.7 * bloodPurityFactor));
  }

  // 3. Fate Pattern
  const fateText = `${destiny?.fatePattern?.name || ''} ${destiny?.fatePattern?.vietnameseName || ''}`;
  const fateElements = inferElementsFromText(fateText);
  const fateScale = Math.round(tierBonusScale(destiny?.fatePattern?.rarity) * 0.45);
  for (const el of fateElements) {
    addElementalMapValue(amp, el, fateScale);
    addElementalMapValue(res, el, Math.round(fateScale * 0.5));
  }

  // 4. Primary Special Physique
  if (primaryPhysique) {
    const phyText = `${primaryPhysique.name} ${primaryPhysique.vietnameseName} ${(primaryPhysique.tags || []).join(' ')} ${primaryPhysique.archetype || ''}`;
    const phyElements = inferElementsFromText(phyText);
    const phyScale = tierBonusScale(primaryPhysique.rarity);
    for (const el of phyElements) {
      addElementalMapValue(amp, el, Math.round(phyScale * 0.9));
      addElementalMapValue(res, el, Math.round(phyScale * 0.85));
    }
    // Counter tags grant defensive resistance
    const counterText = (primaryPhysique.counterTags || []).join(' ');
    for (const el of inferElementsFromText(counterText)) {
      addElementalMapValue(res, el, Math.round(phyScale * 0.45));
    }
  }

  // 5. Secondary Special Physique (50% contribution)
  if (secondaryPhysique) {
    const secText = `${secondaryPhysique.name} ${secondaryPhysique.vietnameseName} ${(secondaryPhysique.tags || []).join(' ')}`;
    const secElements = inferElementsFromText(secText);
    const secScale = Math.round(tierBonusScale(secondaryPhysique.rarity) * 0.45);
    for (const el of secElements) {
      addElementalMapValue(amp, el, secScale);
      addElementalMapValue(res, el, secScale);
    }
  }

  // 6. Corporia Tempering Resistances
  if (corporiaResistances) {
    addElementalMapValue(res, 'FIRE', Math.round((corporiaResistances.lava || 0) * 0.45));
    addElementalMapValue(res, 'MAGMA', Math.round((corporiaResistances.lava || 0) * 0.55));
    addElementalMapValue(res, 'ICE', Math.round((corporiaResistances.ice || 0) * 0.6));
    addElementalMapValue(res, 'WATER', Math.round((corporiaResistances.ice || 0) * 0.35));
    addElementalMapValue(res, 'EARTH', Math.round((corporiaResistances.gravity || 0) * 0.5));
    addElementalMapValue(res, 'MAGNET', Math.round((corporiaResistances.gravity || 0) * 0.35));
    addElementalMapValue(res, 'LIGHTNING', Math.round((corporiaResistances.thunder || 0) * 0.65));
    addElementalMapValue(res, 'STORM', Math.round((corporiaResistances.thunder || 0) * 0.4));
    addElementalMapValue(res, 'WOOD', Math.round((corporiaResistances.poison || 0) * 0.4));
    addElementalMapValue(res, 'DUST', Math.round((corporiaResistances.void || 0) * 0.45));
    addElementalMapValue(res, 'YIN', Math.round((corporiaResistances.void || 0) * 0.35));
  }

  // 7. Spirit Beast element contribution
  if (spiritBeastElement) {
    const beastBonus = Math.min(28, 6 + Math.floor(spiritBeastLevel * 0.6));
    addElementalMapValue(amp, spiritBeastElement, beastBonus);
    addElementalMapValue(res, spiritBeastElement, Math.round(beastBonus * 0.6));
  }

  // Subtle constituent synergy: if player has a Fusion element amp, spill 30% to its base constituents
  for (const fusionId of FUSION_ELEMENT_IDS) {
    const fAmp = amp[fusionId] ?? 0;
    const fRes = res[fusionId] ?? 0;
    if (fAmp > 0 || fRes > 0) {
      for (const base of ELEMENT_REGISTRY[fusionId].constituents) {
        if (fAmp > 0 && (amp[base] ?? 0) < fAmp * 0.3) {
          addElementalMapValue(amp, base, Math.round(fAmp * 0.3));
        }
        if (fRes > 0 && (res[base] ?? 0) < fRes * 0.3) {
          addElementalMapValue(res, base, Math.round(fRes * 0.3));
        }
      }
    }
  }

  // Rank active elements to choose primary / secondary
  const sorted = [...ALL_ELEMENT_IDS]
    .map(id => ({ id, score: (amp[id] ?? 0) * 1.3 + (res[id] ?? 0) }))
    .sort((a, b) => b.score - a.score);

  const primaryElement: ElementId = sorted[0]?.score > 0 ? sorted[0].id : 'YIN_YANG';
  const secondaryElement: ElementId | null = sorted[1]?.score > 0 ? sorted[1].id : null;

  return {
    primaryElement,
    secondaryElement,
    amplification: amp,
    resistance: res
  };
}

/**
 * Picks an attack element for a skill / technique text, falling back to entity's primaryElement.
 */
export function resolveAttackElementFromText(text: string | undefined, fallback: ElementId): ElementId {
  if (!text) return fallback;
  const inferred = inferElementsFromText(text);
  return inferred[0] || fallback;
}
