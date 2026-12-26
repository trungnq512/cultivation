import React from 'react';
import { Store, Sparkles, CheckCircle2, X, Gift, FlaskConical } from 'lucide-react';
import { AppLanguage } from '../types/cultivation';
import { sounds } from '../utils/audio';
import {
  APTITUDE_PILL_DEFINITIONS,
  APTITUDE_PILL_MAX_BONUS,
  APTITUDE_PILL_MAX_PROGRESS,
  AptitudePillTierPercent,
  getAptitudePillBonusInfo
} from '../features/providence/aptitudeSystem';

interface PaymentShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessPurchase: (rollsAdded: number, unlockWorld: boolean) => void;
  onClaimAptitudePill?: (tierPercent: AptitudePillTierPercent, unlockWorld: boolean) => void;
  isDestinyLocked?: boolean;
  aptitudeProgressPercent?: number;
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
    titleDe: 'Kleines Schicksalspaket',
    descVi: 'Nhận ngay 5 lượt quay Thiên Mệnh (dùng thử miễn phí).',
    descEn: 'Claim 5 Destiny Rolls (free demo pack).',
    descDe: 'Erhalte 5 Schicksalswürfe (kostenlose Demo).',
    rolls: 5,
    unlockWorld: false
  },
  {
    id: 'pack_10_world',
    titleVi: 'Thiên Đạo Lệnh + 10 Lượt',
    titleEn: 'World Pass + 10 Rolls',
    titleDe: 'Weltpass + 10 Würfe',
    descVi: 'Mở khóa toàn bộ khu vực bản đồ thượng cổ và nhận 10 lượt quay Thiên Mệnh.',
    descEn: 'Unlock restricted sanctums and claim 10 Destiny Rolls.',
    descDe: 'Schalte alle Gebiete frei und erhalte 10 Schicksalswürfe.',
    rolls: 10,
    unlockWorld: true
  },
  {
    id: 'pack_50',
    titleVi: 'Lễ Bao Đại Cơ Duyên',
    titleEn: 'Grand Destiny Bundle',
    titleDe: 'Großes Schicksalspaket',
    descVi: 'Mở khóa thông hành bản đồ và nhận 50 lượt quay Thiên Mệnh.',
    descEn: 'Unlock world access and claim 50 Destiny Rolls.',
    descDe: 'Schalte den Weltzugang frei und erhalte 50 Schicksalswürfe.',
    rolls: 50,
    unlockWorld: true
  }
];

