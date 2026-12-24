import { 
  Character, 
  SpriteDirection, 
  SpriteAction, 
  CharacterAsset 
} from '../types/character';

export interface PerfectPixelOverviewResult {
  characterSummary: string;
  perfectPixelPrompt: string;
  vnccsConditioningPrompt: string;
  paletteColors: string[];
  silhouetteFeatures: string[];
  lockedDnaChecksum: string;
}

// ---------------------------------------------------------------------------
// 1. Gemini AI Provider for PerfectPixel Character Overview
// ---------------------------------------------------------------------------

export async function generateCharacterOverviewWithGemini(
  character: Character,
  apiKey?: string,
  model = 'gemini-2.5-flash',
  customPrompt?: string
): Promise<PerfectPixelOverviewResult> {
  const resp = await fetch('/api/gemini/generate-overview', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      character,
      apiKey,
      model,
      customPrompt
    })
  });

  if (!resp.ok) {
    const errorData = await resp.json().catch(() => ({}));
    throw new Error(errorData.error || `Failed to generate character overview (${resp.status})`);
  }

  const result = await resp.json();
  return result.data as PerfectPixelOverviewResult;
}

// ---------------------------------------------------------------------------
// 2. High-Performance 8-Direction Canvas Pixel Engine (gykim80 standard)
// ---------------------------------------------------------------------------

