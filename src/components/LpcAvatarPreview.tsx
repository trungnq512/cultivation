import React, { useRef, useEffect, useState } from 'react';
import { Sparkles, Eye, User, RotateCcw, ZoomIn, ZoomOut, Shield, Loader2 } from 'lucide-react';
import { AppLanguage } from '../types/cultivation';
import { LpcSelectionState, DEFAULT_LPC_SELECTION, buildLpcLayerPaths } from '../utils/lpcCatalogHelper';

export interface LpcAvatarConfig {
  gender: 'MALE' | 'FEMALE';
  skinTone: string;
  bodyBuild: 'STANDARD' | 'SLENDER' | 'MUSCULAR' | 'ROBUST';
  hairStyle: string;
  hairColor: string;
  eyeStyle: string;
  eyeColor: string;
  noseStyle: string;
  mouthStyle: string;
  robeStyle: string;
  robeColor: string;
}

interface LpcAvatarPreviewProps {
  config?: LpcAvatarConfig;
  lpcSelection?: LpcSelectionState;
  language?: AppLanguage;
  mode?: 'PORTRAIT' | 'FULL_BODY';
  showControls?: boolean;
}

export const SKIN_TONES = [
  { id: 'skin_porcelain', name: 'Bạch Ngọc Tiên Cơ', englishName: 'Porcelain White', color: '#fdf4eb', lpcKey: 'light' },
  { id: 'skin_frost', name: 'Tuyết Băng Hàn Cốt', englishName: 'Pale Frost', color: '#f5ede4', lpcKey: 'light' },
  { id: 'skin_natural', name: 'Hoàng Thổ Nhân Gian', englishName: 'Fair Natural', color: '#f3d3be', lpcKey: 'tanned' },
  { id: 'skin_tan', name: 'Đồng Cổ Luyện Khí', englishName: 'Warm Tan', color: '#deab88', lpcKey: 'tanned2' },
  { id: 'skin_bronze', name: 'Cương Cốt Thể Tu', englishName: 'Bronze Warrior', color: '#c5895f', lpcKey: 'dark' },
  { id: 'skin_copper', name: 'Hắc Lôi Cổ Ma', englishName: 'Deep Copper', color: '#9c6543', lpcKey: 'dark2' },
  { id: 'skin_obsidian', name: 'Huyền Thiết Thâm Uyên', englishName: 'Dark Obsidian', color: '#69422b', lpcKey: 'dark2' },
  { id: 'skin_violet', name: 'Tử Kim Đạo Thể', englishName: 'Mystic Violet', color: '#ecd8f2', lpcKey: 'darkelf' },
  { id: 'skin_blood', name: 'Huyết Phách Yêu Thể', englishName: 'Rosy Vitality', color: '#fadbd8', lpcKey: 'light' },
  { id: 'skin_azure', name: 'Thanh Băng Tuyệt Địa', englishName: 'Cyan Frost Glow', color: '#d4f1f4', lpcKey: 'light' },
];

export const HAIR_COLORS = [
  { id: 'hair_black', name: 'Hắc Tuyền (Đen Tuyền)', englishName: 'Jet Black', color: '#171717', lpcKey: 'black' },
  { id: 'hair_silver', name: 'Bạch Ngân (Bạch Kim)', englishName: 'Pure Silver', color: '#e2e8f0', lpcKey: 'white' },
  { id: 'hair_midnight', name: 'Dạ Lam (Xanh Đêm)', englishName: 'Midnight Blue', color: '#1e293b', lpcKey: 'raven' },
  { id: 'hair_cyan', name: 'Ngân Lam (Băng Phong)', englishName: 'Frost Cyan', color: '#67e8f9', lpcKey: 'blue' },
  { id: 'hair_flame', name: 'Xích Hỏa (Viêm Dương)', englishName: 'Crimson Flame', color: '#ef4444', lpcKey: 'redhead' },
  { id: 'hair_purple', name: 'Tử Kim (Huyền Quang)', englishName: 'Royal Purple', color: '#a855f7', lpcKey: 'purple' },
  { id: 'hair_jade', name: 'Thanh Lục (Mộc Đạo)', englishName: 'Jade Emerald', color: '#10b981', lpcKey: 'green' },
  { id: 'hair_gold', name: 'Kim Hoàng (Thiên Tôn)', englishName: 'Imperial Gold', color: '#f59e0b', lpcKey: 'blond' },
  { id: 'hair_amber', name: 'Hổ Phách (Tiên Duyên)', englishName: 'Warm Amber', color: '#b45309', lpcKey: 'brown' },
  { id: 'hair_rose', name: 'Tuyết Phong (Huyết Ảnh)', englishName: 'Rose Snow', color: '#fb7185', lpcKey: 'pink' },
];

