import { CharacterExpression, MapleSelectionState } from '../types/cultivation';
import {
  JAVIPEN_PAGES_BASE,
  MAPLESTORY_IO_BASE,
  MAPLESTORY_IO_CHARACTER_BASE,
  MapleCategory,
  MapleCatalogItem,
  getJavipenLayerFileId,
  lookupMapleItem
} from './maple-catalog';

interface LayerNode {
  name?: string;
  z: string | number;
  url: string;
  w: number;
  h: number;
  origin: { x: number; y: number };
  maps: Record<string, { x: number; y: number }>;
  category?: string;
  item_id?: string;
  pos?: [number, number];
  xy?: [number, number];
}

interface BasePoseEntry {
  body: LayerNode[];
  head: LayerNode[];
  face?: boolean;
}

interface BaseData {
  poses: Record<string, Record<string, BasePoseEntry>>;
  specs: Record<string, { action: string; frame: number; delay: number }[]>;
  orders: {
    classic: Record<string, number>;
    retail: Record<string, number>;
    archive: Record<string, number>;
  };
  smaps: Record<string, Record<string, string>>;
  order_aliases: Record<string, string>;
  order_bounds: Record<string, string[]>;
  retail_aliases: Record<string, string>;
  order_assumptions: Record<string, number>;
}

interface ItemLayerDoc {
  vslot?: string;
  poses?: Record<string, LayerNode[]>;
  skin_poses?: Record<string, Record<string, LayerNode[]> & { front?: LayerNode[]; back?: LayerNode[] }>;
  front?: LayerNode[];
  back?: LayerNode[];
  expressions?: Record<string, { visible?: boolean; frames?: LayerNode[][] }>;
}

const jsonCache = new Map<string, Promise<unknown>>();
const bitmapCache = new Map<string, Promise<ImageBitmap>>();

export function clearJavipenErrorCache(): void {
  jsonCache.clear();
  bitmapCache.clear();
}

async function fetchWithRetry(url: string): Promise<Response> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (res.ok || attempt === 1) return res;
    } catch (err) {
      if (attempt === 1) throw err;
    }
    await new Promise(r => setTimeout(r, 250 * (attempt + 1)));
  }
  throw new Error(`Failed to fetch ${url}`);
}

function fetchJavipenJson<T>(relativePath: string): Promise<T> {
  const clean = relativePath.replace(/^\//, '');
  if (!jsonCache.has(clean)) {
    const p = (async () => {
      const res = await fetchWithRetry(`${JAVIPEN_PAGES_BASE}${clean}`);
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${clean}`);
      if (clean.endsWith('.gz')) {
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (bytes[0] === 31 && bytes[1] === 139 && typeof DecompressionStream !== 'undefined') {
          const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
          return new Response(stream).json() as Promise<T>;
        }
        return JSON.parse(new TextDecoder().decode(bytes)) as T;
      }
      return res.json() as Promise<T>;
    })().catch(err => {
      jsonCache.delete(clean);
      throw err;
    });
    jsonCache.set(clean, p);
  }
  return jsonCache.get(clean) as Promise<T>;
}

function loadSpriteBitmap(relativeOrAbsoluteUrl: string): Promise<ImageBitmap> {
  const isAbsolute =
    relativeOrAbsoluteUrl.startsWith('data:') ||
    relativeOrAbsoluteUrl.startsWith('http://') ||
    relativeOrAbsoluteUrl.startsWith('https://');
  const cacheKey = isAbsolute ? relativeOrAbsoluteUrl : relativeOrAbsoluteUrl.replace(/^\//, '');
  const fetchUrl = isAbsolute ? relativeOrAbsoluteUrl : `${JAVIPEN_PAGES_BASE}${cacheKey}`;

  if (!bitmapCache.has(cacheKey)) {
    const p = (async () => {
      if (fetchUrl.startsWith('data:')) {
        const res = await fetch(fetchUrl);
        const blob = await res.blob();
        return createImageBitmap(blob);
      }
      const res = await fetchWithRetry(fetchUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${cacheKey}`);
      const blob = await res.blob();
      return createImageBitmap(blob);
    })().catch(err => {
      bitmapCache.delete(cacheKey);
      throw err;
    });
    bitmapCache.set(cacheKey, p);
  }
  return bitmapCache.get(cacheKey)!;
}