export function renderPixelSpriteFrame(
  ctx: CanvasRenderingContext2D,
  character: Character,
  direction: SpriteDirection,
  action: SpriteAction,
  frame: number,
  scale = 4
): void {
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  const w = 32;
  const h = 32;
  ctx.clearRect(0, 0, w * scale, h * scale);
  ctx.scale(scale, scale);

  const isFacingNorth = direction === 'N' || direction === 'NW' || direction === 'NE';
  const isFacingWest = direction === 'W' || direction === 'NW' || direction === 'SW';
  const isFacingEast = direction === 'E' || direction === 'NE' || direction === 'SE';
  const isBack = direction === 'N';
  const isSide = direction === 'W' || direction === 'E';

  // Symmetrical flip for Eastward directions (gykim80 standard)
  if (isFacingEast) {
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
  }

  // Extract character color attributes
  const skinColor = character.appearance.skinTone || '#fde68a';
  const hairColor = character.appearance.hair.color || '#1e293b';
  const robeColor = character.clothing.mainColor || '#0f766e';
  const trimColor = character.clothing.trimColor || '#2dd4bf';
  const accentColor = character.clothing.accentColor || '#fef08a';
  const weapon = character.equipment.activeWeapon;
  const auraColor = character.equipment.auraGlowColor || '#38bdf8';

  const p = (x: number, y: number, color: string) => {
    if (x >= 0 && x < w && y >= 0 && y < h) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.floor(x), Math.floor(y), 1, 1);
    }
  };

  const rect = (x: number, y: number, rw: number, rh: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(rw), Math.floor(rh));
  };

  // Motion calculation
  let bobY = 0;
  let legOffset = 0;
  let armOffset = 0;

  if (action === 'IDLE') {
    bobY = frame % 2 === 1 ? -1 : 0;
  } else if (action === 'WALK') {
    bobY = frame % 2 === 1 ? -1 : 0;
    legOffset = frame % 4 === 1 ? 1 : frame % 4 === 3 ? -1 : 0;
    armOffset = -legOffset;
  } else if (action === 'RUN') {
    bobY = frame % 2 === 1 ? -2 : 0;
    legOffset = frame % 4 === 1 ? 2 : frame % 4 === 3 ? -2 : 0;
    armOffset = -legOffset;
  } else if (action === 'ATTACK') {
    armOffset = frame === 1 ? 2 : frame === 2 ? 4 : 0;
    bobY = frame === 2 ? 1 : 0;
  } else if (action === 'SPELL') {
    bobY = frame % 2 === 1 ? -1 : 0;
    armOffset = 3;
  } else if (action === 'MEDITATE') {
    bobY = 3; // Sitting low
  } else if (action === 'HURT') {
    bobY = frame === 1 ? 1 : 0;
  }

  // 1. Shadow beneath character
  rect(10, 29, 12, 2, 'rgba(0, 0, 0, 0.35)');

  // 2. Aura Glow Effect
  if (action === 'SPELL' || action === 'MEDITATE') {
    rect(8, 6 + bobY, 16, 22, `${auraColor}22`);
  }

  if (action === 'MEDITATE') {
    // Cross-legged meditation pose
    rect(11, 23, 10, 5, robeColor);
    rect(10, 26, 12, 3, trimColor);
    // Upper body
    rect(12, 14, 8, 9, robeColor);
    rect(15, 14, 2, 9, trimColor);
    // Hands in Dantian seal
    rect(14, 21, 4, 2, skinColor);
    // Head
    rect(12, 8, 8, 7, skinColor);
    // Hair
    rect(11, 6, 10, 4, hairColor);
    if (!isBack) {
      p(14, 11, character.appearance.face.eyeColor);
      p(17, 11, character.appearance.face.eyeColor);
      p(15, 13, '#991b1b');
    }
    ctx.restore();
    return;
  }

  // 3. Legs & Boots Layer
  const lx1 = isSide ? 14 : 12;
  const lx2 = isSide ? 16 : 17;
  const ly = 23 + bobY;

  rect(lx1, ly + (legOffset > 0 ? legOffset : 0), 3, 6, '#1e293b');
  rect(lx2, ly + (legOffset < 0 ? -legOffset : 0), 3, 6, '#1e293b');

  rect(lx1, ly + 4 + (legOffset > 0 ? legOffset : 0), 3, 2, '#475569');
  rect(lx2, ly + 4 + (legOffset < 0 ? -legOffset : 0), 3, 2, '#475569');

  // 4. Robe Torso & Skirt Layer
  const tx = isSide ? 12 : 11;
  const ty = 14 + bobY;
  rect(tx, ty, isSide ? 8 : 10, 10, robeColor);

  // Robe trim & collar
  if (!isBack) {
    rect(tx + 4, ty, 2, 10, trimColor);
    rect(tx + 2, ty + 6, isSide ? 6 : 8, 2, accentColor); // Waist sash
  } else {
    rect(tx + 2, ty + 6, isSide ? 6 : 8, 2, accentColor);
  }

  // 5. Arms & Sleeves Layer
  const ax1 = isSide ? 10 : 8;
  const ax2 = isSide ? 18 : 21;
  const ay = 15 + bobY;

  rect(ax1, ay + armOffset, 3, 7, robeColor);
  rect(ax2, ay - armOffset, 3, 7, robeColor);
  rect(ax1, ay + 6 + armOffset, 3, 2, skinColor);
  rect(ax2, ay + 6 - armOffset, 3, 2, skinColor);

  // 6. Head & Face Layer
  const hx = isSide ? 12 : 11;
  const hy = 7 + bobY;
  rect(hx, hy, 10, 8, skinColor);

  // Face Features (Eyes, Eyebrows, Mouth)
  if (!isBack) {
    const eyeC = character.appearance.face.eyeColor || '#0284c7';
    if (isSide) {
      p(hx + 2, hy + 3, eyeC);
      p(hx + 2, hy + 2, hairColor); // Brow
      p(hx + 1, hy + 5, '#be123c'); // Mouth
    } else {
      // Front Eyes
      p(hx + 2, hy + 3, eyeC);
      p(hx + 3, hy + 3, eyeC);
      p(hx + 6, hy + 3, eyeC);
      p(hx + 7, hy + 3, eyeC);
      // Eyebrows
      rect(hx + 2, hy + 2, 2, 1, hairColor);
      rect(hx + 6, hy + 2, 2, 1, hairColor);
      // Mouth
      rect(hx + 4, hy + 5, 2, 1, '#be123c');
    }
  }

  // 7. Hairstyle & Accessories Layer
  const style = character.appearance.hair.style;
  // Hair Top Cap
  rect(hx - 1, hy - 2, 12, 4, hairColor);
  rect(hx, hy - 3, 10, 2, hairColor);

  // Side Locks
  rect(hx - 1, hy, 2, 8, hairColor);
  if (!isSide) {
    rect(hx + 9, hy, 2, 8, hairColor);
  }

  // Long flowing back locks for style > 0
  if (style % 2 === 0 || isBack) {
    rect(hx, hy + 6, 10, 6, hairColor);
  }

  // Hairpin / Crown Accessory
  p(hx + 4, hy - 3, '#f59e0b');
  p(hx + 5, hy - 3, '#38bdf8');

  // 8. Weapons & Equipment Overlay Layer
  if (weapon === 'SWORD') {
    const wx = isSide ? 8 : 22;
    const wy = 12 + bobY;
    if (action === 'ATTACK' && frame === 2) {
      // Slash strike arc
      rect(wx - 4, wy - 3, 9, 2, '#e2e8f0');
      p(wx + 5, wy - 3, '#38bdf8');
    } else {
      rect(wx, wy, 2, 12, '#94a3b8');
      rect(wx - 1, wy + 2, 4, 1, '#f59e0b');
      rect(wx, wy + 11, 2, 2, '#38bdf8');
    }
  } else if (weapon === 'BLADE') {
    const wx = isSide ? 7 : 22;
    const wy = 10 + bobY;
    rect(wx, wy, 3, 13, '#dc2626');
    rect(wx - 1, wy + 3, 5, 2, '#f59e0b');
  } else if (weapon === 'SPEAR') {
    const wx = isSide ? 9 : 23;
    const wy = 3 + bobY;
    rect(wx, wy, 1, 24, '#78350f');
    rect(wx - 1, wy, 3, 4, '#e2e8f0');
    p(wx, wy - 1, '#ef4444'); // Tassel
  } else if (weapon === 'TALISMAN') {
    const wx = isSide ? 10 : 21;
    const wy = 14 + bobY;
    rect(wx, wy, 3, 5, '#facc15');
    p(wx + 1, wy + 2, '#dc2626');
  } else if (weapon === 'FAN') {
    const wx = isSide ? 10 : 20;
    const wy = 15 + bobY;
    rect(wx, wy, 4, 4, '#38bdf8');
    rect(wx + 1, wy + 4, 2, 2, '#78350f');
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 3. Render 32-Frame Full 8-Direction Sprite Sheet Matrix
// ---------------------------------------------------------------------------

export function generateSpriteSheetDataUrl(
  character: Character,
  action: SpriteAction
): string {
  const canvas = document.createElement('canvas');
  const cols = 4; // 4 frames per action
  const rows = 8; // 8 directions
  const frameSize = 32;

  canvas.width = cols * frameSize; // 128px
  canvas.height = rows * frameSize; // 256px
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const directions: SpriteDirection[] = ['S', 'SW', 'W', 'NW', 'N', 'NE', 'E', 'SE'];

  directions.forEach((dir, rowIndex) => {
    for (let frame = 0; frame < 4; frame++) {
      ctx.save();
      ctx.translate(frame * frameSize, rowIndex * frameSize);
      renderPixelSpriteFrame(ctx, character, dir, action, frame, 1);
      ctx.restore();
    }
  });

  return canvas.toDataURL('image/png');
}

export function generateSingleSpriteDataUrl(
  character: Character,
  direction: SpriteDirection = 'S',
  action: SpriteAction = 'IDLE',
  frame = 0,
  scale = 6
): string {
  const canvas = document.createElement('canvas');
  canvas.width = 32 * scale;
  canvas.height = 32 * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  renderPixelSpriteFrame(ctx, character, direction, action, frame, scale);
  return canvas.toDataURL('image/png');
}