export const EYE_COLORS = [
  { id: 'eye_black', name: 'Hắc Mâu (Đen)', englishName: 'Obsidian Black', color: '#0f172a', lpcKey: 'brown' },
  { id: 'eye_azure', name: 'Băng Lam (Thần Mâu)', englishName: 'Glacial Azure', color: '#38bdf8', lpcKey: 'blue' },
  { id: 'eye_crimson', name: 'Xích Đồng (Hỏa Nhãn)', englishName: 'Fiery Crimson', color: '#f43f5e', lpcKey: 'red' },
  { id: 'eye_gold', name: 'Kim Đồng (Đế Đồng)', englishName: 'Imperial Gold', color: '#fbbf24', lpcKey: 'yellow' },
  { id: 'eye_purple', name: 'Tử Mâu (Thần Thức)', englishName: 'Mystic Amethyst', color: '#c084fc', lpcKey: 'purple' },
  { id: 'eye_jade', name: 'Bích Lục (Linh Nhãn)', englishName: 'Jade Green', color: '#34d399', lpcKey: 'green' },
  { id: 'eye_amber', name: 'Hổ Phách (Trầm Ổn)', englishName: 'Warm Amber', color: '#f59e0b', lpcKey: 'brown' },
  { id: 'eye_silver', name: 'Bạch Đồng (Vô Cực)', englishName: 'Pure Silver', color: '#f1f5f9', lpcKey: 'blue' },
  { id: 'eye_blood', name: 'Huyết Nguyệt (Ma Đồng)', englishName: 'Blood Moon', color: '#e11d48', lpcKey: 'red' },
  { id: 'eye_cyan', name: 'Hỗn Độn (Thần Quang)', englishName: 'Cosmic Cyan', color: '#06b6d4', lpcKey: 'blue' },
];

export const HAIR_STYLES = [
  { id: 'hair_daoist_bun', name: 'Búi Tóc Đạo Gia', englishName: 'Daoist Topknot Bun', lpcKey: 'bedhead' },
  { id: 'hair_flowing_long', name: 'Tóc Dài Xõa Vai', englishName: 'Flowing Celestial Long', lpcKey: 'long' },
  { id: 'hair_short_hero', name: 'Tóc Ngắn Hiệp Khách', englishName: 'Heroic Short Mane', lpcKey: 'messy1' },
  { id: 'hair_ponytail', name: 'Tóc Đuôi Ngựa Kiếm Tu', englishName: 'Swordmaster Ponytail', lpcKey: 'ponytail' },
  { id: 'hair_mystic_braids', name: 'Tóc Tết Huyền Môn', englishName: 'Mystic Sage Braids', lpcKey: 'pixie' },
  { id: 'hair_wild_sage', name: 'Tóc Cuồng Sĩ Bồng Bềnh', englishName: 'Wild Free Spirit', lpcKey: 'buzzcut' },
];

export const EYE_STYLES = [
  { id: 'eye_sharp', name: 'Kiếm Mâu (Sắc Bén)', englishName: 'Sharp & Piercing' },
  { id: 'eye_gentle', name: 'Ôn Nhu (Hòa Nhã)', englishName: 'Gentle & Calm' },
  { id: 'eye_mystic', name: 'Huyền Đồng (Thâm Thúy)', englishName: 'Mystic & Profound' },
  { id: 'eye_focused', name: 'Ngưng Thần (Kiên Định)', englishName: 'Focused & Resolute' },
];

export const NOSE_STYLES = [
  { id: 'nose_standard', name: 'Sống Mũi Tiêu Chuẩn', englishName: 'Straight & Balanced' },
  { id: 'nose_aquiline', name: 'Ưng Tị (Khí Khái)', englishName: 'Noble Aquiline' },
  { id: 'nose_delicate', name: 'Thanh Tú (Nhỏ Nhắn)', englishName: 'Delicate & Refined' },
  { id: 'nose_prominent', name: 'Cao Thẳng (Anh Dũng)', englishName: 'Prominent & Sturdy' },
];

