import React, { useEffect, useState } from 'react';
import { findBeastSpriteSheet } from '../features/bestiary/beastSprites';

export type BeastActorMode = 'IDLE' | 'ATTACK' | 'HIT';

interface BeastSpriteActorProps {
  monster: {
    id?: string;
    name?: string;
    vietnameseName?: string;
    icon: string;
    color: string;
    isBoss?: boolean;
    isElite?: boolean;
  };
  mode: BeastActorMode;
  size?: number;
}

export const BeastSpriteActor: React.FC<BeastSpriteActorProps> = ({
  monster,
  mode,
  size = 112
}) => {
  const sheet = findBeastSpriteSheet(monster);
  const [frame, setFrame] = useState(0);
  const [facingLeft, setFacingLeft] = useState(true);

  // Cycle idle frames smoothly and alternate left/right turn periodically
  useEffect(() => {
    const frameInterval = window.setInterval(() => {
      setFrame(f => (f + 1) % 4);
    }, mode === 'ATTACK' ? 110 : 240);

    return () => window.clearInterval(frameInterval);
  }, [mode]);

  useEffect(() => {
    if (mode !== 'IDLE') return;
    const turnInterval = window.setInterval(() => {
      setFacingLeft(prev => !prev);
    }, 3200);
    return () => window.clearInterval(turnInterval);
  }, [mode]);

  const animClass =
    mode === 'HIT'
      ? 'animate-battle-beast-hit'
      : mode === 'ATTACK'
      ? 'animate-battle-beast-lunge'
      : '';

  if (!sheet) {
    // Clean fallback for beasts without an uploaded sprite sheet yet
    return (
      <div
        className={`relative flex items-center justify-center select-none ${animClass}`}
        style={{ width: size, height: size }}
      >
        <div
          className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl border shadow-lg animate-battle-idle-bob ${
            monster.isBoss
              ? 'border-rose-400/70 shadow-rose-900/50'
              : monster.isElite
              ? 'border-amber-400/70 shadow-amber-900/40'
              : 'border-white/15'
          }`}
          style={{ backgroundColor: `${monster.color}28` }}
        >
          {monster.icon}
        </div>
      </div>
    );
  }

  const row =
    mode === 'ATTACK'
      ? sheet.rowsMap.attack
      : facingLeft
      ? sheet.rowsMap.turnLeft
      : sheet.rowsMap.idle;

  const col = frame % sheet.cols;
  const bgWidth = size * sheet.cols;
  const bgHeight = size * sheet.rows;
  const bgPosX = -col * size;
  const bgPosY = -row * size;

  return (
    <div
      className={`relative flex items-end justify-center select-none ${animClass}`}
      style={{ width: size, height: size }}
    >
      {/* Subtle aura ring for promoted Elite / Boss */}
      {(monster.isBoss || monster.isElite) && (
        <div
          className={`absolute inset-2 rounded-full pointer-events-none ${
            monster.isBoss
              ? 'bg-rose-500/20 shadow-[0_0_24px_rgba(244,63,94,0.45)]'
              : 'bg-amber-400/18 shadow-[0_0_18px_rgba(251,191,36,0.4)]'
          }`}
        />
      )}
      <div
        aria-label={monster.vietnameseName || monster.name || 'Beast'}
        className="pixelated relative z-10"
        style={{
          width: size,
          height: size,
          backgroundImage: `url(${sheet.sheetUrl})`,
          backgroundSize: `${bgWidth}px ${bgHeight}px`,
          backgroundPosition: `${bgPosX}px ${bgPosY}px`,
          backgroundRepeat: 'no-repeat'
        }}
      />
    </div>
  );
};
