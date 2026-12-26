import React, { useState } from 'react';
import {
  Sword,
  Shield,
  Sparkles,
  Leaf,
  Sprout,
  ScrollText,
  PawPrint,
  Package,
  Flame,
  Gem,
  CircleDot,
  BookOpen,
  Hammer,
  Drumstick,
  Ghost
} from 'lucide-react';
import { EquipmentSlot, ItemCategory, ItemQuality, SpiritBeast } from '../types/cultivation';
import { QUALITY_TIER_META, XianxiaQualityTier } from '../features/stats/qualitySystem';

interface ItemArtworkProps {
  imageUrl?: string;
  category?: ItemCategory;
  equipSlot?: EquipmentSlot;
  quality?: ItemQuality;
  qualityTier?: XianxiaQualityTier;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const QUALITY_STYLES: Record<ItemQuality, { bg: string; border: string; icon: string }> = {
  COMMON: {
    bg: 'from-slate-800/90 to-slate-900',
    border: 'border-slate-700/80',
    icon: 'text-slate-300'
  },
  UNCOMMON: {
    bg: 'from-amber-950/60 to-slate-900',
    border: 'border-amber-600/45',
    icon: 'text-amber-200'
  },
  RARE: {
    bg: 'from-cyan-950/75 to-slate-900',
    border: 'border-cyan-500/45',
    icon: 'text-cyan-300'
  },
  EPIC: {
    bg: 'from-emerald-950/75 to-slate-900',
    border: 'border-emerald-500/45',
    icon: 'text-emerald-300'
  },
  LEGENDARY: {
    bg: 'from-orange-950/75 to-slate-900',
    border: 'border-orange-400/60',
    icon: 'text-orange-300'
  }
};

const SIZE_MAP: Record<NonNullable<ItemArtworkProps['size']>, { box: string; icon: string }> = {
  xs: { box: 'w-8 h-8 rounded-lg', icon: 'w-4 h-4' },
  sm: { box: 'w-10 h-10 rounded-xl', icon: 'w-5 h-5' },
  md: { box: 'w-12 h-12 rounded-xl', icon: 'w-6 h-6' },
  lg: { box: 'w-16 h-16 rounded-2xl', icon: 'w-7 h-7' }
};

function renderGlyph(
  category: ItemCategory | undefined,
  equipSlot: EquipmentSlot | undefined,
  iconClass: string
) {
  if (equipSlot === 'WEAPON') return <Sword className={iconClass} />;
  if (equipSlot === 'ROBE') return <Shield className={iconClass} />;
  if (equipSlot === 'RING') return <CircleDot className={iconClass} />;
  if (equipSlot === 'TREASURE') return <Gem className={iconClass} />;

  switch (category) {
    case 'EQUIPMENT':
      return <Sword className={iconClass} />;
    case 'PILL':
      return <Flame className={iconClass} />;
    case 'HERB':
      return <Leaf className={iconClass} />;
    case 'SEED':
      return <Sprout className={iconClass} />;
    case 'RECIPE':
      return <ScrollText className={iconClass} />;
    case 'BEAST_TOKEN':
      return <PawPrint className={iconClass} />;
    case 'TECHNIQUE':
      return <BookOpen className={iconClass} />;
    case 'ORE':
      return <Hammer className={iconClass} />;
    case 'MEAT':
      return <Drumstick className={iconClass} />;
    case 'SOUL_ORB':
      return <Ghost className={iconClass} />;
    case 'MATERIAL':
    default:
      return <Package className={iconClass} />;
  }
}

export const ItemArtwork: React.FC<ItemArtworkProps> = ({
  imageUrl,
  category,
  equipSlot,
  quality = 'COMMON',
  qualityTier,
  alt = '',
  size = 'md',
  className = ''
}) => {
  const [failed, setFailed] = useState(false);
  const tierMeta = qualityTier ? QUALITY_TIER_META[qualityTier] : null;
  const style = tierMeta
    ? { bg: tierMeta.bgGradientClass, border: tierMeta.borderClass, icon: tierMeta.textClass }
    : QUALITY_STYLES[quality] || QUALITY_STYLES.COMMON;
  const dims = SIZE_MAP[size];

  if (imageUrl && !failed) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden border bg-slate-950 ${dims.box} ${style.border} ${className}`}
      >
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden border bg-gradient-to-br flex items-center justify-center ${dims.box} ${style.bg} ${style.border} ${className}`}
      aria-label={alt || category || equipSlot || 'Item'}
    >
      <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.28),transparent_60%)]" />
      <div className={`relative z-10 ${style.icon}`}>
        {renderGlyph(category, equipSlot, dims.icon)}
      </div>
    </div>
  );
};

interface BeastArtworkProps {
  beast: SpiritBeast | null;
  size?: 'md' | 'lg';
  className?: string;
}

export const BeastArtwork: React.FC<BeastArtworkProps> = ({
  beast,
  size = 'lg',
  className = ''
}) => {
  const [failed, setFailed] = useState(false);
  const boxClass = size === 'lg' ? 'w-20 h-20 rounded-2xl' : 'w-12 h-12 rounded-xl';

  if (!beast) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden border border-dashed border-slate-700/80 bg-slate-950/70 flex flex-col items-center justify-center text-slate-500 ${boxClass} ${className}`}
      >
        <PawPrint className={size === 'lg' ? 'w-7 h-7 opacity-45' : 'w-5 h-5 opacity-45'} />
      </div>
    );
  }

  if (beast.imageUrl && !failed) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden border border-amber-500/40 bg-slate-950 shadow-lg ${boxClass} ${className}`}
      >
        <img
          src={beast.imageUrl}
          alt={beast.name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-amber-500/45 bg-gradient-to-br from-amber-950/70 via-slate-900 to-cyan-950/60 flex items-center justify-center ${boxClass} ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(251,191,36,0.22),transparent_65%)]" />
      <Sparkles className="absolute top-1.5 right-1.5 w-3 h-3 text-amber-300/70" />
      <PawPrint className={size === 'lg' ? 'w-8 h-8 text-amber-300 relative z-10' : 'w-5 h-5 text-amber-300 relative z-10'} />
    </div>
  );
};
