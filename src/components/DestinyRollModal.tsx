import React, { useState, useEffect } from 'react';
import { Sparkles, Dices, Check, X, Store } from 'lucide-react';
import { CharacterDestiny } from '../features/providence/types';
import { getDefaultDestiny, rollRandomDestiny } from '../features/providence/registry';
import { AppLanguage } from '../types/cultivation';
import { sounds } from '../utils/audio';

interface DestinyRollModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmDestiny: (destiny: CharacterDestiny) => void;
  initialDestiny?: CharacterDestiny;
  availableRolls?: number;
  rollsLeft?: number;
  onConsumeRoll?: () => boolean | void;
  onOpenShop?: () => void;
  onNotifyGoodRoll?: (message: string) => void;
  language?: AppLanguage;
}

const RARITY_BADGE: Record<string, string> = {
  IMMORTAL: 'bg-amber-500/20 border-amber-400 text-amber-200',
  HEAVEN: 'bg-purple-500/20 border-purple-400 text-purple-200',
  EARTH: 'bg-cyan-500/20 border-cyan-400 text-cyan-200',
  MORTAL: 'bg-slate-800 border-slate-700 text-slate-300',
  COMMON: 'bg-slate-800 border-slate-700 text-slate-300'
};

export const DestinyRollModal: React.FC<DestinyRollModalProps> = ({
  isOpen,
  onClose,
  onConfirmDestiny,
  initialDestiny,
  availableRolls,
  rollsLeft,
  onConsumeRoll,
  onOpenShop,
  onNotifyGoodRoll,
  language = 'vi'
}) => {
  const effectiveRolls = availableRolls ?? rollsLeft ?? 0;
  const [current, setCurrent] = useState<CharacterDestiny>(initialDestiny || getDefaultDestiny());

  useEffect(() => {
    if (isOpen && initialDestiny) {
      setCurrent(initialDestiny);
    }
  }, [isOpen, initialDestiny]);

  if (!isOpen) return null;

  const handleRoll = () => {
    if (effectiveRolls <= 0) {
      if (onOpenShop) {
        onClose();
        onOpenShop();
      }
      return;
    }

    if (onConsumeRoll) {
      const ok = onConsumeRoll();
      if (ok === false) return;
    }

    const rolled = rollRandomDestiny();
    setCurrent(rolled);
    sounds.playBreakthrough();

    if ((rolled.physiqueTier === 'IMMORTAL' || rolled.physiqueTier === 'HEAVEN') && onNotifyGoodRoll) {
      onNotifyGoodRoll(`Cơ duyên nghịch thiên! Quay trúng [${rolled.physiqueName}]!`);
    }
  };

  const rarityClass = RARITY_BADGE[current.physiqueTier] || RARITY_BADGE.MORTAL;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-purple-500/40 shadow-2xl p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-purple-200">
                {language === 'vi' ? 'Nghịch Thiên Cải Mệnh' : 'Destiny & Providence Roll'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? `Số lượt quay còn lại: ${effectiveRolls}`
                  : `Rolls remaining: ${effectiveRolls}`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Current Destiny Card */}
        <div className="p-4 rounded-2xl bg-slate-950/85 border border-slate-800 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-purple-300 font-semibold">
                {current.fatePattern.vietnameseName}
              </div>
              <h4 className="font-serif text-xl font-bold text-slate-100 mt-0.5">
                {current.physiqueName}
              </h4>
            </div>
            <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold uppercase ${rarityClass}`}>
              {current.physiqueTier}
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">{current.description}</p>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-800">
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800/80">
              <div className="text-[10px] text-slate-500">Linh Căn</div>
              <div className="font-semibold text-cyan-200">{current.spiritualRoot.vietnameseName}</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800/80">
              <div className="text-[10px] text-slate-500">Huyết Mạch</div>
              <div className="font-semibold text-amber-200">{current.bloodline.vietnameseName}</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800/80">
              <div className="text-[10px] text-slate-500">Đạo Cốt</div>
              <div className="font-semibold text-emerald-200">{current.daoBone.vietnameseName}</div>
            </div>
            <div className="p-2 rounded-lg bg-slate-900 border border-slate-800/80">
              <div className="text-[10px] text-slate-500">Linh Hồn</div>
              <div className="font-semibold text-purple-200">{current.soulAptitude.vietnameseName}</div>
            </div>
          </div>

          {/* Providence numbers */}
          <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-center pt-1">
            <div className="p-1.5 rounded bg-slate-900/70">
              <span className="text-slate-500 block text-[10px]">Khí Vận</span>
              <span className="text-amber-300 font-bold">{current.providence.fortune}</span>
            </div>
            <div className="p-1.5 rounded bg-slate-900/70">
              <span className="text-slate-500 block text-[10px]">Ngộ Tính</span>
              <span className="text-cyan-300 font-bold">{current.providence.comprehension}</span>
            </div>
            <div className="p-1.5 rounded bg-slate-900/70">
              <span className="text-slate-500 block text-[10px]">Ý Chí</span>
              <span className="text-emerald-300 font-bold">{current.providence.willpower}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {effectiveRolls <= 0 && onOpenShop ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenShop();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-semibold cursor-pointer"
            >
              <Store className="w-4 h-4" />
              <span>Nhận Thêm Lượt</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRoll}
              disabled={effectiveRolls <= 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
            >
              <Dices className="w-4 h-4" />
              <span>{language === 'vi' ? 'Quay Thiên Mệnh (-1)' : 'Roll Destiny (-1)'}</span>
            </button>
          )}

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-semibold cursor-pointer"
            >
              {language === 'vi' ? 'Đóng' : 'Close'}
            </button>
            <button
              type="button"
              onClick={() => {
                sounds.playSuccess();
                onConfirmDestiny(current);
                onClose();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{language === 'vi' ? 'Xác Nhận Mệnh Cách' : 'Confirm Destiny'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