export const MOUTH_STYLES = [
  { id: 'mouth_neutral', name: 'Trầm Tĩnh (Tự Nhiên)', englishName: 'Serene Neutral' },
  { id: 'mouth_smirk', name: 'Khẽ Nhếch (Tự Tin)', englishName: 'Confident Smirk' },
  { id: 'mouth_smile', name: 'Khẽ Cười (Độ Lượng)', englishName: 'Gentle Smile' },
  { id: 'mouth_stern', name: 'Nghiêm Nghị (Trang Trọng)', englishName: 'Stern & Solemn' },
];

export const BODY_BUILDS = [
  { id: 'STANDARD', name: 'Tiêu Chuẩn (Cân Đối)', englishName: 'Standard Balanced' },
  { id: 'SLENDER', name: 'Thanh Mảnh (Tiên Phong)', englishName: 'Slender Scholar' },
  { id: 'MUSCULAR', name: 'Cường Tráng (Hùng Dũng)', englishName: 'Muscular Warrior' },
  { id: 'ROBUST', name: 'Vạm Vỡ (Bất Diệt)', englishName: 'Robust Titan' },
];

export const ROBE_STYLES = [
  { id: 'robe_azure_daoist', name: 'Thanh Vân Đạo Bào', englishName: 'Azure Daoist Robe', color: '#0284c7', lpcKey: 'teal' },
  { id: 'robe_white_scholar', name: 'Bạch Y Vấn Đạo', englishName: 'Pure White Silk Gown', color: '#f8fafc', lpcKey: 'white' },
  { id: 'robe_shadow_tunic', name: 'Hắc Dạ Ám Y', englishName: 'Midnight Shadow Tunic', color: '#1e293b', lpcKey: 'black' },
  { id: 'robe_crimson_martial', name: 'Xích Hỏa Chiến Bào', englishName: 'Crimson Martial Garb', color: '#dc2626', lpcKey: 'red' },
  { id: 'robe_purple_celestial', name: 'Tử Vân Tiên Y', englishName: 'Purple Cloud Vestment', color: '#9333ea', lpcKey: 'magenta' },
  { id: 'robe_gold_emperor', name: 'Kim Ti Long Bào', englishName: 'Imperial Gold Dragon Robe', color: '#eab308', lpcKey: 'white' },
];

// Official Universal LPC Spritesheet Backend Asset CDN URLs
const LPC_PRIMARY_CDN = 'https://sanderfrenken.github.io/Universal-LPC-Spritesheet-Character-Generator/spritesheets/';

// Global Image Cache to prevent redundant network requests
const imageCache = new Map<string, HTMLImageElement>();
const loadingPromises = new Map<string, Promise<HTMLImageElement>>();

function loadLpcImage(relativePath: string): Promise<HTMLImageElement> {
  const cleanPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  if (imageCache.has(cleanPath)) {
    return Promise.resolve(imageCache.get(cleanPath)!);
  }
  if (loadingPromises.has(cleanPath)) {
    return loadingPromises.get(cleanPath)!;
  }

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      imageCache.set(cleanPath, img);
      loadingPromises.delete(cleanPath);
      resolve(img);
    };

    img.onerror = () => {
      // Try fallback CDN if local asset fetch fails
      const fallbackImg = new Image();
      fallbackImg.crossOrigin = 'anonymous';
      fallbackImg.onload = () => {
        imageCache.set(cleanPath, fallbackImg);
        loadingPromises.delete(cleanPath);
        resolve(fallbackImg);
      };
      fallbackImg.onerror = (e) => {
        loadingPromises.delete(cleanPath);
        reject(e);
      };
      fallbackImg.src = `${LPC_PRIMARY_CDN}${cleanPath}`;
    };

    img.src = `/assets/spritesheets/${cleanPath}`;
  });

  loadingPromises.set(cleanPath, promise);
  return promise;
}

