import { MaplePose, MapleSelectionState } from '../types/cultivation';

export type MapleCategory = 'SKIN' | 'HAIR' | 'FACE' | 'COAT' | 'LONGCOAT' | 'PANTS' | 'SHOES';
export type MapleSource = 'javipen' | 'gms83';
export type CreationSourceFilter = 'ALL' | 'javipen' | 'gms83';

export interface MapleCatalogItem {
  id: string;
  name: string;
  cat: MapleCategory;
  g: 'M' | 'F' | 'U';
  src: MapleSource[];
  jCol?: string;
  jCollab?: boolean;
  jIcon?: string;
  base?: string;
  col?: string;
  sIdx?: number;
}

export interface MapleCatalogMeta {
  builtAt: string;
  sources: {
    javipen: string;
    javipenPages: string;
    gms83: string;
    maplestoryIo: string;
  };
  totals: {
    total: number;
    javipenLoaded: number;
    gmsAdded: number;
    gmsMerged: number;
  };
  counts: Record<MapleCategory, { total: number; javipen: number; gms83: number }>;
}

export interface MapleUnifiedCatalog {
  meta: MapleCatalogMeta;
  items: MapleCatalogItem[];
}

export const JAVIPEN_PAGES_BASE = 'https://javipen.github.io/maplestory-cosmetic-playground/';
export const MAPLESTORY_IO_BASE = 'https://maplestory.io/api/GMS/83';
/** Newer GMS archive supports both classic v83 items and retail crossover sets together. */
export const MAPLESTORY_IO_CHARACTER_BASE = 'https://maplestory.io/api/GMS/270';

export const MAPLE_SKIN_SWATCHES: Record<number, { hex: string; label: string }> = {
  0: { hex: '#f8e0c8', label: 'Light' },
  1: { hex: '#e2b386', label: 'Tanned' },
  2: { hex: '#b57b50', label: 'Dark' },
  3: { hex: '#f3ede9', label: 'Pale' },
  4: { hex: '#b8cbe0', label: 'Blue Gray' },
  5: { hex: '#9fd0a8', label: 'Green' },
  6: { hex: '#e8e8ed', label: 'White' }
};

export const COLOR_SWATCH_MAP: Record<string, string> = {
  black: '#1e1f26',
  red: '#d64045',
  orange: '#e8833a',
  blonde: '#e8c56b',
  blond: '#e8c56b',
  yellow: '#edd35b',
  green: '#4fa36b',
  blue: '#4379c4',
  purple: '#8856b8',
  violet: '#9c66c9',
  brown: '#7c5338',
  white: '#e8eaee',
  silver: '#bfc6d1',
  gray: '#808896',
  grey: '#808896',
  pink: '#df7aa4',
  cyan: '#4eb3c2',
  teal: '#3e8e8d',
  gold: '#d4a644',
  aqua: '#60c2cf',
  emerald: '#3ca37c',
  hazel: '#9a7a4f',
  amethyst: '#9b6bc7',
  sapphire: '#3c6eb5',
  dark: '#3b3536',
  light: '#d8c5b4',
  auburn: '#8c4430',
  chestnut: '#6e422c',
  mint: '#7cccb3'
};

export const HAIR_COLOR_BY_DIGIT: Record<number, string> = {
  0: 'Black',
  1: 'Red',
  2: 'Orange',
  3: 'Blonde',
  4: 'Green',
  5: 'Blue',
  6: 'Purple',
  7: 'Brown'
};

export const FACE_COLOR_BY_DIGIT: Record<number, string> = {
  0: 'Black',
  1: 'Blue',
  2: 'Red',
  3: 'Green',
  4: 'Hazel',
  5: 'Sapphire',
  6: 'Violet',
  7: 'Amethyst',
  8: 'White'
};

export const DEFAULT_MAPLE_SELECTION: MapleSelectionState = {
  skinId: '12000',
  skinIndex: 0,
  hairId: '30000',
  faceId: '20000',
  longcoatId: '1057034', // Fine Black Hanbok (native layered animation)
  coatId: null,
  pantsId: null,
  shoesId: '1077000', // Black Dress Shoes (native layered animation)
  pose: 'stand1',
  expression: 'default',
  flipX: false
};

