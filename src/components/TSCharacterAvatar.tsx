import React from 'react';
import { CoreType } from '../features/cores/types';

export type BodyBuild = 'NORMAL' | 'TONED' | 'SLIM' | 'MUSCULAR' | 'CELESTIAL';

export interface CharacterAppearance {
  gender: 'MALE' | 'FEMALE';
  bodyBuild: BodyBuild;
  hairstyle: number; // 1 - 10
  eyeStyle: number; // 1 - 5
  mouthStyle: number; // 1 - 5
  noseStyle: number; // 1 - 5
  hairColor: string;
  eyeColor: string;
  skinTone: string;
  outfitId: number; // 1 - 5
}

interface TSCharacterAvatarProps {
  appearance: CharacterAppearance;
  primaryCore?: CoreType;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showPedestal?: boolean;
}

export const OUTFIT_PRESETS = [
  {
    id: 1,
    name: 'Y Phục Đệ Tử Ngoại Môn',
    englishName: 'Outer Disciple Robe',
    description: 'Y phục cơ bản của Thanh Vân Môn, thanh nhã đơn sơ.',
    color: '#0284c7',
    secondaryColor: '#38bdf8',
    trimColor: '#e2e8f0',
    icon: '🥋'
  },
  {
    id: 2,
    name: 'Bào Y Cổ Phong Thanh Mộc',
    englishName: 'Wood Essence Daoist Gown',
    description: 'Bào y may từ tơ tằm cổ mộc, tích tụ linh khí tự nhiên.',
    color: '#059669',
    secondaryColor: '#34d399',
    trimColor: '#fef08a',
    icon: '🌿'
  },
  {
    id: 3,
    name: 'Huyết La Ma Y',
    englishName: 'Blood Demon Cloak',
    description: 'Trang phục nhuộm tàn khí Ma Tông, u ám uy nghiêm.',
    color: '#991b1b',
    secondaryColor: '#ef4444',
    trimColor: '#18181b',
    icon: '🩸'
  },
  {
    id: 4,
    name: 'Bạch Ngọc Vũ Tiên Y',
    englishName: 'White Jade Feather Robe',
    description: 'Y phục thêu vẩy rồng ngọc bích, thoát tục như tiên nhân.',
    color: '#f8fafc',
    secondaryColor: '#06b6d4',
    trimColor: '#f59e0b',
    icon: '🪶'
  },
  {
    id: 5,
    name: 'Bản Mệnh Khôi Lỗi Giáp',
    englishName: 'Puppet Master Armor',
    description: 'Giáp nhẹ cừu đồng đúc kèm bùa trận phòng ngự.',
    color: '#312e81',
    secondaryColor: '#818cf8',
    trimColor: '#fbbf24',
    icon: '🛡️'
  }
];

export const HAIR_COLOR_PRESETS = [
  { name: 'Đen Nhánh', color: '#1e293b' },
  { name: 'Bạch Kim Tiên Khí', color: '#f8fafc' },
  { name: 'Huyết Hồng Ma Tông', color: '#dc2626' },
  { name: 'Tử Khí Đông Lai', color: '#9333ea' },
  { name: 'Lam Thần Lôi', color: '#0284c7' },
  { name: 'Hổ Phách Cổ Hoàng', color: '#d97706' },
  { name: 'Ngân Nguyệt Kiếm Khí', color: '#94a3b8' }
];

export const EYE_COLOR_PRESETS = [
  { name: 'Hắc Diệu', color: '#0f172a' },
  { name: 'Hổ Phách Hoàng', color: '#f59e0b' },
  { name: 'Bích Ngọc Lục', color: '#10b981' },
  { name: 'Tử Cực Thần Thức', color: '#a855f7' },
  { name: 'Xích Diệm Huyết', color: '#ef4444' },
  { name: 'Băng Lam', color: '#06b6d4' }
];

export const SKIN_TONE_PRESETS = [
  { name: 'Phàm Nhân', color: '#fcd34d' },
  { name: 'Bạch Ngọc', color: '#fff7ed' },
  { name: 'Trắng Tuyết Tiên Thần', color: '#fce7f3' },
  { name: 'Bánh Mật Luyện Thể', color: '#d97706' },
  { name: 'Hồng Hoang Cổ Đồng', color: '#b45309' }
];