export const PaymentShopModal: React.FC<PaymentShopModalProps> = ({
  isOpen,
  onClose,
  onSuccessPurchase,
  onClaimAptitudePill,
  isDestinyLocked = false,
  aptitudeProgressPercent = 0,
  currentRolls,
  hasWorldAccess,
  language = 'vi'
}) => {
  if (!isOpen) return null;

  const msg = (vi: string, en: string, de: string) =>
    language === 'en' ? en : language === 'de' ? de : vi;
  const aptInfo = getAptitudePillBonusInfo(aptitudeProgressPercent);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-amber-500/40 shadow-2xl p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 shrink-0">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-amber-200">
                {isDestinyLocked
                  ? msg('Kỳ Trân Các · Đan Tư Chất', 'Treasure Pavilion · Aptitude Pills', 'Schatzhaus · Begabungspillen')
                  : msg('Kỳ Trân Các (Chế Độ Dùng Thử)', 'Treasure Pavilion (Demo Mode)', 'Schatzhaus (Demo)')}
              </h3>
              <p className="text-xs text-slate-400 tabular-nums">
                {isDestinyLocked
                  ? msg(
                      `Tư Chất cộng thêm: +${aptInfo.bonusPoints}/${APTITUDE_PILL_MAX_BONUS} (${aptInfo.progressPercent}/${APTITUDE_PILL_MAX_PROGRESS}%) · ${hasWorldAccess ? 'Đã mở Thiên Đạo Lệnh' : 'Chưa mở Thiên Đạo Lệnh'}`,
                      `Bonus Aptitude: +${aptInfo.bonusPoints}/${APTITUDE_PILL_MAX_BONUS} (${aptInfo.progressPercent}/${APTITUDE_PILL_MAX_PROGRESS}%) · ${hasWorldAccess ? 'World Pass Active' : 'Pass Locked'}`,
                      `Bonus-Begabung: +${aptInfo.bonusPoints}/${APTITUDE_PILL_MAX_BONUS} (${aptInfo.progressPercent}/${APTITUDE_PILL_MAX_PROGRESS}%) · ${hasWorldAccess ? 'Weltpass aktiv' : 'Pass gesperrt'}`
                    )
                  : msg(
                      `Hiện có ${currentRolls} lượt quay · ${hasWorldAccess ? 'Đã mở Thiên Đạo Lệnh' : 'Chưa mở Thiên Đạo Lệnh'}`,
                      `${currentRolls} rolls available · ${hasWorldAccess ? 'World Pass Active' : 'Pass Locked'}`,
                      `${currentRolls} Würfe verfügbar · ${hasWorldAccess ? 'Weltpass aktiv' : 'Pass gesperrt'}`
                    )}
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

        <div className="px-3.5 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-[11px] text-cyan-200 leading-relaxed">
          {isDestinyLocked
            ? msg(
                `Thiên Mệnh đã khóa: Kỳ Trân Các chuyển sang cung cấp 5 bậc Đan Tư Chất (+2% → +10%). Cứ đủ 100% tăng +1 điểm Tư Chất, tối đa +${APTITUDE_PILL_MAX_BONUS} điểm (500%).`,
                `Destiny is sealed: the Pavilion now stocks 5 tiers of Aptitude Pills (+2% to +10%). Every 100% grants +1 Aptitude, capped at +${APTITUDE_PILL_MAX_BONUS} (500%).`,
                `Schicksal ist besiegelt: 5 Stufen Begabungspillen (+2% bis +10%). Je 100% ergeben +1 Begabung, max. +${APTITUDE_PILL_MAX_BONUS} (500%).`
              )
            : msg(
                'Lưu ý: Bản thử nghiệm không tích hợp thanh toán thật. Đạo hữu có thể nhận các gói lượt quay miễn phí để trải nghiệm.',
                'Note: No real payments are processed here. Claim free demo packs to test Destiny Rolls and map access.',
                'Hinweis: Keine echten Zahlungen. Kostenlose Demo-Pakete für Schicksalswürfe und Kartenzugang.'
              )}
        </div>

        {isDestinyLocked ? (
          <div className="flex flex-col gap-2.5">
            {APTITUDE_PILL_DEFINITIONS.map((pill, idx) => {
              const name = language === 'en' ? pill.nameEn : language === 'de' ? pill.nameDe : pill.nameVi;
              const desc = language === 'en' ? pill.descEn : language === 'de' ? pill.descDe : pill.descVi;
              const unlockWorld = !hasWorldAccess && idx >= 3;
              return (
                <div
                  key={pill.id}
                  className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <FlaskConical className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="font-serif font-bold text-sm text-slate-100">{name}</span>
                      <span className="font-mono text-[11px] font-bold text-amber-300 tabular-nums">
                        +{pill.tierPercent}%
                      </span>
                      {unlockWorld && (
                        <span className="text-[10px] text-emerald-300">
                          {msg('+ Thiên Đạo Lệnh', '+ World Pass', '+ Weltpass')}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playSuccess();
                      onClaimAptitudePill?.(pill.tierPercent, unlockWorld);
                    }}
                    className="shrink-0 whitespace-nowrap flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    <Gift className="w-3.5 h-3.5" />
                    <span>{msg(`Nhận +${pill.tierPercent}%`, `Claim +${pill.tierPercent}%`, `Holen +${pill.tierPercent}%`)}</span>
                  </button>
                </div>
              );
            })}

            {!hasWorldAccess && (
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-3">
                <div className="text-xs text-slate-300">
                  {msg('Thiên Đạo Lệnh (mở khóa khu vực thượng cổ)', 'World Access Pass (unlock restricted sanctums)', 'Weltzugangspass')}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playSuccess();
                    onSuccessPurchase(0, true);
                  }}
                  className="shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-lg bg-purple-500/25 hover:bg-purple-500/35 border border-purple-400/50 text-purple-200 text-xs font-bold cursor-pointer"
                >
                  {msg('Mở Khóa', 'Unlock', 'Freischalten')}
                </button>
              </div>
            )}
          </div>
        ) : (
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
                      {msg(pack.titleVi, pack.titleEn, pack.titleDe)}
                    </span>
                    {pack.unlockWorld && hasWorldAccess && (
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-300">
                        <CheckCircle2 className="w-3 h-3" /> {msg('Đã mở', 'Active', 'Aktiv')}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {msg(pack.descVi, pack.descEn, pack.descDe)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playSuccess();
                    onSuccessPurchase(pack.rolls, pack.unlockWorld);
                    onClose();
                  }}
                  className="shrink-0 whitespace-nowrap flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                >
                  <Gift className="w-3.5 h-3.5" />
                  <span>{msg(`Nhận +${pack.rolls}`, `Claim +${pack.rolls}`, `Holen +${pack.rolls}`)}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