export const LpcAvatarPreview: React.FC<LpcAvatarPreviewProps> = ({
  config,
  lpcSelection,
  language = 'vi',
  mode: initialMode = 'FULL_BODY',
  showControls = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [zoomMode, setZoomMode] = useState<'PORTRAIT' | 'FULL_BODY'>(initialMode);
  const [direction, setDirection] = useState<'FRONT' | 'LEFT' | 'RIGHT' | 'BACK'>('FRONT');
  const [animationTick, setAnimationTick] = useState(0);
  const [isLoadingAssets, setIsLoadingAssets] = useState(true);

  // Sync zoom mode if parent prop updates
  useEffect(() => {
    setZoomMode(initialMode);
  }, [initialMode]);

  // Subtle breathing animation timer
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimationTick(prev => (prev + 1) % 60);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // Compute exact relative paths for Universal LPC Spritesheet Backend
  const getAssetPaths = (): string[] => {
    if (lpcSelection) {
      return buildLpcLayerPaths(lpcSelection);
    }

    if (config) {
      const genderPath = config.gender === 'FEMALE' ? 'female' : 'male';
      const skinDef = SKIN_TONES.find(s => s.id === config.skinTone) || SKIN_TONES[0];
      const hairDef = HAIR_STYLES.find(h => h.id === config.hairStyle) || HAIR_STYLES[0];
      const hairColorDef = HAIR_COLORS.find(hc => hc.id === config.hairColor) || HAIR_COLORS[0];
      const eyeColorDef = EYE_COLORS.find(ec => ec.id === config.eyeColor) || EYE_COLORS[0];
      const robeDef = ROBE_STYLES.find(r => r.id === config.robeStyle) || ROBE_STYLES[0];

      return [
        `body/bodies/${genderPath}/${skinDef.lpcKey}.png`,
        `head/heads/human/${genderPath}/${skinDef.lpcKey}.png`,
        `head/eyes/${genderPath}/${eyeColorDef.lpcKey}.png`,
        `legs/pants/${genderPath}/black.png`,
        `torso/shirts/longsleeve/${genderPath}/${robeDef.lpcKey}.png`,
        `feet/shoes/${genderPath}/black.png`,
        `hair/${genderPath}/${hairDef.lpcKey}/${hairColorDef.lpcKey}.png`
      ];
    }

    return buildLpcLayerPaths(DEFAULT_LPC_SELECTION);
  };

  // Main Canvas Rendering Loop using real LPC Spritesheet PNGs
  useEffect(() => {
    let isCancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.imageSmoothingEnabled = false;

    const paths = getAssetPaths();
    setIsLoadingAssets(true);

    // Preload all LPC PNG layers
    Promise.allSettled(paths.map(loadLpcImage)).then((results) => {
      if (isCancelled) return;
      setIsLoadingAssets(false);

      const loadedImages: HTMLImageElement[] = [];
      results.forEach((res) => {
        if (res.status === 'fulfilled' && res.value) {
          loadedImages.push(res.value);
        }
      });

      // Clear Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isPortrait = zoomMode === 'PORTRAIT';
      const breathOffset = Math.sin(animationTick * 0.15) * 1.5;

      // Draw Xianxia Background Aura & Motes
      const auraGrad = ctx.createRadialGradient(128, 140, 20, 128, 140, 120);
      auraGrad.addColorStop(0, 'rgba(56, 189, 248, 0.18)');
      auraGrad.addColorStop(0.6, 'rgba(168, 85, 247, 0.08)');
      auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(128, 140, 120, 0, Math.PI * 2);
      ctx.fill();

      // Floating Qi Particles
      const numParticles = 6;
      for (let i = 0; i < numParticles; i++) {
        const pAngle = (animationTick * 0.05 + (i * Math.PI * 2) / numParticles);
        const pDist = 70 + Math.sin(animationTick * 0.1 + i) * 15;
        const px = 128 + Math.cos(pAngle) * pDist;
        const py = 140 + Math.sin(pAngle) * (pDist * 0.65);
        const pAlpha = 0.3 + Math.sin(animationTick * 0.2 + i) * 0.3;

        ctx.fillStyle = `rgba(251, 191, 36, ${Math.max(0.1, pAlpha)})`;
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shadow under feet
      if (!isPortrait) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath();
        ctx.ellipse(128, 230, 38, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Determine LPC Row for 64x64 frame slice
      // Row 10 (Y=640): Walk Down (Front), Row 9 (Y=576): Walk Left, Row 11 (Y=704): Walk Right, Row 8 (Y=512): Walk Up (Back)
      let srcY = 640; // FRONT
      if (direction === 'LEFT') srcY = 576;
      else if (direction === 'RIGHT') srcY = 704;
      else if (direction === 'BACK') srcY = 512;

      const srcX = 0; // Standing Idle Frame 0

      // Render Loaded LPC Layers onto Canvas
      loadedImages.forEach((img) => {
        ctx.save();
        if (isPortrait) {
          // Zoom into Portrait Head/Torso Region (top 32px of 64x64 frame)
          ctx.drawImage(
            img,
            srcX, srcY, 64, 38,
            128 - 110, 20 + breathOffset, 220, 220
          );
        } else {
          // Full Body Standing Render
          ctx.drawImage(
            img,
            srcX, srcY, 64, 64,
            128 - 85, 30 + breathOffset, 170, 170
          );
        }
        ctx.restore();
      });
    });

    return () => {
      isCancelled = true;
    };
  }, [config, zoomMode, direction, animationTick]);

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {/* Canvas Display Viewport */}
      <div className="relative w-full aspect-square max-w-[280px] sm:max-w-[320px] rounded-3xl bg-radial from-slate-900 via-slate-950 to-black border-2 border-amber-500/40 p-2 shadow-2xl shadow-amber-950/40 flex items-center justify-center overflow-hidden group">
        {/* Decorative corner brackets */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-amber-400/80" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-amber-400/80" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-amber-400/80" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-amber-400/80" />

        <canvas
          ref={canvasRef}
          width={256}
          height={256}
          className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
        />

        {/* Loading Indicator Pill when fetching LPC PNGs */}
        {isLoadingAssets && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-950/90 border border-amber-500/40 px-3 py-1 rounded-full flex items-center gap-1.5 text-[10px] text-amber-300 font-mono shadow-lg backdrop-blur-xs">
            <Loader2 className="w-3 h-3 animate-spin text-amber-400" />
            <span>Loading LPC Backend PNGs...</span>
          </div>
        )}

        {/* Live Universal LPC Backend Badge */}
        <div className="absolute top-3 left-3 bg-slate-950/80 border border-amber-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 text-[10px] text-amber-300 font-mono backdrop-blur-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>Universal LPC Official PNG</span>
        </div>

        {/* Zoom Mode Quick Badge */}
        <div className="absolute top-3 right-3 bg-slate-950/80 border border-slate-700 px-2 py-0.5 rounded-full text-[10px] text-slate-300 font-medium backdrop-blur-xs">
          {zoomMode === 'PORTRAIT' 
            ? (language === 'vi' ? 'Dung Mạo' : 'Portrait') 
            : (language === 'vi' ? 'Toàn Thân' : 'Full Body')}
        </div>
      </div>

      {/* Interactive Controls (Zoom & 4 Directions) */}
      {showControls && (
        <div className="flex items-center justify-between gap-2 w-full max-w-[280px] sm:max-w-[320px] bg-slate-950/90 border border-slate-800 p-2 rounded-2xl">
          {/* Zoom Toggle */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoomMode('PORTRAIT')}
              title="Xem Cận Cảnh Khuôn Mặt (Portrait)"
              className={`p-1.5 rounded-xl text-xs flex items-center gap-1 transition-all cursor-pointer ${
                zoomMode === 'PORTRAIT'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span className="text-[11px] font-medium hidden sm:inline">{language === 'vi' ? 'Mặt' : 'Face'}</span>
            </button>
            <button
              type="button"
              onClick={() => setZoomMode('FULL_BODY')}
              title="Xem Toàn Thân Nhân Vật (Full Body)"
              className={`p-1.5 rounded-xl text-xs flex items-center gap-1 transition-all cursor-pointer ${
                zoomMode === 'FULL_BODY'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <ZoomOut className="w-3.5 h-3.5" />
              <span className="text-[11px] font-medium hidden sm:inline">{language === 'vi' ? 'Thân' : 'Body'}</span>
            </button>
          </div>

          {/* 4-Direction Rotation */}
          <div className="flex items-center gap-1 bg-slate-900 px-1.5 py-1 rounded-xl border border-slate-800 text-[10px]">
            <button
              type="button"
              onClick={() => setDirection('FRONT')}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${direction === 'FRONT' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
              title="Chính Diện (Front)"
            >
              {language === 'vi' ? 'Trước' : 'Front'}
            </button>
            <button
              type="button"
              onClick={() => setDirection('LEFT')}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${direction === 'LEFT' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
              title="Nghiêng Trái (Left)"
            >
              {language === 'vi' ? 'Trái' : 'Left'}
            </button>
            <button
              type="button"
              onClick={() => setDirection('RIGHT')}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${direction === 'RIGHT' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
              title="Nghiêng Phải (Right)"
            >
              {language === 'vi' ? 'Phải' : 'Right'}
            </button>
            <button
              type="button"
              onClick={() => setDirection('BACK')}
              className={`px-1.5 py-0.5 rounded cursor-pointer ${direction === 'BACK' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
              title="Lưng (Back)"
            >
              {language === 'vi' ? 'Sau' : 'Back'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
