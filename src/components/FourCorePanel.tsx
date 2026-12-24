import React from 'react';
import { Crown, Lock, Sparkles, PauseCircle, PlayCircle, Zap } from 'lucide-react';
import { CultivatorState } from '../types/cultivation';
import { CoreType } from '../features/cores/types';
import { checkCoreActivationRequirements, getInitialCoresState } from '../features/cores/core-engine';

interface FourCorePanelProps {
  cultivator: CultivatorState;
  onActivateCore: (type: CoreType) => void;
  onSetPrimaryCore: (type: CoreType) => void;
  onToggleCoreDormant: (type: CoreType) => void;
  onUpdateInvestment: (type: CoreType, investmentPercent: number) => void;
  onOpenDestinyRoll?: () => void;
}

const COLOR_STYLES: Record<string, string> = {
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-200',
  rose: 'border-rose-500/40 bg-rose-500/10 text-rose-200',
  purple: 'border-purple-500/40 bg-purple-500/10 text-purple-200'
};

export const FourCorePanel: React.FC<FourCorePanelProps> = ({
  cultivator,
  onActivateCore,
  onSetPrimaryCore,
  onToggleCoreDormant,
  onUpdateInvestment,
  onOpenDestinyRoll
}) => {
  const coresState = cultivator.cores || getInitialCoresState('PHAP_TU');
  const coreList = Object.values(coresState.cores || {});

  return (
    <div className="flex flex-col gap-5">
      {/* Overview Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] text-slate-400">Hiệu suất tổng thể</div>
          <div className="font-mono text-lg font-bold text-cyan-300">
            {coresState.overallEfficiencyPercent}%
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] text-slate-400">Đồng bộ Tứ Đạo</div>
          <div className="font-mono text-lg font-bold text-emerald-300">
            {coresState.coreSynchronizationPercent}%
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
          <div className="text-[11px] text-slate-400">Áp lực đạo cơ</div>
          <div className="font-mono text-lg font-bold text-amber-300">
            {coresState.foundationPressurePercent}%
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-[11px] text-slate-400">Sức chứa đạo cơ</div>
            <div className="font-mono text-lg font-bold text-slate-100">
              {coresState.currentBurden} / {coresState.foundationCapacity}
            </div>
          </div>
          {onOpenDestinyRoll && (
            <button
              type="button"
              onClick={onOpenDestinyRoll}
              className="p-2 rounded-lg bg-purple-500/20 border border-purple-500/40 text-purple-200 hover:bg-purple-500/30 cursor-pointer"
              title="Quay Thiên Mệnh"
            >
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Synergies & Conflicts */}
      {(coresState.activeSynergies.length > 0 || coresState.activeConflicts.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {coresState.activeSynergies.map((syn, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 flex items-center gap-2">
              <Zap className="w-4 h-4 shrink-0" />
              <span>{syn}</span>
            </div>
          ))}
          {coresState.activeConflicts.map((conf, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 flex items-center gap-2">
              <PauseCircle className="w-4 h-4 shrink-0" />
              <span>{conf}</span>
            </div>
          ))}
        </div>
      )}

      {/* Four Core Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coreList.map(core => {
          const isPrimary = core.role === 'PRIMARY' || coresState.primaryCoreType === core.type;
          const isLocked = core.state === 'LOCKED';
          const isDormant = core.state === 'DORMANT';
          const req = checkCoreActivationRequirements(cultivator, core.type);
          const canUnlock =
            cultivator.spiritStones >= req.spiritStoneCost && cultivator.daoPoints >= req.daoPointCost;
          const accent = COLOR_STYLES[core.color] || COLOR_STYLES.cyan;

          return (
            <div
              key={core.type}
              className={`p-5 rounded-2xl border bg-slate-900/90 flex flex-col gap-3 ${
                isPrimary ? 'border-amber-400/60 shadow-lg shadow-amber-900/15' : 'border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-bold text-base text-slate-100">
                      {core.vietnameseName}
                    </h3>
                    {isPrimary && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 text-[10px] font-bold">
                        <Crown className="w-3 h-3" /> Chủ Tu
                      </span>
                    )}
                    {isDormant && (
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-semibold">
                        Ngủ Đông
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{core.description}</p>
                </div>
                <span className={`px-2 py-1 rounded-lg border text-[10px] font-mono font-bold shrink-0 ${accent}`}>
                  Tầng {Math.max(0, core.subLevel)}
                </span>
              </div>

              {isLocked ? (
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-400 font-mono">
                    Cần: {req.spiritStoneCost} Linh Thạch · {req.daoPointCost} Đạo Điểm
                  </div>
                  <button
                    type="button"
                    disabled={!canUnlock}
                    onClick={() => onActivateCore(core.type)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Khai Mở</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3 pt-3 border-t border-slate-800">
                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="text-slate-400">Phân bổ linh khí tu luyện</span>
                      <span className="font-mono font-bold text-slate-200">{core.investmentPercent}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={core.investmentPercent}
                      onChange={e => onUpdateInvestment(core.type, Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {!isPrimary && (
                      <button
                        type="button"
                        onClick={() => onSetPrimaryCore(core.type)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-semibold cursor-pointer"
                      >
                        <Crown className="w-3.5 h-3.5" />
                        <span>Đặt Làm Chủ Tu</span>
                      </button>
                    )}
                    {!isPrimary && (
                      <button
                        type="button"
                        onClick={() => onToggleCoreDormant(core.type)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                      >
                        {isDormant ? <PlayCircle className="w-3.5 h-3.5 text-emerald-400" /> : <PauseCircle className="w-3.5 h-3.5 text-amber-400" />}
                        <span>{isDormant ? 'Đánh Thức' : 'Phong Ấn Tạm'}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