export const TSCharacterAvatar: React.FC<TSCharacterAvatarProps> = ({
  appearance,
  primaryCore = 'PHAP_TU',
  size = 'md',
  showPedestal = true
}) => {
  const {
    gender,
    bodyBuild,
    hairstyle,
    eyeStyle,
    mouthStyle,
    noseStyle,
    hairColor,
    eyeColor,
    skinTone,
    outfitId
  } = appearance;

  const currentOutfit = OUTFIT_PRESETS.find(o => o.id === outfitId) || OUTFIT_PRESETS[0];

  const sizeClasses = {
    sm: 'w-24 h-28',
    md: 'w-40 h-48',
    lg: 'w-56 h-64',
    xl: 'w-72 h-80'
  }[size];

  // Core Aura Color
  const coreAuraColor = {
    PHAP_TU: '#06b6d4', // Cyan
    THE_TU: '#f59e0b',  // Amber
    KHI_TU: '#6366f1',  // Indigo
    HON_TU: '#a855f7'   // Purple
  }[primaryCore];

  // Body scale modifier
  const isMuscular = bodyBuild === 'MUSCULAR' || bodyBuild === 'TONED';
  const isSlim = bodyBuild === 'SLIM' || bodyBuild === 'CELESTIAL';
  const shoulderWidth = isMuscular ? 130 : isSlim ? 100 : 115;

  return (
    <div className={`relative flex flex-col items-center justify-center ${sizeClasses} select-none`}>
      {/* Background Core Aura & Halo */}
      <div 
        className="absolute inset-0 rounded-full filter blur-xl opacity-30 animate-pulse pointer-events-none"
        style={{ backgroundColor: coreAuraColor }}
      />

      <svg 
        viewBox="0 0 200 240" 
        className="w-full h-full drop-shadow-2xl z-10 overflow-visible"
      >
        <defs>
          {/* Core Radial Glow */}
          <radialGradient id={`coreGlow-${primaryCore}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={coreAuraColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={coreAuraColor} stopOpacity="0" />
          </radialGradient>

          {/* Pedestal Gradient */}
          <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          <filter id="shadowEffect" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* 1. TS Online Xianxia Pedestal */}
        {showPedestal && (
          <g transform="translate(0, 190)">
            <ellipse cx="100" cy="25" rx="75" ry="18" fill="url(#coreGlow-PHAP_TU)" opacity="0.6" />
            <ellipse cx="100" cy="25" rx="65" ry="12" fill="url(#pedestalGrad)" stroke="#64748b" strokeWidth="2" />
            <ellipse cx="100" cy="22" rx="55" ry="8" fill="none" stroke={coreAuraColor} strokeWidth="1.5" strokeDasharray="4 2" className="animate-spin" />
          </g>
        )}

        {/* 2. Body Base (Skin & Outfit Torso) */}
        <g id="character-body" filter="url(#shadowEffect)">
          {/* Neck */}
          <rect x="92" y="92" width="16" height="18" rx="4" fill={skinTone} />

          {/* Robe / Outfit Base */}
          <path 
            d={`M ${100 - shoulderWidth/2} 110 L ${100 + shoulderWidth/2} 110 L ${100 + shoulderWidth/2 + 10} 190 L ${100 - shoulderWidth/2 - 10} 190 Z`} 
            fill={currentOutfit.color} 
            stroke="#0f172a" 
            strokeWidth="2"
          />

          {/* Collar & Trim */}
          <path 
            d={`M ${100 - shoulderWidth/2 + 10} 110 L 100 135 L ${100 + shoulderWidth/2 - 10} 110 L 100 145 Z`} 
            fill={currentOutfit.trimColor} 
          />
          <path 
            d="M 85 110 L 100 135 L 115 110" 
            fill={currentOutfit.secondaryColor} 
          />

          {/* Belt & Sash */}
          <rect x="75" y="150" width="50" height="12" rx="2" fill={currentOutfit.trimColor} stroke="#0f172a" strokeWidth="1" />
          <path d="M 95 162 L 92 190 L 108 190 L 105 162 Z" fill={currentOutfit.secondaryColor} />
        </g>

        {/* 3. Head & Face Base */}
        <g id="character-head">
          {/* Ears */}
          <ellipse cx="64" cy="65" rx="6" ry="9" fill={skinTone} stroke="#475569" strokeWidth="1" />
          <ellipse cx="136" cy="65" rx="6" ry="9" fill={skinTone} stroke="#475569" strokeWidth="1" />

          {/* Face Shape */}
          <path 
            d="M 68 45 C 68 25, 132 25, 132 45 C 132 75, 118 95, 100 95 C 82 95, 68 75, 68 45 Z" 
            fill={skinTone} 
            stroke="#334155" 
            strokeWidth="1.5"
          />

          {/* Blush / Cheek Details */}
          {gender === 'FEMALE' && (
            <>
              <ellipse cx="78" cy="70" rx="6" ry="3" fill="#f43f5e" opacity="0.3" />
              <ellipse cx="122" cy="70" rx="6" ry="3" fill="#f43f5e" opacity="0.3" />
            </>
          )}

          {/* Nose Styles (1 - 5) */}
          <g id="nose">
            {noseStyle === 1 && <path d="M 100 62 L 98 70 L 102 70 Z" fill="#94a3b8" opacity="0.6" />}
            {noseStyle === 2 && <circle cx="100" cy="68" r="1.5" fill="#64748b" />}
            {noseStyle === 3 && <path d="M 99 60 L 100 68 L 103 68" stroke="#475569" strokeWidth="1.5" fill="none" strokeLinecap="round" />}
            {noseStyle === 4 && <path d="M 97 68 Q 100 70 103 68" stroke="#475569" strokeWidth="1.5" fill="none" strokeLinecap="round" />}
            {noseStyle === 5 && <path d="M 100 60 L 97 69 L 101 69" stroke="#334155" strokeWidth="1.5" fill="none" />}
          </g>

          {/* Eye Styles (1 - 5) */}
          <g id="eyes">
            {/* Left Eye */}
            <g transform="translate(80, 56)">
              {eyeStyle === 1 && (
                <>
                  <ellipse cx="0" cy="0" rx="7" ry="5" fill="#ffffff" />
                  <circle cx="0" cy="0" r="4" fill={eyeColor} />
                  <circle cx="-1.5" cy="-1.5" r="1.5" fill="#ffffff" />
                  <path d="M -8 -4 Q 0 -8 8 -4" stroke="#0f172a" strokeWidth="2" fill="none" />
                </>
              )}
              {eyeStyle === 2 && (
                <>
                  <ellipse cx="0" cy="0" rx="8" ry="6" fill="#ffffff" />
                  <ellipse cx="0" cy="0" rx="5" ry="5" fill={eyeColor} />
                  <circle cx="2" cy="-2" r="2" fill="#ffffff" />
                  <path d="M -9 -5 Q 0 -10 9 -3" stroke="#0f172a" strokeWidth="2.5" fill="none" />
                </>
              )}
              {eyeStyle === 3 && (
                <>
                  <path d="M -8 2 Q 0 -6 8 2" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <circle cx="0" cy="2" r="3" fill={eyeColor} />
                </>
              )}
              {eyeStyle === 4 && (
                <>
                  <ellipse cx="0" cy="0" rx="8" ry="4" fill="#ffffff" />
                  <ellipse cx="1" cy="0" rx="4" ry="4" fill={eyeColor} />
                  <circle cx="2" cy="-1" r="1.5" fill="#ffffff" />
                  <path d="M -9 -3 C -3 -7, 4 -7, 10 -1" stroke="#0f172a" strokeWidth="2" fill="none" />
                </>
              )}
              {eyeStyle === 5 && (
                <>
                  <polygon points="-7,0 0,-5 7,0 0,5" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
                  <circle cx="0" cy="0" r="3.5" fill={eyeColor} />
                  <circle cx="-1" cy="-1" r="1" fill="#ffffff" />
                </>
              )}
            </g>

            {/* Right Eye */}
            <g transform="translate(120, 56)">
              {eyeStyle === 1 && (
                <>
                  <ellipse cx="0" cy="0" rx="7" ry="5" fill="#ffffff" />
                  <circle cx="0" cy="0" r="4" fill={eyeColor} />
                  <circle cx="-1.5" cy="-1.5" r="1.5" fill="#ffffff" />
                  <path d="M -8 -4 Q 0 -8 8 -4" stroke="#0f172a" strokeWidth="2" fill="none" />
                </>
              )}
              {eyeStyle === 2 && (
                <>
                  <ellipse cx="0" cy="0" rx="8" ry="6" fill="#ffffff" />
                  <ellipse cx="0" cy="0" rx="5" ry="5" fill={eyeColor} />
                  <circle cx="-2" cy="-2" r="2" fill="#ffffff" />
                  <path d="M -9 -3 Q 0 -10 9 -5" stroke="#0f172a" strokeWidth="2.5" fill="none" />
                </>
              )}
              {eyeStyle === 3 && (
                <>
                  <path d="M -8 2 Q 0 -6 8 2" stroke="#0f172a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <circle cx="0" cy="2" r="3" fill={eyeColor} />
                </>
              )}
              {eyeStyle === 4 && (
                <>
                  <ellipse cx="0" cy="0" rx="8" ry="4" fill="#ffffff" />
                  <ellipse cx="-1" cy="0" rx="4" ry="4" fill={eyeColor} />
                  <circle cx="0" cy="-1" r="1.5" fill="#ffffff" />
                  <path d="M -10 -1 C -4 -7, 3 -7, 9 -3" stroke="#0f172a" strokeWidth="2" fill="none" />
                </>
              )}
              {eyeStyle === 5 && (
                <>
                  <polygon points="-7,0 0,-5 7,0 0,5" fill="#ffffff" stroke="#0f172a" strokeWidth="1" />
                  <circle cx="0" cy="0" r="3.5" fill={eyeColor} />
                  <circle cx="-1" cy="-1" r="1" fill="#ffffff" />
                </>
              )}
            </g>

            {/* Eyebrows */}
            <path d="M 72 46 Q 80 42 88 47" stroke={hairColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 112 47 Q 120 42 128 46" stroke={hairColor} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>

          {/* Mouth Styles (1 - 5) */}
          <g id="mouth" transform="translate(100, 78)">
            {mouthStyle === 1 && <path d="M -6 0 Q 0 4 6 0" stroke="#991b1b" strokeWidth="2" fill="none" strokeLinecap="round" />}
            {mouthStyle === 2 && <line x1="-5" y1="0" x2="5" y2="0" stroke="#7f1d1d" strokeWidth="2" strokeLinecap="round" />}
            {mouthStyle === 3 && <path d="M -5 1 Q 0 -2 6 -2" stroke="#991b1b" strokeWidth="2" fill="none" strokeLinecap="round" />}
            {mouthStyle === 4 && <path d="M -6 -1 Q 0 5 6 -1 Z" fill="#991b1b" />}
            {mouthStyle === 5 && <ellipse cx="0" cy="1" rx="3" ry="2" fill="#7f1d1d" />}
          </g>
        </g>

        {/* 4. Hairstyle Overlays (1 - 10) */}
        <g id="hairstyle" filter="url(#shadowEffect)">
          {/* Style 1: Tóc Búi Cổ Phong (Classic Topknot) */}
          {hairstyle === 1 && (
            <>
              <circle cx="100" cy="16" r="12" fill={hairColor} />
              <rect x="94" y="20" width="12" height="6" fill="#f59e0b" rx="1" />
              <path d="M 64 45 C 64 20, 136 20, 136 45 C 136 30, 120 18, 100 18 C 80 18, 64 30, 64 45 Z" fill={hairColor} />
              <path d="M 66 40 C 72 55, 78 50, 78 60" stroke={hairColor} strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M 134 40 C 128 55, 122 50, 122 60" stroke={hairColor} strokeWidth="4" fill="none" strokeLinecap="round" />
            </>
          )}

          {/* Style 2: Tóc Dài Xõa Vai (Long Flowing) */}
          {hairstyle === 2 && (
            <>
              <path d="M 60 45 C 60 15, 140 15, 140 45 L 145 130 C 145 130, 130 110, 125 90 L 75 90 C 70 110, 55 130, 55 130 Z" fill={hairColor} />
              <path d="M 65 35 Q 100 20 135 35" stroke={hairColor} strokeWidth="6" fill="none" />
            </>
          )}

          {/* Style 3: Tóc Cột Đuôi Ngựa (High Ponytail) */}
          {hairstyle === 3 && (
            <>
              <path d="M 90 22 C 80 -10, 140 -10, 150 40 Q 130 20 100 22 Z" fill={hairColor} />
              <rect x="94" y="20" width="12" height="5" fill="#06b6d4" />
              <path d="M 65 42 C 65 22, 135 22, 135 42 C 135 30, 120 22, 100 22 C 80 22, 65 30, 65 42 Z" fill={hairColor} />
            </>
          )}

          {/* Style 4: Tóc Kiếm Khách (Swordsman Bangs) */}
          {hairstyle === 4 && (
            <>
              <path d="M 64 42 C 64 20, 136 20, 136 42 C 120 22, 80 22, 64 42 Z" fill={hairColor} />
              <path d="M 70 30 L 85 62 L 92 32 L 105 68 L 115 32 L 128 58 L 132 30" stroke={hairColor} strokeWidth="4" fill={hairColor} strokeLinejoin="round" />
            </>
          )}

          {/* Style 5: Tóc Búi Trâm Ngọc (Jade Hairpin) */}
          {hairstyle === 5 && (
            <>
              <ellipse cx="100" cy="18" rx="14" ry="10" fill={hairColor} />
              <line x1="80" y1="18" x2="120" y2="18" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
              <circle cx="120" cy="18" r="3" fill="#f59e0b" />
              <path d="M 65 42 C 65 25, 135 25, 135 42 Q 100 30 65 42 Z" fill={hairColor} />
            </>
          )}

          {/* Style 6: Tóc Lãng Tử (Wanderer Waves) */}
          {hairstyle === 6 && (
            <>
              <path d="M 60 48 Q 50 80 62 110 Q 75 70 70 50 Z" fill={hairColor} />
              <path d="M 140 48 Q 150 80 138 110 Q 125 70 130 50 Z" fill={hairColor} />
              <path d="M 62 42 C 62 18, 138 18, 138 42 C 120 25, 80 25, 62 42 Z" fill={hairColor} />
            </>
          )}

          {/* Style 7: Tóc Ngắn Gọn Gàng (Short Warrior) */}
          {hairstyle === 7 && (
            <>
              <path d="M 66 42 C 66 22, 134 22, 134 42 L 136 52 L 128 44 L 100 38 L 72 44 L 64 52 Z" fill={hairColor} />
            </>
          )}

          {/* Style 8: Tóc Ngũ Hành Bát Quái (Daoist Braids) */}
          {hairstyle === 8 && (
            <>
              <path d="M 65 40 C 65 20, 135 20, 135 40 Z" fill={hairColor} />
              <path d="M 68 45 Q 58 75 66 105" stroke={hairColor} strokeWidth="5" fill="none" strokeLinecap="round" />
              <path d="M 132 45 Q 142 75 134 105" stroke={hairColor} strokeWidth="5" fill="none" strokeLinecap="round" />
            </>
          )}

          {/* Style 9: Tóc Ma Tôn Tung Hoành (Demon Master Long) */}
          {hairstyle === 9 && (
            <>
              <path d="M 55 45 C 50 15, 150 15, 145 45 L 155 140 L 130 100 L 70 100 L 45 140 Z" fill={hairColor} />
              <path d="M 80 32 L 100 58 L 120 32" stroke={hairColor} strokeWidth="4" fill={hairColor} />
            </>
          )}

          {/* Style 10: Tóc Tiên Tử Kiều Diễm (Celestial Cascades) */}
          {hairstyle === 10 && (
            <>
              <circle cx="82" cy="18" r="8" fill={hairColor} />
              <circle cx="118" cy="18" r="8" fill={hairColor} />
              <path d="M 62 45 C 62 20, 138 20, 138 45 C 145 80, 135 120, 130 135 Q 115 95 125 50 Q 75 50 70 135 Q 65 120 55 80 Z" fill={hairColor} />
            </>
          )}
        </g>
      </svg>
    </div>
  );
};
