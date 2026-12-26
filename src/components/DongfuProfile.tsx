import React, { useState, useEffect } from 'react';
import { 
  CultivatorState, 
  Technique, 
  SpecialPhysique, 
  AlchemyRecipe, 
  InventoryItem 
} from '../types/cultivation';
import { 
  MAGICKA_REALMS, 
  CORPORIA_REALMS, 
  SWORD_QI_REALMS,
  SOUL_REALMS,
  hasActiveTechnique,
  getStageFromSubLevel,
  getMaxExpForSubLevel,
  getLocalizedItemName,
  getLocalizedItemDesc
} from '../utils/cultivationData';
import { sounds } from '../utils/audio';
import { getT } from '../utils/i18n';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { evaluateDestinySoulAffinity } from '../features/providence/registry';
import {
  PHYSIQUE_REGISTRY,
  getAllPhysiques,
  getPhysiqueById,
  filterPhysiques,
  getDomainRequirements,
  getEvilPhysiqueQiModifiers,
  DOMAIN_REQUIRED_SOUL_REALM_INDEX
} from '../features/physique/registry';
import { MasterPhysiqueDefinition } from '../features/physique/types';
import { evaluatePhysiqueMatchup } from '../features/physique/combat-engine';
import { CoreType } from '../features/cores/types';
import { RealmPanel } from './RealmPanel';
import { TechniquesPanel } from './TechniquesPanel';
import { FIFTY_SECTS, DISCIPLE_RANKS, calculateCultivatorAptitude } from '../features/sects/sectData';
import { UnifiedAvatarPreview } from './UnifiedAvatarPreview';
import { ItemArtwork, BeastArtwork } from './ItemArtwork';
import { resolveItemQualityInfo } from '../features/stats/qualitySystem';
import {
  resolveOpportunityDestination,
  resolvePhysiqueUnlockSource,
  getDestinySourceSummary
} from '../features/providence/unlockRegistry';
import { EntityStatInspectModal } from './EntityStatInspectModal';
import {
  ALL_ELEMENT_IDS,
  BASE_ELEMENT_IDS,
  ELEMENT_REGISTRY,
  ElementId,
  FUSION_ELEMENT_IDS,
  getElementCounterTargets,
  getLocalizedElementFormula,
  getLocalizedElementName
} from '../features/stats/elements';
import { PRIMARY_SIX_META } from '../features/stats/types';
import { buildSpiritBeastStatSheet } from '../features/stats/entity-stats';
import {
  getCoreTechniqueSlotsStatus,
  normalizeTechnique
} from '../features/techniques/techniqueSystem';
import { 
  ArrowLeft, 
  Heart, 
  Zap, 
  Sword, 
  Shield, 
  Sparkles, 
  Flame, 
  Activity, 
  Layers, 
  BookOpen, 
  Sprout, 
  CheckCircle2, 
  RefreshCw,
  GitBranch,
  Swords,
  UserCheck,
  FlameKindling,
  Info,
  User,
  Compass,
  Lock,
  Search,
  Filter,
  X,
  Wind,
  Gauge,
  RotateCcw
} from 'lucide-react';

interface DongfuProfileProps {
  cultivator: CultivatorState;
  canRerollDestiny?: boolean;
  onReturnToMap: () => void;
  onCirculateBreath: () => void;
  breathStreak?: number;
  breathEfficiencyLabel?: string;
  breathResetSecondsLeft?: number;
  breathExhausted?: boolean;
  onMinorBreakthrough: (path: CoreType | 'MAGICKA' | 'CORPORIA') => void;
  onTriggerStageQuiz?: (core: CoreType) => void;
  onTriggerMajorTribulation: (path: CoreType | 'MAGICKA' | 'CORPORIA', unarmedMode?: boolean) => void;
  onTriggerHeartDemonTrial?: () => void;
  onGoToSectMarket?: () => void;
  onGoToSecretRealm?: () => void;
  onStopTempering?: () => void;
  onTakeMedicinalBath?: () => void;
  onEatBeastMeat?: (item: InventoryItem) => void;
  onUnlockDipperNode?: (starIndex: number, countToUnlock?: number) => void;
  onBreakthroughDipperStar?: (starIndex: number) => void;
  onFeedNatalSword?: (source: 'ORE' | 'WEAPON' | 'DAILY', itemId?: string) => void;
  onComprehendSwordStele?: () => void;
  onAbsorbSoulOrb?: (item: InventoryItem) => void;
  onSelectActiveSpirit?: (spiritId: string | null) => void;
  onUpgradeSoulBanner?: () => void;
  onChangePhysique?: (physiqueId: string) => void;
  onAwakenPhysique: () => void;
  onEquipSecondaryPhysique: (physiqueId: string | null) => void;
  onTransformPhysique: (targetPhysiqueId: string) => void;
  onToggleDomain: () => void;
  onUpgradeTechnique: (techId: string) => void;
  onResolveTechniqueLayerQuiz?: (techId: string, isCorrect: boolean) => void;
  onForgetTechnique?: (techId: string) => void;
  techniqueQuizCooldowns?: Record<string, number>;
  onUpgradeSpiritArray: () => void;
  onPlantSeed: (plotId: number, seedId: string) => void;
  onHarvestPlot: (plotId: number) => void;
  onSpeedUpPlot: (plotId: number) => void;
  onCraftPill: (recipe: AlchemyRecipe, qualityBonus: number) => boolean;
  onEquipItem: (item: InventoryItem) => void;
  onLearnRecipe?: (item: InventoryItem) => void;
  onLearnTechnique?: (item: InventoryItem, replaceTechId?: string) => void;
  onBondBeast?: (item: InventoryItem) => void;
  onFeedBeast: () => void;
  onUsePill: (item: InventoryItem) => void;
  onOpenDestinyRoll?: () => void;
  onGoToJourney?: () => void;
  onAwakenCore?: (core: CoreType) => void;
}