interface MapleIoEffect {
  image?: string;
  origin?: { x?: number; y?: number; isEmpty?: boolean };
  position?: string | number;
  mapOffset?: Record<string, { x?: number; y?: number; isEmpty?: boolean }>;
}

interface MapleIoItemResponse {
  frameBooks?: Record<string, { frames?: { effects?: Record<string, MapleIoEffect> }[] }>;
}

function convertEffectsToLayers(effects?: Record<string, MapleIoEffect>): LayerNode[] {
  if (!effects) return [];
  const out: LayerNode[] = [];
  for (const [name, eff] of Object.entries(effects)) {
    if (!eff?.image) continue;
    const maps: Record<string, { x: number; y: number }> = {};
    for (const [anchorKey, pt] of Object.entries(eff.mapOffset || {})) {
      if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
        maps[anchorKey] = { x: pt.x, y: pt.y };
      }
    }
    out.push({
      name,
      z: eff.position ?? name,
      url: `data:image/png;base64,${eff.image}`,
      w: 0,
      h: 0,
      origin: {
        x: typeof eff.origin?.x === 'number' ? eff.origin.x : 0,
        y: typeof eff.origin?.y === 'number' ? eff.origin.y : 0
      },
      maps
    });
  }
  return out;
}

function convertMapleIoToLayerDoc(data: MapleIoItemResponse, cat: MapleCategory): ItemLayerDoc {
  const books = data.frameBooks || {};
  if (cat === 'FACE') {
    const expressions: Record<string, { visible?: boolean; frames?: LayerNode[][] }> = {};
    for (const [exprKey, book] of Object.entries(books)) {
      const frames = (book.frames || []).map(fr => convertEffectsToLayers(fr.effects)).filter(ls => ls.length > 0);
      if (frames.length) {
        expressions[exprKey] = { visible: true, frames };
      }
    }
    return { expressions };
  }

  const poses: Record<string, LayerNode[]> = {};
  for (const [poseKey, book] of Object.entries(books)) {
    (book.frames || []).forEach((fr, idx) => {
      const ls = convertEffectsToLayers(fr.effects);
      if (ls.length) {
        poses[`${poseKey}/${idx}`] = ls;
      }
    });
  }

  const doc: ItemLayerDoc = { poses };
  if (cat === 'HAIR') {
    if (books.default?.frames?.[0]) {
      doc.front = convertEffectsToLayers(books.default.frames[0].effects);
    }
    if (books.backDefault?.frames?.[0]) {
      doc.back = convertEffectsToLayers(books.backDefault.frames[0].effects);
    }
  }
  return doc;
}

async function fetchGmsItemLayerDoc(itemId: string, cat: MapleCategory): Promise<ItemLayerDoc> {
  const cacheKey = `gms:${cat}:${itemId}`;
  if (!jsonCache.has(cacheKey)) {
    const p = (async () => {
      for (const baseUrl of [MAPLESTORY_IO_BASE, MAPLESTORY_IO_CHARACTER_BASE]) {
        try {
          const res = await fetchWithRetry(`${baseUrl}/item/${itemId}`);
          if (!res.ok) continue;
          const json = (await res.json()) as MapleIoItemResponse;
          if (json?.frameBooks && Object.keys(json.frameBooks).length > 0) {
            return convertMapleIoToLayerDoc(json, cat);
          }
        } catch {
          // Try next endpoint
        }
      }
      throw new Error(`No item layer data for ${itemId}`);
    })().catch(err => {
      jsonCache.delete(cacheKey);
      throw err;
    });
    jsonCache.set(cacheKey, p);
  }
  return jsonCache.get(cacheKey) as Promise<ItemLayerDoc>;
}

const isNumeric = (z: string | number) => typeof z === 'number' || /^-?\d+$/.test(String(z));

