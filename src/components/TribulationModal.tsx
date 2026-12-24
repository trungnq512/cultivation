import React, { useState } from 'react';
import { Zap, Shield, Sparkles, X } from 'lucide-react';
import { CultivatorState } from '../types/cultivation';
import { MAGICKA_REALMS, CORPORIA_REALMS } from '../utils/cultivationData';
import { sounds } from '../utils/audio';

interface TribulationModalProps {
  cultivator: CultivatorState;
  path: 'MAGICKA' | 'CORPORIA';
  onSuccess: (path: 'MAGICKA' | 'CORPORIA') => void;
  onCancel: () => void;
}

export const TribulationModal: React.FC<TribulationModalProps> = ({
  cultivator,
  path,
  onSuccess,
  onCancel
}) => {
  const [strikesLeft, setStrikesLeft] = useState(3);
  const [shieldPercent, setShieldPercent] = useState(100);
  const [status, setStatus] = useState<'ACTIVE' | 'SUCCESS' | 'FAILED'>('ACTIVE');
  const [log, setLog] = useState('Thiên kiếp tụ hội trên đỉnh Động Phủ! Chuẩn bị vận công chống đỡ 3 đạo Lôi Kiếp.');

  const realmState = path === 'MAGICKA' ? cultivator.magicka : cultivator.corporia;
  const realms = path === 'MAGICKA' ? MAGICKA_REALMS : CORPORIA_REALMS;
  const nextRealm = realms[Math.min(realms.length - 1, realmState.majorIndex + 1)];

  const handleEndureStrike = () => {
    if (status !== 'ACTIVE') return;
    sounds.playBreakthrough();

    const dmg = 20 + Math.floor(Math.random() * 18);
    const nextShield = Math.max(0, shieldPercent - dmg);
    const nextStrikes = strikesLeft - 1;
    setShieldPercent(nextShield);
    setStrikesLeft(nextStrikes);

    if (nextShield <= 0) {
      setStatus('FAILED');
      sounds.playError();
      setLog('Hộ thể linh quang tan vỡ! Đạo hữu tạm thời thu hồi tâm thần, tu luyện thêm rồi độ kiếp lại.');
      return;
    }

    if (nextStrikes <= 0) {
      setStatus('SUCCESS');
      sounds.playSuccess();
      setLog(`Vượt qua Lôi Kiếp thành công! Cảnh giới tiến nhập [${nextRealm.vietnameseName}]!`);
      return;
    }

    setLog(`Đạo lôi kiếp giáng xuống gây ${dmg}% áp lực lên hộ thuẫn. Còn lại ${nextStrikes} đạo!`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-amber-500/50 shadow-2xl p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-amber-200">
                Thiên Kiếp Đột Phá
              </h3>
              <p className="text-xs text-slate-400">
                {path === 'MAGICKA' ? 'Pháp Tu' : 'Thể Tu'} → {nextRealm.vietnameseName}
              </p>
            </div>
          </div>
          {status !== 'SUCCESS' && (
            <button
              type="button"
              onClick={onCancel}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-cyan-400" /> Hộ Thể Linh Quang
            </span>
            <span className="font-mono font-bold text-cyan-200">{shieldPercent}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-amber-400 transition-all duration-300"
              style={{ width: `${shieldPercent}%` }}
            />
          </div>
          <div className="text-xs text-amber-200/90 leading-relaxed">{log}</div>
          <div className="text-[11px] font-mono text-slate-400">
            Lôi kiếp còn lại: <span className="text-amber-300 font-bold">{strikesLeft}</span> / 3 đạo
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          {status === 'ACTIVE' && (
            <>
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-semibold cursor-pointer"
              >
                Tạm Hoãn
              </button>
              <button
                type="button"
                onClick={handleEndureStrike}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>Vận Công Độ Kiếp</span>
              </button>
            </>
          )}
          {status === 'SUCCESS' && (
            <button
              type="button"
              onClick={() => onSuccess(path)}
              className="w-full flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Bước Vào {nextRealm.vietnameseName}</span>
            </button>
          )}
          {status === 'FAILED' && (
            <button
              type="button"
              onClick={onCancel}
              className="w-full px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold cursor-pointer"
            >
              Rút Lui Tu Luyện Lại
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
