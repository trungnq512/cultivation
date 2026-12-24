import catalogDataRaw from '../../public/assets/lpc_catalog.json';

export interface LpcLayerDef {
  zPos: number;
  male: string;
  female: string;
  muscular: string;
  pregnant: string;
  teen: string;
  child: string;
}

export interface LpcCatalogItem {
  id: string;
  fileName: string;
  name: string;
  type: string;
  variants: string[];
  layers: Record<string, LpcLayerDef>;
  animations?: string[];
}

export interface LpcCatalogCategoryMap {
  [category: string]: LpcCatalogItem[];
}

export const lpcCatalog: LpcCatalogCategoryMap = catalogDataRaw as unknown as LpcCatalogCategoryMap;

export interface LpcSelectionState {
  gender: 'male' | 'female' | 'muscular' | 'teen' | 'pregnant' | 'child';
  bodyVariant: string;
  hairId: string;
  hairVariant: string;
  eyesId: string;
  eyesVariant: string;
  eyebrowsId: string;
  eyebrowsVariant: string;
  noseId: string;
  noseVariant: string;
  beardId: string;
  beardVariant: string;
  earsId: string;
  earsVariant: string;
  clothesId: string;
  clothesVariant: string;
  legsId: string;
  legsVariant: string;
  shoesId: string;
  shoesVariant: string;
  hatId: string;
  hatVariant: string;
  capeId: string;
  capeVariant: string;
  weaponId: string;
  weaponVariant: string;
  shieldId: string;
  shieldVariant: string;
  accessoryId: string;
  accessoryVariant: string;
}

export const DEFAULT_LPC_SELECTION: LpcSelectionState = {
  gender: 'male',
  bodyVariant: 'light',
  hairId: 'hair_plain',
  hairVariant: 'black',
  eyesId: 'head_eyes',
  eyesVariant: 'brown',
  eyebrowsId: 'head_eyebrows_eyebrows',
  eyebrowsVariant: 'black',
  noseId: 'head_nose_button',
  noseVariant: 'light',
  beardId: '',
  beardVariant: '',
  earsId: '',
  earsVariant: '',
  clothesId: 'torso_overshirt',
  clothesVariant: 'teal',
  legsId: 'legs_pants',
  legsVariant: 'black',
  shoesId: 'feet_shoes_shoes',
  shoesVariant: 'black',
  hatId: '',
  hatVariant: '',
  capeId: '',
  capeVariant: '',
  weaponId: '',
  weaponVariant: '',
  shieldId: '',
  shieldVariant: '',
  accessoryId: '',
  accessoryVariant: ''
};

// Find item in catalog by ID
export function findLpcItem(itemId: string): LpcCatalogItem | undefined {
  if (!itemId || !lpcCatalog) return undefined;
  for (const cat of Object.keys(lpcCatalog)) {
    const list = lpcCatalog[cat];
    if (Array.isArray(list)) {
      const item = list.find(i => i.id === itemId);
      if (item) return item;
    }
  }
  return undefined;
}

export interface ResolvedLayer {
  zPos: number;
  path: string;
}

// Build list of image relative paths sorted by zPos
export function buildLpcLayerPaths(selection: LpcSelectionState): string[] {
  const resolvedLayers: ResolvedLayer[] = [];
  const genderKey = selection.gender || 'male';

  // Helper to add item selection
  const addSelectedItem = (itemId: string, selectedVariant: string) => {
    if (!itemId) return;
    const item = findLpcItem(itemId);
    if (!item || !item.layers) return;

    const variant = (selectedVariant && item.variants.includes(selectedVariant))
      ? selectedVariant
      : (item.variants[0] || 'default');

    Object.values(item.layers).forEach(layer => {
      // Pick path for gender
      let basePath = layer[genderKey] || layer.male || layer.female || '';
      if (!basePath) return;

      // Ensure trailing slash
      if (!basePath.endsWith('/')) {
        basePath += '/';
      }

      // Final PNG path
      const fullPath = `${basePath}${variant}.png`;
      resolvedLayers.push({
        zPos: layer.zPos ?? 50,
        path: fullPath
      });
    });
  };

  // 1. Shadow (if available, zPos = 0)
  addSelectedItem('shadow', 'default');

  // 2. Body (zPos = 10)
  addSelectedItem('body', selection.bodyVariant || 'light');

  // 3. Nose / Ears (zPos ~ 15-20)
  addSelectedItem(selection.noseId, selection.noseVariant || selection.bodyVariant);
  addSelectedItem(selection.earsId, selection.earsVariant || selection.bodyVariant);

  // 4. Eyes & Eyebrows (zPos = 20)
  addSelectedItem(selection.eyesId, selection.eyesVariant || 'brown');
  addSelectedItem(selection.eyebrowsId, selection.eyebrowsVariant || 'black');

  // 5. Legs / Pants (zPos = 30)
  addSelectedItem(selection.legsId, selection.legsVariant);

  // 6. Shoes (zPos = 35)
  addSelectedItem(selection.shoesId, selection.shoesVariant);

  // 7. Torso / Clothes (zPos = 40)
  addSelectedItem(selection.clothesId, selection.clothesVariant);

  // 8. Beard & Mustache (zPos = 45)
  addSelectedItem(selection.beardId, selection.beardVariant);

  // 9. Hair (zPos = 50)
  addSelectedItem(selection.hairId, selection.hairVariant);

  // 10. Accessories / Belts / Sashes (zPos = 55)
  addSelectedItem(selection.accessoryId, selection.accessoryVariant);

  // 11. Hat & Headwear (zPos = 60)
  addSelectedItem(selection.hatId, selection.hatVariant);

  // 12. Cape & Back (zPos = 65)
  addSelectedItem(selection.capeId, selection.capeVariant);

  // 13. Weapon & Shield (zPos = 70)
  addSelectedItem(selection.weaponId, selection.weaponVariant);
  addSelectedItem(selection.shieldId, selection.shieldVariant);

  // Sort by zPos ascending
  resolvedLayers.sort((a, b) => a.zPos - b.zPos);

  return resolvedLayers.map(l => l.path);
}