function resolveLayerOrder(
  rawZ: string | number,
  order: Record<string, number>,
  base: BaseData,
  hasArchive: boolean
): number {
  const z = (base.retail_aliases?.[String(rawZ)] ?? rawZ) as string | number;
  if (!hasArchive) {
    return (
      order[String(z)] ??
      (typeof z === 'number' ? z : base.order_assumptions?.[String(z)] ?? base.orders.classic[String(z)] ?? 80)
    );
  }
  if (isNumeric(z)) return Number(z);
  const zStr = String(z);
  if (Object.prototype.hasOwnProperty.call(order, zStr)) return order[zStr];
  if (Object.prototype.hasOwnProperty.call(base.order_aliases || {}, zStr)) {
    return order[base.order_aliases[zStr]] ?? 80;
  }
  if (Object.prototype.hasOwnProperty.call(base.order_bounds || {}, zStr)) {
    const bounds = base.order_bounds[zStr];
    return bounds.reduce((sum, k) => sum + (order[k] ?? 80), 0) / bounds.length;
  }
  const retail = base.orders.retail || {};
  if (Object.prototype.hasOwnProperty.call(retail, zStr)) {
    const names = Object.keys(retail);
    const i = names.indexOf(zStr);
    const before = names.slice(0, i).reverse().find(k => Object.prototype.hasOwnProperty.call(order, k));
    const after = names.slice(i + 1).find(k => Object.prototype.hasOwnProperty.call(order, k));
    return ((before ? order[before] : 0) + (after ? order[after] : Math.max(...Object.values(order)))) / 2;
  }
  return 80;
}

export interface ComposedAnimationFrame {
  dataUrl: string;
  delay: number;
}

export interface ComposedAnimation {
  frames: ComposedAnimationFrame[];
  width: number;
  height: number;
}

function solvePoseLayers(
  base: BaseData,
  records: MapleCatalogItem[],
  documents: Map<string, ItemLayerDoc>,
  skinKey: string,
  poseKey: string,
  faceExpr: string,
  faceFrameIdx: number,
  order: Record<string, number>,
  hasArchive: boolean
): LayerNode[] {
  const bodyPose = base.poses?.[skinKey]?.[poseKey] || base.poses?.['0']?.[poseKey];
  if (!bodyPose) return [];

  const layers: LayerNode[] = [
    ...bodyPose.body.map(l => ({ ...l, category: 'Body' })),
    ...bodyPose.head.filter(l => l.name === 'head' || l.name === 'humanEar').map(l => ({ ...l, category: 'Head' }))
  ];

  for (const r of records) {
    const d = documents.get(r.id);
    if (!d) continue;
    let ls: LayerNode[] = [];
    if (r.cat === 'FACE') {
      if (!bodyPose.face) continue;
      const exprData = d.expressions?.[faceExpr];
      const exprFrames = exprData?.frames?.length ? exprData.frames : d.expressions?.default?.frames || [];
      ls = exprFrames[faceFrameIdx % Math.max(1, exprFrames.length)] || d.expressions?.blink?.frames?.[0] || [];
    } else if (r.cat === 'HAIR') {
      const variants = d.skin_poses?.[skinKey];
      ls = variants?.[poseKey] || d.poses?.[poseKey] || [];
      if (!ls.length) {
        ls = (bodyPose.face ? variants?.front || d.front : variants?.back || d.back) || [];
      }
      const withoutCapLayers = ls.filter(
        l => !['hair', 'backHairBelowCap', 'backHairBelowCapWide', 'backHairBelowCapNarrow'].includes(String(l.z))
      );
      // Keep single-layer styles (e.g. Shaved Hair) that only define z='hair'
      ls = withoutCapLayers.length
        ? withoutCapLayers
        : ls.filter(l => String(l.z) === 'hair' || !String(l.z).startsWith('backHairBelowCap'));
    } else {
      ls = d.poses?.[poseKey] || [];
    }
    layers.push(...ls.map(l => ({ ...l, category: r.cat, item_id: r.id })));
  }

  const anchors: Record<string, [number, number]> = {};
  const placed: LayerNode[] = [];
  let pending: LayerNode[] = [];

  for (const l of layers) {
    if (l.category === 'Body' && l.name === 'body') {
      placed.push({ ...l, pos: [0, 0] });
      for (const [k, v] of Object.entries(l.maps || {})) anchors[k] = [v.x, v.y];
    } else {
      pending.push(l);
    }
  }

  for (let pass = 0; pass < 10; pass++) {
    const remain: LayerNode[] = [];
    let progress = false;
    for (const l of pending) {
      const mapEntries = l.maps || {};
      const shared = Object.keys(mapEntries).find(k => Object.prototype.hasOwnProperty.call(anchors, k));
      if (shared === undefined) {
        remain.push(l);
        continue;
      }
      const x = anchors[shared][0] - mapEntries[shared].x;
      const y = anchors[shared][1] - mapEntries[shared].y;
      placed.push({ ...l, pos: [x, y] });
      progress = true;
      for (const [k, v] of Object.entries(mapEntries)) {
        if (!Object.prototype.hasOwnProperty.call(anchors, k)) {
          anchors[k] = [x + v.x, y + v.y];
        }
      }
    }
    pending = remain;
    if (!progress) break;
  }

  for (const l of pending) {
    if (!Object.keys(l.maps || {}).length) {
      placed.push({ ...l, pos: [0, 0] });
    }
  }

  placed.sort(
    (a, b) => resolveLayerOrder(b.z, order, base, hasArchive) - resolveLayerOrder(a.z, order, base, hasArchive)
  );

  for (const l of placed) {
    const pos = l.pos || [0, 0];
    l.xy = [pos[0] - l.origin.x, pos[1] - l.origin.y];
  }

  return placed;
}

