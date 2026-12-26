import React, { useEffect, useState } from 'react';
import { Shirt, Scissors, Smile, Footprints, User } from 'lucide-react';
import {
  MapleCatalogItem,
  getMapleItemIconUrl,
  getMapleIoFallbackIconUrl
} from '../utils/maple-catalog';

interface MapleItemIconProps {
  item: MapleCatalogItem;
  className?: string;
}

export const MapleItemIcon: React.FC<MapleItemIconProps> = ({ item, className = 'w-9 h-9' }) => {
  const [stage, setStage] = useState<'PRIMARY' | 'FALLBACK' | 'FAILED'>('PRIMARY');

  useEffect(() => {
    setStage('PRIMARY');
  }, [item.id, item.jIcon]);

  const src =
    stage === 'PRIMARY'
      ? getMapleItemIconUrl(item)
      : stage === 'FALLBACK'
      ? getMapleIoFallbackIconUrl(item.id)
      : '';

  if (stage === 'FAILED' || !src) {
    const FallbackIcon =
      item.cat === 'HAIR'
        ? Scissors
        : item.cat === 'FACE'
        ? Smile
        : item.cat === 'SHOES'
        ? Footprints
        : item.cat === 'SKIN'
        ? User
        : Shirt;
    return (
      <div
        className={`${className} rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500`}
        title={item.name}
      >
        <FallbackIcon className="w-4 h-4" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={item.name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'PRIMARY' && item.jIcon) {
          setStage('FALLBACK');
        } else {
          setStage('FAILED');
        }
      }}
      className={`${className} object-contain [image-rendering:pixelated]`}
    />
  );
};
