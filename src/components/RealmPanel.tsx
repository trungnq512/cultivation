import React, { useMemo, useState } from 'react';
import {
  Flame,
  Sparkles,
  Sword,
  Ghost,
  Wind,
  Shield,
  Zap,
  Compass,
  Droplets,
  Drumstick,
  Hammer,
  CheckCircle2,
  Lock,
  Unlock,
  Brain
} from 'lucide-react';
import { CultivatorState, InventoryItem } from '../types/cultivation';
import { CoreType } from '../features/cores/types';
import {
  MAGICKA_REALMS,
  CORPORIA_REALMS,
  SWORD_QI_REALMS,
  SOUL_REALMS,
  hasActiveTechnique,
  getStageFromSubLevel,
  getLocalizedItemName
} from '../utils/cultivationData';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { getCoreAwakeningStatus } from '../features/cores/core-engine';
import { PHYSIQUE_REGISTRY, isEvilPhysique } from '../features/physique/registry';
import {
  TEMPERING_ENVIRONMENTS
} from '../features/sects/sectData';
import {
  BIG_DIPPER_STARS,
  TOTAL_BIG_DIPPER_NODES,
  calculateTotalDipperBonuses,
  getActiveDipperStarIndex,
  getBigDipperMasteredStars,
  getBigDipperUnlockedCounts,
  getDipperNodeExpCost
} from '../features/corporia/bigDipperData';
import {
  detectEquippedWeaponKind,
  getWeaponCoreLabel
} from '../features/bestiary/outerRealmHierarchy';
import { ItemArtwork } from './ItemArtwork';

interface RealmPanelProps {
  cultivator: CultivatorState;
  onCirculateBreath: () => void;
  breathStreak?: number;
  breathEfficiencyLabel?: string;
  breathResetSecondsLeft?: number;
  breathExhausted?: boolean;
  onMinorBreakthrough: (core: CoreType) => void;
  onTriggerStageQuiz?: (core: CoreType) => void;
  onTriggerMajorTribulation: (core: CoreType, unarmedMode?: boolean) => void;
  onTriggerHeartDemonTrial: () => void;
  onGoToWorldMap: () => void;
  onStopTempering: () => void;
  onTakeMedicinalBath: () => void;
  onEatBeastMeat: (item: InventoryItem) => void;
  onUnlockDipperNode: (starIndex: number, countToUnlock?: number) => void;
  onBreakthroughDipperStar: (starIndex: number) => void;
  onFeedNatalSword: (source: 'ORE' | 'WEAPON' | 'DAILY', itemId?: string) => void;
  onComprehendSwordStele: () => void;
  onAbsorbSoulOrb: (item: InventoryItem) => void;
  onSelectActiveSpirit: (spiritId: string | null) => void;
  onUpgradeSoulBanner: () => void;
  onAwakenCore?: (core: CoreType) => void;
}

