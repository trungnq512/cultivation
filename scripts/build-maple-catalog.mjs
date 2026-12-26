/**
 * One-time unified MapleStory catalog builder.
 * Merges:
 *  - Javipen/maplestory-cosmetic-playground (data/catalog.json)
 *  - andrenogrib/gms_v83_wztoweb (WEB/{Hair,Face,Coat,Longcoat,Pants,Shoes}/data.json)
 * Outputs compact, deduplicated catalog at public/assets/maple_unified_catalog.json
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const JAVIPEN_CATALOG_URL = 'https://javipen.github.io/maplestory-cosmetic-playground/data/catalog.json';
const GMS_BASE_URL = 'https://raw.githubusercontent.com/andrenogrib/gms_v83_wztoweb/main/WEB';
const GMS_TABS = ['Hair', 'Face', 'Coat', 'Longcoat', 'Pants', 'Shoes'];

const COLOR_WORDS = [
  'Black', 'Red', 'Orange', 'Blonde', 'Blond', 'Yellow', 'Green', 'Blue', 'Purple', 'Violet',
  'Brown', 'White', 'Silver', 'Gray', 'Grey', 'Pink', 'Cyan', 'Teal', 'Gold', 'Aqua',
  'Emerald', 'Hazel', 'Amethyst', 'Sapphire', 'Dark', 'Light', 'Auburn', 'Chestnut', 'Mint'
];

const COLOR_REGEX_START = new RegExp(`^(${COLOR_WORDS.join('|')})\\s+(.+)$`, 'i');
const COLOR_REGEX_PAREN = new RegExp(`^(.+?)\\s*\\((${COLOR_WORDS.join('|')})\\)$`, 'i');

function parseColorAndBase(name, category) {
  if (!name || (category !== 'HAIR' && category !== 'FACE')) {
    return { baseName: name || 'Unknown', color: undefined };
  }
  const clean = String(name).trim();
  const parenMatch = clean.match(COLOR_REGEX_PAREN);
  if (parenMatch) {
    return { baseName: parenMatch[1].trim(), color: parenMatch[2].trim() };
  }
  const startMatch = clean.match(COLOR_REGEX_START);
  if (startMatch) {
    return { baseName: startMatch[2].trim(), color: startMatch[1].trim() };
  }
  return { baseName: clean, color: undefined };
}

function normalizeId(raw) {
  const num = Number(String(raw).replace(/[^0-9]/g, ''));
  return Number.isFinite(num) && num > 0 ? String(num) : String(raw).trim();
}

function inferGender(idStr, category, offers) {
  if (Array.isArray(offers) && offers.length > 0) {
    const g = offers[0]?.Gender;
    if (g === 0) return 'M';
    if (g === 1) return 'F';
    if (g === 2) return 'U';
  }
  const num = Number(idStr);
  if (!Number.isFinite(num)) return 'U';
  if (category === 'COAT' || category === 'LONGCOAT' || category === 'PANTS' || category === 'SHOES') {
    const genderDigit = Math.floor((num % 10000) / 1000);
    if (genderDigit === 0) return 'M';
    if (genderDigit === 1) return 'F';
    return 'U';
  }
  if (category === 'HAIR') {
    // Classic GMS hair ID ranges: 30xxx / 33xxx male, 31xxx / 34xxx female
    const prefix = Math.floor(num / 1000);
    if (prefix === 30 || prefix === 33 || prefix === 36) return 'M';
    if (prefix === 31 || prefix === 34 || prefix === 37) return 'F';
  }
  if (category === 'FACE') {
    const prefix = Math.floor(num / 1000);
    if (prefix === 20 || prefix === 23) return 'M';
    if (prefix === 21 || prefix === 24) return 'F';
  }
  return 'U';
}

const JAVIPEN_SKIN_INDEX_BY_ID = {
  '12000': 0, // Light
  '12001': 1, // Tanned
  '12002': 2, // Dark
  '12003': 3, // Pale
  '12004': 4, // Blue Gray
  '12005': 5, // Green
  '12009': 6  // White / Ashen
};

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.json();
}

async function main() {
  console.log('Fetching Javipen catalog...');
  const javipen = await fetchJson(JAVIPEN_CATALOG_URL);

  const itemsMap = new Map();
  const allowedCats = new Set(['Skin', 'Hair', 'Face', 'Coat', 'Longcoat', 'Pants', 'Shoes']);

  let javipenCount = 0;
  for (const raw of javipen.items || []) {
    if (!allowedCats.has(raw.category) || raw.withheld) continue;
    const cat = raw.category.toUpperCase();
    const id = normalizeId(raw.item_id);
    const { baseName, color } = parseColorAndBase(raw.name, cat);
    const entry = {
      id,
      name: String(raw.name || `Item ${id}`).trim(),
      cat,
      g: inferGender(id, cat, raw.offers),
      src: ['javipen'],
      jCol: raw.source_collection || 'classic',
      ...(raw.collab ? { jCollab: true } : {}),
      ...(raw.icon ? { jIcon: raw.icon } : {}),
      ...(baseName && baseName !== raw.name ? { base: baseName } : {}),
      ...(color ? { col: color } : {}),
      ...(cat === 'SKIN' && JAVIPEN_SKIN_INDEX_BY_ID[id] !== undefined ? { sIdx: JAVIPEN_SKIN_INDEX_BY_ID[id] } : {})
    };
    itemsMap.set(`${cat}:${id}`, entry);
    javipenCount++;
  }
  console.log(`Loaded ${javipenCount} Javipen items.`);

  // Assign skin index fallback sequentially for any Javipen skins without explicit mapping
  const skins = [...itemsMap.values()].filter(i => i.cat === 'SKIN').sort((a, b) => Number(a.id) - Number(b.id));
  skins.forEach((s, idx) => {
    if (s.sIdx === undefined) s.sIdx = Math.min(6, idx);
  });

  // Add GMS v83 classic skin tones (2000-2005, 2009-2010) mapped cleanly via 12xxx IDs
  const gmsSkins = [
    { id: '2000', name: 'Light Skin (GMS v83)', sIdx: 0 },
    { id: '2001', name: 'Tanned Skin (GMS v83)', sIdx: 1 },
    { id: '2002', name: 'Dark Skin (GMS v83)', sIdx: 2 },
    { id: '2003', name: 'Pale Skin (GMS v83)', sIdx: 3 },
    { id: '2004', name: 'Blue Skin (GMS v83)', sIdx: 4 },
    { id: '2005', name: 'Green Skin (GMS v83)', sIdx: 5 },
    { id: '2009', name: 'White Skin (GMS v83)', sIdx: 6 }
  ];
  for (const gs of gmsSkins) {
    itemsMap.set(`SKIN:${gs.id}`, {
      id: gs.id,
      name: gs.name,
      cat: 'SKIN',
      g: 'U',
      src: ['gms83'],
      sIdx: gs.sIdx
    });
  }

  let gmsAdded = 0;
  let gmsMerged = 0;
  for (const tab of GMS_TABS) {
    console.log(`Fetching GMS v83 ${tab}/data.json...`);
    const rows = await fetchJson(`${GMS_BASE_URL}/${tab}/data.json`);
    const cat = tab.toUpperCase();
    for (const row of rows || []) {
      if (!row?.id) continue;
      const id = normalizeId(row.id);
      const key = `${cat}:${id}`;
      const existing = itemsMap.get(key);
      if (existing) {
        if (!existing.src.includes('gms83')) existing.src.push('gms83');
        gmsMerged++;
      } else {
        const name = String(row.name || `${tab} ${id}`).trim();
        const { baseName, color } = parseColorAndBase(name, cat);
        itemsMap.set(key, {
          id,
          name,
          cat,
          g: inferGender(id, cat, null),
          src: ['gms83'],
          ...(baseName && baseName !== name ? { base: baseName } : {}),
          ...(color ? { col: color } : {})
        });
        gmsAdded++;
      }
    }
  }

  const allItems = [...itemsMap.values()].sort((a, b) => {
    if (a.cat !== b.cat) return a.cat.localeCompare(b.cat);
    // Prioritize Javipen-capable entries so users see instant local-composited items first
    const aJ = a.src.includes('javipen') ? 0 : 1;
    const bJ = b.src.includes('javipen') ? 0 : 1;
    if (aJ !== bJ) return aJ - bJ;
    return Number(a.id) - Number(b.id);
  });

  const counts = {};
  for (const item of allItems) {
    counts[item.cat] = counts[item.cat] || { total: 0, javipen: 0, gms83: 0 };
    counts[item.cat].total++;
    if (item.src.includes('javipen')) counts[item.cat].javipen++;
    if (item.src.includes('gms83')) counts[item.cat].gms83++;
  }

  const output = {
    meta: {
      builtAt: new Date().toISOString(),
      sources: {
        javipen: 'https://github.com/Javipen/maplestory-cosmetic-playground',
        javipenPages: 'https://javipen.github.io/maplestory-cosmetic-playground/',
        gms83: 'https://github.com/andrenogrib/gms_v83_wztoweb',
        maplestoryIo: 'https://maplestory.io/api/GMS/83'
      },
      totals: {
        total: allItems.length,
        javipenLoaded: javipenCount,
        gmsAdded,
        gmsMerged
      },
      counts
    },
    items: allItems
  };

  const outPath = path.resolve(process.cwd(), 'public/assets/maple_unified_catalog.json');
  await fs.writeFile(outPath, JSON.stringify(output));
  const stat = await fs.stat(outPath);
  console.log(`Wrote ${outPath} (${(stat.size / 1024).toFixed(1)} KB)`);
  console.log('Summary:', JSON.stringify(output.meta.totals), JSON.stringify(counts));
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
