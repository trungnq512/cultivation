import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Compass,
  Sparkles,
  Swords,
  Users,
  Stars,
  Lock,
  ChevronRight,
  CheckCircle2,
  Coins,
  BookOpen,
  Navigation,
  RefreshCw,
  MapPin
} from 'lucide-react';
import { CultivatorState } from '../types/cultivation';
import {
  JOURNEY_MAPS,
  JourneyMapDef,
  JourneyEncounter,
  JourneyChoiceOption,
  JourneyResolutionResult,
  getCultivatorProvidenceNumbers,
  generateJourneyEncounter,
  resolveJourneyChoice
} from '../features/journey/journeyData';
import { resolveOpportunityDestination } from '../features/providence/unlockRegistry';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { sounds } from '../utils/audio';
import { EntityStatInspectModal } from './EntityStatInspectModal';
import { buildJourneyEntityStatSheet } from '../features/stats/entity-stats';
import { ELEMENT_REGISTRY, getLocalizedElementName } from '../features/stats/elements';

interface CultivationJourneyProps {
  cultivator: CultivatorState;
  onReturnToMap: () => void;
  onGoToExpedition: () => void;
  onApplyJourneyResult: (
    result: JourneyResolutionResult,
    mapId: string,
    isFinalStep: boolean
  ) => void;
}

const TOTAL_VOYAGE_STEPS = 10;

interface JourneyLogEntry {
  id: number;
  step: number;
  title: string;
  outcome: string;
  success: boolean;
}