/**
 * Composes every frame of the active pose against one shared bounding box
 * so breathing, blinking, and walk cycles play smoothly with zero foot jitter.
 */
export async function renderJavipenAnimation(
  selection: MapleSelectionState,
  expressionOverride?: CharacterExpression
): Promise<ComposedAnimation> {
  const base = await fetchJavipenJson<BaseData>('data/base.json.gz');
  const skinKey = String(Math.max(0, Math.min(6, selection.skinIndex || 0)));
  const action = selection.pose || 'stand1';
  const specs = base.specs?.[action] || base.specs?.stand1;
  const requestedExpr = expressionOverride || selection.expression || 'default';

  const equippedEntries: { id: string; cat: MapleCategory }[] = [
    selection.hairId ? { id: selection.hairId, cat: 'HAIR' } : null,
    selection.faceId ? { id: selection.faceId, cat: 'FACE' } : null,
    selection.longcoatId ? { id: selection.longcoatId, cat: 'LONGCOAT' } : null,
    !selection.longcoatId && selection.coatId ? { id: selection.coatId, cat: 'COAT' } : null,
    !selection.longcoatId && selection.pantsId ? { id: selection.pantsId, cat: 'PANTS' } : null,
    selection.shoesId ? { id: selection.shoesId, cat: 'SHOES' } : null
  ].filter(Boolean) as { id: string; cat: MapleCategory }[];

  const records: MapleCatalogItem[] = equippedEntries.map(({ id, cat }) => {
    const found = lookupMapleItem(id, cat);
    if (found) return found;
    return {
      id,
      name: `Item ${id}`,
      cat,
      g: 'U',
      src: ['gms83']
    };
  });

  const documents = new Map<string, ItemLayerDoc>();
  await Promise.all(
    records.map(async r => {
      if (r.src.includes('javipen')) {
        try {
          const safeId = getJavipenLayerFileId(r);
          const doc = await fetchJavipenJson<ItemLayerDoc>(`data/layers/${safeId}.json.gz`);
          documents.set(r.id, doc);
          return;
        } catch {
          // Fall through to GMS item API if available
        }
      }
      try {
        const doc = await fetchGmsItemLayerDoc(r.id, r.cat);
        documents.set(r.id, doc);
      } catch {
        // Skip only the single missing layer so other equipped items still render cleanly
      }
    })
  );

  const hasArchive = records.some(r => r.jCol === 'archive');
  const hasRetail = records.some(r => r.jCol === 'frieren' || r.jCol === 'retail');
  const order =
    hasArchive && !hasRetail
      ? base.orders.archive
      : records.some(r => r.jCollab)
      ? base.orders.retail
      : base.orders.classic;

  // Build timeline: real pose frames + natural idle blink when standing with default face
  const faceRecord = records.find(r => r.cat === 'FACE');
  const faceDoc = faceRecord ? documents.get(faceRecord.id) : undefined;
  const hasBlink = Boolean(faceDoc?.expressions?.blink?.frames?.length);
  const timeline: { poseKey: string; delay: number; faceExpr: string; faceFrameIdx: number }[] = [];

  if (action === 'stand1' && requestedExpr === 'default' && hasBlink) {
    // 1. Gentle breathing loop (eyes open)
    for (const spec of specs) {
      timeline.push({ poseKey: `${spec.action}/${spec.frame}`, delay: spec.delay || 500, faceExpr: 'default', faceFrameIdx: 0 });
    }
    // 2. Second breath cycle ending in a crisp natural blink
    const first = specs[0];
    const second = specs[1] || first;
    const third = specs[2] || first;
    timeline.push({ poseKey: `${first.action}/${first.frame}`, delay: 480, faceExpr: 'default', faceFrameIdx: 0 });
    timeline.push({ poseKey: `${second.action}/${second.frame}`, delay: 90, faceExpr: 'blink', faceFrameIdx: 1 });
    timeline.push({ poseKey: `${second.action}/${second.frame}`, delay: 90, faceExpr: 'blink', faceFrameIdx: 2 });
    timeline.push({ poseKey: `${third.action}/${third.frame}`, delay: 450, faceExpr: 'default', faceFrameIdx: 0 });
  } else if (requestedExpr === 'blink' && hasBlink) {
    const bFrames = faceDoc?.expressions?.blink?.frames?.length || 1;
    for (let i = 0; i < Math.max(specs.length, bFrames); i++) {
      const spec = specs[i % specs.length];
      timeline.push({
        poseKey: `${spec.action}/${spec.frame}`,
        delay: action === 'walk1' ? 180 : 180,
        faceExpr: 'blink',
        faceFrameIdx: i % bFrames
      });
    }
  } else {
    for (const spec of specs) {
      timeline.push({
        poseKey: `${spec.action}/${spec.frame}`,
        delay: spec.delay || (action === 'walk1' ? 180 : 500),
        faceExpr: requestedExpr,
        faceFrameIdx: 0
      });
    }
  }

  // Solve layers for every timeline step so we can compute ONE shared bounding box
  const solvedFrames = timeline.map(step => ({
    delay: step.delay,
    layers: solvePoseLayers(
      base,
      records,
      documents,
      skinKey,
      step.poseKey,
      step.faceExpr,
      step.faceFrameIdx,
      order,
      hasArchive
    )
  })).filter(f => f.layers.length > 0);

  if (!solvedFrames.length) throw new Error('No animation frames resolved');

  const allLayers = solvedFrames.flatMap(f => f.layers);

  // Batch-load all unique sprite bitmaps first so dimensions (w, h) are always exact
  const uniqueUrls = [...new Set(allLayers.map(l => l.url))];
  const bitmaps = new Map<string, ImageBitmap>();
  await Promise.all(
    uniqueUrls.map(async u => {
      try {
        bitmaps.set(u, await loadSpriteBitmap(u));
      } catch {
        // Skip missing sprite chunk rather than blanking the entire character
      }
    })
  );

  const x0 = Math.min(...allLayers.map(l => l.xy![0]));
  const y0 = Math.min(...allLayers.map(l => l.xy![1]));
  const x1 = Math.max(
    ...allLayers.map(l => {
      const bmp = bitmaps.get(l.url);
      return l.xy![0] + (l.w || bmp?.width || 0);
    })
  );
  const y1 = Math.max(
    ...allLayers.map(l => {
      const bmp = bitmaps.get(l.url);
      return l.xy![1] + (l.h || bmp?.height || 0);
    })
  );

  const pad = 4;
  const w = Math.max(1, x1 - x0 + pad * 2);
  const h = Math.max(1, y1 - y0 + pad * 2);

  // Render every frame into the shared canvas coordinate space
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not create canvas context');
  ctx.imageSmoothingEnabled = false;

  const frames: ComposedAnimationFrame[] = solvedFrames.map(frame => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (selection.flipX) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    for (const l of frame.layers) {
      const bmp = bitmaps.get(l.url);
      if (!bmp) continue;
      ctx.drawImage(bmp, l.xy![0] - x0 + pad, l.xy![1] - y0 + pad);
    }
    return {
      dataUrl: canvas.toDataURL('image/png'),
      delay: frame.delay
    };
  });

  return { frames, width: w, height: h };
}

/** Convenience wrapper for single-frame render callers */
export async function renderJavipenAvatar(
  selection: MapleSelectionState,
  frameIndex = 0
): Promise<{ dataUrl: string; width: number; height: number }> {
  const anim = await renderJavipenAnimation(selection);
  const frame = anim.frames[frameIndex % anim.frames.length];
  return { dataUrl: frame.dataUrl, width: anim.width, height: anim.height };
}
