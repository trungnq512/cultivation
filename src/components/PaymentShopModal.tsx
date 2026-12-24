import React from 'react';
import { Store, Sparkles, CheckCircle2, X, Gift } from 'lucide-react';
import { AppLanguage } from '../types/cultivation';
import { sounds } from '../utils/audio';

interface PaymentShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessPurchase: (rollsAdded: number, unlockWorld: boolean) => void;
  currentRolls: number;
  hasWorldAccess: boolean;
  language?: AppLanguage;
  userId?: string;
}

const DEMO_PACKS = [
  {
    id: 'pack_5',
    titleVi: 'Túi Cơ Duyên Nhỏ',
    titleEn: 'Starter Destiny Pack',
    descVi: 'Nhận ngay 5 lượt quay Thiên Mệnh (dùng thử miễn phí).',
    descEn: 'Claim 5 Destiny Rolls (free demo pack).',
    rolls: 5,
    unlockWorld: false
  },
  {
    id: 'pack_10_world',
    titleVi: 'Thiên Đạo Lệnh + 10 Lượt',
    titleEn: 'World Pass + 10 Rolls',
    descVi: 'Mở khóa toàn bộ khu vực bản đồ thượng cổ và nhận 10 lượt quay Thiên Mệnh.',
    descEn: 'Unlock restricted sanctums and claim 10 Destiny Rolls.',
    rolls: 10,
    unlockWorld: true
  },
  {
    id: 'pack_50',
    titleVi: 'Lễ Bao Đại Cơ Duyên',
    titleEn: 'Grand Destiny Bundle',
    descVi: 'Mở khóa thông hành bản đồ và nhận 50 lượt quay Thiên Mệnh.',
    descEn: 'Unlock world access and claim 50 Destiny Rolls.',
    rolls: 50,
    unlockWorld: true
  }
];

export const PaymentShopModal: React.FC<PaymentShopModalProps> = ({
  isOpen,
  onClose,
  onSuccessPurchase,
  currentRolls,
  hasWorldAccess,
  language = 'vi'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-amber-500/40 shadow-2xl p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-amber-200">
                {language === 'vi' ? 'Kỳ Trân Các (Chế Độ Dùng Thử)' : 'Treasure Pavilion (Demo Mode)'}
              </h3>
              <p className="text-xs text-slate-400">
                {language === 'vi'
                  ? `Hiện có ${currentRolls} lượt quay · ${hasWorldAccess ? 'Đã mở Thiên Đạo Lệnh' : 'Chưa mở Thiên Đạo Lệnh'}`
                  : `${currentRolls} rolls available · ${hasWorldAccess ? 'World Pass Active' : 'Pass Locked'}`}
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

        <div className="px-3.5 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-[11px] text-cyan-200">
          {language === 'vi'
            ? 'Lưu ý: Bản thử nghiệm không tích hợp thanh toán thật. Đạo hữu có thể nhận các gói lượt quay miễn phí để trải nghiệm.'
            : 'Note: No real payments are processed here. Claim free demo packs to test Destiny Rolls and map access.'}
        </div>

        <div className="flex flex-col gap-3">
          {DEMO_PACKS.map(pack => (
            <div
              key={pack.id}
              className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="font-serif font-bold text-sm text-slate-100">
                    {language === 'vi' ? pack.titleVi : pack.titleEn}
                  </span>
                  {pack.unlockWorld && hasWorldAccess && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300">
                      <CheckCircle2 className="w-3 h-3" /> Đã mở
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {language === 'vi' ? pack.descVi : pack.descEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  sounds.playSuccess();
                  onSuccessPurchase(pack.rolls, pack.unlockWorld);
                  onClose();
                }}
                className="shrink-0 flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                <Gift className="w-3.5 h-3.5" />
                <span>{language === 'vi' ? `Nhận +${pack.rolls}` : `Claim +${pack.rolls}`}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
