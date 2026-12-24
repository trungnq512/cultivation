import { lpcCatalog, LpcCatalogItem, LpcSelectionState, DEFAULT_LPC_SELECTION, buildLpcLayerPaths } from './lpcCatalogHelper';

export interface LpcCategory {
  id: string;
  name: string;
  englishName: string;
  catalogKey: string;
  idKey: keyof LpcSelectionState;
  variantKey: keyof LpcSelectionState;
  allowNone: boolean;
}

export const LPC_PAGE1_CATEGORIES: LpcCategory[] = [
  { id: 'hair', name: 'Kiểu Tóc (Hair)', englishName: 'Hair', catalogKey: 'Hair', idKey: 'hairId', variantKey: 'hairVariant', allowNone: true },
  { id: 'eyes', name: 'Mắt (Eyes)', englishName: 'Eyes', catalogKey: 'Eyes', idKey: 'eyesId', variantKey: 'eyesVariant', allowNone: false },
  { id: 'eyebrows', name: 'Lông Mày (Eyebrows)', englishName: 'Eyebrows', catalogKey: 'Eyebrows', idKey: 'eyebrowsId', variantKey: 'eyebrowsVariant', allowNone: true },
  { id: 'nose', name: 'Mũi (Nose)', englishName: 'Nose', catalogKey: 'Nose', idKey: 'noseId', variantKey: 'noseVariant', allowNone: true },
  { id: 'beard', name: 'Râu & Riêng (Beard & Mustache)', englishName: 'Beard & Mustache', catalogKey: 'Beard & Mustache', idKey: 'beardId', variantKey: 'beardVariant', allowNone: true },
  { id: 'ears', name: 'Tai & Sừng (Ears & Horns)', englishName: 'Ears & Horns', catalogKey: 'Ears & Horns', idKey: 'earsId', variantKey: 'earsVariant', allowNone: true },
];

export const LPC_ALL_CATEGORIES: LpcCategory[] = [
  ...LPC_PAGE1_CATEGORIES,
  { id: 'body', name: 'Thân Thể & Màu Da (Skin Tone)', englishName: 'Body & Skin', catalogKey: 'Body', idKey: 'bodyVariant', variantKey: 'bodyVariant', allowNone: false },
  { id: 'clothes', name: 'Y Phục / Áo (Torso & Clothes)', englishName: 'Clothes', catalogKey: 'Torso & Clothes', idKey: 'clothesId', variantKey: 'clothesVariant', allowNone: true },
  { id: 'legs', name: 'Quần & Váy (Legs & Pants)', englishName: 'Legs & Pants', catalogKey: 'Legs & Pants', idKey: 'legsId', variantKey: 'legsVariant', allowNone: true },
  { id: 'shoes', name: 'Giày & Ủng (Shoes & Boots)', englishName: 'Shoes & Boots', catalogKey: 'Shoes & Boots', idKey: 'shoesId', variantKey: 'shoesVariant', allowNone: true },
  { id: 'hats', name: 'Mũ & Nón (Hats & Headwear)', englishName: 'Hats & Headwear', catalogKey: 'Hats & Headwear', idKey: 'hatId', variantKey: 'hatVariant', allowNone: true },
  { id: 'capes', name: 'Áo Choàng & Cánh (Capes & Back)', englishName: 'Capes & Back', catalogKey: 'Capes & Back', idKey: 'capeId', variantKey: 'capeVariant', allowNone: true },
  { id: 'weapons', name: 'Vũ Khí & Khiên (Weapons & Shields)', englishName: 'Weapons & Shields', catalogKey: 'Weapons & Shields', idKey: 'weaponId', variantKey: 'weaponVariant', allowNone: true },
  { id: 'accessories', name: 'Phụ Kiện (Accessories)', englishName: 'Accessories', catalogKey: 'Accessories', idKey: 'accessoryId', variantKey: 'accessoryVariant', allowNone: true }
];

export function getCategoryItems(category: LpcCategory): LpcCatalogItem[] {
  if (!lpcCatalog || !category || !category.catalogKey) return [];
  const list = lpcCatalog[category.catalogKey];
  return Array.isArray(list) ? list : [];
}

export function cycleCategoryAsset(
  currentSelection: LpcSelectionState,
  category: LpcCategory,
  direction: 'NEXT' | 'PREV'
): LpcSelectionState {
  const items = getCategoryItems(category);
  if (!Array.isArray(items) || items.length === 0) return currentSelection;

  const currentId = (currentSelection[category.idKey] as string) || '';
  const availableIds = category.allowNone ? ['', ...items.map(i => i.id)] : items.map(i => i.id);
  const currentIndex = availableIds.indexOf(currentId);

  let nextIndex = 0;
  if (direction === 'NEXT') {
    nextIndex = currentIndex < availableIds.length - 1 ? currentIndex + 1 : 0;
  } else {
    nextIndex = currentIndex > 0 ? currentIndex - 1 : availableIds.length - 1;
  }

  const nextId = availableIds[nextIndex];
  const nextItem = items.find(i => i.id === nextId);
  const nextVariant = nextItem ? (nextItem.variants[0] || 'default') : '';

  return {
    ...currentSelection,
    [category.idKey]: nextId,
    [category.variantKey]: nextVariant
  };
}

export function cycleCategoryVariant(
  currentSelection: LpcSelectionState,
  category: LpcCategory,
  direction: 'NEXT' | 'PREV'
): LpcSelectionState {
  const items = getCategoryItems(category);
  if (!Array.isArray(items) || items.length === 0) return currentSelection;

  const currentId = (currentSelection[category.idKey] as string) || '';
  const currentVariant = (currentSelection[category.variantKey] as string) || '';

  const currentItem = items.find(i => i.id === currentId);
  if (!currentItem || !Array.isArray(currentItem.variants) || currentItem.variants.length === 0) return currentSelection;

  const variants = currentItem.variants;
  const currentIndex = variants.indexOf(currentVariant);

  let nextIndex = 0;
  if (direction === 'NEXT') {
    nextIndex = currentIndex < variants.length - 1 ? currentIndex + 1 : 0;
  } else {
    nextIndex = currentIndex > 0 ? currentIndex - 1 : variants.length - 1;
  }

  return {
    ...currentSelection,
    [category.variantKey]: variants[nextIndex]
  };
}

export { lpcCatalog, buildLpcLayerPaths, DEFAULT_LPC_SELECTION };
export type { LpcSelectionState };