export const DongfuProfile: React.FC<DongfuProfileProps> = ({
  cultivator,
  canRerollDestiny = true,
  onReturnToMap,
  onCirculateBreath,
  breathStreak = 0,
  breathEfficiencyLabel = '100%',
  breathResetSecondsLeft = 0,
  breathExhausted = false,
  onMinorBreakthrough,
  onTriggerStageQuiz,
  onTriggerMajorTribulation,
  onTriggerHeartDemonTrial,
  onGoToSectMarket,
  onGoToSecretRealm,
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
  onAwakenPhysique,
  onEquipSecondaryPhysique,
  onTransformPhysique,
  onToggleDomain,
  onUpgradeTechnique,
  onResolveTechniqueLayerQuiz,
  onForgetTechnique,
  techniqueQuizCooldowns = {},
  onEquipItem,
  onLearnRecipe,
  onLearnTechnique,
  onBondBeast,
  onFeedBeast,
  onUsePill,
  onOpenDestinyRoll,
  onGoToJourney,
  onAwakenCore
}) => {
  const lang = cultivator.language || 'vi';
  const t = getT(lang);
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const [activeSection, setActiveSection] = useState<'OVERVIEW' | 'REALM' | 'TECHNIQUES' | 'PHYSIQUE' | 'PROVIDENCE' | 'EQUIPMENT' | 'BEAST'>('OVERVIEW');
  const [selectedPhysiqueInspect, setSelectedPhysiqueInspect] = useState<MasterPhysiqueDefinition | null>(null);
  const [statsPanelTab, setStatsPanelTab] = useState<'SECONDARY' | 'ELEMENTS' | 'SOURCES'>('SECONDARY');
  const [elementFilter, setElementFilter] = useState<'ACTIVE' | 'BASE' | 'FUSION' | 'ALL'>('ACTIVE');
  const [showInactiveSources, setShowInactiveSources] = useState(false);
  const [inspectBeastOpen, setInspectBeastOpen] = useState(false);
  const [, setLiveTick] = useState(0);

  // Extended Special Physique Hub Sub-tabs & Filter States
  const [physiqueSubTab, setPhysiqueSubTab] = useState<'OVERVIEW' | 'CODEX_100' | 'MATCHUP_SIM' | 'DOMAIN'>('OVERVIEW');
  const [searchQuery, setSearchQuery] = useState('');
  const [archetypeFilter, setArchetypeFilter] = useState('ALL');
  const [rarityFilter, setRarityFilter] = useState('ALL');
  const [genderFilter, setGenderFilter] = useState('ALL');
  const [matchupOpponentId, setMatchupOpponentId] = useState('phy_rank_82_nether_ice');

  // Real-time countdown tick when viewing Physique Domain
  useEffect(() => {
    if (activeSection !== 'PHYSIQUE') return;
    const timer = window.setInterval(() => setLiveTick(n => n + 1), 1000);
    return () => window.clearInterval(timer);
  }, [activeSection]);

  // Equip / Use feedback animation states
  const [equipPulseSlot, setEquipPulseSlot] = useState<'WEAPON' | 'ROBE' | 'RING' | 'TREASURE' | null>(null);
  const [equipPulseTick, setEquipPulseTick] = useState(0);
  const [usedItemPulse, setUsedItemPulse] = useState<{ id: string; kind: 'EQUIP' | 'PILL'; tick: number } | null>(null);

  const handleAnimatedEquip = (item: InventoryItem) => {
    const slot = item.equipSlot || null;
    onEquipItem(item);
    setUsedItemPulse({ id: item.id, kind: 'EQUIP', tick: Date.now() });
    if (slot) {
      setEquipPulseSlot(slot);
      setEquipPulseTick(t => t + 1);
      window.setTimeout(() => {
        setEquipPulseSlot(prev => (prev === slot ? null : prev));
      }, 950);
    }
    window.setTimeout(() => {
      setUsedItemPulse(prev => (prev?.id === item.id ? null : prev));
    }, 750);
  };

  const handleAnimatedUsePill = (item: InventoryItem) => {
    onUsePill(item);
    setUsedItemPulse({ id: item.id, kind: 'PILL', tick: Date.now() });
    window.setTimeout(() => {
      setUsedItemPulse(prev => (prev?.id === item.id ? null : prev));
    }, 700);
  };

  const switchSection = (next: typeof activeSection) => {
    if (next === activeSection) return;
    sounds.playClick();
    setActiveSection(next);
  };

  const hasTech = hasActiveTechnique(cultivator.techniques);
  const joinedSect = FIFTY_SECTS.find(s => s.id === cultivator.sectId) || null;
  const discipleRankObj = DISCIPLE_RANKS[Math.min(DISCIPLE_RANKS.length - 1, cultivator.discipleRank || 0)];
  const aptitudeScore = calculateCultivatorAptitude(cultivator);

  const getStageLabel = (stage: 'EARLY' | 'MID' | 'LATE' | 'PEAK') => {
    if (cultivator.language === 'de') {
      return stage === 'EARLY' ? 'Früh' : stage === 'MID' ? 'Mitte' : stage === 'LATE' ? 'Spät' : 'Gipfel';
    }
    if (cultivator.language === 'en') {
      return stage === 'EARLY' ? 'Early' : stage === 'MID' ? 'Mid' : stage === 'LATE' ? 'Late' : 'Peak';
    }
    return stage === 'EARLY' ? 'Sơ Kỳ' : stage === 'MID' ? 'Trung Kỳ' : stage === 'LATE' ? 'Hậu Kỳ' : 'Viên Mãn';
  };

  const stats = calculateCultivatorStats(cultivator);
  const totalVitality = stats.vitality;
  const totalQi = stats.qi;
  const totalDharmaAtk = stats.dharmaAtk;
  const totalPhysAtk = stats.physAtk;
  const totalDharmaDef = stats.dharmaDef;
  const totalPhysDef = stats.physDef;

  const currentPrimaryPhysique = PHYSIQUE_REGISTRY[cultivator.specialPhysique?.id] || PHYSIQUE_REGISTRY['physique_nine_yang'];
  const currentSecondaryPhysique = cultivator.physiqueState?.secondaryId
    ? PHYSIQUE_REGISTRY[cultivator.physiqueState.secondaryId]
    : null;
  const soulMajorIdx = Math.max(0, cultivator.cores?.cores?.HON_TU?.majorIndex ?? 0);
  const magickaMajorIdx = Math.max(0, cultivator.cores?.cores?.PHAP_TU?.majorIndex ?? 0);
  const domainReqs = getDomainRequirements(currentPrimaryPhysique, soulMajorIdx, magickaMajorIdx);
  const evilQiMods = getEvilPhysiqueQiModifiers(currentPrimaryPhysique);
  const domainCooldownLeftSec = Math.max(
    0,
    Math.ceil(((cultivator.physiqueState?.domainCooldownUntil || 0) - Date.now()) / 1000)
  );

  const isSecondaryUnlocked = cultivator.magicka.majorIndex >= 2 || cultivator.corporia.majorIndex >= 2;
  const currentAwakenStageNum = cultivator.physiqueState?.awakeningStage || 1;
  const nextAwakenStage = Array.isArray(currentPrimaryPhysique?.awakeningStages) 
    ? currentPrimaryPhysique.awakeningStages.find(s => s.stage === currentAwakenStageNum + 1)
    : undefined;

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-300">
      {/* Top Navigation Bar of Dongfu with Return Button */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center gap-3">
          <button
            onClick={onReturnToMap}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.returnToMap}</span>
          </button>
          <div className="h-4 w-px bg-slate-700" />
          <h2 className="font-serif font-bold text-base text-slate-100 whitespace-nowrap shrink-0">
            {t.dongfu}
          </h2>
        </div>

        {/* Section Navigation inside Dongfu */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => switchSection('OVERVIEW')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer ${
              activeSection === 'OVERVIEW'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm shadow-amber-500/15'
                : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {t.cultivatorProfile}
          </button>
          <button
            onClick={() => switchSection('REALM')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'REALM'
                ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400 shadow-sm shadow-cyan-500/15'
                : 'bg-slate-950/60 text-cyan-400/90 border-slate-800 hover:text-cyan-300 hover:border-slate-700'
            }`}
          >
            <GitBranch className="h-3.5 w-3.5 text-cyan-400" />
            <span>{t.realmTab}</span>
          </button>
          <button
            onClick={() => switchSection('TECHNIQUES')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'TECHNIQUES'
                ? 'bg-sky-500/25 text-sky-200 border-sky-400 shadow-sm shadow-sky-500/15'
                : 'bg-slate-950/60 text-sky-400/90 border-slate-800 hover:text-sky-300 hover:border-slate-700'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 text-sky-400" />
            <span>{t.techniquesTab}</span>
          </button>
          <button
            onClick={() => switchSection('PHYSIQUE')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'PHYSIQUE'
                ? 'bg-amber-500/25 text-amber-200 border-amber-400 shadow-sm shadow-amber-500/15'
                : 'bg-slate-950/60 text-amber-400/90 border-slate-800 hover:text-amber-300 hover:border-slate-700'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>{t.physiqueTab}</span>
          </button>
          <button
            onClick={() => switchSection('PROVIDENCE')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'PROVIDENCE'
                ? 'bg-purple-500/25 text-purple-200 border-purple-400 shadow-sm shadow-purple-500/15'
                : 'bg-slate-950/60 text-purple-400/90 border-slate-800 hover:text-purple-300 hover:border-slate-700'
            }`}
          >
            <Compass className="h-3.5 w-3.5 text-purple-400" />
            <span>{t.providenceTab}</span>
          </button>
          <button
            onClick={() => switchSection('EQUIPMENT')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer ${
              activeSection === 'EQUIPMENT'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-sm shadow-cyan-500/15'
                : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {t.equipment}
          </button>
          <button
            onClick={() => switchSection('BEAST')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all duration-200 active:scale-[0.97] cursor-pointer ${
              activeSection === 'BEAST'
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 shadow-sm shadow-purple-500/15'
                : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {t.spiritBeast}
          </button>
        </div>
      </div>

      {/* Animated Active Section Container */}
      <div key={activeSection} className="animate-dongfu-panel flex flex-col gap-6">
      {/* ======================================================== */}
      {/* 1. SECTION: READ-ONLY CULTIVATOR PROFILE OVERVIEW        */}
      {/* ======================================================== */}
      {activeSection === 'OVERVIEW' && (
        <div className="flex flex-col gap-6">
          {/* Header Card: Streamlined Cultivator Identity (Single-Elevation, Zero Nested Boxes) */}
          <div className="p-5 sm:p-6 rounded-2xl border border-slate-800 bg-slate-900/80 flex flex-col lg:flex-row gap-6 items-center">
            <div className="relative shrink-0">
              {cultivator.appearance ? (
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 flex items-center justify-center">
                  <UnifiedAvatarPreview
                    appearance={cultivator.appearance}
                    mode="PORTRAIT"
                  />
                </div>
              ) : (
                <img
                  src="/src/assets/images/overmortal_cultivator_portrait_1791174716319.jpg"
                  alt={cultivator.name}
                  referrerPolicy="no-referrer"
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border border-slate-700"
                />
              )}
            </div>

            <div className="flex-1 min-w-0 flex flex-col gap-2.5 text-center lg:text-left">
              <div className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2.5 gap-y-1 text-xs text-slate-400">
                <h1 className="text-xl sm:text-2xl font-serif font-bold text-slate-100">{cultivator.name}</h1>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-amber-300 font-medium">{cultivator.title}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-300">
                  {cultivator.gender === 'MALE' ? msg('Nam Tu', 'Male', 'Männlich') : msg('Nữ Tu', 'Female', 'Weiblich')}
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-300">
                  {joinedSect
                    ? `${lang === 'en' ? joinedSect.name : lang === 'de' ? joinedSect.germanName : joinedSect.vietnameseName} (${lang === 'en' ? discipleRankObj.name : lang === 'de' ? discipleRankObj.germanName : discipleRankObj.vietnameseName})`
                    : msg('Tán Tu', 'Rogue Cultivator', 'Freier Kultivierer')}
                </span>
                {aptitudeScore > 0 && (
                  <>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="font-mono text-cyan-300 tabular-nums">
                      {msg('Tư Chất', 'Aptitude', 'Begabung')} {aptitudeScore}/100
                      {(cultivator.aptitudePillProgressPercent || 0) > 0 && (
                        <span className="text-amber-300">
                          {' '}
                          (+{Math.min(5, Math.floor((cultivator.aptitudePillProgressPercent || 0) / 100))}/5 · {cultivator.aptitudePillProgressPercent || 0}%)
                        </span>
                      )}
                    </span>
                  </>
                )}
              </div>

              {/* Special Physique Summary Line (Hairline-separated, no nested box) */}
              <div className="pt-2.5 border-t border-slate-800/80 flex flex-col gap-1">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-0.5 text-xs">
                  <span className="text-slate-400">{t.physique}:</span>
                  <span className="text-amber-300 font-serif font-semibold">
                    {lang === 'en'
                      ? currentPrimaryPhysique.englishName
                      : lang === 'de'
                      ? currentPrimaryPhysique.germanName
                      : currentPrimaryPhysique.vietnameseName}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="font-mono text-slate-300 tabular-nums">
                    Rank {currentPrimaryPhysique.potentialRank}/100
                  </span>
                  {currentAwakenStageNum > 1 && (
                    <>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="font-mono text-cyan-300 tabular-nums">
                        {msg('Thức Tỉnh Tầng', 'Awakening Tier', 'Erweckung')} {currentAwakenStageNum}
                      </span>
                    </>
                  )}
                </div>
                {currentPrimaryPhysique.description && (
                  <p className="text-[11px] text-slate-400 line-clamp-1">{currentPrimaryPhysique.description}</p>
                )}
              </div>
            </div>

            {/* Clean Hairline-Divided Key Metrics (no nested bordered boxes) */}
            <div className="flex lg:flex-col items-stretch gap-4 lg:gap-2.5 pt-3 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-800/80 shrink-0 tabular-nums w-full lg:w-auto justify-around">
              <div className="flex flex-col lg:items-end text-center lg:text-right">
                <span className="text-[11px] text-slate-400">
                  {msg('Lực Chiến Thực Tế', 'Combat Power', 'Kampfkraft')}
                </span>
                <span className="font-mono text-emerald-400 font-bold text-base">
                  {stats.effectiveCombatPower.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col lg:items-end text-center lg:text-right">
                <span className="text-[11px] text-slate-400">{t.spiritStones}</span>
                <span className="font-mono text-amber-300 font-bold text-sm">
                  {cultivator.spiritStones.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-col lg:items-end text-center lg:text-right">
                <span className="text-[11px] text-slate-400">{t.daoPoints}</span>
                <span className="font-mono text-cyan-300 font-bold text-sm">
                  {cultivator.daoPoints.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Lục Đại Thuộc Tính (6 Primary Attributes) + Derived Secondary / 18 Elements / Sources */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Activity className="h-4 w-4 text-amber-400" />
                <span>{t.sixAttributes}</span>
              </h3>
              <span className="text-[11px] text-slate-400">
                {msg(
                  '6 chỉ số chính dẫn xuất toàn bộ chỉ số phụ chiến đấu & tu luyện',
                  '6 primary attributes drive all derived combat & cultivation stats',
                  '6 Hauptattribute steuern alle abgeleiteten Werte'
                )}
              </span>
            </div>

            {/* 6 Primary Attributes Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 tabular-nums">
              {PRIMARY_SIX_META.map(meta => (
                <div
                  key={meta.key}
                  className={`p-3.5 bg-slate-900/70 rounded-xl border ${meta.borderColorClass} flex flex-col justify-between`}
                >
                  <span className="text-xs text-slate-400 mb-1">
                    {lang === 'en' ? meta.nameEn : lang === 'de' ? meta.nameDe : meta.nameVi}
                  </span>
                  <span className={`font-mono text-lg font-bold ${meta.textColorClass}`}>
                    {stats.primaryStats[meta.key].toLocaleString()}
                  </span>
                  <span className="text-[10px] text-slate-500 mt-1 leading-snug">
                    {lang === 'en' ? meta.descEn : lang === 'de' ? meta.descDe : meta.descVi}
                  </span>
                </div>
              ))}
            </div>

            {/* Sub-panel Switcher: Secondary Stats | 18 Elements | Breakdown Sources */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
                {([
                  { id: 'SECONDARY', label: msg('Chỉ Số Phụ', 'Derived Stats', 'Abgeleitete Werte') },
                  { id: 'ELEMENTS', label: msg('Nguyên Tố (18 Hệ)', 'Elements (18)', 'Elemente (18)') },
                  { id: 'SOURCES', label: msg('Nguồn Cộng Hưởng', 'Stat Sources', 'Quellen') }
                ] as const).map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatsPanelTab(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      statsPanelTab === tab.id
                        ? 'bg-slate-800 text-amber-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="text-[11px] text-slate-400 flex items-center gap-2">
                <span>{msg('Hệ chủ đạo:', 'Main Element:', 'Hauptelement:')}</span>
                <span className={`font-semibold ${ELEMENT_REGISTRY[stats.elements.primaryElement].textColorClass}`}>
                  {getLocalizedElementName(stats.elements.primaryElement, lang)}
                </span>
                {stats.elements.secondaryElement && (
                  <>
                    <span aria-hidden="true" className="text-slate-600">/</span>
                    <span className={ELEMENT_REGISTRY[stats.elements.secondaryElement].textColorClass}>
                      {getLocalizedElementName(stats.elements.secondaryElement, lang)}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Tab 1: Derived Secondary Stats (strictly hides zero and unawakened/locked stats) */}
            {statsPanelTab === 'SECONDARY' && (() => {
              const isSoulActive = cultivator.cores?.cores?.HON_TU?.state === 'ACTIVE';
              const isMagActive = cultivator.cores?.cores?.PHAP_TU?.state === 'ACTIVE';
              const hasSpiritBeast = Boolean(cultivator.spiritBeast?.name);

              const statGroups: Array<{
                id: string;
                title: string;
                colorClass: string;
                icon: React.ReactNode;
                items: Array<{ label: string; value: string; valueClass: string }>;
              }> = [
                {
                  id: 'offense',
                  title: msg('Tấn Công & Xuyên Phá', 'Offense & Penetration', 'Angriff & Durchdringung'),
                  colorClass: 'text-rose-300',
                  icon: <Swords className="h-3.5 w-3.5" />,
                  items: [
                    { visible: totalPhysAtk > 0, label: msg('Công Vật Lý', 'Phys ATK', 'Phys-ANG'), value: totalPhysAtk.toLocaleString(), valueClass: 'text-amber-200' },
                    { visible: stats.armorPenetrationPercent > 0, label: msg('Xuyên Giáp', 'Armor Pen', 'Rüst.-Durchdr.'), value: `${stats.armorPenetrationPercent}%`, valueClass: 'text-slate-100' },
                    { visible: totalDharmaAtk > 0, label: msg('Công Pháp Lực', 'Dharma ATK', 'Dharma-ANG'), value: totalDharmaAtk.toLocaleString(), valueClass: 'text-indigo-200' },
                    { visible: stats.dharmaPenetrationPercent > 0, label: msg('Xuyên Pháp', 'Dharma Pen', 'Dharma-Durchdr.'), value: `${stats.dharmaPenetrationPercent}%`, valueClass: 'text-slate-100' },
                    { visible: stats.mentalAtk > 0, label: msg('Công Tinh Thần', 'Mental ATK', 'Geistes-ANG'), value: stats.mentalAtk.toLocaleString(), valueClass: 'text-purple-200' },
                    { visible: isSoulActive && stats.mentalPenetrationPercent > 0, label: msg('Xuyên Hồn', 'Mental Pen', 'Seelen-Durchdr.'), value: `${stats.mentalPenetrationPercent}%`, valueClass: 'text-purple-200' },
                    { visible: stats.critRate > 0, label: msg('Tỉ Lệ Bạo Kích', 'Crit Rate', 'Krit-Rate'), value: `${(stats.critRate * 100).toFixed(1)}%`, valueClass: 'text-amber-300' },
                    { visible: stats.critRate > 0 && stats.critDamagePercent > 0, label: msg('Sát Thương Bạo', 'Crit DMG', 'Krit-SCH'), value: `${stats.critDamagePercent}%`, valueClass: 'text-amber-300' },
                    { visible: stats.accuracyPercent > 0, label: msg('Chính Xác', 'Accuracy', 'Genauigkeit'), value: `${stats.accuracyPercent}%`, valueClass: 'text-slate-100' }
                  ].filter(item => item.visible)
                },
                {
                  id: 'defense',
                  title: msg('Phòng Thủ & Sinh Tồn', 'Defense & Survival', 'Verteidigung & Überleben'),
                  colorClass: 'text-emerald-300',
                  icon: <Shield className="h-3.5 w-3.5" />,
                  items: [
                    { visible: totalVitality > 0, label: msg('Sinh Lực Tối Đa', 'Max HP', 'Max. LP'), value: totalVitality.toLocaleString(), valueClass: 'text-rose-200' },
                    { visible: stats.hpRegen > 0, label: msg('Hồi Sinh Lực', 'HP Regen', 'LP-Reg.'), value: `+${stats.hpRegen.toLocaleString()}`, valueClass: 'text-emerald-300' },
                    { visible: stats.maxQi > 0, label: msg('Chân Nguyên', 'Qi Pool', 'Qi-Kap.'), value: `${totalQi.toLocaleString()} / ${stats.maxQi.toLocaleString()}`, valueClass: 'text-cyan-200' },
                    { visible: stats.qiRegen > 0, label: msg('Hồi Chân Nguyên', 'Qi Regen', 'Qi-Reg.'), value: `+${stats.qiRegen.toLocaleString()}`, valueClass: 'text-cyan-300' },
                    { visible: totalPhysDef > 0, label: msg('Thủ Vật Lý', 'Phys DEF', 'Phys-VER'), value: totalPhysDef.toLocaleString(), valueClass: 'text-slate-100' },
                    { visible: totalDharmaDef > 0, label: msg('Thủ Pháp Lực', 'Dharma DEF', 'Dharma-VER'), value: totalDharmaDef.toLocaleString(), valueClass: 'text-slate-100' },
                    { visible: stats.mentalDef > 0, label: msg('Thủ Tinh Thần', 'Mental DEF', 'Geistes-VER'), value: stats.mentalDef.toLocaleString(), valueClass: 'text-purple-200' },
                    { visible: isSoulActive && stats.soulShield > 0, label: msg('Hồn Thuẫn', 'Soul Shield', 'Seelenschild'), value: stats.soulShield.toLocaleString(), valueClass: 'text-purple-200' },
                    { visible: stats.critResistancePercent > 0, label: msg('Kháng Bạo Kích', 'Crit Resist', 'Krit-Res.'), value: `${stats.critResistancePercent}%`, valueClass: 'text-slate-100' },
                    { visible: stats.tribulationMitigationPercent > 0, label: msg('Kháng Thiên Kiếp', 'Tribulation Res.', 'Trübsal-Schutz'), value: `${stats.tribulationMitigationPercent}%`, valueClass: 'text-emerald-300' }
                  ].filter(item => item.visible)
                },
                {
                  id: 'tempo',
                  title: msg('Nhịp Điệu Chiến Đấu', 'Tempo & Tactical', 'Tempo & Taktik'),
                  colorClass: 'text-sky-300',
                  icon: <Wind className="h-3.5 w-3.5" />,
                  items: [
                    { visible: stats.speed > 0, label: msg('Tốc Độ', 'Speed', 'Tempo'), value: stats.speed.toLocaleString(), valueClass: 'text-sky-200' },
                    { visible: stats.evasionPercent > 0, label: msg('Tỉ Lệ Né Tránh', 'Evasion', 'Ausweichen'), value: `${stats.evasionPercent}%`, valueClass: 'text-sky-200' },
                    { visible: stats.counterRatePercent > 0, label: msg('Tỉ Lệ Phản Đòn', 'Counter Rate', 'Konterrate'), value: `${stats.counterRatePercent}%`, valueClass: 'text-teal-200' },
                    { visible: stats.reflection > 0, label: msg('Chỉ Số Phản Đòn', 'Reflection', 'Reflexion'), value: stats.reflection.toLocaleString(), valueClass: 'text-teal-200' },
                    { visible: stats.reaction > 0, label: msg('Phản Ứng', 'Reaction', 'Reaktion'), value: stats.reaction.toLocaleString(), valueClass: 'text-purple-200' },
                    { visible: isSoulActive && stats.divineSense > 0, label: msg('Thần Thức', 'Divine Sense', 'Göttl. Sinn'), value: stats.divineSense.toLocaleString(), valueClass: 'text-purple-200' }
                  ].filter(item => item.visible)
                },
                {
                  id: 'cultivation',
                  title: msg('Tu Luyện & Cơ Duyên', 'Cultivation & Mastery', 'Kultivierung & Meisterschaft'),
                  colorClass: 'text-amber-300',
                  icon: <Gauge className="h-3.5 w-3.5" />,
                  items: [
                    { visible: isMagActive && stats.qiRatePerSec > 0, label: msg('Tốc Độ Tụ Khí', 'Qi Absorption', 'Qi-Rate'), value: `+${stats.qiRatePerSec.toFixed(1)}/s`, valueClass: 'text-cyan-200' },
                    { visible: stats.cultivationEfficiencyPercent > 0, label: msg('Hiệu Suất Tu', 'Cultivation', 'Kultivierung'), value: `${stats.cultivationEfficiencyPercent}%`, valueClass: 'text-sky-200' },
                    { visible: stats.comprehensionRatePercent > 0, label: msg('Tốc Độ Ngộ Đạo', 'Comprehension', 'Verständnis'), value: `${stats.comprehensionRatePercent}%`, valueClass: 'text-emerald-200' },
                    { visible: stats.fortuneDropPercent > 0, label: msg('Tỉ Lệ Rơi Đồ', 'Drop Fortune', 'Beuteglück'), value: `+${stats.fortuneDropPercent}%`, valueClass: 'text-amber-200' },
                    { visible: stats.forgeAlchemyBonusPercent > 0, label: msg('Đan / Rèn Khí', 'Alchemy / Forge', 'Alchemie / Schm.'), value: `+${stats.forgeAlchemyBonusPercent}%`, valueClass: 'text-orange-200' },
                    { visible: hasSpiritBeast && stats.beastAffinityBonusPercent > 0, label: msg('Cộng Hưởng Thú', 'Beast Affinity', 'Bestienbindung'), value: `+${stats.beastAffinityBonusPercent}%`, valueClass: 'text-teal-200' },
                    { visible: isSoulActive && stats.soulExpMultiplier > 1, label: msg('Hệ Số Hồn EXP', 'Soul EXP Mult.', 'Seelen-EXP-Faktor'), value: `×${stats.soulExpMultiplier.toFixed(2)}`, valueClass: 'text-purple-200' }
                  ].filter(item => item.visible)
                }
              ].filter(group => group.items.length > 0);

              if (statGroups.length === 0) {
                return (
                  <p className="text-xs text-slate-400 py-4 text-center">
                    {msg('Chưa có chỉ số phụ phát sinh.', 'No active derived stats yet.', 'Noch keine aktiven abgeleiteten Werte.')}
                  </p>
                );
              }

              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 tabular-nums text-xs">
                  {statGroups.map(group => (
                    <div key={group.id} className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 flex flex-col gap-2">
                      <h4 className={`text-xs font-semibold ${group.colorClass} border-b border-slate-800 pb-2 flex items-center gap-1.5`}>
                        {group.icon}
                        <span>{group.title}</span>
                      </h4>
                      <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
                        {group.items.map(item => (
                          <div key={item.label} className="flex justify-between gap-2">
                            <span className="text-slate-400 truncate">{item.label}</span>
                            <span className={`font-mono shrink-0 ${item.valueClass}`}>{item.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* Tab 2: 18-Element Xianxia Affinity & Resistance (hides 0% entries in Active view) */}
            {statsPanelTab === 'ELEMENTS' && (() => {
              const pEl = stats.elements.primaryElement;
              const sEl = stats.elements.secondaryElement;
              const counters = getElementCounterTargets(pEl);
              const list: ElementId[] =
                elementFilter === 'BASE'
                  ? BASE_ELEMENT_IDS
                  : elementFilter === 'FUSION'
                  ? FUSION_ELEMENT_IDS
                  : elementFilter === 'ALL'
                  ? ALL_ELEMENT_IDS
                  : ALL_ELEMENT_IDS.filter(
                      id =>
                        id === pEl ||
                        (id === sEl && ((stats.elements.amplification[id] || 0) > 0 || (stats.elements.resistance[id] || 0) > 0)) ||
                        (stats.elements.amplification[id] || 0) > 0 ||
                        (stats.elements.resistance[id] || 0) > 0
                    );
              const shown = list.length > 0 ? list : [pEl];

              return (
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <p className="text-slate-400">
                      {msg('Tương khắc chủ đạo:', 'Primary Matchup:', 'Haupt-Konter:')}{' '}
                      <span className="text-emerald-300">
                        +25% {msg('trước', 'vs', 'gegen')} {counters.strongAgainst.slice(0, 4).map(id => getLocalizedElementName(id, lang)).join(', ') || msg('Không', 'None', 'Keine')}
                      </span>
                      {' · '}
                      <span className="text-rose-300">
                        −20% {msg('bởi', 'by', 'durch')} {counters.weakAgainst.slice(0, 4).map(id => getLocalizedElementName(id, lang)).join(', ') || msg('Không', 'None', 'Keine')}
                      </span>
                    </p>
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
                      {([
                        { id: 'ACTIVE', label: msg('Đang có', 'Active', 'Aktiv') },
                        { id: 'BASE', label: msg('7 Cơ bản', '7 Base', '7 Basis') },
                        { id: 'FUSION', label: msg('11 Hợp thành', '11 Fusion', '11 Fusion') },
                        { id: 'ALL', label: msg('Tất cả 18', 'All 18', 'Alle 18') }
                      ] as const).map(f => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setElementFilter(f.id)}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            elementFilter === f.id
                              ? 'bg-slate-800 text-cyan-200'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 tabular-nums text-xs">
                    {shown.map(id => {
                      const def = ELEMENT_REGISTRY[id];
                      const amp = Math.round(stats.elements.amplification[id] || 0);
                      const res = Math.round(stats.elements.resistance[id] || 0);
                      const hasBonus = amp > 0 || res > 0;
                      return (
                        <div
                          key={id}
                          className={`p-3 rounded-xl bg-slate-900/60 border ${
                            id === pEl ? def.borderColorClass : 'border-slate-800'
                          } flex flex-col gap-1`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className={`font-semibold truncate ${def.textColorClass}`}>
                              {getLocalizedElementName(id, lang)}
                            </span>
                            {id === pEl && (
                              <span className="text-[10px] text-amber-300 shrink-0">{msg('Chính', 'Main', 'Haupt')}</span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-500">{getLocalizedElementFormula(id, lang)}</span>
                          {hasBonus ? (
                            <div className="flex flex-wrap gap-x-2 font-mono text-[11px] pt-0.5">
                              {amp > 0 && <span className="text-amber-300">+{amp}%</span>}
                              {res > 0 && <span className="text-cyan-300">{msg('Kháng', 'Res', 'Res')} {res}%</span>}
                            </div>
                          ) : (
                            <span className="text-[10px] text-slate-500 pt-0.5">
                              {id === pEl ? msg('Hệ gốc', 'Base', 'Basis') : msg('Chưa tăng', 'None', 'Keine')}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Tab 3: Single Breakdown Sources List (defaults to active-only, toggleable) */}
            {statsPanelTab === 'SOURCES' && (() => {
              const activeSources = stats.activeBreakdowns.filter(b => b.active);
              const displayedSources = showInactiveSources ? stats.activeBreakdowns : activeSources;
              return (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-400 tabular-nums">
                      {activeSources.length} / {stats.activeBreakdowns.length}{' '}
                      {msg('hệ thống đang hoạt động', 'active systems', 'aktive Systeme')}
                    </span>
                    {activeSources.length < stats.activeBreakdowns.length && (
                      <button
                        type="button"
                        onClick={() => setShowInactiveSources(v => !v)}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {showInactiveSources
                          ? msg('Chỉ hiện đang bật', 'Active only', 'Nur aktive')
                          : msg('Hiện cả chưa mở', 'Show locked', 'Gesperrte zeigen')}
                      </button>
                    )}
                  </div>
                  {displayedSources.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">
                      {msg('Chưa có nguồn cộng hưởng nào đang hoạt động.', 'No active stat sources yet.', 'Noch keine aktiven Bonusquellen.')}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                      {displayedSources.map(src => (
                        <div
                          key={src.id}
                          className={`p-3 rounded-xl border ${
                            src.active ? 'bg-slate-900/70 border-slate-700/80' : 'bg-slate-950/50 border-slate-800/70 opacity-70'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-slate-100 truncate">
                              {lang === 'en' ? src.labelEn : lang === 'de' ? src.labelDe : src.labelVi}
                            </span>
                            {!src.active && (
                              <span className="text-[10px] font-mono text-slate-500 shrink-0">
                                {msg('Chưa mở', 'Locked', 'Gesperrt')}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1">
                            {lang === 'en' ? src.summaryEn : lang === 'de' ? src.summaryDe : src.summaryVi}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Compact 4-Core Realms Summary (hide empty 0/1000 bar for unprogressed locked cores) */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
            {([
              { key: 'PHAP_TU' as const, realms: MAGICKA_REALMS, bar: 'bg-cyan-400', label: msg('Pháp Tu', 'Magicka', 'Magicka') },
              { key: 'THE_TU' as const, realms: CORPORIA_REALMS, bar: 'bg-amber-400', label: msg('Thể Tu', 'Corporia', 'Körper') },
              { key: 'KHI_TU' as const, realms: SWORD_QI_REALMS, bar: 'bg-rose-400', label: msg('Khí Tu', 'Weapon Qi', 'Waffen-Qi') },
              { key: 'HON_TU' as const, realms: SOUL_REALMS, bar: 'bg-purple-400', label: msg('Hồn Tu', 'Soul', 'Seele') }
            ]).map(entry => {
              const core = cultivator.cores?.cores?.[entry.key];
              const isActive = core?.state === 'ACTIVE';
              const maj = Math.max(0, core?.majorIndex ?? 0);
              const sub = Math.max(1, core?.subLevel ?? 1);
              const realm = entry.realms[Math.min(entry.realms.length - 1, maj)];
              const cur = Math.floor(core?.currentExp || 0);
              const max = Math.max(1, core?.maxExp || 1000);
              const hasProgress = isActive || maj > 0 || sub > 1 || cur > 0;
              const pct = Math.min(100, Math.floor((cur / max) * 100));

              if (!hasProgress) {
                return (
                  <div
                    key={entry.key}
                    className="p-4 rounded-xl bg-slate-900/45 border border-slate-800/70 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-semibold text-slate-400">{entry.label}</span>
                    <span className="text-[11px] text-slate-500">
                      {msg('Chưa mở khóa', 'Locked', 'Gesperrt')}
                    </span>
                  </div>
                );
              }

              return (
                <div key={entry.key} className={`p-4 rounded-xl bg-slate-900/75 border border-slate-800 flex flex-col gap-2 ${!isActive ? 'opacity-80' : ''}`}>
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                      <span>{entry.label}</span>
                      <span className={`font-mono text-[10px] ${isActive ? 'text-emerald-400' : 'text-slate-500'}`}>
                        · {isActive ? msg('Đã mở', 'ACTIVE', 'AKTIV') : msg('Khóa', 'LOCKED', 'GESPERRT')}
                      </span>
                    </span>
                    <span className="font-mono text-slate-400 tabular-nums">
                      {getStageLabel(getStageFromSubLevel(sub))} ({sub}/10)
                    </span>
                  </div>
                  <div className="font-serif font-bold text-slate-100 text-sm">
                    {lang === 'en' ? realm.name : lang === 'de' ? realm.germanName : realm.vietnameseName}
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 tabular-nums">
                    <span>{cur.toLocaleString()} / {max.toLocaleString()}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className={`h-full ${isActive ? entry.bar : 'bg-slate-600'}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1B. SECTION: REALM PANEL (Replaces Four Cores)           */}
      {/* ======================================================== */}
      {activeSection === 'REALM' && (
        <RealmPanel
          cultivator={cultivator}
          onCirculateBreath={onCirculateBreath}
          breathStreak={breathStreak}
          breathEfficiencyLabel={breathEfficiencyLabel}
          breathResetSecondsLeft={breathResetSecondsLeft}
          breathExhausted={breathExhausted}
          onMinorBreakthrough={core => onMinorBreakthrough(core)}
          onTriggerStageQuiz={onTriggerStageQuiz}
          onTriggerMajorTribulation={(core, unarmed) => onTriggerMajorTribulation(core, unarmed)}
          onTriggerHeartDemonTrial={onTriggerHeartDemonTrial || (() => {})}
          onGoToWorldMap={onReturnToMap}
          onStopTempering={onStopTempering || (() => {})}
          onTakeMedicinalBath={onTakeMedicinalBath || (() => {})}
          onEatBeastMeat={onEatBeastMeat || (() => {})}
          onUnlockDipperNode={onUnlockDipperNode || (() => {})}
          onBreakthroughDipperStar={onBreakthroughDipperStar || (() => {})}
          onFeedNatalSword={onFeedNatalSword || (() => {})}
          onComprehendSwordStele={onComprehendSwordStele || (() => {})}
          onAbsorbSoulOrb={onAbsorbSoulOrb || (() => {})}
          onSelectActiveSpirit={onSelectActiveSpirit || (() => {})}
          onUpgradeSoulBanner={onUpgradeSoulBanner || (() => {})}
          onAwakenCore={onAwakenCore}
        />
      )}

      {/* ======================================================== */}
      {/* 1C. SECTION: TECHNIQUES PANEL                            */}
      {/* ======================================================== */}
      {activeSection === 'TECHNIQUES' && (
        <TechniquesPanel
          cultivator={cultivator}
          onUpgradeTechnique={onUpgradeTechnique}
          onResolveTechniqueLayerQuiz={onResolveTechniqueLayerQuiz || (() => {})}
          onForgetTechnique={onForgetTechnique || (() => {})}
          techniqueQuizCooldowns={techniqueQuizCooldowns}
          onLearnTechnique={onLearnTechnique || (() => {})}
          onGoToSectMarket={onGoToSectMarket || onReturnToMap}
          onGoToSecretRealm={onGoToSecretRealm || onReturnToMap}
        />
      )}

      {/* ======================================================== */}
      {/* 2. SECTION: SPECIAL PHYSIQUE HUB */}
      {/* ======================================================== */}
      {activeSection === 'PHYSIQUE' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          {/* Sub-Navigation Tabs inside Special Physique Hub */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-900/90 rounded-2xl border border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setPhysiqueSubTab('OVERVIEW')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer flex items-center gap-2 ${
                  physiqueSubTab === 'OVERVIEW'
                    ? 'bg-amber-500/25 text-amber-200 border-amber-400 shadow-xs'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>{msg('Chính Thể & Thức Tỉnh', 'Primary & Awakening', 'Hauptkörper & Erwachen')}</span>
              </button>

              <button
                onClick={() => setPhysiqueSubTab('CODEX_100')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer flex items-center gap-2 ${
                  physiqueSubTab === 'CODEX_100'
                    ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400 shadow-xs'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                <Layers className="h-3.5 w-3.5 text-cyan-400" />
                <span>{msg('Bách Thể Đồ Lục (100 Thể Chất)', '100-Physique Codex', '100-Körper-Kodex')}</span>
              </button>

              <button
                onClick={() => setPhysiqueSubTab('MATCHUP_SIM')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer flex items-center gap-2 ${
                  physiqueSubTab === 'MATCHUP_SIM'
                    ? 'bg-rose-500/25 text-rose-200 border-rose-400 shadow-xs'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                <Swords className="h-3.5 w-3.5 text-rose-400" />
                <span>{msg('Đài Luận Đạo Tương Khắc', 'Counter Matchup Arena', 'Konter-Arena')}</span>
              </button>

              <button
                onClick={() => setPhysiqueSubTab('DOMAIN')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition-all cursor-pointer flex items-center gap-2 ${
                  physiqueSubTab === 'DOMAIN'
                    ? 'bg-purple-500/25 text-purple-200 border-purple-400 shadow-xs'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                <FlameKindling className="h-3.5 w-3.5 text-purple-400" />
                <span>{msg('Lĩnh Vực Thể Chất', 'Physique Domain', 'Körper-Domäne')}</span>
              </button>
            </div>

            {/* Quick Gender Affinity Indicator */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 hidden sm:inline">
                {msg('Giới tính tu sĩ:', 'Cultivator Gender:', 'Geschlecht:')}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 border border-slate-700 font-semibold flex items-center gap-1.5 text-xs">
                <User className="h-3.5 w-3.5 text-cyan-400" />
                <span>{cultivator.gender === 'MALE' ? msg('Nam Tu', 'Male', 'Männlich') : msg('Nữ Tu', 'Female', 'Weiblich')}</span>
              </span>
            </div>
          </div>

          {/* ================= SUB-TAB 1: OVERVIEW & AWAKENING ================= */}
          <div key={physiqueSubTab} className="animate-dongfu-subtab flex flex-col gap-6">
          {physiqueSubTab === 'OVERVIEW' && (
            <div className="flex flex-col gap-6">
              {/* Gender Harmony & Stat Explanation Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950/90 via-slate-900/90 to-slate-950 border border-amber-500/30 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl border ${
                    stats.genderHarmonyMultiplier >= 1.05 
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' 
                      : 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                  }`}>
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-200">
                        {msg('Độ Tương Hợp Giới Tính:', 'Gender Harmony:', 'Geschlechter-Harmonie:')}
                      </span>
                      <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded border ${
                        stats.genderHarmonyMultiplier >= 1.05
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}>
                        {stats.genderHarmonyLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {lang === 'vi'
                        ? (currentPrimaryPhysique.genderConfig?.reconciliationMethod ||
                           'Giới tính không phải rào cản tuyệt đối! Âm Dương tương sinh tương khắc, có thể điều hòa qua đan dược hoặc biến dị.')
                        : msg(
                            '',
                            'Yin & Yang harmonize across all physiques; resonance can be refined through elixirs or bloodline awakening.',
                            'Yin & Yang harmonieren über alle Körper hinweg durch Alchemie und Erwachen.'
                          )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-right">
                    <span className="text-[10px] text-slate-500 block">
                      {msg('Thực Lực Chiến Đấu', 'Combat Power', 'Kampfkraft')}
                    </span>
                    <span className="font-mono text-emerald-400 font-bold text-sm">{stats.effectiveCombatPower.toLocaleString()}</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-right">
                    <span className="text-[10px] text-slate-500 block">
                      {msg('Tiềm Năng Thiên Phú', 'Innate Potential', 'Potenzial')}
                    </span>
                    <span className="font-mono text-amber-300 font-bold text-sm">Rank {currentPrimaryPhysique.potentialRank}/100</span>
                  </div>
                </div>
              </div>

              {/* Main Showcase of Primary & Secondary Physique */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Primary Physique Box */}
            <div className="lg:col-span-7 p-6 rounded-2xl border border-amber-500/40 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4">
                  <div>
                    <span className="text-[11px] text-amber-400 font-semibold block mb-0.5">
                      {msg('CHÍNH THỂ (PRIMARY PHYSIQUE)', 'PRIMARY PHYSIQUE', 'HAUPTKÖRPER')}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
                      <span>{lang === 'vi' ? currentPrimaryPhysique.vietnameseName : currentPrimaryPhysique.englishName}</span>
                      {lang === 'vi' && (
                        <span className="text-xs font-normal text-slate-400 font-sans">({currentPrimaryPhysique.englishName})</span>
                      )}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono">
                      Rank {currentPrimaryPhysique.potentialRank}/100
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-800 text-slate-300 uppercase">
                      {currentPrimaryPhysique.rarity}
                    </span>
                  </div>
                </div>

                {/* Lore & Description */}
                <p className="text-xs text-slate-300 leading-relaxed mb-4">{currentPrimaryPhysique.description}</p>
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800/80 mb-4 text-[11px] text-slate-400 italic">
                  "{currentPrimaryPhysique.lore}"
                </div>

                {/* Key Attributes & Affinities */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs mb-4">
                  <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block mb-0.5">{msg('Nhóm Phẩm Chất', 'Archetype', 'Archetyp')}</span>
                    <span className="font-semibold text-slate-200">{currentPrimaryPhysique.archetype}</span>
                  </div>
                  <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block mb-0.5">{msg('Giới Tính Thuận', 'Affinity', 'Affinität')}</span>
                    <span className="font-semibold text-slate-200">
                      {currentPrimaryPhysique.genderAffinity === 'MALE_DOMINANT'
                        ? msg('Thuận Dương (Nam)', 'Yang (Male)', 'Yang (Männlich)')
                        : currentPrimaryPhysique.genderAffinity === 'FEMALE_DOMINANT'
                        ? msg('Thuận Âm (Nữ)', 'Yin (Female)', 'Yin (Weiblich)')
                        : msg('Hỗn Nguyên (Cả hai)', 'Neutral (Both)', 'Neutral (Beide)')}
                    </span>
                  </div>
                  <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block mb-0.5">{msg('Hiệu Suất Pháp Tu', 'Magicka Eff.', 'Magicka-Eff.')}</span>
                    <span className="font-mono font-semibold text-cyan-300">
                      {(currentPrimaryPhysique.cultivationPathAffinity.magickaEfficiency * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block mb-0.5">{msg('Hiệu Suất Thể Tu', 'Corporia Eff.', 'Körper-Eff.')}</span>
                    <span className="font-mono font-semibold text-rose-300">
                      {(currentPrimaryPhysique.cultivationPathAffinity.corporiaEfficiency * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>

                {/* Compatibility Tags */}
                <div className="flex flex-col gap-1.5 text-xs mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-[11px] shrink-0">
                      {msg('Công Pháp Tương Hợp (+25%):', 'Synergistic Arts (+25%):', 'Synergetische Künste (+25%):')}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {currentPrimaryPhysique.compatibleArtTags.map(tag => (
                        <span key={tag} className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  {currentPrimaryPhysique.conflictingArtTags.length > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 text-[11px] shrink-0">
                        {msg('Xung Khắc Khí Huyết (-40%):', 'Conflicting Arts (-40%):', 'Konfliktkünste (-40%):')}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {currentPrimaryPhysique.conflictingArtTags.map(tag => (
                          <span key={tag} className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 text-[10px]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Awakening Progress & Action */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-slate-400 block">
                    {msg('Cảnh Giới Thức Tỉnh:', 'Awakening Stage:', 'Erweckungsstufe:')}{' '}
                    <span className="text-amber-300 font-bold font-mono">
                      {msg('Tầng', 'Stage', 'Stufe')} {currentAwakenStageNum} / {currentPrimaryPhysique.awakeningStages.length}
                    </span>
                  </span>
                  {nextAwakenStage && (
                    <span className="text-[11px] text-slate-500">
                      {msg('Tầng kế', 'Next', 'Nächste')} ({nextAwakenStage.vietnameseName}): {msg('Cần', 'Requires', 'Benötigt')} {nextAwakenStage.requiredDaoPoints} {t.daoPoints}
                    </span>
                  )}
                </div>

                {nextAwakenStage ? (
                  <button
                    onClick={onAwakenPhysique}
                    disabled={cultivator.daoPoints < nextAwakenStage.requiredDaoPoints}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                      cultivator.daoPoints >= nextAwakenStage.requiredDaoPoints
                        ? 'bg-amber-500/20 text-amber-200 border-amber-500/50 hover:bg-amber-500/30 shadow-md shadow-amber-500/10'
                        : 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    {msg('Đột Phá Thức Tỉnh Tầng Kế', 'Awaken Next Stage', 'Nächste Stufe erwecken')}
                  </button>
                ) : (
                  <span className="text-xs text-emerald-400 font-semibold">
                    {msg('Đã Thức Tỉnh Đại Viên Mãn', 'Fully Awakened', 'Vollständig erwacht')}
                  </span>
                )}
              </div>
            </div>

            {/* Secondary Physique Slot & Synergy Status */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                    <div>
                      <span className="text-[11px] text-cyan-400 font-semibold block">
                        {msg('PHỤ THỂ (SECONDARY PHYSIQUE)', 'SECONDARY PHYSIQUE', 'ZWEITKÖRPER')}
                      </span>
                      <h4 className="font-serif font-bold text-slate-100">
                        {currentSecondaryPhysique
                          ? (lang === 'vi' ? currentSecondaryPhysique.vietnameseName : currentSecondaryPhysique.englishName)
                          : msg('Chưa Khảm Nạp Phụ Thể', 'No Secondary Physique', 'Kein Zweitkörper')}
                      </h4>
                    </div>

                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      isSecondaryUnlocked 
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' 
                        : 'bg-slate-800 text-slate-500 border-slate-700'
                    }`}>
                      {isSecondaryUnlocked
                        ? msg('Ô Khảm Đã Khai Mở', 'Slot Unlocked', 'Freigeschaltet')
                        : msg('Khóa: Cần Kết Đan Kỳ', 'Locked: Golden Core Req.', 'Gesperrt: Goldener Kern')}
                    </span>
                  </div>

                  {currentSecondaryPhysique ? (
                    <div className="flex flex-col gap-2 text-xs mb-4">
                      <p className="text-slate-400 text-[11px]">{currentSecondaryPhysique.description}</p>
                      
                      {/* Conflict / Synergy indicator */}
                      <div className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${
                        stats.isConflicting
                          ? 'bg-rose-500/10 border-rose-500/40 text-rose-300'
                          : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                      }`}>
                        <span>
                          {stats.isConflicting
                            ? msg('Cảnh Báo: Xung Đột Khí Huyết (-25% Toàn Chỉ Số)', 'Conflict Warning (-25% All Stats)', 'Konfliktwarnung (-25% Werte)')
                            : msg('Cộng Hưởng Thể Chất (+15% Sức Mạnh)', 'Physique Resonance (+15% Power)', 'Körper-Resonanz (+15% Kraft)')}
                        </span>
                        <span className="font-mono font-bold">{stats.isConflicting ? '-25%' : '+15%'}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-500 text-center italic mb-4">
                      {isSecondaryUnlocked
                        ? msg(
                            'Đạo hữu có thể chọn thêm một thể chất phụ để dung hợp sức mạnh (hiệu suất 50%).',
                            'Fuse a secondary physique at 50% efficiency to gain resonance bonuses.',
                            'Verschmelze einen Zweitkörper mit 50% Effizienz.'
                          )
                        : msg(
                            'Hãy đột phá lên Kết Đan Kỳ (Pháp tu) hoặc Kim Thân (Thể tu) để khai mở đan điền thứ hai.',
                            'Reach Golden Core (Magicka) or Golden Body (Corporia) to unlock the secondary physique slot.',
                            'Erreiche Goldener Kern oder Goldener Körper, um den Zweitplatz freizuschalten.'
                          )}
                    </div>
                  )}
                </div>

                {isSecondaryUnlocked && (() => {
                  const candidateIds = Array.from(
                    new Set([
                      'physique_indestructible_gold',
                      ...(cultivator.unlockedPhysiqueIds || [])
                    ])
                  ).filter(id => id !== currentPrimaryPhysique.id && Boolean(PHYSIQUE_REGISTRY[id]));
                  return (
                    <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs text-slate-400">
                        {msg('Chọn phụ thể đã ngộ:', 'Select discovered secondary:', 'Zweitkörper wählen:')}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={currentSecondaryPhysique?.id || ''}
                          onChange={e => {
                            const val = e.target.value || null;
                            onEquipSecondaryPhysique(val);
                            sounds.playBreakthrough();
                          }}
                          className="px-2.5 py-1.5 text-xs rounded-lg bg-slate-950 border border-slate-700 text-cyan-200 cursor-pointer"
                        >
                          <option value="">{msg('-- Không khảm phụ thể --', '-- Unequip Secondary --', '-- Kein Zweitkörper --')}</option>
                          {candidateIds.map(pid => {
                            const p = PHYSIQUE_REGISTRY[pid];
                            const pName = lang === 'en' ? p.englishName : lang === 'de' ? p.germanName : p.vietnameseName;
                            return (
                              <option key={pid} value={pid}>
                                {pName} (R{p.potentialRank})
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Transformation Rules */}
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <GitBranch className="h-4 w-4 text-orange-400" />
                    <h4 className="font-serif font-bold text-slate-100 text-xs">
                      {msg('Huyết Mạch Chuyển Hóa & Tiến Hóa', 'Bloodline Evolution & Mutation', 'Blutlinien-Evolution')}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-400 mb-3">
                    {msg(
                      'Chuyển hóa thể chất lên bậc cao hơn hoặc dung hợp biến dị khi đủ điều kiện thức tỉnh và linh thạch.',
                      'Evolve your physique to a higher tier once awakening and spirit stone requirements are met.',
                      'Entwickle deinen Körper auf eine höhere Stufe.'
                    )}
                  </p>

                  {currentPrimaryPhysique.transformationRules.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {currentPrimaryPhysique.transformationRules.map(rule => (
                        <div key={rule.targetPhysiqueId} className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs flex flex-col gap-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-amber-300">{rule.targetPhysiqueName}</span>
                            <span className="font-mono text-[10px] text-emerald-400">
                              {msg('Tỷ lệ:', 'Rate:', 'Rate:')} {(rule.successRate * 100).toFixed(0)}%
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500">
                            {msg('Rủi ro:', 'Risk:', 'Risiko:')} {rule.riskDescription}
                          </span>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[10px] text-slate-400 font-mono">
                              {msg('Chi phí:', 'Cost:', 'Kosten:')} {rule.requiredStones} {t.spiritStones}
                            </span>
                            <button
                              onClick={() => {
                                onTransformPhysique(rule.targetPhysiqueId);
                                sounds.playBreakthrough();
                              }}
                              disabled={cultivator.spiritStones < rule.requiredStones || currentAwakenStageNum < rule.requiredAwakeningStage}
                              className="px-2.5 py-1 text-[10px] font-semibold rounded bg-orange-500/20 text-orange-300 border border-orange-500/40 hover:bg-orange-500/30 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              {msg('Khởi Động Chuyển Hóa', 'Initiate Evolution', 'Evolution starten')}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 text-[11px] text-slate-500 italic bg-slate-950/50 rounded-xl border border-slate-800 text-center">
                      {msg(
                        'Thể chất này đã đạt tới bản nguyên tối cao, không có nhánh tiến hóa thấp hơn.',
                        'This physique has reached its apex origin with no further evolution branches.',
                        'Dieser Körper hat seinen höchsten Ursprung erreicht.'
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Awakening Tree Details */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Layers className="h-4 w-4 text-amber-400" />
              <span>{msg('Tiến Trình Cửu Trọng Thức Tỉnh (Awakening Tree)', 'Ninefold Awakening Progression', 'Neunfacher Erweckungsbaum')}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentPrimaryPhysique.awakeningStages.map(stage => {
                const isUnlocked = stage.stage <= currentAwakenStageNum;
                const reqRealm = MAGICKA_REALMS[stage.requiredRealmIndex];
                const reqRealmLabel = reqRealm
                  ? (lang === 'en' ? reqRealm.name : lang === 'de' ? reqRealm.germanName : reqRealm.vietnameseName)
                  : '-';
                return (
                  <div
                    key={stage.stage}
                    className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                      isUnlocked
                        ? 'bg-amber-500/10 border-amber-500/50 shadow-xs'
                        : 'bg-slate-900/60 border-slate-800 opacity-60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-200">
                          {msg('Tầng', 'Stage', 'Stufe')} {stage.stage}: {stage.vietnameseName}
                        </span>
                        {isUnlocked && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                      </div>
                      <p className="text-xs text-slate-400 mb-3">{stage.description}</p>
                      
                      {stage.unlockedPassives.map(pas => (
                        <div key={pas.id} className="p-2 bg-slate-950/60 rounded-lg border border-slate-800/80 text-[11px] mb-1.5">
                          <span className="font-semibold text-amber-300 block mb-0.5">{pas.vietnameseName}</span>
                          <span className="text-slate-400">{pas.description}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 text-[10px] text-slate-500 flex justify-between mt-2">
                      <span>{msg('Cảnh giới:', 'Realm:', 'Reich:')} {reqRealmLabel}</span>
                      <span>{msg('Khuếch đại:', 'Boost:', 'Bonus:')} +{(stage.statMultiplierBonus * 100).toFixed(0)}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 2: 100-PHYSIQUE CODEX BROWSER ================= */}
      {physiqueSubTab === 'CODEX_100' && (
        <div className="flex flex-col gap-5">
          {/* Codex Search & Filters */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-serif font-bold text-slate-100 flex items-center gap-2">
                  <Layers className="h-5 w-5 text-cyan-400" />
                  <span>{msg('Bách Thể Đồ Lục (100 Thể Chất Tu Tiên)', '100-Physique Immortal Codex', '100-Körper-Kodex')}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {msg(
                    'Hệ thống Data-driven hỗ trợ mở rộng 100+ thể chất. Rank 1-100 là Tiềm Năng Thiên Phú, không phải sức mạnh tuyệt đối!',
                    'Explore 100+ cultivation physiques. Potential Rank (1–100) reflects innate ceiling, not absolute combat outcome.',
                    'Erkunde über 100 Kultivierungskörper. Potenzialrang (1–100) spiegelt Talent wider, keine absolute Kampfkraft.'
                  )}
                </p>
              </div>

              {/* Search input */}
              <div className="relative min-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder={msg('Tìm kiếm thể chất, nguyên tố...', 'Search physique, element...', 'Körper, Element suchen...')}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50"
                />
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 text-xs">
              <span className="text-slate-500 text-[11px] shrink-0 flex items-center gap-1">
                <Filter className="h-3 w-3" /> {msg('Phẩm Loại:', 'Archetype:', 'Archetyp:')}
              </span>
              {[
                { key: 'ALL', label: msg('Tất Cả', 'All', 'Alle') },
                { key: 'ELEMENTAL', label: msg('Ngũ Hành / Dị Tố', 'Elemental', 'Elementar') },
                { key: 'BODY_TEMPER', label: msg('Thể Phách / Nhục Thân', 'Body Tempering', 'Körperhärtung') },
                { key: 'DAO_VESSEL', label: msg('Đạo Thể / Thần Hồn', 'Dao Vessel / Soul', 'Dao-Gefäß') },
                { key: 'ANCIENT_BEAST', label: msg('Thần Thú / Man Hoang', 'Ancient Beast', 'Urbestie') },
                { key: 'TEMPORAL', label: msg('Không Gian / Luân Hồi', 'Spatial / Temporal', 'Raum & Zeit') },
                { key: 'PRIMORDIAL', label: msg('Hỗn Độn / Hồng Hoang', 'Chaos / Primordial', 'Chaos / Urzeit') }
              ].map(f => (
                <button
                  key={f.key}
                  onClick={() => setArchetypeFilter(f.key)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer border ${
                    archetypeFilter === f.key
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                      : 'bg-slate-950/50 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Rarity & Gender Filter */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 text-[11px]">{msg('Cấp bậc:', 'Tier:', 'Stufe:')}</span>
                <select
                  value={rarityFilter}
                  onChange={e => setRarityFilter(e.target.value)}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs"
                >
                  <option value="ALL">{msg('Mọi Cấp Bậc', 'All Tiers', 'Alle Stufen')}</option>
                  <option value="MORTAL">{msg('Phàm Thể (Mortal)', 'Mortal', 'Sterblich')}</option>
                  <option value="SPIRIT">{msg('Linh Thể (Spirit)', 'Spirit', 'Geist')}</option>
                  <option value="KING">{msg('Vương Thể (King)', 'King', 'König')}</option>
                  <option value="SACRED">{msg('Thánh Thể (Sacred)', 'Sacred', 'Heilig')}</option>
                  <option value="EMPEROR">{msg('Đế Thể (Emperor)', 'Emperor', 'Kaiser')}</option>
                  <option value="IMMORTAL">{msg('Tiên Thể (Immortal)', 'Immortal', 'Unsterblich')}</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 text-[11px]">{msg('Giới tính thuận:', 'Affinity:', 'Affinität:')}</span>
                <select
                  value={genderFilter}
                  onChange={e => setGenderFilter(e.target.value)}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs"
                >
                  <option value="ALL">{msg('Mọi Giới Tính', 'All Affinities', 'Alle')}</option>
                  <option value="MALE_DOMINANT">{msg('Thuận Dương (Nam)', 'Yang (Male)', 'Yang (Männlich)')}</option>
                  <option value="FEMALE_DOMINANT">{msg('Thuận Âm (Nữ)', 'Yin (Female)', 'Yin (Weiblich)')}</option>
                  <option value="NEUTRAL">{msg('Hỗn Nguyên / Trung Tính', 'Neutral', 'Neutral')}</option>
                  <option value="DUAL">{msg('Âm Dương Song Tu', 'Yin-Yang Dual', 'Yin-Yang Dual')}</option>
                </select>
              </div>

              <span className="text-slate-500 text-[11px] ml-auto">
                {msg('Hiển thị', 'Showing', 'Zeige')}{' '}
                <span className="font-mono text-cyan-400 font-semibold">{
                  filterPhysiques({ archetype: archetypeFilter, rarity: rarityFilter, genderAffinity: genderFilter, search: searchQuery }).length
                }</span>{' '}
                {msg('thể chất', 'physiques', 'Körper')}
              </span>
            </div>
          </div>

          {/* 100-Physique Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {filterPhysiques({ archetype: archetypeFilter, rarity: rarityFilter, genderAffinity: genderFilter, search: searchQuery }).map(phy => {
              const isCurrent = cultivator.specialPhysique?.id === phy.id;
              const rarityBadgeColor = 
                phy.rarity === 'IMMORTAL' ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' :
                phy.rarity === 'EMPEROR' ? 'bg-purple-500/20 text-purple-300 border-purple-500/50' :
                phy.rarity === 'SACRED' ? 'bg-rose-500/20 text-rose-300 border-rose-500/50' :
                phy.rarity === 'KING' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40' :
                phy.rarity === 'SPIRIT' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' :
                'bg-slate-800 text-slate-400 border-slate-700';

              return (
                <div
                  key={phy.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
                    isCurrent
                      ? 'bg-amber-500/15 border-amber-400 shadow-md shadow-amber-500/10 ring-1 ring-amber-400/50'
                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border ${rarityBadgeColor}`}>
                        Rank {phy.potentialRank}
                      </span>
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider">{phy.rarity}</span>
                    </div>

                    <h4 className="font-serif font-bold text-slate-100 text-sm mb-0.5">
                      {lang === 'vi' ? phy.vietnameseName : phy.englishName}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-sans block mb-2">
                      {lang === 'vi' ? phy.englishName : phy.vietnameseName}
                    </span>

                    <p className="text-[11px] text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                      {phy.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {phy.tags.slice(0, 3).map(tg => (
                        <span key={tg} className="px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 text-[9px] border border-slate-800">
                          {tg}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedPhysiqueInspect(phy)}
                      className="w-full px-2.5 py-1.5 text-[11px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Info className="h-3.5 w-3.5 text-cyan-400" />
                      <span>{msg('Xem Chi Tiết Đồ Lục', 'Inspect Details', 'Details ansehen')}</span>
                    </button>
                    {isCurrent && (
                      <span className="shrink-0 px-2 py-1 text-[10px] font-bold rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        {msg('Đang Mang', 'Active', 'Aktiv')}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= SUB-TAB 3: MATCHUP SIMULATOR ================= */}
      {physiqueSubTab === 'MATCHUP_SIM' && (() => {
        const opponentDef = getPhysiqueById(matchupOpponentId);
        const report = evaluatePhysiqueMatchup(currentPrimaryPhysique, opponentDef, stats);

        return (
          <div className="flex flex-col gap-6">
            {/* Header Explaining Potential Rank != Combat Power */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-950 border border-rose-500/30 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Swords className="h-5 w-5 text-rose-400" />
                <h3 className="font-serif font-bold text-slate-100 text-base">
                  {msg(
                    'Đài Luận Đạo Tương Khắc: Tiềm Năng Rank ≠ Lực Chiến Tuyệt Đối',
                    'Counter Matchup Arena: Potential Rank ≠ Absolute Combat Power',
                    'Konter-Arena: Potenzialrang ≠ Absolute Kampfkraft'
                  )}
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {msg(
                  'Trong giới tu tiên, một thể chất Rank 60 hoàn toàn có thể áp chế thể chất Rank 85-90 nếu khắc hệ hoặc đánh cận chiến. Hãy chọn một đối thủ bên dưới để kiểm định tương khắc.',
                  'In cultivation duels, elemental counters and melee suppression allow a lower-ranked physique to defeat higher-ranked foes. Select an opponent below to simulate.',
                  'In Kultivierungsduellen können Elementarkonter einen niedrigeren Rang über einen höheren siegen lassen.'
                )}
              </p>
            </div>

            {/* Matchup Arena Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Left: Player Physique */}
              <div className="md:col-span-5 p-5 rounded-2xl bg-slate-900/90 border border-amber-500/40 flex flex-col gap-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-[11px] text-amber-400 font-semibold uppercase">
                    {msg('Bản Tôn (Phe Ta)', 'Your Physique', 'Dein Körper')}
                  </span>
                  <span className="font-mono text-xs font-bold text-amber-300 px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40">
                    Rank {currentPrimaryPhysique.potentialRank}
                  </span>
                </div>

                <div>
                  <h4 className="font-serif font-bold text-slate-100 text-base">
                    {lang === 'vi' ? currentPrimaryPhysique.vietnameseName : currentPrimaryPhysique.englishName}
                  </h4>
                  <span className="text-xs text-slate-400">
                    {lang === 'vi' ? currentPrimaryPhysique.englishName : currentPrimaryPhysique.vietnameseName}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1 text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                    {msg('Hệ:', 'Type:', 'Typ:')} {currentPrimaryPhysique.archetype}
                  </span>
                  {currentPrimaryPhysique.tags.map(tg => (
                    <span key={tg} className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      {tg}
                    </span>
                  ))}
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs">
                  <span className="text-slate-400 block mb-1">{msg('Lợi Thế Sát Thương:', 'Damage Advantage:', 'Schadensvorteil:')}</span>
                  <span className="font-mono text-emerald-400 font-bold text-base">+{report.attackerAdvantagePercent}%</span>
                </div>
              </div>

              {/* Middle: VS Clash Badge */}
              <div className="md:col-span-2 flex flex-col items-center justify-center gap-2 text-center py-2">
                <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-rose-500/60 flex items-center justify-center shadow-lg text-rose-400 font-serif font-bold text-base animate-pulse">
                  VS
                </div>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                  report.verdict === 'ATTACKER_FAVORED' 
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                    : report.verdict === 'DEFENDER_FAVORED'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}>
                  {report.verdict === 'ATTACKER_FAVORED'
                    ? msg('Phe Ta Chiếm Thế', 'Favored', 'Im Vorteil')
                    : report.verdict === 'DEFENDER_FAVORED'
                    ? msg('Đối Thủ Áp Chế', 'Disadvantaged', 'Unterlegen')
                    : msg('Cân Bằng Thế Trận', 'Even Match', 'Ausgeglichen')}
                </span>
              </div>

              {/* Right: Opponent Physique Selector */}
              <div className="md:col-span-5 p-5 rounded-2xl bg-slate-900/90 border border-cyan-500/40 flex flex-col gap-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-[11px] text-cyan-400 font-semibold uppercase">
                    {msg('Đối Thủ Luận Đạo', 'Opponent Physique', 'Gegnerischer Körper')}
                  </span>
                  <span className="font-mono text-xs font-bold text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/40">
                    Rank {opponentDef.potentialRank}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <select
                    value={matchupOpponentId}
                    onChange={e => setMatchupOpponentId(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs font-semibold focus:outline-none focus:border-cyan-500"
                  >
                    {getAllPhysiques().map(phy => (
                      <option key={phy.id} value={phy.id}>
                        [Rank {phy.potentialRank}] {lang === 'vi' ? phy.vietnameseName : phy.englishName} ({phy.archetype})
                      </option>
                    ))}
                  </select>
                  <span className="text-xs text-slate-400">
                    {lang === 'vi' ? opponentDef.englishName : opponentDef.vietnameseName}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1 text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                    {msg('Hệ:', 'Type:', 'Typ:')} {opponentDef.archetype}
                  </span>
                  {opponentDef.tags.map((tg: string) => (
                    <span key={tg} className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {tg}
                    </span>
                  ))}
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs">
                  <span className="text-slate-400 block mb-1">{msg('Lợi Thế Đối Phương:', 'Opponent Advantage:', 'Gegnervorteil:')}</span>
                  <span className="font-mono text-rose-400 font-bold text-base">+{report.defenderAdvantagePercent}%</span>
                </div>
              </div>
            </div>

            {/* Tactical Analysis Report */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-cyan-400" />
                <h4 className="text-xs font-semibold text-slate-200">
                  {msg('Báo Cáo Tương Khắc & Phân Tích Thực Chiến', 'Tactical Counter Analysis', 'Taktische Analyse')}
                </h4>
              </div>

              <p className="text-xs text-slate-300 font-medium leading-relaxed bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80">
                {report.tacticalAnalysis}
              </p>

              {report.countersApplied.length > 0 && (
                <div className="flex flex-col gap-1.5 pt-2">
                  <span className="text-[11px] text-slate-400">
                    {msg('Các yếu tố tương khắc trực tiếp được kích hoạt:', 'Triggered direct counters:', 'Ausgelöste Kontereffekte:')}
                  </span>
                  {report.countersApplied.map((c, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] text-slate-300 flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* ================= SUB-TAB 4: DOMAIN POWER ================= */}
      {physiqueSubTab === 'DOMAIN' && (
        <div className="flex flex-col gap-6">
          {currentPrimaryPhysique.domainEffect ? (
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-950 border border-purple-500/40 flex flex-col gap-5 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[11px] text-purple-400 font-semibold block mb-0.5">
                    {msg('BẢN NGUYÊN LĨNH VỰC', 'ORIGIN PHYSIQUE DOMAIN', 'URSPRUNGSDOMÄNE')}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
                    <span>{lang === 'vi' ? currentPrimaryPhysique.domainEffect.vietnameseName : currentPrimaryPhysique.domainEffect.englishName}</span>
                    {lang === 'vi' && (
                      <span className="text-xs font-normal text-slate-400 font-sans">({currentPrimaryPhysique.domainEffect.englishName})</span>
                    )}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border font-mono ${
                    stats.isDomainActive 
                      ? 'bg-purple-500/20 text-purple-300 border-purple-500/50 animate-pulse' 
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {stats.isDomainActive
                      ? msg('Đang Khai Mở (Active)', 'Active', 'Aktiv')
                      : msg('Chưa Kích Hoạt', 'Inactive', 'Inaktiv')}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {currentPrimaryPhysique.domainEffect.description}
              </p>

              {/* Domain Buffs & Effects (Scaled by Soul + Qi Stage) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs tabular-nums">
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block mb-0.5">{msg('Mở Khóa Hồn Tu', 'Soul Realm Req.', 'Seelen-Stufe')}</span>
                  <span className={`font-mono font-bold text-sm ${soulMajorIdx >= DOMAIN_REQUIRED_SOUL_REALM_INDEX ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {soulMajorIdx >= DOMAIN_REQUIRED_SOUL_REALM_INDEX
                      ? msg('Hư Thần+ (Đạt)', 'Realm 4+ (Met)', 'Stufe 4+ (Erfüllt)')
                      : msg(`Tầng ${soulMajorIdx + 1}/4 (Khóa)`, `Realm ${soulMajorIdx + 1}/4 (Locked)`, `Stufe ${soulMajorIdx + 1}/4`)}
                  </span>
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block mb-0.5">{msg('Khuếch Đại Lĩnh Vực', 'Soul+Qi Boost', 'Domänen-Kraft')}</span>
                  <span className="font-mono text-emerald-400 font-bold text-sm">
                    +{domainReqs.scaledBonusAtkPercent}% ATK · +{domainReqs.scaledBonusDefPercent}% DEF (x{domainReqs.powerMultiplier})
                  </span>
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block mb-0.5">{msg('Tiêu Hao Chân Nguyên', 'Qi Energy Drain', 'Qi-Verbrauch')}</span>
                  <span className={`font-mono font-bold text-sm ${evilQiMods.isEvil ? 'text-rose-300' : 'text-cyan-300'}`}>
                    {domainReqs.activationQiCost} / -{domainReqs.upkeepQiPerSec} Qi/s
                  </span>
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block mb-0.5">{msg('Hồi Chiêu Theo Hồn Cảnh', 'Stage Cooldown', 'Abklingzeit')}</span>
                  <span className="font-mono text-purple-300 font-bold text-sm">
                    {Math.floor(domainReqs.cooldownSeconds / 60)}m {domainReqs.cooldownSeconds % 60}s
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-400 tabular-nums">
                  {soulMajorIdx < DOMAIN_REQUIRED_SOUL_REALM_INDEX ? (
                    <span className="text-amber-300">
                      {msg(
                        'Yêu cầu Hồn Tu đạt cảnh giới thứ 4 (Hư Thần) để khai mở Lĩnh Vực Thể Chất.',
                        'Reach Soul Core Realm 4 (Void Spirit) to unlock your Physique Domain.',
                        'Erreiche Seelenkern-Stufe 4 (Leerengeist), um deine Domäne freizuschalten.'
                      )}
                    </span>
                  ) : domainCooldownLeftSec > 0 && !stats.isDomainActive ? (
                    <span className="text-rose-300 font-mono">
                      {msg('Đang hồi chiêu Lĩnh Vực:', 'Cooldown remaining:', 'Abklingzeit:')}{' '}
                      {Math.floor(domainCooldownLeftSec / 60)}m {(domainCooldownLeftSec % 60).toString().padStart(2, '0')}s
                    </span>
                  ) : (
                    <span>
                      {msg('Chân Nguyên khả dụng:', 'Available Qi:', 'Verfügbares Qi:')}{' '}
                      <strong className="text-cyan-300 font-mono">{stats.qi} / {stats.maxQi}</strong>
                      {evilQiMods.isEvil ? ` (${msg('+40% tiêu hao Tà Thể', '+40% Evil cost', '+40% Böse-Kosten')})` : ''}
                    </span>
                  )}
                </div>

                <button
                  onClick={onToggleDomain}
                  disabled={
                    !stats.isDomainActive &&
                    (soulMajorIdx < DOMAIN_REQUIRED_SOUL_REALM_INDEX ||
                      domainCooldownLeftSec > 0 ||
                      stats.qi < domainReqs.activationQiCost)
                  }
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all shadow-lg ${
                    stats.isDomainActive
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 hover:bg-rose-500/30 cursor-pointer'
                      : soulMajorIdx >= DOMAIN_REQUIRED_SOUL_REALM_INDEX &&
                        domainCooldownLeftSec === 0 &&
                        stats.qi >= domainReqs.activationQiCost
                      ? 'bg-purple-500/25 text-purple-200 border-purple-400 hover:bg-purple-500/35 shadow-purple-500/10 cursor-pointer'
                      : 'bg-slate-900 text-slate-500 border-slate-800 cursor-not-allowed shadow-none'
                  }`}
                >
                  {stats.isDomainActive
                    ? msg('Thu Hồi Lĩnh Vực (Vào Hồi Chiêu)', 'Retract Domain (Starts Cooldown)', 'Domäne einziehen')
                    : msg('Khai Mở Lĩnh Vực Thể Chất', 'Activate Physique Domain', 'Domäne aktivieren')}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-xs text-slate-400 flex flex-col items-center gap-2">
              <FlameKindling className="h-8 w-8 text-slate-600 mb-1" />
              <span className="font-semibold text-slate-200 text-sm">
                {msg('Thể chất hiện tại chưa hình thành Lĩnh Vực riêng biệt', 'Current physique has not formed a unique Domain yet', 'Dieser Körper besitzt noch keine eigene Domäne')}
              </span>
              <p className="max-w-md text-slate-500">
                {msg(
                  'Lĩnh Vực Thể Chất thường xuất hiện ở các thể chất từ hàng Vương Thể (Rank 60+) trở lên hoặc sau khi thức tỉnh Tầng 2.',
                  'Physique Domains typically manifest on King-tier (Rank 60+) physiques or higher awakenings.',
                  'Körper-Domänen erscheinen meist ab Königs-Rang (60+) oder höherer Erweckung.'
                )}
              </p>
            </div>
          )}
        </div>
      )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2.5. SECTION: PROVIDENCE & DESTINY HUB */}
      {/* ======================================================== */}
      {activeSection === 'PROVIDENCE' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          {/* Header Banner & Reroll Trigger */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/40 via-slate-900 to-amber-950/30 border border-purple-500/40 flex flex-col md:flex-row items-center justify-between gap-5 shadow-xl">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
                  {msg('Tiên Thiên Mệnh Cách · Khí Vận Quy Tụ', 'Innate Destiny & Providence', 'Angeborenes Schicksal & Vorsehung')}
                </span>
                <span className="text-xs text-amber-400 font-mono">
                  {cultivator.destiny?.fatePattern?.archetypeName || msg('Đạo Gia Tiên Thể', 'Immortal Archetype', 'Unsterblicher Archetyp')}
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-100 flex items-center gap-2">
                <span>
                  {lang === 'vi'
                    ? (cultivator.destiny?.fatePattern?.vietnameseName || 'Ẩn Thế Chân Tiên')
                    : (cultivator.destiny?.fatePattern?.englishName || cultivator.destiny?.fatePattern?.name || 'Hidden Immortal')}
                </span>
                {lang === 'vi' && cultivator.destiny?.fatePattern?.englishName && (
                  <span className="text-xs font-sans text-slate-400 font-normal">
                    ({cultivator.destiny.fatePattern.englishName})
                  </span>
                )}
              </h3>
              <p className="text-xs text-slate-300 max-w-xl mt-1 leading-relaxed">
                {cultivator.destiny?.fatePattern?.corePhilosophy ||
                  msg(
                    'Tích cốc tụ khí, bất hiển sơn bất lộ thủy, chờ đợi phi thăng qua cửu trọng thiên kiếp.',
                    'Quietly gather heaven-and-earth Qi and await ascension through the Ninefold Heavenly Tribulation.',
                    'Sammle still Qi und warte auf den Aufstieg durch die himmlische Trübsal.'
                  )}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {onOpenDestinyRoll && (
                <button
                  onClick={onOpenDestinyRoll}
                  disabled={!canRerollDestiny}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-serif font-bold text-xs transition-all ${
                    canRerollDestiny
                      ? 'bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-500 hover:to-amber-500 text-slate-950 shadow-lg shadow-purple-950/50 cursor-pointer'
                      : 'bg-slate-900 border border-slate-700 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {canRerollDestiny ? <Compass className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  <span>
                    {canRerollDestiny
                      ? msg('Vào Đài Luận Mệnh (Reroll)', 'Enter Destiny Altar', 'Zum Schicksalsaltar')
                      : msg('Thiên Mệnh Đã Định (Đã Tu Luyện)', 'Destiny Sealed (Cultivating)', 'Schicksal besiegelt')}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Providence 6 Core Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: msg('Khí Vận', 'Providence', 'Vorsehung'), value: cultivator.destiny?.providence?.score ?? 88, color: 'text-amber-400', desc: msg('Quy tụ thiên tài địa bảo', 'Attracts rare treasures', 'Zieht Schätze an') },
              { label: msg('Phúc Duyên', 'Luck', 'Glück'), value: cultivator.destiny?.providence?.luck ?? 75, color: 'text-emerald-400', desc: msg('Vận may rớt đồ & kỳ ngộ', 'Drops & safe tribulations', 'Beute & Schutz') },
              { label: msg('Nhân Quả', 'Karma', 'Karma'), value: cultivator.destiny?.providence?.karma ?? 0, color: 'text-cyan-400', desc: msg('Đan xen ân oán giang hồ', 'Karmic fate balance', 'Karmisches Gleichgewicht') },
              { label: msg('Thiên Đạo Chú Ý', 'Heaven Attention', 'Himmelsblick'), value: cultivator.destiny?.providence?.heavenlyAttention ?? 45, color: 'text-purple-400', desc: msg('Ảnh hưởng số lôi kiếp', 'Scales lightning strikes', 'Beeinflusst Blitze') },
              { label: msg('Cơ Duyên Hệ Số', 'Opportunity', 'Gelegenheit'), value: `${cultivator.destiny?.providence?.opportunityAffinity ?? 1.7}x`, color: 'text-yellow-300', desc: msg('Tần suất gặp cơ duyên', 'Secret realm luck', 'Glücksfaktor') },
              { label: msg('Kiếp Nạn Hệ Số', 'Calamity', 'Katastrophe'), value: `${cultivator.destiny?.providence?.calamityAffinity ?? 0.8}x`, color: 'text-rose-400', desc: msg('Cường độ lôi kiếp', 'Tribulation intensity', 'Trübsalsintensität') }
            ].map((metric, idx) => (
              <div key={idx} className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col justify-between">
                <span className="text-[10px] text-slate-400 block mb-1">{metric.label}</span>
                <span className={`text-xl font-bold font-mono ${metric.color}`}>{metric.value}</span>
                <span className="text-[9px] text-slate-500 mt-1">{metric.desc}</span>
              </div>
            ))}
          </div>

          {/* 4 Innate Aptitudes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Spiritual Root */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-emerald-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <Sprout className="w-3.5 h-3.5" />
                  <span>{msg('Linh Căn (Spiritual Root)', 'Spiritual Root', 'Geisteswurzel')}</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-600/40 uppercase font-mono">
                  {cultivator.destiny?.spiritualRoot?.rarity || 'EARTH'}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-slate-100 mb-1">
                {lang === 'vi'
                  ? (cultivator.destiny?.spiritualRoot?.vietnameseName || 'Ly Hỏa Thuần Dương Căn')
                  : (cultivator.destiny?.spiritualRoot?.name || 'Pure Yang Fire Root')}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.spiritualRoot?.description || msg('Linh căn bẩm sinh dẫn tụ thiên địa linh khí.', 'Innate spiritual root drawing heaven-and-earth Qi.', 'Angeborene Geisteswurzel für Qi-Aufnahme.')}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] text-emerald-300">
                <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/30">
                  {msg('Độ Tinh Khiết:', 'Purity:', 'Reinheit:')} {cultivator.destiny?.spiritualRoot?.purity || 78}%
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/30">
                  {msg('Tốc Độ Hấp Thu:', 'Absorption:', 'Aufnahme:')} +{Math.round((cultivator.destiny?.spiritualRoot?.absorptionRateBonus || 0.45) * 100)}%
                </span>
              </div>
            </div>

            {/* 2. Bloodline */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-rose-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  <span>{msg('Huyết Mạch (Bloodline)', 'Bloodline', 'Blutlinie')}</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-600/40 uppercase font-mono">
                  {cultivator.destiny?.bloodline?.rarity || 'SAINT'}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-slate-100 mb-1">
                {lang === 'vi'
                  ? (cultivator.destiny?.bloodline?.vietnameseName || 'Thượng Cổ Thần Tộc Hoàng Kim Huyết')
                  : (cultivator.destiny?.bloodline?.name || 'Ancient Golden Bloodline')}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.bloodline?.description || msg('Huyết mạch cổ xưa tôi luyện nhục thân.', 'Ancient bloodline tempering mortal bone and sinew.', 'Uralte Blutlinie zur Körperhärtung.')}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] text-rose-300">
                <span className="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-700/30">
                  {msg('Độ Thức Tỉnh:', 'Awakening:', 'Erwachen:')} {cultivator.destiny?.bloodline?.purityPercentage || 85}%
                </span>
                <span className="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-700/30">
                  {msg('Huyết Áp Uy Lực:', 'Pressure:', 'Druck:')} {cultivator.destiny?.bloodline?.bloodlinePressure || 80}
                </span>
              </div>
            </div>

            {/* 3. Dao Bone */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-cyan-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{msg('Đạo Cốt (Dao Bone)', 'Dao Bone', 'Dao-Knochen')}</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-600/40 uppercase font-mono">
                  {cultivator.destiny?.daoBone?.rarity || 'PROFOUND'}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-slate-100 mb-1">
                {lang === 'vi'
                  ? (cultivator.destiny?.daoBone?.vietnameseName || 'Bách Luyện Kiếm Cốt')
                  : (cultivator.destiny?.daoBone?.name || 'Tempered Sword Bone')}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.daoBone?.description || msg('Ngộ tính thiên bẩm giúp tham ngộ công pháp thần tốc.', 'Innate Dao Bone accelerating technique comprehension.', 'Angeborener Dao-Knochen für schnelles Verständnis.')}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] text-cyan-300">
                <span className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-700/30">
                  {msg('Tuyệt Kĩ Tiên Thiên:', 'Innate Art:', 'Angeborene Kunst:')} {cultivator.destiny?.daoBone?.innateTechniqueName || 'Sword Heart'}
                </span>
                <span className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-700/30">
                  {msg('Tăng Ngộ Tính:', 'Comprehension:', 'Verständnis:')} +{Math.round((cultivator.destiny?.daoBone?.comprehensionBonusPercent || 0.2) * 100)}%
                </span>
              </div>
            </div>

            {/* 4. Soul Aptitude */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-purple-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-purple-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  <span>{msg('Thần Hồn (Soul Aptitude)', 'Soul Aptitude', 'Seelenkraft')}</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-600/40 uppercase font-mono">
                  {cultivator.destiny?.soulAptitude?.rarity || 'PROFOUND'}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-slate-100 mb-1">
                {lang === 'vi'
                  ? (cultivator.destiny?.soulAptitude?.vietnameseName || 'Thanh Minh Đạo Tâm Hồn')
                  : (cultivator.destiny?.soulAptitude?.name || 'Serene Dao Heart Soul')}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.soulAptitude?.description || msg('Thần hồn kiên định chống lại tâm ma và huyễn cảnh.', 'Steadfast spiritual soul resisting inner demons and illusions.', 'Standhafte Seele gegen Illusionen.')}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] text-purple-300 mb-2">
                <span className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-700/30">
                  {msg('Phạm Vi Thần Thức:', 'Divine Sense:', 'Geistsinn:')} {cultivator.destiny?.soulAptitude?.divineSenseRangeMeters || 80}m
                </span>
                <span className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-700/30">
                  {msg('Kháng Huyễn Cảnh:', 'Illusion Res:', 'Illusionsschutz:')} +{cultivator.destiny?.soulAptitude?.illusionResistancePercent || 35}%
                </span>
              </div>
              {(() => {
                const soulAff = evaluateDestinySoulAffinity(cultivator.destiny);
                return (
                  <div className={`text-[11px] font-mono tabular-nums px-2.5 py-1.5 rounded-lg border ${
                    soulAff.canAwakenSoul
                      ? 'bg-emerald-950/35 border-emerald-500/35 text-emerald-300'
                      : 'bg-rose-950/35 border-rose-500/35 text-rose-300'
                  }`}>
                    {soulAff.canAwakenSoul
                      ? msg(
                          `Thức Tỉnh Hồn Tu: Đạt (${soulAff.traitNameVi || 'Tư Chất Thiên+'}) · Tu Vi Hồn Tu ×${soulAff.soulExpMultiplier.toFixed(2)}`,
                          `Soul Core Unlocked (${soulAff.traitNameEn || 'Heaven+ Aptitude'}) · Soul EXP ×${soulAff.soulExpMultiplier.toFixed(2)}`,
                          `Seelenkern frei · Seelen-EXP ×${soulAff.soulExpMultiplier.toFixed(2)}`
                        )
                      : msg(
                          `Không Thể Thức Tỉnh Hồn Tu · Tu Vi Hồn Tu ×${soulAff.soulExpMultiplier.toFixed(2)} (Cần Mệnh Hồn hoặc Tư Chất Thiên+)`,
                          `Soul Core Sealed · Soul EXP ×${soulAff.soulExpMultiplier.toFixed(2)} (Needs Soul trait or Heaven+ aptitude)`,
                          `Seelenkern versiegelt · Seelen-EXP ×${soulAff.soulExpMultiplier.toFixed(2)}`
                        )}
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Starting Artifact & Starting Opportunity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/70 border border-amber-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" />
                  <span>{msg('Bản Mệnh Pháp Bảo Phong Ấn', 'Sealed Natal Artifact', 'Versiegeltes Geburtsartefakt')}</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-600/40 uppercase font-mono">
                  {cultivator.destiny?.startingArtifact?.visibleRarity || 'PROFOUND'}
                </span>
              </div>
              <h4 className="text-sm font-serif font-bold text-slate-100 mb-1">
                {lang === 'vi'
                  ? (cultivator.destiny?.startingArtifact?.vietnameseName || 'Cổ Kính Rỉ Đồng Phong Ấn')
                  : (cultivator.destiny?.startingArtifact?.name || 'Sealed Bronze Mirror')}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.startingArtifact?.description || msg('Pháp bảo cổ xưa ẩn chứa linh lực chờ giải phong.', 'Ancient sealed treasure awaiting spiritual unsealing.', 'Uraltes versiegeltes Artefakt.')}
              </p>
              {cultivator.destiny?.startingArtifact?.isSealed && (
                <div className="p-2 rounded bg-amber-950/40 border border-amber-600/30 text-[11px] text-amber-200">
                  <span className="font-semibold">{msg('Điều kiện giải phong:', 'Unseal condition:', 'Entsiegelung:')} </span>
                  <span>{cultivator.destiny.startingArtifact.unsealCondition || msg('Đột phá Trúc Cơ Đỉnh Phong', 'Reach Peak Foundation Establishment', 'Gipfel der Grundlagenbildung erreichen')}</span>
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-teal-500/30 flex flex-col justify-between gap-2.5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-teal-400 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{msg('Tiên Duyên Khởi Điểm', 'Starting Opportunity', 'Erste Gelegenheit')}</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-600/40 uppercase font-mono">
                    {cultivator.destiny?.startingOpportunity?.dangerLevel || 'MODERATE'}
                  </span>
                </div>
                <h4 className="text-sm font-serif font-bold text-slate-100 mb-1">
                  {lang === 'vi'
                    ? (cultivator.destiny?.startingOpportunity?.vietnameseName || 'Kiếm Trũng Vạn Táng')
                    : (cultivator.destiny?.startingOpportunity?.name || 'Sword Burial Mound')}
                </h4>
                <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                  {cultivator.destiny?.startingOpportunity?.description || msg('Cơ duyên cổ tích ẩn giấu truyền thừa.', 'Ancient ruins harboring forgotten cultivation legacies.', 'Antike Ruinen mit vergessenem Erbe.')}
                </p>

                {(() => {
                  const opp = cultivator.destiny?.startingOpportunity;
                  const synced = resolveOpportunityDestination(opp?.id, opp?.rarity);
                  const isDone = Boolean(
                    opp && cultivator.journeyState?.completedOpportunityIds?.includes(opp.id)
                  );
                  return (
                    <div className="p-2.5 rounded-lg bg-teal-950/40 border border-teal-600/30 text-[11px] text-teal-200 flex flex-col gap-1">
                      <div>
                        <span className="font-semibold text-amber-300">{msg('Ngoại Vực:', 'Outer Realm:', 'Äußeres Reich:')} </span>
                        <span>
                          {lang === 'en' ? synced.outerRealmLabel.en : lang === 'de' ? synced.outerRealmLabel.de : synced.outerRealmLabel.vi}
                        </span>
                        <span className="text-slate-400"> · {lang === 'en' ? synced.outerRealmPartHint.en : lang === 'de' ? synced.outerRealmPartHint.de : synced.outerRealmPartHint.vi}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-cyan-300">{msg('Du Hành Tinh Hải:', 'Journey Map:', 'Reisekarte:')} </span>
                        <span>
                          {lang === 'en' ? synced.journeyMapLabel.en : lang === 'de' ? synced.journeyMapLabel.de : synced.journeyMapLabel.vi}
                        </span>
                      </div>
                      <div className="text-slate-300">
                        <span className="font-semibold text-emerald-300">{msg('Phần Thưởng:', 'Rewards:', 'Belohnung:')} </span>
                        <span>{lang === 'en' ? synced.rewardSummary.en : lang === 'de' ? synced.rewardSummary.de : synced.rewardSummary.vi}</span>
                      </div>
                      {isDone && (
                        <div className="text-emerald-300 font-bold pt-0.5 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{msg('Đã Khai Mở Cơ Duyên Này!', 'Opportunity Completed!', 'Abgeschlossen!')}</span>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {onGoToSecretRealm && (
                  <button
                    type="button"
                    onClick={onGoToSecretRealm}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[11px] font-semibold cursor-pointer"
                  >
                    {msg('Tới Ngoại Vực', 'Go to Outer Realm', 'Zum Äußeren Reich')}
                  </button>
                )}
                {onGoToJourney && (
                  <button
                    type="button"
                    onClick={onGoToJourney}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-[11px] font-semibold cursor-pointer"
                  >
                    {msg('Đi Du Hành', 'Open Journey', 'Zur Reise')}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Synced Aptitude Pill & Lucky Sources Directory */}
          <div className="p-4 rounded-2xl bg-slate-900/75 border border-purple-500/25 flex flex-col gap-3">
            <h4 className="text-xs font-serif font-bold text-purple-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>{msg('Nguồn Nhận Đan Tư Chất & Phúc Duyên', 'Where to Earn Aptitude Pills & Lucky Drops', 'Quellen für Begabungspillen & Glück')}</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {getDestinySourceSummary(lang).map(item => (
                <div key={item.target} className="p-3 rounded-xl bg-slate-950/75 border border-slate-800 flex flex-col justify-between gap-2">
                  <div>
                    <div className="font-semibold text-amber-200 mb-1">{item.label}</div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (item.target === 'JOURNEY' && onGoToJourney) onGoToJourney();
                      else if (item.target === 'EXPEDITION' && onGoToSecretRealm) onGoToSecretRealm();
                      else if (item.target === 'SECT' && onGoToSectMarket) onGoToSectMarket();
                    }}
                    className="self-start text-[11px] font-semibold text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
                  >
                    {msg('Đi tới ngay →', 'Go there →', 'Dorthin →')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. SECTION: EQUIPMENT & INVENTORY */}
      {/* ======================================================== */}
      {activeSection === 'EQUIPMENT' && (() => {
        const visibleInventory = (Array.isArray(cultivator.inventory) ? cultivator.inventory : []).filter(
          item => item && item.count > 0
        );

        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-slate-300">
                {msg('Pháp Bảo Trang Bị', 'Equipped Artifacts', 'Ausgerüstete Artefakte')}
              </span>
              {[
                { slot: 'WEAPON' as const, label: msg('Bản Mệnh Binh Khí (Vũ khí)', 'Spirit Weapon', 'Geistwaffe'), item: cultivator.equipment.weapon },
                { slot: 'ROBE' as const, label: msg('Hộ Thể Đạo Bào (Y phục)', 'Daoist Robe', 'Dao-Robe'), item: cultivator.equipment.robe },
                { slot: 'RING' as const, label: msg('Trữ Vật Linh Giới (Nhẫn)', 'Spirit Ring', 'Geistring'), item: cultivator.equipment.ring },
                { slot: 'TREASURE' as const, label: msg('Thiên Địa Chí Bảo (Pháp bảo)', 'Celestial Treasure', 'Himmelsartefakt'), item: cultivator.equipment.treasure }
              ].map(({ slot, label, item }, idx) => {
                const isPulsing = equipPulseSlot === slot;
                const itemName = item ? getLocalizedItemName(item, lang) : '';
                return (
                  <div
                    key={isPulsing ? `${slot}-${equipPulseTick}` : slot}
                    style={{ animationDelay: isPulsing ? '0ms' : `${idx * 45}ms` }}
                    className={`relative p-3 bg-slate-900/70 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                      isPulsing
                        ? 'border-amber-400/80 bg-amber-500/10 animate-equip-pulse'
                        : 'border-slate-800 hover:border-slate-700 animate-slot-enter'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ItemArtwork
                        equipSlot={slot}
                        imageUrl={item?.imageUrl}
                        quality={item?.quality || 'COMMON'}
                        qualityTier={item ? resolveItemQualityInfo(item, lang).tier : undefined}
                        size="sm"
                        alt={itemName || label}
                      />
                      <div className="min-w-0">
                        <span className="text-[10px] text-slate-500 block">
                          {label}
                          {item && (
                            <span className={`ml-1.5 ${resolveItemQualityInfo(item, lang).meta.textClass}`}>
                              · {resolveItemQualityInfo(item, lang).label}
                            </span>
                          )}
                        </span>
                        <span className={`text-xs font-medium truncate block transition-colors ${item ? 'text-slate-100' : 'text-slate-600 italic'}`}>
                          {item ? `${itemName}${(item.enhanceLevel || 0) > 0 ? ` +${item.enhanceLevel}` : ''}` : msg('Trống', 'Empty', 'Leer')}
                        </span>
                      </div>
                    </div>
                    {item && item.stats && (() => {
                      const mult = 1 + (item.enhanceLevel || 0) * 0.15;
                      return (
                        <span className="text-[11px] text-amber-400 font-mono tabular-nums shrink-0 ml-2">
                          {item.stats.dharmaAtk ? `+${Math.round(item.stats.dharmaAtk * mult)} ${msg('Pháp', 'Dharma', 'Mag.')}` : ''}
                          {item.stats.physAtk ? ` +${Math.round(item.stats.physAtk * mult)} ${msg('Thể', 'Body', 'Körp.')}` : ''}
                          {item.stats.vitality ? ` +${Math.round(item.stats.vitality * mult)} HP` : ''}
                        </span>
                      );
                    })()}
                    {isPulsing && (
                      <span className="pointer-events-none absolute right-3 -top-2 text-[11px] font-semibold text-amber-300 animate-equip-float">
                        {msg('Đã trang bị', 'Equipped', 'Ausgerüstet')}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-2 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">
                  {msg('Túi Trữ Vật (Hành trang)', 'Storage Bag', 'Lagerbeutel')}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {visibleInventory.length} {msg('vật phẩm', 'items', 'Gegenstände')}
                </span>
              </div>

              {visibleInventory.length === 0 ? (
                <div className="p-8 rounded-xl bg-slate-900/60 border border-dashed border-slate-800 text-center text-xs text-slate-500">
                  {msg('Túi trữ vật đang trống.', 'Your storage bag is empty.', 'Dein Lagerbeutel ist leer.')}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1">
                  {visibleInventory.map((item, idx) => {
                    const isItemPulsing = usedItemPulse?.id === item.id;
                    const pulseClass = isItemPulsing
                      ? usedItemPulse.kind === 'EQUIP'
                        ? 'border-amber-400/70 animate-equip-pulse'
                        : 'border-emerald-400/70 animate-pill-pulse'
                      : 'border-slate-800 hover:border-slate-600 animate-slot-enter';
                    const itemName = getLocalizedItemName(item, lang);
                    const itemDesc = getLocalizedItemDesc(item, lang);

                    return (
                      <div
                        key={isItemPulsing ? `${item.id}-${usedItemPulse.tick}` : item.id}
                        style={{ animationDelay: isItemPulsing ? '0ms' : `${Math.min(idx, 8) * 35}ms` }}
                        className={`relative p-3 bg-slate-900/70 rounded-xl border flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${pulseClass}`}
                      >
                        <div className="flex items-start gap-2.5">
                          {(() => {
                            const qInfo = resolveItemQualityInfo(item, lang);
                            return (
                              <>
                                <ItemArtwork
                                  imageUrl={item.imageUrl}
                                  category={item.category}
                                  equipSlot={item.equipSlot}
                                  quality={item.quality}
                                  qualityTier={qInfo.tier}
                                  size="sm"
                                  alt={itemName}
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center justify-between gap-2 mb-0.5">
                                    <span className="text-xs font-semibold text-slate-200 truncate">
                                      {itemName}{(item.enhanceLevel || 0) > 0 ? ` +${item.enhanceLevel}` : ''}
                                    </span>
                                    <span className="text-xs font-mono tabular-nums text-amber-400 shrink-0">x{item.count}</span>
                                  </div>
                                  <div className={`text-[10px] font-medium mb-0.5 ${qInfo.meta.textClass}`}>
                                    {qInfo.label}
                                  </div>
                                  <p className="text-[11px] text-slate-400 line-clamp-2">{itemDesc}</p>
                                </div>
                              </>
                            );
                          })()}
                        </div>
                        <div className="pt-2 border-t border-slate-800/80 flex justify-end gap-2 mt-2">
                          {item.category === 'EQUIPMENT' && (
                            <button
                              onClick={() => handleAnimatedEquip(item)}
                              className="px-2.5 py-1 text-[11px] font-medium rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 active:scale-95 transition-all duration-150 cursor-pointer"
                            >
                              {msg('Trang Bị', 'Equip', 'Ausrüsten')}
                            </button>
                          )}
                          {item.category === 'PILL' && (
                            <button
                              onClick={() => handleAnimatedUsePill(item)}
                              className="px-2.5 py-1 text-[11px] font-medium rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 active:scale-95 transition-all duration-150 cursor-pointer"
                            >
                              {msg('Uống Đan', 'Consume', 'Einnehmen')}
                            </button>
                          )}
                          {item.category === 'RECIPE' && onLearnRecipe && (
                            <button
                              onClick={() => onLearnRecipe(item)}
                              className="px-2.5 py-1 text-[11px] font-medium rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 active:scale-95 transition-all duration-150 cursor-pointer"
                            >
                              {msg('Lĩnh Ngộ', 'Learn Recipe', 'Rezept lernen')}
                            </button>
                          )}
                          {item.category === 'TECHNIQUE' && onLearnTechnique && (
                            <button
                              onClick={() => {
                                const tpl = item.techniqueTemplate ? normalizeTechnique(item.techniqueTemplate) : null;
                                const core = tpl?.coreType || 'PHAP_TU';
                                const slot = getCoreTechniqueSlotsStatus(cultivator.cores?.cores, cultivator.techniques, core);
                                if (slot.isActive && slot.isFull) {
                                  switchSection('TECHNIQUES');
                                }
                                onLearnTechnique(item);
                              }}
                              className="px-2.5 py-1 text-[11px] font-medium rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-500/30 active:scale-95 transition-all duration-150 cursor-pointer"
                            >
                              {msg('Lĩnh Ngộ Công Pháp', 'Learn Technique', 'Technik lernen')}
                            </button>
                          )}
                          {item.category === 'BEAST_TOKEN' && onBondBeast && (
                            <button
                              onClick={() => onBondBeast(item)}
                              className="px-2.5 py-1 text-[11px] font-medium rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 hover:bg-purple-500/30 active:scale-95 transition-all duration-150 cursor-pointer"
                            >
                              {msg('Khế Ước Linh Thú', 'Bond Beast', 'Bestie binden')}
                            </button>
                          )}
                        </div>
                        {isItemPulsing && usedItemPulse.kind === 'PILL' && (
                          <span className="pointer-events-none absolute right-3 -top-2 text-[11px] font-semibold text-emerald-300 animate-equip-float">
                            {msg('+ Đã dùng', '+ Consumed', '+ Verwendet')}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* ======================================================== */}
      {/* 6. SECTION: SPIRIT BEAST */}
      {/* ======================================================== */}
      {activeSection === 'BEAST' && (() => {
        const beast = cultivator.spiritBeast;
        const beastTokens = (Array.isArray(cultivator.inventory) ? cultivator.inventory : []).filter(
          i => i && i.category === 'BEAST_TOKEN' && i.count > 0
        );

        if (!beast) {
          return (
            <div className="p-6 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col items-center text-center gap-4">
              <BeastArtwork beast={null} size="lg" />
              <div className="max-w-md">
                <h4 className="font-serif font-bold text-base text-slate-100">
                  {msg('Chưa Có Linh Thú Đồng Hành (0 Linh Thú)', 'No Spirit Beast Bonded (0 Pets)', 'Keine Geisterbestie gebunden (0 Begleiter)')}
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {msg(
                    'Đạo hữu khởi đầu chưa có linh thú hộ thể. Hãy mua Linh Thú Ấn tại Tông Môn Phường Thị để triệu hồi và khế ước linh sủng đồng hành.',
                    'You begin your journey with 0 spirit beasts. Acquire a Spirit Beast Seal from the Sect Marketplace to bond a companion.',
                    'Du beginnst mit 0 Geisterbestien. Erwirb ein Geistsiegel auf dem Sektenmarkt, um einen Begleiter zu rufen.'
                  )}
                </p>
              </div>
              {beastTokens.length > 0 && onBondBeast && (
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  {beastTokens.map(token => (
                    <button
                      key={token.id}
                      onClick={() => onBondBeast(token)}
                      className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-semibold flex items-center gap-2 cursor-pointer"
                    >
                      <ItemArtwork category="BEAST_TOKEN" quality={token.quality} size="xs" />
                      <span>{msg('Khế Ước:', 'Bond:', 'Binden:')} {getLocalizedItemName(token, lang)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        }

        const beastName = lang === 'vi' ? beast.vietnameseName : lang === 'de' ? (beast.germanName || beast.name) : beast.name;
        const skillTitle = lang === 'vi' ? beast.skillName : (beast.englishSkillName || beast.skillName);
        const skillBody = lang === 'vi' ? beast.skillDesc : (beast.englishSkillDesc || beast.skillDesc);

        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-5 bg-slate-900/70 rounded-xl border border-slate-800">
            <div className="flex flex-col items-center justify-center p-4 bg-slate-950/70 rounded-xl border border-slate-800 text-center gap-3">
              <BeastArtwork beast={beast} size="lg" />
              <div>
                <h4 className="font-semibold text-slate-100 text-sm">{beastName}</h4>
                {lang === 'vi' && <span className="text-xs text-cyan-400 font-serif">{beast.name}</span>}
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                  <span className="text-xs text-slate-400">{msg('Đẳng Cấp Linh Thú', 'Spirit Beast Tier', 'Bestienstufe')}</span>
                  <span className="text-xs font-mono text-cyan-400 font-semibold">
                    {msg('Cấp', 'Lv.', 'St.')} {beast.level} / {beast.maxLevel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                  <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                    <span className="text-slate-500 block mb-0.5">{msg('Tốc Độ Tụ Khí Hộ Thể', 'Qi Gathering Bonus', 'Qi-Sammelbonus')}</span>
                    <span className="font-mono text-emerald-400 font-semibold">+{beast.bonusQiRate.toFixed(1)} {t.qiPerSec}</span>
                  </div>
                  <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                    <span className="text-slate-500 block mb-0.5">{msg('Sức Tấn Công Hỗ Trợ', 'Support Attack Bonus', 'Angriffsbonus')}</span>
                    <span className="font-mono text-amber-400 font-semibold">+{beast.bonusAtk} ATK</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 mb-4 flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    {(() => {
                      const bSheet = buildSpiritBeastStatSheet(beast, lang);
                      const elDef = ELEMENT_REGISTRY[bSheet.elements.primaryElement];
                      return (
                        <>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400">{msg('Hệ:', 'El:', 'El:')}</span>
                            <span className={`font-semibold ${elDef.textColorClass}`}>
                              {getLocalizedElementName(bSheet.elements.primaryElement, lang)}
                            </span>
                            <span className="text-slate-600">·</span>
                            <span className="font-mono text-emerald-300">
                              {msg('Lực chiến:', 'CP:', 'KK:')} {bSheet.effectiveCombatPower.toLocaleString()}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setInspectBeastOpen(true)}
                            className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                          >
                            {msg('Xem chi tiết chỉ số', 'Inspect Full Stats', 'Alle Werte ansehen')}
                          </button>
                        </>
                      );
                    })()}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block mb-1">
                      {msg('Tuyệt Chiêu:', 'Beast Skill:', 'Bestienfähigkeit:')} {skillTitle}
                    </span>
                    <p className="text-xs text-slate-400">{skillBody}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <span className="text-xs text-slate-400">
                  {msg('Chi phí nuôi dưỡng:', 'Feeding Cost:', 'Fütterungskosten:')}{' '}
                  <span className="font-mono text-amber-300">100 {t.spiritStones}</span>
                </span>
                <button
                  onClick={onFeedBeast}
                  disabled={cultivator.spiritStones < 100}
                  className="px-4 py-2 text-xs font-medium rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  {msg('Cho Ăn Tiên Đan', 'Feed Spirit Elixir', 'Geisterelixier füttern')}
                </button>
              </div>
            </div>
          </div>
        );
      })()}
      </div>

      {/* Inspect Modal for any Physique from the 100 Codex */}
      {selectedPhysiqueInspect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-modal-backdrop">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-2xl bg-slate-900 border border-amber-500/40 shadow-2xl flex flex-col gap-4 animate-modal-pop">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40">
                    Rank {selectedPhysiqueInspect.potentialRank}/100
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-slate-400 px-1.5 py-0.5 rounded bg-slate-800">
                    {selectedPhysiqueInspect.rarity}
                  </span>
                  <span className="text-[10px] text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                    {selectedPhysiqueInspect.archetype}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-lg text-slate-100 flex items-center gap-2">
                  <span>{lang === 'vi' ? selectedPhysiqueInspect.vietnameseName : selectedPhysiqueInspect.englishName}</span>
                  {lang === 'vi' && (
                    <span className="text-xs font-normal text-slate-400 font-sans">({selectedPhysiqueInspect.englishName})</span>
                  )}
                </h3>
              </div>

              <button
                onClick={() => setSelectedPhysiqueInspect(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Description & Lore */}
            <p className="text-xs text-slate-300 leading-relaxed">{selectedPhysiqueInspect.description}</p>
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] text-slate-400 italic">
              "{selectedPhysiqueInspect.lore}"
            </div>

            {/* Gender Affinity & Harmony Details */}
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 text-xs flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-200">{msg('Đặc tính Giới tính:', 'Gender Affinity:', 'Geschlechts-Affinität:')}</span>
                <span className="font-mono text-cyan-300">
                  {selectedPhysiqueInspect.genderAffinity === 'MALE_DOMINANT'
                    ? msg('Thuận Dương (Nam)', 'Yang (Male)', 'Yang (Männlich)')
                    : selectedPhysiqueInspect.genderAffinity === 'FEMALE_DOMINANT'
                    ? msg('Thuận Âm (Nữ)', 'Yin (Female)', 'Yin (Weiblich)')
                    : msg('Hỗn Nguyên (Cả hai)', 'Neutral (Both)', 'Neutral (Beide)')}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {lang === 'vi'
                  ? (selectedPhysiqueInspect.genderConfig?.reconciliationMethod ||
                     'Không áp đặt giới hạn tuyệt đối. Dù là nam hay nữ đều có thể tu luyện, có thể phối hợp đan dược để kích hoạt biến dị.')
                  : msg(
                      '',
                      'Both male and female cultivators can temper this physique and harmonize Yin-Yang energy via elixirs.',
                      'Sowohl männliche als auch weibliche Kultivierer können diesen Körper nutzen.'
                    )}
              </p>
            </div>

            {/* Cultivation Affinities */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-500 block">{t.magickaPath}</span>
                <span className="font-mono font-bold text-cyan-300">
                  {(selectedPhysiqueInspect.cultivationPathAffinity.magickaEfficiency * 100).toFixed(0)}%
                </span>
              </div>
              <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-500 block">{t.corporiaPath}</span>
                <span className="font-mono font-bold text-rose-300">
                  {(selectedPhysiqueInspect.cultivationPathAffinity.corporiaEfficiency * 100).toFixed(0)}%
                </span>
              </div>
              <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-500 block">{msg('Đột Phá', 'Breakthrough', 'Durchbruch')}</span>
                <span className="font-mono font-bold text-emerald-300">
                  +{(selectedPhysiqueInspect.cultivationPathAffinity.breakthroughBonus * 100).toFixed(0)}%
                </span>
              </div>
              <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-500 block">{msg('Kháng Kiếp Lôi', 'Tribulation Res', 'Blitzresistenz')}</span>
                <span className="font-mono font-bold text-amber-300">
                  +{selectedPhysiqueInspect.cultivationPathAffinity.tribulationResistance}%
                </span>
              </div>
            </div>

            {/* Compatible & Conflicting Tags */}
            <div className="flex flex-col gap-1.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-[11px] shrink-0">
                  {msg('Công Pháp Tương Hợp (+25%):', 'Synergistic Arts (+25%):', 'Synergetische Künste (+25%):')}
                </span>
                <div className="flex flex-wrap gap-1">
                  {selectedPhysiqueInspect.compatibleArtTags.map(tg => (
                    <span key={tg} className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px]">
                      {tg}
                    </span>
                  ))}
                </div>
              </div>
              {selectedPhysiqueInspect.conflictingArtTags.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-[11px] shrink-0">
                    {msg('Xung Khắc (-40%):', 'Conflicting (-40%):', 'Konflikt (-40%):')}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {selectedPhysiqueInspect.conflictingArtTags.map(tg => (
                      <span key={tg} className="px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 text-[10px]">
                        {tg}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Awakening Stages List */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-slate-200">
                {msg('Các Tầng Thức Tỉnh:', 'Awakening Stages:', 'Erweckungsstufen:')}
              </span>
              <div className="flex flex-col gap-2">
                {selectedPhysiqueInspect.awakeningStages.map(st => (
                  <div key={st.stage} className="p-2.5 bg-slate-950/70 rounded-xl border border-slate-800 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-amber-300">
                        {msg('Tầng', 'Stage', 'Stufe')} {st.stage}: {st.vietnameseName}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {msg('Cần:', 'Req:', 'Benötigt:')} {st.requiredDaoPoints} {t.daoPoints}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">{st.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions & Synced Unlock Locations */}
            {(() => {
              const unlockSrc = resolvePhysiqueUnlockSource(selectedPhysiqueInspect);
              const isOwned =
                cultivator.specialPhysique?.id === selectedPhysiqueInspect.id ||
                cultivator.unlockedPhysiqueIds?.includes(selectedPhysiqueInspect.id);
              return (
                <div className="pt-3 border-t border-slate-800 flex flex-col gap-3">
                  {cultivator.specialPhysique?.id === selectedPhysiqueInspect.id ? (
                    <span className="self-start px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-medium">
                      ✓ {msg('Đang Sở Hữu Thể Chất Này', 'Currently Active Physique', 'Aktiver Körper')}
                    </span>
                  ) : (
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] flex flex-col gap-1.5">
                      <div className="font-semibold text-cyan-300">
                        {isOwned
                          ? msg('Đã ngộ thể chất này (có thể chọn làm Phụ Thể khi đạt Kết Đan)', 'Discovered! Eligible for Secondary Physique slot at Golden Core.', 'Entdeckt! Für Zweitkörper-Platz verfügbar.')
                          : msg('Vị Trí Mở Khóa & Cảm Ngộ Đồng Bộ:', 'Synced Unlock Locations:', 'Synchronisierte Fundorte:')}
                      </div>
                      <div className="text-slate-300">
                        · {lang === 'en' ? unlockSrc.outerRealmLabel.en : lang === 'de' ? unlockSrc.outerRealmLabel.de : unlockSrc.outerRealmLabel.vi}
                      </div>
                      <div className="text-slate-300">
                        · {lang === 'en' ? unlockSrc.journeyMapLabel.en : lang === 'de' ? unlockSrc.journeyMapLabel.de : unlockSrc.journeyMapLabel.vi}
                      </div>
                      <div className="text-slate-400">
                        {lang === 'en' ? unlockSrc.hint.en : lang === 'de' ? unlockSrc.hint.de : unlockSrc.hint.vi}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {onGoToSecretRealm && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPhysiqueInspect(null);
                            onGoToSecretRealm();
                          }}
                          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 cursor-pointer"
                        >
                          {msg('Tới Ngoại Vực', 'Go to Outer Realm', 'Zum Äußeren Reich')}
                        </button>
                      )}
                      {onGoToJourney && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedPhysiqueInspect(null);
                            onGoToJourney();
                          }}
                          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-500/40 cursor-pointer"
                        >
                          {msg('Đi Du Hành', 'Open Journey', 'Zur Reise')}
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedPhysiqueInspect(null)}
                      className="px-5 py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
                    >
                      {msg('Đóng', 'Close', 'Schließen')}
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
      {inspectBeastOpen && cultivator.spiritBeast && (
        <EntityStatInspectModal
          sheet={buildSpiritBeastStatSheet(cultivator.spiritBeast, lang)}
          lang={lang}
          onClose={() => setInspectBeastOpen(false)}
        />
      )}
    </div>
  );
};
