import React from 'react';
import { Lock, Store, Home, X } from 'lucide-react';
import { AppLanguage } from '../types/cultivation';

interface WorldAccessLimitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenShop: () => void;
  onGoToDongfu: () => void;
  language?: AppLanguage;
  attemptedLocationName?: string;
  dailyFreeRollsRemaining?: number;
  isDestinyLocked?: boolean;
}

export const WorldAccessLimitModal: React.FC<WorldAccessLimitModalProps> = ({
  isOpen,
  onClose,
  onOpenShop,
  onGoToDongfu,
  language = 'vi',
  attemptedLocationName = '',
  dailyFreeRollsRemaining = 0,
  isDestinyLocked = false
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-purple-500/40 shadow-2xl p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-purple-200">
                {language === 'vi' ? 'Cần Thiên Đạo Lệnh' : 'World Access Pass Required'}
              </h3>
              {attemptedLocationName && (
                <p className="text-[11px] text-slate-400">{attemptedLocationName}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          {isDestinyLocked
            ? language === 'vi'
              ? 'Khu vực thượng cổ này yêu cầu Thiên Đạo Lệnh. Đạo hữu có thể mở khóa miễn phí (bản thử nghiệm) tại Kỳ Trân Các hoặc quay về Động Phủ tu luyện.'
              : 'This sanctum requires a World Access Pass. You can unlock it for free (demo) in the Treasure Pavilion or return to your Dongfu.'
            : language === 'vi'
            ? `Khu vực thượng cổ này yêu cầu Thiên Đạo Lệnh. Đạo hữu có thể mở khóa miễn phí (bản thử nghiệm) tại Kỳ Trân Các hoặc quay về Động Phủ tu luyện. Lượt Thiên Mệnh hiện có: ${dailyFreeRollsRemaining}.`
            : `This sanctum requires a World Access Pass. You can unlock it using the free test pack in the Shop or return to your Dongfu. Available destiny rolls: ${dailyFreeRollsRemaining}.`}
        </p>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onGoToDongfu}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-cyan-200 cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>{language === 'vi' ? 'Về Động Phủ' : 'Go to Dongfu'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenShop}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
          >
            <Store className="w-3.5 h-3.5" />
            <span>{language === 'vi' ? 'Mở Kỳ Trân Các' : 'Open Shop'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