export const CultivationJourney: React.FC<CultivationJourneyProps> = ({
  cultivator,
  onReturnToMap,
  onGoToExpedition,
  onApplyJourneyResult
}) => {
  const lang = cultivator.language || 'vi';
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const prov = getCultivatorProvidenceNumbers(cultivator);
  const stats = useMemo(() => calculateCultivatorStats(cultivator), [cultivator]);

  const highestMajor = useMemo(() => {
    const cores = cultivator.cores?.cores;
    return Math.max(
      0,
      cultivator.magicka?.majorIndex ?? 0,
      cultivator.corporia?.majorIndex ?? 0,
      cores?.PHAP_TU?.majorIndex ?? 0,
      cores?.THE_TU?.majorIndex ?? 0,
      cores?.KHI_TU?.majorIndex ?? 0,
      cores?.HON_TU?.majorIndex ?? 0
    );
  }, [cultivator]);

  const startingOpp = cultivator.destiny?.startingOpportunity;
  const syncedOppDest = startingOpp
    ? resolveOpportunityDestination(startingOpp.id, startingOpp.rarity)
    : null;
  const isOppCompleted = Boolean(
    startingOpp &&
      cultivator.journeyState?.completedOpportunityIds?.includes(startingOpp.id)
  );

  const [selectedMap, setSelectedMap] = useState<JourneyMapDef | null>(() => {
    const lastId = cultivator.journeyState?.lastMapId;
    return JOURNEY_MAPS.find(m => m.id === lastId) || null;
  });
  const [voyageStep, setVoyageStep] = useState<number>(0); // 0 = map overview / ready, 1..10 active
  const [activeEncounter, setActiveEncounter] = useState<JourneyEncounter | null>(null);
  const [lastOutcome, setLastOutcome] = useState<JourneyResolutionResult | null>(null);
  const [voyageComplete, setVoyageComplete] = useState<boolean>(false);
  const [logs, setLogs] = useState<JourneyLogEntry[]>([]);
  const [inspectJourneyOpen, setInspectJourneyOpen] = useState(false);
  const [sessionSummary, setSessionSummary] = useState({
    exp: 0,
    stones: 0,
    daoPoints: 0,
    aptitudePills: 0
  });

  const mapTitle = (m: JourneyMapDef) =>
    lang === 'en' ? m.nameEn : lang === 'de' ? m.nameDe : m.nameVi;
  const mapZone = (m: JourneyMapDef) =>
    lang === 'en' ? m.spaceZoneEn : lang === 'de' ? m.spaceZoneDe : m.spaceZoneVi;
  const mapDesc = (m: JourneyMapDef) =>
    lang === 'en' ? m.descEn : lang === 'de' ? m.descDe : m.descVi;

  const startVoyageOnMap = (map: JourneyMapDef) => {
    if (highestMajor < map.minHighestMajor) {
      sounds.playError();
      return;
    }
    sounds.playMeditationGong();
    setSelectedMap(map);
    setVoyageStep(1);
    setVoyageComplete(false);
    setLastOutcome(null);
    setLogs([]);
    setSessionSummary({ exp: 0, stones: 0, daoPoints: 0, aptitudePills: 0 });
    setActiveEncounter(generateJourneyEncounter(map, cultivator, 1));
  };

  const handleChoose = (choice: JourneyChoiceOption) => {
    if (!selectedMap || !activeEncounter) return;
    const result = resolveJourneyChoice(selectedMap, activeEncounter, choice, cultivator, lang);
    const isFinal = voyageStep >= TOTAL_VOYAGE_STEPS;

    if (result.success) sounds.playSuccess();
    else sounds.playError();

    onApplyJourneyResult(result, selectedMap.id, isFinal);
    setLastOutcome(result);
    setSessionSummary(prev => ({
      exp: prev.exp + result.expGain,
      stones: prev.stones + result.stonesDelta,
      daoPoints: prev.daoPoints + result.daoPointsDelta,
      aptitudePills: prev.aptitudePills + (result.aptitudePillPercent ? 1 : 0)
    }));

    const encTitle =
      lang === 'en'
        ? activeEncounter.titleEn
        : lang === 'de'
        ? activeEncounter.titleDe
        : activeEncounter.titleVi;
    const outcomeLine =
      lang === 'en'
        ? result.headlineEn
        : lang === 'de'
        ? result.headlineDe
        : result.headlineVi;

    setLogs(prev => [
      {
        id: Date.now() + Math.random(),
        step: voyageStep,
        title: encTitle,
        outcome: outcomeLine,
        success: result.success
      },
      ...prev
    ]);

    if (isFinal) {
      setActiveEncounter(null);
      setVoyageComplete(true);
      sounds.playBreakthrough();
    } else {
      const nextStep = voyageStep + 1;
      setVoyageStep(nextStep);
      setActiveEncounter(generateJourneyEncounter(selectedMap, cultivator, nextStep));
    }
  };

  const kindMeta = (kind: JourneyEncounter['kind']) => {
    if (kind === 'DESTINY_LUCKY') {
      return {
        label: msg('Kỳ Ngộ Thiên Mệnh', 'Destiny Anomaly', 'Schicksals-Anomalie'),
        color: 'text-amber-300',
        border: 'border-amber-400/50',
        Icon: Sparkles
      };
    }
    if (kind === 'BEAST') {
      return {
        label: msg('Dị Thú Ngoại Giới', 'Cosmic Beast', 'Raumbestie'),
        color: 'text-rose-300',
        border: 'border-rose-500/40',
        Icon: Swords
      };
    }
    if (kind === 'NPC') {
      return {
        label: msg('Nhân Vật Tu Tiên', 'Cultivator Encounter', 'Kultivierer-Treffen'),
        color: 'text-cyan-300',
        border: 'border-cyan-500/40',
        Icon: Users
      };
    }
    return {
      label: msg('Dị Tượng Không Gian', 'Cosmic Event', 'Kosmisches Ereignis'),
      color: 'text-emerald-300',
      border: 'border-emerald-500/40',
      Icon: Stars
    };
  };

  return (
    <div className="flex flex-col gap-5 w-full animate-in fade-in duration-300">
      {/* Header & Providence Influence Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onReturnToMap}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{msg('Bản Đồ', 'World Map', 'Karte')}</span>
          </button>
          <div className="h-4 w-px bg-slate-700" />
          <div>
            <h1 className="font-serif font-bold text-base sm:text-lg text-amber-200 flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>{msg('Du Hành Tinh Hải & Kỳ Ngộ', 'Cultivation Journey', 'Kultivierungsreise')}</span>
            </h1>
            <p className="text-[11px] text-slate-400">
              {msg(
                'Chọn bản đồ tinh không để phiêu lưu — xác suất gặp dị thú, kỳ nhân & cơ duyên phụ thuộc vào Nhân Quả, Phúc Duyên và Thiên Đạo Chú Ý.',
                'Choose a realm or outer-space starfield — events, beasts, NPCs, and Destiny Altars scale with your Karma, Luck & Heaven Attention.',
                'Wähle eine Sternenkarte — Begegnungen skalieren mit Karma, Glück & Himmelsblick.'
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums text-slate-300">
          <span>
            {msg('Phúc Duyên', 'Luck', 'Glück')}: <strong className="text-emerald-300">{prov.luck}</strong>
          </span>
          <span className="text-slate-600">·</span>
          <span>
            {msg('Nhân Quả', 'Karma', 'Karma')}:{' '}
            <strong className={prov.karma >= 0 ? 'text-cyan-300' : 'text-rose-300'}>{prov.karma}</strong>
          </span>
          <span className="text-slate-600">·</span>
          <span>
            {msg('Thiên Đạo', 'Heaven', 'Himmel')}: <strong className="text-purple-300">{prov.heavenlyAttention}</strong>
          </span>
          <span className="text-slate-600">·</span>
          <span>
            {msg('Rơi Đồ', 'Drop', 'Beute')}: <strong className="text-amber-300">+{stats.fortuneDropPercent}%</strong>
          </span>
          <span className="text-slate-600">·</span>
          <span>
            {msg('Thần Thức', 'Sense', 'Sinn')}: <strong className="text-violet-300">{stats.divineSense}m</strong>
          </span>
        </div>
      </div>

      {/* Synced Starting Opportunity Tracker Strip */}
      {startingOpp && syncedOppDest && (
        <div className="px-4 py-3 rounded-xl bg-slate-900/80 border border-amber-500/25 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <span className="text-slate-400">{msg('Tiên Duyên Khởi Điểm:', 'Starting Opportunity:', 'Startgelegenheit:')} </span>
              <strong className="text-amber-200">
                {lang === 'vi' ? startingOpp.vietnameseName : startingOpp.name}
              </strong>
              <span className="text-slate-500"> · </span>
              <span className="text-cyan-300">
                {lang === 'vi'
                  ? syncedOppDest.journeyMapLabel.vi
                  : lang === 'de'
                  ? syncedOppDest.journeyMapLabel.de
                  : syncedOppDest.journeyMapLabel.en}
              </span>
              <span className="text-slate-500"> / </span>
              <span className="text-emerald-300">
                {lang === 'vi'
                  ? syncedOppDest.outerRealmLabel.vi
                  : lang === 'de'
                  ? syncedOppDest.outerRealmLabel.de
                  : syncedOppDest.outerRealmLabel.en}
              </span>
            </div>
          </div>
          {isOppCompleted ? (
            <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {msg('Đã Khai Mở', 'Completed', 'Abgeschlossen')}
            </span>
          ) : (
            <button
              type="button"
              onClick={onGoToExpedition}
              className="text-amber-300 hover:text-amber-200 font-semibold underline cursor-pointer shrink-0"
            >
              {msg('Hoặc săn tại Ngoại Vực', 'Or hunt in Outer Realm', 'Oder im Äußeren Reich')}
            </button>
          )}
        </div>
      )}

      {/* Map Selection Gallery (shown when not actively mid-voyage, or toggleable above) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {JOURNEY_MAPS.map(mDef => {
          const isUnlocked = highestMajor >= mDef.minHighestMajor;
          const isSelected = selectedMap?.id === mDef.id && voyageStep > 0 && !voyageComplete;
          const hasSyncedOppHere = Boolean(
            syncedOppDest && syncedOppDest.journeyMapId === mDef.id && !isOppCompleted
          );
          return (
            <div
              key={mDef.id}
              className={`group relative rounded-2xl overflow-hidden border transition-all flex flex-col justify-between bg-slate-900/90 ${
                isSelected
                  ? 'border-amber-400 shadow-lg shadow-amber-950/30'
                  : isUnlocked
                  ? 'border-slate-800 hover:border-amber-500/50'
                  : 'border-slate-800/70 opacity-70'
              }`}
            >
              <div className="relative h-32 w-full overflow-hidden bg-slate-950">
                <img
                  src={mDef.backdropSrc}
                  alt={mapTitle(mDef)}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-amber-300 font-bold uppercase tracking-wider bg-slate-950/80 px-2 py-0.5 rounded">
                    {mDef.rarityTier}
                  </span>
                  {hasSyncedOppHere && (
                    <span className="text-emerald-300 font-bold bg-slate-950/85 px-2 py-0.5 rounded border border-emerald-500/40">
                      {msg('Có Tiên Duyên', 'Opportunity Here', 'Gelegenheit hier')}
                    </span>
                  )}
                </div>
                <div className="absolute bottom-2.5 left-3 right-3">
                  <h3 className="font-serif font-bold text-sm text-slate-100 truncate">
                    {mapTitle(mDef)}
                  </h3>
                  <div className="text-[10px] text-cyan-300 truncate">{mapZone(mDef)}</div>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col gap-2.5">
                <p className="text-xs text-slate-400 leading-relaxed flex-1">
                  {mapDesc(mDef)}
                </p>
                <div className="text-[11px] font-mono text-slate-400 border-t border-slate-800/80 pt-2 flex flex-col gap-1">
                  <span className="text-amber-300/90">
                    {lang === 'en'
                      ? mDef.specialLootHintEn
                      : lang === 'de'
                      ? mDef.specialLootHintDe
                      : mDef.specialLootHintVi}
                  </span>
                  <span className="text-slate-500">{mDef.dominantAffinities}</span>
                </div>
                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => startVoyageOnMap(mDef)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    isUnlocked
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                      : 'bg-slate-950 text-slate-500 border border-slate-800 cursor-not-allowed'
                  }`}
                >
                  {isUnlocked ? (
                    <>
                      <Navigation className="w-3.5 h-3.5" />
                      <span>
                        {isSelected
                          ? msg('Khởi Hành Lại', 'Restart Voyage', 'Neu starten')
                          : msg('Bắt Đầu Du Hành (10 Chặng)', 'Embark Voyage (10 Steps)', 'Reise starten')}
                      </span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>
                        {msg(
                          `Yêu cầu Cảnh Giới Bậc ${mDef.minHighestMajor + 1}`,
                          `Requires Realm Tier ${mDef.minHighestMajor + 1}`,
                          `Erfordert Reich-Stufe ${mDef.minHighestMajor + 1}`
                        )}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Voyage Stage + Chronicle */}
      {selectedMap && (voyageStep > 0 || voyageComplete) && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-amber-500/35 bg-slate-900/95 shadow-2xl flex flex-col">
            {/* Hero Backdrop Scene */}
            <div className="relative min-h-[210px] p-5 flex flex-col justify-between bg-slate-950">
              <img
                src={selectedMap.backdropSrc}
                alt={mapTitle(selectedMap)}
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-60"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/35" />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-amber-300 font-bold">
                  {mapTitle(selectedMap)} · {mapZone(selectedMap)}
                </span>
                <span className="text-slate-200 tabular-nums">
                  {msg('Chặng', 'Step', 'Etappe')} {voyageStep} / {TOTAL_VOYAGE_STEPS}
                </span>
              </div>

              {/* 10-Step Horizontal Voyage Node Progress */}
              <div className="relative z-10 flex items-center gap-1.5 my-3">
                {Array.from({ length: TOTAL_VOYAGE_STEPS }).map((_, idx) => {
                  const nodeNum = idx + 1;
                  const done = voyageComplete || nodeNum < voyageStep;
                  const current = !voyageComplete && nodeNum === voyageStep;
                  return (
                    <div
                      key={nodeNum}
                      className={`h-2 flex-1 rounded-full transition-all ${
                        done
                          ? 'bg-emerald-400'
                          : current
                          ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.75)]'
                          : 'bg-slate-800/90'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Current Encounter Headline */}
              {activeEncounter && !voyageComplete && (() => {
                const meta = kindMeta(activeEncounter.kind);
                const EncIcon = meta.Icon;
                const title =
                  lang === 'en'
                    ? activeEncounter.titleEn
                    : lang === 'de'
                    ? activeEncounter.titleDe
                    : activeEncounter.titleVi;
                const desc =
                  lang === 'en'
                    ? activeEncounter.descEn
                    : lang === 'de'
                    ? activeEncounter.descDe
                    : activeEncounter.descVi;
                const driver =
                  lang === 'en'
                    ? activeEncounter.driverTagEn
                    : lang === 'de'
                    ? activeEncounter.driverTagDe
                    : activeEncounter.driverTagVi;

                return (
                  <div className="relative z-10 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                      <span className={`inline-flex items-center gap-1 font-bold ${meta.color}`}>
                        <EncIcon className="w-3.5 h-3.5" />
                        {meta.label}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-300">{driver}</span>
                      {(activeEncounter.kind === 'NPC' || activeEncounter.kind === 'BEAST') && (() => {
                        const jSheet = buildJourneyEntityStatSheet({
                          id: activeEncounter.id,
                          name: title,
                          kind: activeEncounter.kind,
                          mapTier: selectedMap.rarityTier,
                          description: desc,
                          lang
                        });
                        const elDef = ELEMENT_REGISTRY[jSheet.elements.primaryElement];
                        return (
                          <>
                            <span className="text-slate-600">·</span>
                            <span className={`font-semibold ${elDef.textColorClass}`}>
                              {getLocalizedElementName(jSheet.elements.primaryElement, lang)}
                            </span>
                            <span className="text-slate-600">·</span>
                            <button
                              type="button"
                              onClick={() => setInspectJourneyOpen(true)}
                              className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                            >
                              {msg('Xem chỉ số', 'Inspect', 'Details')}
                            </button>
                          </>
                        );
                      })()}
                    </div>
                    <h2 className="font-serif font-bold text-xl text-slate-100">{title}</h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                      {desc}
                    </p>
                  </div>
                );
              })()}

              {voyageComplete && (
                <div className="relative z-10 flex flex-col gap-2">
                  <span className="text-xs font-mono text-emerald-300 font-bold uppercase tracking-wider">
                    {msg('Hoàn Thành Chuyến Du Hành', 'Voyage Completed', 'Reise abgeschlossen')}
                  </span>
                  <h2 className="font-serif font-bold text-xl text-amber-200">
                    {msg('Khải Hoàn Từ Tinh Không', 'Returned with Cosmic Harvest', 'Kosmische Ernte eingebracht')}
                  </h2>
                </div>
              )}
            </div>

            {/* Interactive Choice Panel or Voyage Summary */}
            <div className="p-5 flex flex-col gap-4">
              {activeEncounter && !voyageComplete ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeEncounter.choices.map(ch => {
                    const label = lang === 'en' ? ch.labelEn : lang === 'de' ? ch.labelDe : ch.labelVi;
                    const hint = lang === 'en' ? ch.hintEn : lang === 'de' ? ch.hintDe : ch.hintVi;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => handleChoose(ch)}
                        className="p-4 rounded-xl bg-slate-950/80 hover:bg-slate-800/90 border border-slate-700 hover:border-amber-400/70 text-left flex flex-col justify-between gap-2 transition-all cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-serif font-bold text-sm text-amber-200">
                            {label}
                          </span>
                          <span className="font-mono text-xs font-bold text-emerald-300 shrink-0 tabular-nums">
                            {ch.successChancePct}%
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">{hint}</p>
                        <div className="flex items-center justify-end text-[11px] font-semibold text-amber-300 pt-1">
                          <span>{msg('Quyết Định', 'Choose', 'Wählen')}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs tabular-nums">
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block">{msg('Tu Vi Tích Lũy', 'EXP Gained', 'EXP')}</span>
                      <span className="font-mono font-bold text-cyan-300 text-sm">+{sessionSummary.exp.toLocaleString()}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block">{msg('Linh Thạch', 'Spirit Stones', 'Geiststeine')}</span>
                      <span className="font-mono font-bold text-amber-300 text-sm">+{sessionSummary.stones.toLocaleString()}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block">{msg('Đạo Điểm', 'Dao Points', 'Dao-Punkte')}</span>
                      <span className="font-mono font-bold text-emerald-300 text-sm">+{sessionSummary.daoPoints.toLocaleString()}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] text-slate-500 block">{msg('Đan Tư Chất', 'Aptitude Pills', 'Begabungspillen')}</span>
                      <span className="font-mono font-bold text-cyan-300 text-sm tabular-nums">+{sessionSummary.aptitudePills}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => startVoyageOnMap(selectedMap)}
                      className="flex-1 min-w-[180px] py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>{msg('Tiếp Tục Du Hành Bản Đồ Này', 'Embark Again Here', 'Erneut reisen')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={onReturnToMap}
                      className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      {msg('Về Bản Đồ Thế Giới', 'Return to Map', 'Zur Karte')}
                    </button>
                  </div>
                </div>
              )}

              {/* Last Action Toast Banner */}
              {lastOutcome && (
                <div
                  className={`p-3 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2 ${
                    lastOutcome.success
                      ? 'bg-emerald-950/35 border-emerald-500/35 text-emerald-200'
                      : 'bg-rose-950/35 border-rose-500/35 text-rose-200'
                  }`}
                >
                  <span>
                    {lang === 'en'
                      ? lastOutcome.headlineEn
                      : lang === 'de'
                      ? lastOutcome.headlineDe
                      : lastOutcome.headlineVi}
                  </span>
                  <span className="font-mono tabular-nums text-[11px] text-amber-300">
                    +{lastOutcome.expGain.toLocaleString()} EXP · +{lastOutcome.stonesDelta} {msg('Đá', 'Stones', 'Steine')}
                    {lastOutcome.aptitudePillPercent ? ` · +${lastOutcome.aptitudePillPercent}% ${msg('Đan Tư Chất', 'Aptitude Pill', 'Begabung')}` : ''}
                    {lastOutcome.unlockedPhysiqueName
                      ? ` · ${lang === 'vi' ? lastOutcome.unlockedPhysiqueName.vi : lastOutcome.unlockedPhysiqueName.en}`
                      : ''}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Voyage Chronicle */}
          <div className="lg:col-span-4 rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-sm text-slate-200 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>{msg('Nhật Ký Du Hành', 'Voyage Chronicle', 'Reisechronik')}</span>
              </h3>
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                {cultivator.journeyState?.totalJourneysCompleted || 0} {msg('chuyến', 'runs', 'Reisen')}
              </span>
            </div>

            <div className="flex flex-col gap-2 max-h-[360px] overflow-y-auto pr-1">
              {logs.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                  {msg(
                    'Đưa ra lựa chọn ở mỗi chặng để ghi chép kỳ ngộ của bạn.',
                    'Choose an action at each node to record your cosmic encounters.',
                    'Wähle an jedem Punkt eine Aktion.'
                  )}
                </div>
              ) : (
                logs.map(entry => (
                  <div
                    key={entry.id}
                    className="p-3 rounded-xl bg-slate-950/75 border border-slate-800/90 flex flex-col gap-1 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-amber-200 truncate">
                        #{entry.step} · {entry.title}
                      </span>
                      <span className={`font-mono text-[10px] ${entry.success ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {entry.success ? 'OK' : 'MISS'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{entry.outcome}</p>
                  </div>
                ))
              )}
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400 tabular-nums">
              <span className="flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                {cultivator.spiritStones.toLocaleString()}
              </span>
              <span>
                {msg('Tư Chất Đan:', 'Aptitude Bonus:', 'Begabung:')}{' '}
                +{Math.min(5, Math.floor((cultivator.aptitudePillProgressPercent || 0) / 100))}/5 ({cultivator.aptitudePillProgressPercent || 0}%)
              </span>
            </div>
          </div>
        </div>
      )}
      {inspectJourneyOpen && selectedMap && activeEncounter && (activeEncounter.kind === 'NPC' || activeEncounter.kind === 'BEAST') && (
        <EntityStatInspectModal
          sheet={buildJourneyEntityStatSheet({
            id: activeEncounter.id,
            name: lang === 'en' ? activeEncounter.titleEn : lang === 'de' ? activeEncounter.titleDe : activeEncounter.titleVi,
            kind: activeEncounter.kind,
            mapTier: selectedMap.rarityTier,
            description: lang === 'en' ? activeEncounter.descEn : lang === 'de' ? activeEncounter.descDe : activeEncounter.descVi,
            lang
          })}
          lang={lang}
          onClose={() => setInspectJourneyOpen(false)}
        />
      )}
    </div>
  );
};
