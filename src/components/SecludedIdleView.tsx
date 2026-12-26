import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  Zap,
  Flame,
  Clock,
  Coins,
  BatteryCharging,
  LogOut,
  CheckCircle2,
  Home
} from 'lucide-react';
import { CultivatorState } from '../types/cultivation';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { hasActiveTechnique } from '../utils/cultivationData';
import { TEMPERING_ENVIRONMENTS } from '../features/sects/sectData';
import { resolveCurrentStamina, formatRecoveryCountdown } from '../features/bestiary/stamina';
import { UnifiedAvatarPreview } from './UnifiedAvatarPreview';
import sanctuaryBg from '../assets/images/secluded_idle_sanctuary_1798261248337.jpg';
import { sounds } from '../utils/audio';

export interface SecludedIdleSessionStats {
  startedAt: number;
  elapsedSec: number;
  qiExpGained: number;
  bodyExpGained: number;
  temperingPointsGained: number;
  stonesGained: number;
  staminaRecovered: number;
}

interface SecludedIdleViewProps {
  cultivator: CultivatorState;
  sessionStats: SecludedIdleSessionStats;
  onExitSeclusion: (destination: 'WORLD_MAP' | 'DONGFU') => void;
}

export const SecludedIdleView: React.FC<SecludedIdleViewProps> = ({
  cultivator,
  sessionStats,
  onExitSeclusion
}) => {
  const lang = cultivator.language || 'vi';
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const [summaryOpen, setSummaryOpen] = useState(false);

  const stats = useMemo(() => calculateCultivatorStats(cultivator), [cultivator]);
  const hasTech = hasActiveTechnique(cultivator.techniques);
  const activeEnv = TEMPERING_ENVIRONMENTS.find(e => e.id === cultivator.corporiaTraining?.activeEnvId) || null;
  const staminaInfo = resolveCurrentStamina(cultivator, Date.now());

  const boostedQiRate = hasTech ? Number((stats.qiRatePerSec * 1.5).toFixed(1)) : 0;
  const boostedBodyRate = activeEnv
    ? Number((activeEnv.bodyExpPerTick * 1.5).toFixed(1))
    : Number((Math.max(1.5, stats.qiRatePerSec * 0.35) * 1.5).toFixed(1));

  const formatDuration = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const phapCore = cultivator.cores?.cores?.PHAP_TU || cultivator.magicka;
  const theCore = cultivator.cores?.cores?.THE_TU || cultivator.corporia;
  const phapPct = Math.min(100, Math.round(((phapCore?.currentExp || 0) / Math.max(1, phapCore?.maxExp || 100)) * 100));
  const thePct = Math.min(100, Math.round(((theCore?.currentExp || 0) / Math.max(1, theCore?.maxExp || 100)) * 100));

  return (
    <div className="flex flex-col gap-5 w-full animate-in fade-in duration-300">
      {/* Immersive Secluded Sanctuary Stage */}
      <section className="relative rounded-2xl overflow-hidden border border-cyan-500/35 bg-gradient-to-b from-slate-900 via-[#0a1322] to-slate-950 shadow-2xl min-h-[440px] flex flex-col justify-between p-5 sm:p-7">
        <img
          src={sanctuaryBg}
          alt="Secluded Cultivation Sanctuary"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/45" />

        {/* Top Sanctuary Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-300">
              {msg('Chế Độ Bế Quan Tĩnh Tu', 'Secluded Idle Sanctuary', 'Abgeschiedener Ruhemodus')}
            </span>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-slate-100 mt-0.5">
              {cultivator.name} · {msg('Đang Nhập Định', 'In Deep Seclusion', 'In tiefer Meditation')}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-slate-950/85 border border-cyan-500/30 text-xs font-mono tabular-nums flex items-center gap-2 text-cyan-200">
              <Clock className="w-4 h-4 text-cyan-400" />
              <span>{formatDuration(sessionStats.elapsedSec)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                sounds.playMeditationGong();
                setSummaryOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer shadow-lg shadow-amber-950/40"
            >
              <LogOut className="w-4 h-4" />
              <span>{msg('Xuất Quan', 'Exit Seclusion', 'Beenden')}</span>
            </button>
          </div>
        </div>

        {/* Center Dais: Meditating Avatar & Boosted Aura Readout */}
        <div className="relative z-10 my-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex flex-col items-center justify-center gap-3">
            <div className="relative w-40 h-40 rounded-2xl bg-slate-950/85 border border-cyan-400/45 flex items-center justify-center overflow-hidden shadow-2xl">
              <UnifiedAvatarPreview
                appearance={cultivator.appearance}
                mode="PORTRAIT"
              />
            </div>
            <div className="text-center text-xs font-mono tabular-nums text-cyan-200">
              <span>+50% {msg('Tốc Độ Tu Vi', 'EXP Rate', 'EXP-Rate')}</span>
              <span className="text-slate-600 mx-2">·</span>
              <span>+2× {msg('Hồi Thể Lực', 'Stamina Pace', 'Ausdauer')}</span>
            </div>
          </div>

          {/* Right: Boosted Live Rates & Progress Bars */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs tabular-nums">
              <div className="p-3.5 rounded-xl bg-slate-950/85 border border-cyan-500/30">
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5 mb-1">
                  <Zap className="w-3.5 h-3.5 text-cyan-400" />
                  {msg('Pháp Tu (+50%)', 'Qi Gain (+50%)', 'Qi (+50%)')}
                </span>
                <span className="font-mono text-lg font-bold text-cyan-300">
                  +{boostedQiRate.toLocaleString()}/s
                </span>
                {!hasTech && (
                  <span className="block text-[10px] text-amber-300 mt-0.5">
                    {msg('Cần học Công Pháp', 'Learn a Technique first', 'Technik lernen')}
                  </span>
                )}
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/85 border border-amber-500/30">
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5 mb-1">
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                  {msg('Thể Tu (+50%)', 'Body Gain (+50%)', 'Körper (+50%)')}
                </span>
                <span className="font-mono text-lg font-bold text-amber-300">
                  +{boostedBodyRate.toLocaleString()}/s
                </span>
                <span className="block text-[10px] text-slate-400 mt-0.5 truncate">
                  {activeEnv
                    ? lang === 'vi'
                      ? activeEnv.vietnameseName
                      : activeEnv.name
                    : msg('Rèn Thân Tự Nhiên', 'Ambient Body Tempering', 'Stille Abhärtung')}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/85 border border-emerald-500/30">
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5 mb-1">
                  <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                  {msg('Thể Lực (2×)', 'Stamina (2×)', 'Ausdauer (2×)')}
                </span>
                <span className="font-mono text-lg font-bold text-emerald-300">
                  {staminaInfo.current} / {staminaInfo.max}
                </span>
                <span className="block text-[10px] text-slate-400 mt-0.5">
                  {staminaInfo.current < staminaInfo.max
                    ? formatRecoveryCountdown(staminaInfo.nextRecoveryMs)
                    : msg('Đã Hồi Đầy', 'Full Reserve', 'Voll')}
                </span>
              </div>
            </div>

            {/* Dual Core Live Bars */}
            <div className="p-4 rounded-xl bg-slate-950/85 border border-slate-800/90 flex flex-col gap-3 text-xs tabular-nums">
              <div>
                <div className="flex justify-between mb-1 font-mono">
                  <span className="text-cyan-300 font-semibold">{msg('Pháp Tu Tu Vi', 'Magicka Core EXP', 'Magicka-EXP')}</span>
                  <span className="text-slate-300">
                    {Math.floor(phapCore?.currentExp || 0).toLocaleString()} / {(phapCore?.maxExp || 100).toLocaleString()} ({phapPct}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-400 transition-all duration-300" style={{ width: `${phapPct}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1 font-mono">
                  <span className="text-amber-300 font-semibold">{msg('Thể Tu Tu Vi', 'Corporia Core EXP', 'Körper-EXP')}</span>
                  <span className="text-slate-300">
                    {Math.floor(theCore?.currentExp || 0).toLocaleString()} / {(theCore?.maxExp || 100).toLocaleString()} ({thePct}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-400 transition-all duration-300" style={{ width: `${thePct}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Accumulated Session Harvest Strip */}
        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80 text-xs tabular-nums">
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">{msg('Pháp Tu Đã Tụ', 'Qi EXP Harvested', 'Qi-EXP')}</span>
            <span className="font-mono font-bold text-cyan-300 text-sm">
              +{Math.floor(sessionStats.qiExpGained).toLocaleString()}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">{msg('Thể Tu Đã Rèn', 'Body EXP Harvested', 'Körper-EXP')}</span>
            <span className="font-mono font-bold text-amber-300 text-sm">
              +{Math.floor(sessionStats.bodyExpGained).toLocaleString()}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">{msg('Linh Thạch Tụ Đắc', 'Spirit Stones', 'Geiststeine')}</span>
            <span className="font-mono font-bold text-emerald-300 text-sm flex items-center gap-1">
              <Coins className="w-3.5 h-3.5" />
              +{Math.floor(sessionStats.stonesGained).toLocaleString()}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
            <span className="text-[10px] text-slate-400 block">{msg('Điểm Rèn & Thể Lực', 'Tempering / Stamina', 'Punkte / Ausd.')}</span>
            <span className="font-mono font-bold text-purple-300 text-sm">
              +{Math.floor(sessionStats.temperingPointsGained)} · +{sessionStats.staminaRecovered} Sta
            </span>
          </div>
        </div>
      </section>

      {/* Exit Seclusion Harvest Modal */}
      {summaryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="w-full max-w-md p-6 rounded-2xl bg-slate-900 border border-cyan-500/40 shadow-2xl flex flex-col gap-4 text-center animate-in fade-in zoom-in-95">
            <div className="w-12 h-12 rounded-full bg-cyan-500/15 border border-cyan-500/35 flex items-center justify-center mx-auto text-cyan-300">
              <Sparkles className="w-6 h-6" />
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-slate-100">
                {msg('Thu Hoạch Xuất Quan Bế Quan', 'Seclusion Harvest Summary', 'Ernte der Abgeschiedenheit')}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {msg(
                  `Tổng thời gian nhập định: ${formatDuration(sessionStats.elapsedSec)}. Toàn bộ linh khí và thể chất đã hòa nhập đan điền.`,
                  `Total seclusion duration: ${formatDuration(sessionStats.elapsedSec)}. All boosted Qi and tempering gains are secured.`,
                  `Gesamtdauer: ${formatDuration(sessionStats.elapsedSec)}. Alle Boni wurden gutgeschrieben.`
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs tabular-nums">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">{msg('Pháp Tu EXP', 'Qi EXP', 'Qi-EXP')}</span>
                <span className="font-mono font-bold text-cyan-300 text-sm">
                  +{Math.floor(sessionStats.qiExpGained).toLocaleString()}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">{msg('Thể Tu EXP', 'Body EXP', 'Körper-EXP')}</span>
                <span className="font-mono font-bold text-amber-300 text-sm">
                  +{Math.floor(sessionStats.bodyExpGained).toLocaleString()}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">{msg('Linh Thạch', 'Spirit Stones', 'Geiststeine')}</span>
                <span className="font-mono font-bold text-emerald-300 text-sm">
                  +{Math.floor(sessionStats.stonesGained).toLocaleString()}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">{msg('Thể Lực Hồi', 'Stamina Restored', 'Ausdauer')}</span>
                <span className="font-mono font-bold text-purple-300 text-sm">
                  +{sessionStats.staminaRecovered}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  sounds.playHarvest();
                  setSummaryOpen(false);
                  onExitSeclusion('DONGFU');
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>{msg('Về Động Phủ Đột Phá', 'Go to Cave Abode', 'Zur Höhlenresidenz')}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  sounds.playHarvest();
                  setSummaryOpen(false);
                  onExitSeclusion('WORLD_MAP');
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{msg('Về Bản Đồ', 'World Map', 'Zur Karte')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
