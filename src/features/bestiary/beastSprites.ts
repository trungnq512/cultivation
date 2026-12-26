export interface BeastSpriteSheetMeta {
  sheetUrl: string;
  cellSize: 256;
  cols: 4;
  rows: 5;
  sheetWidth: 1024;
  sheetHeight: 1280;
  labelVi: string;
  aliases: string[];
  /** Catalog IDs mapped to this sprite sheet */
  catalogIds: string[];
  /** Row index mapping for animation states (0-indexed) */
  rowsMap: {
    idle: number;
    walk: number;
    attack: number;
    special: number;
    turnLeft: number;
  };
}

const DEFAULT_ROWS = {
  idle: 0,
  walk: 1,
  attack: 2,
  special: 3,
  turnLeft: 4
};

export const BEAST_SPRITE_SHEETS: BeastSpriteSheetMeta[] = [
  { sheetUrl: '/assets/beasts/beast_01.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Khổng Điểu', catalogIds: ['cat_001'], aliases: ['khổng điểu', 'khong dieu', 'peacock', 'kongque'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_02.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Tinh Tinh', catalogIds: ['cat_002'], aliases: ['tinh tinh', 'xingxing', 'ape'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_03.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Lệ Thử', catalogIds: ['cat_003'], aliases: ['lệ thử', 'le thu', 'boar', 'piglet', 'lợn', 'heo'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_04.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Toàn Quy', catalogIds: ['cat_004'], aliases: ['toàn quy', 'toan quy', 'xuangui', 'turtle', 'tortoise', 'quy'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_05.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Bạch Viên', catalogIds: ['cat_005'], aliases: ['bạch viên', 'bach vien', 'white ape', 'yeti', 'gorilla'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_06.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Châm Ngư', catalogIds: ['cat_006'], aliases: ['châm ngư', 'cham ngu', 'needle fish', 'swordfish'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_07.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Du Thử', catalogIds: ['cat_007'], aliases: ['du thử', 'du thu', 'flying fish', 'carp'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_08.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Linh Dương', catalogIds: ['cat_008'], aliases: ['linh dương', 'linh duong', 'antelope', 'goat', 'ibex'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_09.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Tê Ngưu', catalogIds: ['cat_009'], aliases: ['tê ngưu', 'te nguu', 'rhino', 'rhinoceros'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_10.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Tượng (Voi)', catalogIds: ['cat_010'], aliases: ['tượng', 'tuong', 'voi', 'elephant'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_11.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Hổ', catalogIds: ['cat_011'], aliases: ['hổ', 'ho ', 'tiger', 'hắc hổ', 'bạch hổ', 'sơn hổ'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_12.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Báo', catalogIds: ['cat_012'], aliases: ['báo', 'leopard', 'panther', 'jaguar'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_13.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Bi (Gấu ngựa)', catalogIds: ['cat_013'], aliases: ['gấu ngựa', 'gau ngua', 'bi (', 'bear', 'gấu'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_14.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Xạ (Hươu xạ)', catalogIds: ['cat_014'], aliases: ['hươu xạ', 'huou xa', 'musk deer', 'deer', 'hươu'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_15.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Hoan (Lửng)', catalogIds: ['cat_015'], aliases: ['hoan (', 'lửng', 'lung', 'badger'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_16.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Thử Lang', catalogIds: ['cat_016'], aliases: ['thử lang', 'thu lang', 'weasel', 'stoat', 'chồn'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_17.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Thử Lang (Biến Thể)', catalogIds: [], aliases: ['thử lang biến thể'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_18.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Trư Bà Long', catalogIds: ['cat_017'], aliases: ['trư bà long', 'tru ba long', 'porpoise', 'dolphin'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_19.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Cưu Điểu', catalogIds: ['cat_018'], aliases: ['cưu điểu', 'cuu dieu', 'dove', 'pigeon'], rowsMap: DEFAULT_ROWS },
  { sheetUrl: '/assets/beasts/beast_20.png', cellSize: 256, cols: 4, rows: 5, sheetWidth: 1024, sheetHeight: 1280, labelVi: 'Oanh Điểu', catalogIds: ['cat_019'], aliases: ['oanh điểu', 'oanh dieu', 'oriole', 'sparrow', 'chim oanh'], rowsMap: DEFAULT_ROWS }
];

const BY_CATALOG_ID = new Map<string, BeastSpriteSheetMeta>();
for (const sheet of BEAST_SPRITE_SHEETS) {
  for (const id of sheet.catalogIds) {
    BY_CATALOG_ID.set(id, sheet);
  }
}

export function findBeastSpriteSheet(monster: {
  id?: string;
  name?: string;
  vietnameseName?: string;
}): BeastSpriteSheetMeta | null {
  const id = (monster.id || '').toLowerCase();
  // Exact catalog ID match (handles suffixed IDs like "cat_001_clone")
  for (const [catId, sheet] of BY_CATALOG_ID.entries()) {
    if (id === catId || id.startsWith(`${catId}_`)) {
      return sheet;
    }
  }
  // Exact/alias match by Vietnamese or English name
  const vi = (monster.vietnameseName || '').toLowerCase().trim();
  const en = (monster.name || '').toLowerCase().trim();
  const combined = `${vi} ${en}`;

  // Exact full Vietnamese name first
  for (const sheet of BEAST_SPRITE_SHEETS) {
    if (vi === sheet.labelVi.toLowerCase()) return sheet;
  }
  // Short alias matching (handle single-syllable names safely)
  if (vi === 'hổ' || /\bhổ\b/.test(vi)) return BEAST_SPRITE_SHEETS[10];
  if (vi === 'báo' || /\bbáo\b/.test(vi)) return BEAST_SPRITE_SHEETS[11];
  if (vi === 'bi' || vi.startsWith('bi ')) return BEAST_SPRITE_SHEETS[12];
  if (vi === 'xạ' || vi.startsWith('xạ ')) return BEAST_SPRITE_SHEETS[13];
  if (vi === 'hoan' || vi.startsWith('hoan ')) return BEAST_SPRITE_SHEETS[14];

  for (const sheet of BEAST_SPRITE_SHEETS) {
    if (sheet.aliases.some(alias => combined.includes(alias))) {
      return sheet;
    }
  }
  return null;
}