export const RealmPanel: React.FC<RealmPanelProps> = ({
  cultivator,
  onCirculateBreath,
  breathStreak = 0,
  breathEfficiencyLabel = '100%',
  breathResetSecondsLeft = 0,
  breathExhausted = false,
  onMinorBreakthrough,
  onTriggerStageQuiz,
  onTriggerMajorTribulation,
  onTriggerHeartDemonTrial,
  onGoToWorldMap,
  onStopTempering,
  onTakeMedicinalBath,
  onEatBeastMeat,
  onUnlockDipperNode,
  onBreakthroughDipperStar,
  onFeedNatalSword,
  onComprehendSwordStele,
  onAbsorbSoulOrb,
  onSelectActiveSpirit,
  onUpgradeSoulBanner,
  onAwakenCore
}) => {
  const lang = cultivator.language || 'vi';
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const [selectedCore, setSelectedCore] = useState<CoreType>('PHAP_TU');
  const [unarmedTribulation, setUnarmedTribulation] = useState(true);
  const [selectedDipperStar, setSelectedDipperStar] = useState<number>(() =>
    getActiveDipperStarIndex(cultivator.corporiaTraining)
  );

  const stats = useMemo(() => calculateCultivatorStats(cultivator), [cultivator]);
  const hasTech = hasActiveTechnique(cultivator.techniques);
  const phy = PHYSIQUE_REGISTRY[cultivator.specialPhysique?.id || 'physique_mortal_none'];
  const evilPhy = isEvilPhysique(phy);

  const cores = cultivator.cores?.cores;
  const corporiaTraining = cultivator.corporiaTraining;
  const swordState = cultivator.swordState;
  const soulState = cultivator.soulState;

  const coreTabs: {
    type: CoreType;
    label: string;
    realms: typeof MAGICKA_REALMS;
    accent: string;
    bar: string;
    icon: React.ReactNode;
  }[] = [
    {
      type: 'PHAP_TU',
      label: msg('Pháp Tu', 'Magicka', 'Magicka'),
      realms: MAGICKA_REALMS,
      accent: 'border-cyan-500/45 text-cyan-300',
      bar: 'bg-cyan-400',
      icon: <Zap className="w-4 h-4 text-cyan-400" />
    },
    {
      type: 'THE_TU',
      label: msg('Thể Tu', 'Corporia', 'Körper'),
      realms: CORPORIA_REALMS,
      accent: 'border-amber-500/45 text-amber-300',
      bar: 'bg-amber-400',
      icon: <Flame className="w-4 h-4 text-amber-400" />
    },
    {
      type: 'KHI_TU',
      label: getWeaponCoreLabel(detectEquippedWeaponKind(cultivator), lang),
      realms: SWORD_QI_REALMS,
      accent: 'border-rose-500/45 text-rose-300',
      bar: 'bg-rose-400',
      icon: <Sword className="w-4 h-4 text-rose-400" />
    },
    {
      type: 'HON_TU',
      label: msg('Hồn Tu', 'Soul', 'Seele'),
      realms: SOUL_REALMS,
      accent: 'border-purple-500/45 text-purple-300',
      bar: 'bg-purple-400',
      icon: <Ghost className="w-4 h-4 text-purple-400" />
    }
  ];

  const activeMeta = coreTabs.find(c => c.type === selectedCore) || coreTabs[0];
  const activeCoreObj = cores?.[selectedCore];
  const isCoreActive = activeCoreObj?.state === 'ACTIVE';
  const awakenStatus = useMemo(
    () => getCoreAwakeningStatus(cultivator, selectedCore),
    [cultivator, selectedCore]
  );
  const majorIdx = Math.max(0, activeCoreObj?.majorIndex ?? 0);
  const subLevel = Math.max(1, activeCoreObj?.subLevel ?? 1);
  const curExp = Math.floor(activeCoreObj?.currentExp || 0);
  const maxExp = Math.max(1, activeCoreObj?.maxExp || 1000);
  const expPct = Math.min(100, Math.floor((curExp / maxExp) * 100));
  const isReady = isCoreActive && curExp >= maxExp;
  const activeRealm = activeMeta.realms[Math.min(activeMeta.realms.length - 1, majorIdx)];

  const stageLabel = (st: 'EARLY' | 'MID' | 'LATE' | 'PEAK') => {
    if (lang === 'en') return st === 'EARLY' ? 'Early' : st === 'MID' ? 'Mid' : st === 'LATE' ? 'Late' : 'Peak';
    if (lang === 'de') return st === 'EARLY' ? 'Früh' : st === 'MID' ? 'Mitte' : st === 'LATE' ? 'Spät' : 'Gipfel';
    return st === 'EARLY' ? 'Sơ Kỳ' : st === 'MID' ? 'Trung Kỳ' : st === 'LATE' ? 'Hậu Kỳ' : 'Viên Mãn';
  };

  const inventory = Array.isArray(cultivator.inventory) ? cultivator.inventory : [];
  const meatItems = inventory.filter(i => i && i.category === 'MEAT' && i.count > 0);
  const medicinalItems = inventory.filter(
    i => i && (i.category === 'HERB' || i.category === 'MATERIAL') && i.count > 0
  );
  const oreItems = inventory.filter(i => i && i.category === 'ORE' && i.count > 0);
  const weaponBagItems = inventory.filter(
    i => i && i.category === 'EQUIPMENT' && i.equipSlot === 'WEAPON' && i.count > 0
  );
  const soulOrbItems = inventory.filter(i => i && i.category === 'SOUL_ORB' && i.count > 0);

  const activeTempEnv = TEMPERING_ENVIRONMENTS.find(e => e.id === corporiaTraining?.activeEnvId) || null;
  const bathRemainingSec = Math.max(
    0,
    Math.ceil(((corporiaTraining?.bathCooldownUntil || 0) - Date.now()) / 1000)
  );

  return (
    <div className="flex flex-col gap-5">
      {/* 4 Core Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {coreTabs.map(tab => {
          const core = cores?.[tab.type];
          const isActive = core?.state === 'ACTIVE';
          const maj = Math.max(0, core?.majorIndex ?? 0);
          const sub = Math.max(1, core?.subLevel ?? 1);
          const realm = tab.realms[Math.min(tab.realms.length - 1, maj)];
          const cExp = Math.floor(core?.currentExp || 0);
          const mExp = Math.max(1, core?.maxExp || 1000);
          const pct = Math.min(100, Math.floor((cExp / mExp) * 100));
          const ready = isActive && cExp >= mExp;
          const isSelected = selectedCore === tab.type;

          return (
            <button
              key={tab.type}
              type="button"
              onClick={() => setSelectedCore(tab.type)}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? `bg-slate-900 ${tab.accent} shadow-lg`
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              } ${!isActive ? 'opacity-85' : ''}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {tab.icon}
                  <span className="text-xs font-bold text-slate-100">{tab.label}</span>
                </div>
                {!isActive ? (
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                    <Lock className="w-3 h-3 text-slate-500" />
                    {msg('Chưa Mở', 'Locked', 'Gesperrt')}
                  </span>
                ) : ready ? (
                  <span className="text-[11px] font-mono font-semibold text-emerald-300">
                    {msg('Đủ Tu Vi', 'Ready', 'Bereit')}
                  </span>
                ) : (
                  <span className="text-[11px] font-mono text-cyan-300/80">
                    {msg('Đã Mở', 'Active', 'Aktiv')}
                  </span>
                )}
              </div>

              <div>
                <div className="font-serif font-bold text-sm text-slate-100">
                  {lang === 'en' ? realm.name : lang === 'de' ? realm.germanName : realm.vietnameseName}
                </div>
                <div className="text-[11px] text-slate-400">
                  {stageLabel(getStageFromSubLevel(sub))} · {msg('Tầng', 'Lv.', 'St.')} {sub}/10
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-mono text-slate-400 tabular-nums mb-1">
                  <span>{cExp.toLocaleString()} / {mExp.toLocaleString()}</span>
                  <span>{pct}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className={`h-full ${isActive ? tab.bar : 'bg-slate-500'}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Core Header & Breakthrough Control */}
      <div className="p-5 rounded-2xl bg-slate-900/85 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            {activeMeta.icon}
            <h3 className="font-serif text-lg font-bold text-slate-100">
              {activeMeta.label} —{' '}
              {lang === 'en' ? activeRealm.name : lang === 'de' ? activeRealm.germanName : activeRealm.vietnameseName}
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              ({stageLabel(getStageFromSubLevel(subLevel))} · {subLevel}/10)
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">{activeRealm.description}</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {selectedCore === 'THE_TU' && subLevel === 10 && (
            <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-amber-500/35 text-xs text-amber-200 cursor-pointer">
              <input
                type="checkbox"
                checked={unarmedTribulation}
                onChange={e => setUnarmedTribulation(e.target.checked)}
                className="accent-amber-400"
              />
              <span>{msg('Độ Kiếp Tay Không (+50% Chỉ Số)', 'Unarmed Lightning (+50% Stats)', 'Unbewaffnet (+50%)')}</span>
            </label>
          )}

          {isReady ? (
            <button
              type="button"
              onClick={() => {
                if ([3, 6, 9].includes(subLevel) && onTriggerStageQuiz) {
                  onTriggerStageQuiz(selectedCore);
                } else if (subLevel < 10) {
                  onMinorBreakthrough(selectedCore);
                } else if (selectedCore === 'HON_TU') {
                  onTriggerHeartDemonTrial();
                } else if (selectedCore === 'THE_TU') {
                  onTriggerMajorTribulation('THE_TU', unarmedTribulation);
                } else {
                  onTriggerMajorTribulation(selectedCore, false);
                }
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-bold shadow-lg cursor-pointer"
            >
              {[3, 6, 9].includes(subLevel) && onTriggerStageQuiz
                ? msg('Khảo Hạch Tiểu Cảnh Giới (1–10 Câu)', 'Stage Breakthrough Quiz (1–10 Qs)', 'Stufenprüfung (1–10 Fragen)')
                : subLevel < 10
                ? msg('Tiểu Đột Phá', 'Minor Breakthrough', 'Durchbruch')
                : selectedCore === 'HON_TU'
                ? msg('Vào Tâm Ma Kiếp', 'Enter Heart Demon Trial', 'Herzdämon-Prüfung')
                : msg('Vượt Thiên Kiếp', 'Heavenly Tribulation', 'Tribulation')}
              {curExp > maxExp && (
                <span className="ml-1.5 font-mono text-[10px] opacity-85 tabular-nums">
                  (+{(curExp - maxExp).toLocaleString()} EXP)
                </span>
              )}
            </button>
          ) : (
            <div className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-400 tabular-nums">
              {curExp.toLocaleString()} / {maxExp.toLocaleString()} EXP
            </div>
          )}
        </div>
      </div>

      {/* Awakening Gate Panel when selected Core is LOCKED */}
      {!isCoreActive && (
        <div
          className={`p-5 rounded-2xl border flex flex-col gap-3.5 ${
            awakenStatus.destinyBlocked
              ? 'bg-rose-950/20 border-rose-500/35'
              : 'bg-slate-900/90 border-amber-500/35'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-amber-200">
                <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  {msg(`Điều Kiện Thức Tỉnh ${activeMeta.label}`, `Awake ${activeMeta.label} Core`, `${activeMeta.label}-Kern erwecken`)}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {lang === 'en'
                  ? awakenStatus.passiveHintEn
                  : lang === 'de'
                  ? awakenStatus.passiveHintDe
                  : awakenStatus.passiveHintVi}
              </p>
            </div>

            <button
              type="button"
              disabled={!awakenStatus.canAwaken}
              onClick={() => onAwakenCore?.(selectedCore)}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-xs font-bold whitespace-nowrap cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>{msg(`Thức Tỉnh ${activeMeta.label}`, `Awaken ${activeMeta.label}`, `Erwecken`)}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            {awakenStatus.requirements.map(req => (
              <div
                key={req.id}
                className={`flex items-center justify-between px-3 py-2 rounded-xl border ${
                  req.met
                    ? 'bg-emerald-950/30 border-emerald-500/35 text-emerald-200'
                    : 'bg-slate-950/80 border-slate-800 text-slate-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${req.met ? 'text-emerald-400' : 'text-slate-600'}`} />
                  <span>{lang === 'en' ? req.labelEn : lang === 'de' ? req.labelDe : req.labelVi}</span>
                </span>
                {req.progressText && (
                  <span className="font-mono tabular-nums font-semibold ml-2 shrink-0">{req.progressText}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* CORE 1: MAGICKA (Qi Rate + Breath Circulation ONLY)          */}
      {/* ============================================================ */}
      {selectedCore === 'PHAP_TU' && (
        <div className="p-5 rounded-2xl bg-slate-900/75 border border-cyan-500/30 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="font-serif font-bold text-sm text-cyan-200 flex items-center gap-2">
                <Wind className="w-4 h-4 text-cyan-400" />
                <span>{msg('Hấp Thu Linh Khí Thiên Địa (Riêng Pháp Tu)', 'Ambient Qi Cultivation (Magicka Only)', 'Qi-Kultivierung (Nur Magicka)')}</span>
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                {!isCoreActive
                  ? msg(
                      'Thổ nạp sơ khởi để tích tụ linh cơ, sau đó thức tỉnh Pháp Tu để mở khóa tốc độ tụ khí tự nhiên.',
                      'Circulate your initial breath to spark Qi sensing, then awaken Magicka Core for ambient Qi cultivation.',
                      'Zirkuliere ersten Atem und erwecke den Magicka-Kern.'
                    )
                  : msg(
                      'Tốc độ tụ linh khí chỉ bồi dưỡng Pháp Tu. Cần lĩnh ngộ ít nhất 1 Công Pháp để vận hành chu thiên.',
                      'Passive Qi rate and Breath Circulation advance Magicka Core exclusively and require at least 1 Technique.',
                      'Passive Qi-Rate füttert ausschließlich den Magicka-Kern (mind. 1 Technik nötig).'
                    )}
              </p>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <button
                type="button"
                disabled={!hasTech && isCoreActive}
                onClick={onCirculateBreath}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                  !hasTech && isCoreActive
                    ? 'bg-slate-950 text-slate-500 border border-slate-800 cursor-not-allowed'
                    : breathExhausted
                    ? 'bg-slate-900 hover:bg-slate-800 text-rose-300 border border-rose-500/40 cursor-pointer'
                    : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-400/50 cursor-pointer'
                }`}
              >
                <Wind className="w-4 h-4" />
                <span>
                  {!isCoreActive
                    ? msg('Thổ Nạp Khai Linh', 'Initial Qi Breath', 'Erster Qi-Atem')
                    : hasTech
                    ? breathExhausted
                      ? msg('Kinh Mạch Quá Tải (0%)', 'Meridians Exhausted (0%)', 'Meridiane Erschöpft (0%)')
                      : msg('Vận Khí Chu Thiên', 'Circulate Breath', 'Atem zirkulieren')
                    : msg('Chưa Có Công Pháp', '0 Techniques', 'Keine Technik')}
                </span>
              </button>
              {breathStreak > 0 && (
                <div className="text-[11px] font-mono tabular-nums text-slate-400 flex items-center gap-1.5 whitespace-nowrap">
                  <span>{breathStreak.toLocaleString()} {msg('lượt', 'clicks', 'Klicks')}</span>
                  <span aria-hidden="true">·</span>
                  <span className={breathExhausted ? 'text-rose-300 font-semibold' : breathEfficiencyLabel === '100%' ? 'text-emerald-300' : 'text-amber-300'}>
                    {msg('Hiệu quả', 'Eff.', 'Eff.')} {breathEfficiencyLabel}
                  </span>
                  {breathResetSecondsLeft > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {msg(
                          `Nghỉ ${breathResetSecondsLeft}s để hồi 100%`,
                          `Rest ${breathResetSecondsLeft}s to reset`,
                          `${breathResetSecondsLeft}s Pause für Reset`
                        )}
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs tabular-nums">
            <div className="p-3 rounded-xl bg-slate-950/75 border border-slate-800">
              <span className="text-slate-400 block">{msg('Tốc Độ Tụ Khí', 'Magicka Qi Rate', 'Qi-Rate')}</span>
              <span className="font-mono text-base font-bold text-emerald-300">
                +{hasTech ? stats.qiRatePerSec.toFixed(1) : '0.0'} /s
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/75 border border-slate-800">
              <span className="text-slate-400 block">{msg('Chân Nguyên Hiện Tại', 'Qi Energy Pool', 'Qi-Vorrat')}</span>
              <span className="font-mono text-base font-bold text-cyan-300">
                {stats.qi} / {stats.maxQi}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/75 border border-slate-800">
              <span className="text-slate-400 block">{msg('Đặc Tính Thể Chất', 'Physique Qi Trait', 'Körper-Effekt')}</span>
              <span className={`font-mono text-sm font-bold ${evilPhy ? 'text-rose-300' : 'text-slate-200'}`}>
                {evilPhy
                  ? msg('Tà Thể: +30% Tụ Khí · +40% Tiêu Hao', 'Evil: +30% Qi Rate · +40% Cost', 'Böse: +30% Rate · +40% Kosten')
                  : msg('Cân Bằng Chuẩn (x1.0)', 'Balanced Flow (x1.0)', 'Ausgeglichen (x1.0)')}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* CORE 2: CORPORIA (5 Body Tempering Mechanisms)               */}
      {/* ============================================================ */}
      {selectedCore === 'THE_TU' && (
        <div className="flex flex-col gap-4">
          {/* 1. Environmental Tempering & Break-and-Rebuild */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-900/75 border border-amber-500/30 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="font-serif font-bold text-sm text-amber-200 flex items-center gap-2">
                    <Compass className="w-4 h-4 text-amber-400" />
                    <span>{msg('1. Tôi Luyện Môi Trường Khắc Nghiệt (50 Vùng)', '1. Environmental Tempering (50 Zones)', '1. Umwelt-Abhärtung (50 Zonen)')}</span>
                  </h4>
                  <span className="text-[11px] font-mono text-amber-300">
                    {msg('Điểm Rèn Thể', 'Tempering Pts', 'Punkte')}: {corporiaTraining?.temperingPoints || 0}
                  </span>
                </div>
                {activeTempEnv ? (
                  <div className="p-3 rounded-xl bg-amber-950/25 border border-amber-500/35 text-xs flex flex-col gap-1">
                    <div className="font-semibold text-amber-200">
                      {lang === 'en' ? activeTempEnv.name : lang === 'de' ? activeTempEnv.germanName : activeTempEnv.vietnameseName}
                    </div>
                    <div className="text-[11px] text-slate-300 tabular-nums">
                      +{activeTempEnv.bodyExpPerTick} Body EXP/s · +{activeTempEnv.temperingPointsPerTick} {msg('Điểm Rèn/s', 'Pts/s', 'Pkt/s')} · {activeTempEnv.hazardType}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">
                    {msg(
                      'Chọn trực tiếp trong 50 vùng khắc nghiệt trên Bản Đồ Thế Giới (bao gồm cấm địa Chính/Ma Tông theo cấp Đệ Tử).',
                      'Select any of 50 extreme zones directly on the World Map (including Disciple-ranked Sect grounds).',
                      'Wähle eine von 50 Extremzonen direkt auf der Weltkarte.'
                    )}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-[10px] font-mono tabular-nums">
                {(['lava', 'ice', 'gravity', 'thunder', 'poison', 'void'] as const).map(k => (
                  <div key={k} className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-center">
                    <span className="text-slate-500 uppercase block">{k}</span>
                    <span className="text-amber-300 font-bold">{corporiaTraining?.resistances?.[k] || 0}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
                <span className="text-[11px] text-slate-400 tabular-nums">
                  {msg('Phá Nhi Hậu Lập (<20% HP)', 'Near-Death Survivals', 'Nahtod-Siege')}: {corporiaTraining?.nearDeathSurvivedCount || 0} · {msg('Lôi Kiếp Tay Không', 'Unarmed Clears', 'Unbewaffnet')}: {corporiaTraining?.unarmedLightningClears || 0}
                </span>
                <div className="flex items-center gap-2">
                  {activeTempEnv && (
                    <button
                      type="button"
                      onClick={onStopTempering}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-semibold cursor-pointer"
                    >
                      {msg('Ngưng Rèn', 'Leave Zone', 'Verlassen')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onGoToWorldMap}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold cursor-pointer"
                  >
                    {msg('Chọn Vùng Trên Bản Đồ →', 'Pick Zone on Map →', 'Auf Karte wählen →')}
                  </button>
                </div>
              </div>
            </div>

            {/* 2. Medicinal Baths & Beast Meat */}
            <div className="p-5 rounded-2xl bg-slate-900/75 border border-emerald-500/30 flex flex-col justify-between gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif font-bold text-sm text-emerald-200 flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-emerald-400" />
                  <span>{msg('2. Dược Dục & Ẩm Thực Yêu Thú', '2. Medicinal Bath & Beast Meat', '2. Heilbäder & Bestienfleisch')}</span>
                </h4>
                {medicinalItems.length > 0 ? (
                  <button
                    type="button"
                    disabled={bathRemainingSec > 0}
                    onClick={onTakeMedicinalBath}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      bathRemainingSec > 0
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        : 'bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 cursor-pointer'
                    }`}
                  >
                    {bathRemainingSec > 0
                      ? `${msg('Hồi Dược Đỉnh', 'Cooldown', 'Abklingzeit')} ${bathRemainingSec}s`
                      : msg(
                          `Ngâm Dược Đỉnh (120 Đá · 1 ${getLocalizedItemName(medicinalItems[0], lang)})`,
                          `Soak Cauldron (120 Stones · 1 ${getLocalizedItemName(medicinalItems[0], lang)})`,
                          `Heilbad (120 Steine · 1 ${getLocalizedItemName(medicinalItems[0], lang)})`
                        )}
                  </button>
                ) : (
                  <span className="text-[11px] text-slate-500">
                    {msg('Cần linh thảo/dược liệu để ngâm Dược Đỉnh', 'Requires herbs/materials to soak', 'Benötigt Kräuter/Materialien')}
                  </span>
                )}
              </div>

              {(corporiaTraining?.passiveTraits?.length || 0) > 0 && (
                <div className="text-[11px] text-emerald-300">
                  {msg('Nội Tại Nhục Thân', 'Body Traits', 'Körpereigenschaften')}: {corporiaTraining?.passiveTraits?.join(' · ')}
                </div>
              )}

              <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                {meatItems.length === 0 ? (
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-dashed border-slate-800 text-xs text-slate-500 text-center">
                    {msg('Chưa có thịt yêu thú trong túi. Hãy săn yêu thú tại Ngoại Vực hoặc mua ở Phường Thị.', 'No beast meat in bag. Hunt in the Outer Realm or visit Sect Market.', 'Kein Bestienfleisch im Beutel.')}
                  </div>
                ) : (
                  meatItems.map(item => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ItemArtwork category="MEAT" quality={item.quality} size="xs" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-100 truncate">
                            {getLocalizedItemName(item, lang)} (x{item.count})
                          </div>
                          <div className="text-[10px] text-amber-300 font-mono">
                            +{item.effect?.expCorporia || 200} Body EXP
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onEatBeastMeat(item)}
                        className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-semibold shrink-0 cursor-pointer flex items-center gap-1"
                      >
                        <Drumstick className="w-3 h-3" />
                        <span>{msg('Thưởng Thức', 'Consume', 'Essen')}</span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* 3. Seven Stars of the Big Dipper Formation */}
          {(() => {
            const counts = getBigDipperUnlockedCounts(corporiaTraining);
            const masteredList = getBigDipperMasteredStars(corporiaTraining);
            const masteredSet = new Set(masteredList);
            const dipperTotals = calculateTotalDipperBonuses(corporiaTraining);
            const bodyMajor = Math.max(0, cores?.THE_TU?.majorIndex ?? cultivator.corporia?.majorIndex ?? 0);
            const bodyExp = Math.floor(cores?.THE_TU?.currentExp ?? cultivator.corporia?.currentExp ?? 0);
            const star = BIG_DIPPER_STARS[Math.max(0, Math.min(BIG_DIPPER_STARS.length - 1, selectedDipperStar))];
            const unlockedInStar = counts[star.index] || 0;
            const isStarMastered = masteredSet.has(star.index);
            const prevStarMastered = star.index === 0 || masteredSet.has(star.index - 1);
            const reqRealm = CORPORIA_REALMS[Math.min(CORPORIA_REALMS.length - 1, star.minRealmMajor)];
            const reqRealmName = lang === 'en' ? reqRealm.name : lang === 'de' ? reqRealm.germanName : reqRealm.vietnameseName;
            const realmMet = bodyMajor >= star.minRealmMajor;
            const starAllNodesOpen = unlockedInStar >= star.nodeCount;
            const nextNodeCost = starAllNodesOpen ? 0 : getDipperNodeExpCost(star.index, unlockedInStar);
            const canUnlockOne = prevStarMastered && realmMet && !starAllNodesOpen && bodyExp >= nextNodeCost;
            const canBreakthroughStar = prevStarMastered && realmMet && starAllNodesOpen && !isStarMastered && bodyExp >= star.breakthroughExpCost;
            const starPct = Math.round((unlockedInStar / star.nodeCount) * 100);
            const nextStar = BIG_DIPPER_STARS[star.index + 1];

            // Compute max affordable nodes inside this star
            let affordableCount = 0;
            let runningCost = 0;
            if (prevStarMastered && realmMet && !starAllNodesOpen) {
              for (let i = unlockedInStar; i < star.nodeCount; i++) {
                const c = getDipperNodeExpCost(star.index, i);
                if (runningCost + c > bodyExp) break;
                runningCost += c;
                affordableCount += 1;
              }
            }

            const starName = (s: typeof star) =>
              lang === 'en' ? s.nameEn : lang === 'de' ? s.nameDe : s.nameVi;

            return (
              <div className="p-5 rounded-2xl bg-slate-900/75 border border-slate-800 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-serif font-bold text-sm text-amber-200">
                      {msg(
                        '3. Thất Tinh Bắc Đẩu Trận (Đả Thông Kinh Mạch)',
                        '3. Seven Stars of the Big Dipper Formation',
                        '3. Sieben-Sterne-Formation (Großer Wagen)'
                      )}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {msg(
                        'Dùng Thể Tu EXP & cảnh giới Thể Tu để khai thông kinh mạch từng tinh tú (4 → 8 → 16 → 32 → 64 → 128 → 256). Không tiêu hao Đạo Điểm.',
                        'Consume Body EXP and meet Realm requirements to unlock meridian nodes across all 7 stars (4 → 8 → 16 → 32 → 64 → 128 → 256). Zero Dao Points required.',
                        'Verbrauche Körper-EXP und erreiche das Reich für alle 7 Sterne (4 → 8 → 16 → 32 → 64 → 128 → 256 Knoten). Keine Dao-Punkte.'
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                    <span className="text-amber-300">
                      {dipperTotals.totalNodesUnlocked}/{TOTAL_BIG_DIPPER_NODES} {msg('Kinh Mạch', 'Nodes', 'Knoten')}
                    </span>
                    <span className="text-slate-600">·</span>
                    <span className="text-emerald-300">
                      {dipperTotals.starsMastered}/7 {msg('Tinh Tú', 'Stars', 'Sterne')}
                    </span>
                  </div>
                </div>

                {/* Interactive Big Dipper SVG Constellation */}
                <div className="rounded-xl bg-gradient-to-b from-slate-950 via-[#0a1020] to-slate-950 border border-slate-800/90 p-3 relative overflow-hidden">
                  <svg viewBox="0 0 100 54" className="w-full h-36 sm:h-44 select-none">
                    {/* Subtle constellation lines matching the Big Dipper ladle */}
                    {BIG_DIPPER_STARS.slice(0, -1).map((s, idx) => {
                      const next = BIG_DIPPER_STARS[idx + 1];
                      const activeLine = masteredSet.has(idx);
                      return (
                        <line
                          key={`line-${s.code}`}
                          x1={s.svgX}
                          y1={s.svgY}
                          x2={next.svgX}
                          y2={next.svgY}
                          stroke={activeLine ? '#34d399' : '#334155'}
                          strokeWidth={activeLine ? 0.65 : 0.45}
                          strokeDasharray={activeLine ? undefined : '1.4 1.2'}
                        />
                      );
                    })}
                    {/* Closing bowl line Megrez -> Dubhe */}
                    <line
                      x1={BIG_DIPPER_STARS[3].svgX}
                      y1={BIG_DIPPER_STARS[3].svgY}
                      x2={BIG_DIPPER_STARS[0].svgX}
                      y2={BIG_DIPPER_STARS[0].svgY}
                      stroke={masteredSet.has(3) ? '#34d399' : '#1e293b'}
                      strokeWidth={0.4}
                      strokeDasharray="1.2 1.4"
                    />

                    {/* 7 Star Nodes */}
                    {BIG_DIPPER_STARS.map(s => {
                      const isSel = s.index === star.index;
                      const isMast = masteredSet.has(s.index);
                      const prevOk = s.index === 0 || masteredSet.has(s.index - 1);
                      const rMet = bodyMajor >= s.minRealmMajor;
                      const unlockedHere = counts[s.index] || 0;
                      const fill = isMast
                        ? '#34d399'
                        : prevOk && rMet
                        ? '#fbbf24'
                        : '#475569';
                      return (
                        <g
                          key={s.code}
                          onClick={() => setSelectedDipperStar(s.index)}
                          className="cursor-pointer"
                        >
                          {isSel && (
                            <circle
                              cx={s.svgX}
                              cy={s.svgY}
                              r={4.8}
                              fill="none"
                              stroke="#fbbf24"
                              strokeWidth={0.6}
                              opacity={0.9}
                            />
                          )}
                          <circle
                            cx={s.svgX}
                            cy={s.svgY}
                            r={isMast ? 2.6 : isSel ? 2.5 : 2.0}
                            fill={fill}
                          />
                          <text
                            x={s.svgX}
                            y={s.svgY + (s.index === 1 || s.index === 2 ? 6.6 : -4.4)}
                            textAnchor="middle"
                            fontSize="2.7"
                            fill={isSel ? '#fde68a' : isMast ? '#a7f3d0' : '#94a3b8'}
                            fontFamily="Plus Jakarta Sans, sans-serif"
                            fontWeight={isSel ? '700' : '500'}
                          >
                            {starName(s)}
                          </text>
                          <text
                            x={s.svgX}
                            y={s.svgY + (s.index === 1 || s.index === 2 ? 9.5 : -1.5)}
                            textAnchor="middle"
                            fontSize="2.1"
                            fill="#64748b"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {unlockedHere}/{s.nodeCount}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Selected Star Detail Deck */}
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                        <span>{msg(`Sao ${star.index + 1}/7`, `Star ${star.index + 1}/7`, `Stern ${star.index + 1}/7`)}</span>
                        <span>·</span>
                        <span>{star.astronomyLabel}</span>
                        {isStarMastered && (
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {msg('Đã Đột Phá', 'Mastered', 'Gemeistert')}
                          </span>
                        )}
                      </div>
                      <h5 className="font-serif font-bold text-base text-amber-200 mt-0.5">
                        {starName(star)} · {star.nodeCount} {msg('Kinh Mạch', 'Meridian Nodes', 'Meridian-Knoten')}
                      </h5>
                    </div>

                    <div className="text-right text-[11px] font-mono tabular-nums">
                      <div className={realmMet ? 'text-emerald-300' : 'text-rose-300'}>
                        {msg('Yêu cầu', 'Req.', 'Bedingung')}: {reqRealmName}
                      </div>
                      <div className="text-slate-400">
                        {msg('Thể Tu EXP hiện có', 'Body EXP', 'Körper-EXP')}:{' '}
                        <span className="text-amber-300 font-bold">{bodyExp.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-400">
                      <span>{msg('Tiến độ khai thông', 'Meridian Progress', 'Fortschritt')}</span>
                      <span className="text-amber-200 font-bold">
                        {unlockedInStar} / {star.nodeCount} ({starPct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isStarMastered
                            ? 'bg-emerald-400'
                            : 'bg-gradient-to-r from-amber-500 to-yellow-300'
                        }`}
                        style={{ width: `${starPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Node Cluster Matrix (compact dot grid scaling smoothly from 4 up to 256 nodes) */}
                  <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800/80">
                    <div
                      className="grid gap-1"
                      style={{
                        gridTemplateColumns:
                          star.nodeCount <= 8
                            ? `repeat(${star.nodeCount}, minmax(0, 1fr))`
                            : star.nodeCount <= 32
                            ? 'repeat(8, minmax(0, 1fr))'
                            : 'repeat(16, minmax(0, 1fr))'
                      }}
                    >
                      {Array.from({ length: star.nodeCount }).map((_, idx) => {
                        const lit = idx < unlockedInStar;
                        return (
                          <div
                            key={idx}
                            title={`#${idx + 1} · ${getDipperNodeExpCost(star.index, idx).toLocaleString()} EXP`}
                            className={`rounded-sm transition-colors ${
                              star.nodeCount <= 32 ? 'h-3' : 'h-2'
                            } ${
                              lit
                                ? isStarMastered
                                  ? 'bg-emerald-400'
                                  : 'bg-amber-400'
                                : 'bg-slate-800'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Bonus stats summary (NO melee skills) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono tabular-nums">
                    <div className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                      <span className="text-slate-400 block">
                        {msg('Mỗi kinh mạch:', 'Per Meridian Node:', 'Je Knoten:')}
                      </span>
                      <span className="text-amber-300">
                        +{star.nodeBonusVitality.toLocaleString()} HP · +{star.nodeBonusPhysAtk.toLocaleString()} ATK · +{star.nodeBonusPhysDef.toLocaleString()} DEF
                      </span>
                    </div>
                    <div className="px-3 py-2 rounded-lg bg-slate-900 border border-emerald-500/25 text-slate-300">
                      <span className="text-slate-400 block">
                        {msg('Thưởng đột phá tinh tú:', 'Star Breakthrough Surge:', 'Stern-Durchbruch:')}
                      </span>
                      <span className="text-emerald-300">
                        +{star.starBreakthroughVitality.toLocaleString()} HP · +{star.starBreakthroughPhysAtk.toLocaleString()} ATK · +{star.starBreakthroughPhysDef.toLocaleString()} DEF
                      </span>
                    </div>
                  </div>

                  {/* Gate Notice or Action Buttons */}
                  {!prevStarMastered ? (
                    <div className="flex items-center gap-2 text-xs text-slate-400 py-1">
                      <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>
                        {msg(
                          `Cần đột phá [${starName(BIG_DIPPER_STARS[star.index - 1])}] trước khi tu luyện sao này.`,
                          `Break through [${starName(BIG_DIPPER_STARS[star.index - 1])}] to unlock this star.`,
                          `Durchbreche zuerst [${starName(BIG_DIPPER_STARS[star.index - 1])}].`
                        )}
                      </span>
                    </div>
                  ) : !realmMet ? (
                    <div className="flex items-center gap-2 text-xs text-rose-300 py-1">
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {msg(
                          `Cần Thể Tu đạt [${reqRealmName}] để khai thông tinh tú này.`,
                          `Requires Body Realm [${reqRealmName}] to awaken this star.`,
                          `Erfordert Körperreich [${reqRealmName}].`
                        )}
                      </span>
                    </div>
                  ) : !starAllNodesOpen ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={!canUnlockOne}
                        onClick={() => onUnlockDipperNode(star.index, 1)}
                        className={`flex-1 min-w-[190px] py-2 px-4 rounded-lg text-xs font-bold tabular-nums transition-colors ${
                          canUnlockOne
                            ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                            : 'bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed'
                        }`}
                      >
                        {msg(
                          `Khai Thông Kinh Mạch #${unlockedInStar + 1} (${nextNodeCost.toLocaleString()} EXP)`,
                          `Unlock Node #${unlockedInStar + 1} (${nextNodeCost.toLocaleString()} EXP)`,
                          `Knoten #${unlockedInStar + 1} öffnen (${nextNodeCost.toLocaleString()} EXP)`
                        )}
                      </button>
                      {affordableCount > 1 && (
                        <button
                          type="button"
                          onClick={() => onUnlockDipperNode(star.index, affordableCount)}
                          className="py-2 px-4 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold tabular-nums cursor-pointer whitespace-nowrap"
                        >
                          {msg(
                            `Khai Thông ×${affordableCount} (${runningCost.toLocaleString()} EXP)`,
                            `Unlock ×${affordableCount} (${runningCost.toLocaleString()} EXP)`,
                            `×${affordableCount} öffnen`
                          )}
                        </button>
                      )}
                    </div>
                  ) : !isStarMastered ? (
                    <button
                      type="button"
                      disabled={!canBreakthroughStar}
                      onClick={() => {
                        onBreakthroughDipperStar(star.index);
                        if (nextStar && bodyExp >= star.breakthroughExpCost) {
                          setSelectedDipperStar(nextStar.index);
                        }
                      }}
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-bold flex items-center justify-center gap-2 tabular-nums transition-colors ${
                        canBreakthroughStar
                          ? 'bg-gradient-to-r from-emerald-500 to-cyan-400 hover:from-emerald-400 hover:to-cyan-300 text-slate-950 cursor-pointer shadow-lg shadow-emerald-900/30'
                          : 'bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed'
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {nextStar
                          ? msg(
                              `Đột Phá Sang [${starName(nextStar)}] (${star.breakthroughExpCost.toLocaleString()} EXP)`,
                              `Break Through to [${starName(nextStar)}] (${star.breakthroughExpCost.toLocaleString()} EXP)`,
                              `Durchbruch zu [${starName(nextStar)}] (${star.breakthroughExpCost.toLocaleString()} EXP)`
                            )
                          : msg(
                              `Đột Phá Đại Viên Mãn (${star.breakthroughExpCost.toLocaleString()} EXP)`,
                              `Complete Big Dipper Mastery (${star.breakthroughExpCost.toLocaleString()} EXP)`,
                              `Formation meistern (${star.breakthroughExpCost.toLocaleString()} EXP)`
                            )}
                      </span>
                    </button>
                  ) : (
                    <div className="text-xs text-emerald-300 font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {msg(
                          `Tinh tú [${starName(star)}] đã đại viên mãn!`,
                          `Star [${starName(star)}] is fully mastered!`,
                          `Stern [${starName(star)}] gemeistert!`
                        )}
                      </span>
                    </div>
                  )}
                </div>

                {/* Cumulative formation bonus footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-slate-400 px-1">
                  <span>{msg('Tổng gia trì Thất Tinh Bắc Đẩu:', 'Total Big Dipper Bonus:', 'Gesamtbonus:')}</span>
                  <span className="text-emerald-300 font-semibold">
                    +{dipperTotals.vitality.toLocaleString()} HP · +{dipperTotals.physAtk.toLocaleString()} ATK · +{dipperTotals.physDef.toLocaleString()} DEF
                  </span>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ============================================================ */}
      {/* CORE 3: SWORD (Natal Sword, Intent, Formation)               */}
      {/* ============================================================ */}
      {selectedCore === 'KHI_TU' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* 1. Nurturing Natal Sword */}
          <div className="p-5 rounded-2xl bg-slate-900/75 border border-rose-500/30 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] text-rose-400 font-semibold uppercase">
                  {msg('1. Bổn Mệnh Phi Kiếm', '1. Natal Sword Bonding', '1. Natalschwert-Bindung')}
                </span>
                <h4 className="font-serif font-bold text-base text-slate-100">
                  {swordState?.natalSwordName || 'Thanh Sương Bổn Mệnh Kiếm'} · {msg('Phẩm', 'Grade', 'Grad')} {swordState?.natalSwordGrade || 1}/10
                </h4>
              </div>
              <button
                type="button"
                disabled={Boolean(swordState?.dailySpiritualFeedUsed)}
                onClick={() => onFeedNatalSword('DAILY')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  swordState?.dailySpiritualFeedUsed
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 cursor-pointer'
                }`}
              >
                {swordState?.dailySpiritualFeedUsed
                  ? msg('Đã Uẩn Dưỡng Hôm Nay', 'Fed Today', 'Heute genährt')
                  : msg('Uẩn Dưỡng Linh Khí', 'Daily Qi Nurture', 'Tägliche Qi-Nahrung')}
              </button>
            </div>

            <div className="tabular-nums">
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                <span>{msg('Kiếm Linh Trưởng Thành', 'Sword Growth', 'Schwert-EXP')}</span>
                <span>
                  {swordState?.natalSwordExp || 0} / {swordState?.natalSwordMaxExp || 500}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 to-amber-400"
                  style={{
                    width: `${Math.min(100, Math.round(((swordState?.natalSwordExp || 0) / Math.max(1, swordState?.natalSwordMaxExp || 500)) * 100))}%`
                  }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 max-h-44 overflow-y-auto pr-1">
              {[...oreItems, ...weaponBagItems].length === 0 ? (
                <div className="p-3 rounded-xl bg-slate-950/60 border border-dashed border-slate-800 text-xs text-slate-500 text-center">
                  {msg('Cần Tinh Khoáng hoặc Vũ Khí dư để đúc lại Bổn Mệnh Binh Khí.', 'Gather Ores or spare Weapons in the Outer Realm or Sect Market to upgrade your Natal Weapon.', 'Sammle Erze oder Waffen zum Aufwerten.')}
                </div>
              ) : (
                [...oreItems, ...weaponBagItems].map(item => {
                  const isOre = item.category === 'ORE';
                  return (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <ItemArtwork category={item.category} equipSlot={item.equipSlot} quality={item.quality} size="xs" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-100 truncate">
                            {getLocalizedItemName(item, lang)} (x{item.count})
                          </div>
                          <div className="text-[10px] text-rose-300 font-mono">
                            +{item.effect?.swordOreExp || 200} {msg('Kiếm EXP', 'Sword EXP', 'Schwert-EXP')}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onFeedNatalSword(isOre ? 'ORE' : 'WEAPON', item.id)}
                        className="px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-semibold shrink-0 cursor-pointer flex items-center gap-1"
                      >
                        <Hammer className="w-3 h-3" />
                        <span>{msg('Dung Luyện', 'Infuse', 'Schmieden')}</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* 2. Weapon Intent & Artifact Formations */}
          <div className="p-5 rounded-2xl bg-slate-900/75 border border-amber-500/30 flex flex-col justify-between gap-4">
            <div>
              <h4 className="font-serif font-bold text-sm text-amber-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{msg('2. Lĩnh Ngộ Khí Ý & Binh Khí Trận', '2. Weapon Intent & Artifact Formations', '2. Waffenwille & Formation')}</span>
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                {msg(
                  'Tham ngộ Bia Cổ Binh Khí hoặc giao đấu để tích lũy Khí Ý (100% kích hoạt xuyên giáp). Cấp Khí Tu cao phân tách hàng trăm linh khí hộ thân.',
                  'Study Weapon Steles or duel to charge Weapon Intent (100% triggers defense-ignoring strike). Higher Artifact Core splits your weapon into AoE Formations.',
                  'Studiere Waffenstelen für Waffenwillen und AoE-Artefaktformationen.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-xs tabular-nums">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block">{msg('Khí Ý', 'Weapon Intent', 'Wille')}</span>
                <span className="font-mono text-base font-bold text-rose-300">{swordState?.swordIntent || 0}%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block">{msg('Bia Đã Ngộ', 'Steles Studied', 'Stelen')}</span>
                <span className="font-mono text-base font-bold text-amber-300">{swordState?.stelesComprehended || 0}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block">{msg('Số Binh Khí', 'Artifact Blades', 'Klingen')}</span>
                <span className="font-mono text-base font-bold text-cyan-300">
                  {swordState?.formationBlades || Math.max(1, Math.pow(3, majorIdx))}
                </span>
              </div>
            </div>

            {(() => {
              const hasWeapon = Boolean(cultivator.equipment?.weapon);
              const hasSect = Boolean(cultivator.sectId);
              const canMeditateStele = hasWeapon && hasSect;
              return (
                <div className="space-y-1.5">
                  {!canMeditateStele && (
                    <div className="text-[11px] text-amber-300/90 text-center">
                      {!hasSect && !hasWeapon
                        ? msg('Cần gia nhập Tông Môn và trang bị Vũ Khí để tham ngộ.', 'Requires joining a Sect and equipping a Weapon.', 'Benötigt Sekte und ausgerüstete Waffe.')
                        : !hasSect
                        ? msg('Cần gia nhập Tông Môn để tham ngộ Bia Cổ Binh Khí.', 'Requires joining a Sect to meditate.', 'Tritt zuerst einer Sekte bei.')
                        : msg('Cần trang bị Vũ Khí để tham ngộ Bia Cổ Binh Khí.', 'Requires equipping a Weapon to meditate.', 'Rüste zuerst eine Waffe aus.')}
                    </div>
                  )}
                  <button
                    type="button"
                    disabled={!canMeditateStele}
                    onClick={onComprehendSwordStele}
                    className={`w-full py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                      canMeditateStele
                        ? 'bg-gradient-to-r from-rose-600/30 to-amber-600/30 hover:from-rose-500/40 hover:to-amber-500/40 border-rose-400/50 text-rose-100 cursor-pointer'
                        : 'bg-slate-800/80 border-slate-700 text-slate-500 cursor-not-allowed opacity-60'
                    }`}
                  >
                    {msg(
                      `Tham Ngộ Bia Cổ Binh Khí (40 Đạo Điểm · ${Math.round(20 * stats.qiCostMultiplier)} Chân Nguyên)`,
                      `Meditate on Ancient Weapon Stele (40 Dao Pts · ${Math.round(20 * stats.qiCostMultiplier)} Qi)`,
                      `Waffenstele studieren (40 Dao-Pkt · ${Math.round(20 * stats.qiCostMultiplier)} Qi)`
                    )}
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* CORE 4: SOUL (Soul Orbs, Banner, Divine Sense, Heart Demon)  */}
      {/* ============================================================ */}
      {selectedCore === 'HON_TU' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* 1. Soul Orbs & Divine Sense */}
          <div className="p-5 rounded-2xl bg-slate-900/75 border border-purple-500/30 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-serif font-bold text-sm text-purple-200 flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-400" />
                <span>{msg('1. Hấp Thụ Hồn Châu & Thần Thức Radar', '1. Soul Orbs & Divine Sense', '1. Seelenperlen & Geistessinn')}</span>
              </h4>
              <span className="text-xs font-mono text-purple-300 tabular-nums">
                {msg('Thần Thức', 'Divine Sense', 'Geistessinn')}: {soulState?.divineSense || stats.divineSense}m
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] tabular-nums">
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block">{msg('Hồn Châu Đã Luyện', 'Orbs Refined', 'Perlen')}</span>
                <span className="font-mono font-bold text-purple-300">{soulState?.soulOrbsAbsorbed || 0}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block">{msg('Tâm Ma Đã Phá', 'Demons Cleared', 'Dämonen')}</span>
                <span className="font-mono font-bold text-emerald-300">{soulState?.heartDemonClears || 0}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block">{msg('Tốc Độ Hồn EXP', 'Soul EXP Rate', 'Seelen-EXP')}</span>
                <span className={`font-mono font-bold ${stats.canAwakenSoul ? 'text-emerald-300' : 'text-rose-300'}`}>
                  ×{stats.soulExpMultiplier.toFixed(2)}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
                <span className="text-slate-400 block">{msg('Gia Trì Hồn Lực', 'Soul Scaling', 'Skalierung')}</span>
                <span className="font-mono font-bold text-amber-300">
                  {isCoreActive ? `${stats.soulCoreScaleMultiplier.toFixed(0)}×` : msg('Chưa Mở', 'Locked', 'Zu')}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
              {soulOrbItems.length === 0 ? (
                <div className="p-3 rounded-xl bg-slate-950/60 border border-dashed border-slate-800 text-xs text-slate-500 text-center">
                  {msg('Chưa có Hồn Châu. Đánh bại yêu thú Ngoại Vực hoặc mua tại Phường Thị để tăng Thần Thức.', 'No Soul Orbs in bag. Collect wisps in the Outer Realm or Sect Market.', 'Keine Seelenperlen im Beutel.')}
                </div>
              ) : (
                soulOrbItems.map(item => (
                  <div
                    key={item.id}
                    className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <ItemArtwork category="SOUL_ORB" quality={item.quality} size="xs" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-100 truncate">
                          {getLocalizedItemName(item, lang)} (x{item.count})
                        </div>
                        <div className="text-[10px] text-purple-300 font-mono">
                          +{item.effect?.soulOrbValue || 18} {msg('Thần Thức', 'Sense', 'Sinn')} · +{item.effect?.expSoul || 180} Soul EXP
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAbsorbSoulOrb(item)}
                      className="px-3 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-200 text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      {msg('Hấp Thụ', 'Absorb', 'Absorbieren')}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 2. Ten-Thousand Soul Banner & Summoning */}
          <div className="p-5 rounded-2xl bg-slate-900/75 border border-indigo-500/30 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h4 className="font-serif font-bold text-sm text-indigo-200 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-indigo-400" />
                  <span>{msg('2. Vạn Hồn Phiên & Triệu Hồi Tinh Phách', '2. Soul Banner & Spirit Summons', '2. Seelenbanner & Beschwörung')}</span>
                </h4>
                <span className="text-[11px] text-slate-400">
                  {msg('Phiên Cấp', 'Banner Tier', 'Banner-Stufe')} {soulState?.bannerTier || 1} · {msg('Chứa Hồn', 'Spirits', 'Geister')}: {soulState?.capturedSpirits?.length || 0}
                </span>
              </div>
              <button
                type="button"
                onClick={onUpgradeSoulBanner}
                className="px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-200 text-xs font-bold cursor-pointer"
              >
                {msg('Tế Luyện Phiên (150 Đá)', 'Refine Banner (150 Stones)', 'Banner stärken (150)')}
              </button>
            </div>

            <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
              {(soulState?.capturedSpirits?.length || 0) === 0 ? (
                <div className="p-3 rounded-xl bg-slate-950/60 border border-dashed border-slate-800 text-xs text-slate-500 text-center">
                  {msg('Đánh bại Tinh Anh hoặc Boss tại Ngoại Vực để thu giữ chủ hồn vào Vạn Hồn Phiên.', 'Defeat Elites or Bosses in the Outer Realm to capture spirits into your Soul Banner.', 'Besiege Elite-Bestien im Äußeren Reich, um Geister zu fangen.')}
                </div>
              ) : (
                soulState?.capturedSpirits?.map(sp => {
                  const isActive = soulState.activeSummonId === sp.id;
                  return (
                    <div
                      key={sp.id}
                      className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                        isActive ? 'bg-purple-500/15 border-purple-400/50' : 'bg-slate-950/80 border-slate-800'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-100 truncate">
                          {lang === 'vi' ? sp.vietnameseName : sp.name} (+{sp.atkBonus} ATK)
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">{sp.skillDesc}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectActiveSpirit(isActive ? null : sp.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-rose-500/20 border border-rose-500/40 text-rose-200'
                            : 'bg-purple-500/20 border border-purple-500/40 text-purple-200'
                        }`}
                      >
                        {isActive ? msg('Thu Hồi', 'Recall', 'Zurück') : msg('Triệu Hồi', 'Summon', 'Rufen')}
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="p-2.5 rounded-xl bg-slate-950/75 border border-slate-800 text-[11px] text-slate-400">
              {msg(
                'Nguyên Thần Xuất Khiếu: Khi cạn máu trong Ngoại Vực, Hồn Tu vào trạng thái Nguyên Thần trốn thoát (trừ khi trúng tuyệt kỹ Diệt Hồn).',
                'Astral Escape: Upon lethal blow in the Outer Realm, Soul Cultivators survive briefly in Astral Form unless hit by soul-destroying skills.',
                'Astralflucht: Überlebe tödliche Treffer im Äußeren Reich kurzzeitig als Astralgeist.'
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