export const POSE_FRAME_TIMINGS: Record<MaplePose, { frame: number; delay: number }[]> = {
  stand1: [
    { frame: 0, delay: 500 },
    { frame: 1, delay: 500 },
    { frame: 2, delay: 500 }
  ],
  walk1: [
    { frame: 0, delay: 180 },
    { frame: 1, delay: 180 },
    { frame: 2, delay: 180 },
    { frame: 3, delay: 180 }
  ],
  alert: [
    { frame: 0, delay: 500 },
    { frame: 1, delay: 500 },
    { frame: 2, delay: 500 }
  ],
  jump: [{ frame: 0, delay: 680 }]
};

let catalogPromise: Promise<MapleUnifiedCatalog> | null = null;
let cachedCatalog: MapleUnifiedCatalog | null = null;
let cachedById: Map<string, MapleCatalogItem> | null = null;

export function getCachedMapleCatalog(): MapleUnifiedCatalog | null {
  return cachedCatalog;
}

export async function loadMapleCatalog(forceRefresh = false): Promise<MapleUnifiedCatalog> {
  if (forceRefresh) {
    catalogPromise = null;
    cachedCatalog = null;
    cachedById = null;
  }
  if (!catalogPromise) {
    catalogPromise = (async () => {
      const url = forceRefresh
        ? `/assets/maple_unified_catalog.json?t=${Date.now()}`
        : '/assets/maple_unified_catalog.json';
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to load character catalog (${res.status})`);
      const data = (await res.json()) as MapleUnifiedCatalog;
      cachedCatalog = data;
      const map = new Map<string, MapleCatalogItem>();
      for (const item of data.items) {
        // Store composite key and direct numeric id (preferring Javipen-capable record)
        map.set(`${item.cat}:${item.id}`, item);
        if (!map.has(item.id) || item.src.includes('javipen')) {
          map.set(item.id, item);
        }
      }
      cachedById = map;
      return data;
    })().catch(err => {
      catalogPromise = null;
      throw err;
    });
  }
  return catalogPromise;
}

export function lookupMapleItem(id: string | null | undefined, cat?: MapleCategory): MapleCatalogItem | undefined {
  if (!id || !cachedById) return undefined;
  if (cat) return cachedById.get(`${cat}:${id}`) || cachedById.get(id);
  return cachedById.get(id);
}

export function getMapleItemIconUrl(item: MapleCatalogItem): string {
  if (item.jIcon) {
    return `${JAVIPEN_PAGES_BASE}${item.jIcon.replace(/^\//, '')}`;
  }
  return `${MAPLESTORY_IO_BASE}/item/${item.id}/icon`;
}

export function getMapleIoFallbackIconUrl(itemId: string): string {
  return `${MAPLESTORY_IO_BASE}/item/${itemId}/icon`;
}

export function getJavipenLayerFileId(item: MapleCatalogItem): string {
  const raw = String(item.id);
  if (raw.includes(':')) return raw.replaceAll(':', '_');
  if (item.jCol && item.jCol !== 'classic') return `${item.jCol}_${raw}`;
  return raw;
}

export function isItemRenderableInGms270(item: MapleCatalogItem): boolean {
  return item.src.includes('gms83') || item.jCol === 'retail';
}

export function getMapleIoCharacterUrl(
  selection: MapleSelectionState,
  frameIndex = 0
): string {
  const skinByIndex = [2000, 2001, 2002, 2003, 2004, 2005, 2009];
  const skinNumeric = Number(selection.skinId);
  const ioSkinId =
    Number.isFinite(skinNumeric) && skinNumeric >= 2000 && skinNumeric < 12000
      ? skinNumeric
      : skinByIndex[Math.max(0, Math.min(6, selection.skinIndex ?? (skinNumeric >= 12000 ? skinNumeric - 12000 : 0)))] ?? 2000;

  const itemIds = [
    selection.hairId,
    selection.faceId,
    selection.longcoatId || null,
    !selection.longcoatId ? selection.coatId : null,
    !selection.longcoatId ? selection.pantsId : null,
    selection.shoesId
  ].filter(Boolean) as string[];

  const uniqueIds = [...new Set(itemIds)];
  const pose = selection.pose || 'stand1';
  const flip = selection.flipX ? 'true' : 'false';
  return `${MAPLESTORY_IO_CHARACTER_BASE}/character/center/${ioSkinId}/${uniqueIds.join(',')}/${pose}/${frameIndex}?flipX=${flip}&resize=2`;
}

export function getRandomMapleSelection(
  catalog: MapleUnifiedCatalog,
  gender: 'MALE' | 'FEMALE',
  current: MapleSelectionState,
  sourceFilter: CreationSourceFilter = 'ALL'
): MapleSelectionState {
  const g = gender === 'MALE' ? 'M' : 'F';

  const pool = (cat: MapleCategory) =>
    catalog.items.filter(item => {
      if (item.cat !== cat) return false;
      if (/^missing name$/i.test(item.name)) return false;
      if (cat !== 'SKIN' && item.g !== 'U' && item.g !== g) return false;
      if (sourceFilter === 'javipen' && !item.src.includes('javipen')) return false;
      if (sourceFilter === 'gms83' && !item.src.includes('gms83')) return false;
      return true;
    });
  const pick = <T,>(arr: T[]): T | undefined =>
    arr.length ? arr[Math.floor(Math.random() * arr.length)] : undefined;

  const skin = pick(pool('SKIN'));
  const hair = pick(pool('HAIR'));
  const face = pick(pool('FACE'));
  const shoes = pick(pool('SHOES'));
  const useLongcoat = Math.random() < 0.6;
  const longcoat = useLongcoat ? pick(pool('LONGCOAT')) : undefined;
  const coat = !useLongcoat ? pick(pool('COAT')) : undefined;
  const pants = !useLongcoat ? pick(pool('PANTS')) : undefined;

  return {
    ...current,
    skinId: skin ? skin.id : current.skinId,
    skinIndex: skin ? (skin.sIdx ?? 0) : current.skinIndex,
    hairId: hair ? hair.id : current.hairId,
    faceId: face ? face.id : current.faceId,
    longcoatId: useLongcoat ? (longcoat?.id || null) : null,
    coatId: !useLongcoat ? (coat?.id || null) : null,
    pantsId: !useLongcoat ? (pants?.id || null) : null,
    shoesId: shoes ? shoes.id : current.shoesId
  };
}

export function canRenderAllWithJavipen(selection: MapleSelectionState): boolean {
  if (!cachedById) return false;
  if (selection.skinIndex < 0 || selection.skinIndex > 6) return false;
  const equippedIds = [
    selection.hairId,
    selection.faceId,
    selection.longcoatId,
    !selection.longcoatId ? selection.coatId : null,
    !selection.longcoatId ? selection.pantsId : null,
    selection.shoesId
  ].filter(Boolean) as string[];

  if (equippedIds.length === 0) return true;
  return equippedIds.every(id => {
    const rec = lookupMapleItem(id);
    return Boolean(rec && rec.src.includes('javipen'));
  });
}

export interface StyleGroup {
  key: string;
  baseName: string;
  gender: 'M' | 'F' | 'U';
  variants: MapleCatalogItem[];
  primaryItem: MapleCatalogItem;
}

export function groupItemsByStyle(items: MapleCatalogItem[]): StyleGroup[] {
  const groups = new Map<string, StyleGroup>();
  for (const item of items) {
    const baseName = item.base || item.name;
    const key = `${item.cat}:${baseName.toLowerCase()}`;
    let group = groups.get(key);
    if (!group) {
      group = {
        key,
        baseName,
        gender: item.g,
        variants: [],
        primaryItem: item
      };
      groups.set(key, group);
    }
    group.variants.push(item);
    // Prefer Javipen-backed item as primary thumbnail
    if (!group.primaryItem.src.includes('javipen') && item.src.includes('javipen')) {
      group.primaryItem = item;
    }
  }
  return [...groups.values()];
}

export function inferMapleItemColor(item?: MapleCatalogItem): string | undefined {
  if (!item) return undefined;
  if (item.col && item.col.trim()) return item.col.trim();
  const num = Number(item.id);
  if (!Number.isFinite(num)) return undefined;
  if (item.cat === 'HAIR') {
    return HAIR_COLOR_BY_DIGIT[num % 10];
  }
  if (item.cat === 'FACE') {
    return FACE_COLOR_BY_DIGIT[Math.floor(num / 100) % 10];
  }
  return undefined;
}

export function getColorHex(colorName?: string): string {
  if (!colorName) return '#94a3b8';
  return COLOR_SWATCH_MAP[colorName.trim().toLowerCase()] || '#94a3b8';
}

export function getItemColorHex(item?: MapleCatalogItem): string {
  return getColorHex(inferMapleItemColor(item));
}
