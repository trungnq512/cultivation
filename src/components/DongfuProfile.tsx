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
  HERB_SEEDS,
  ALCHEMY_RECIPES,
  hasActiveTechnique,
  getStageFromSubLevel,
  getMaxExpForSubLevel
} from '../utils/cultivationData';
import { sounds } from '../utils/audio';
import { getT } from '../utils/i18n';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { PHYSIQUE_REGISTRY, getAllPhysiques, filterPhysiques, getPhysiqueById } from '../features/physique/registry';
import { MasterPhysiqueDefinition } from '../features/physique/types';
import { evaluatePhysiqueMatchup, CombatMatchupReport } from '../features/physique/combat-engine';
import { CoreType } from '../features/cores/types';
import { FourCorePanel } from './FourCorePanel';
import { LpcAvatarPreview } from './LpcAvatarPreview';
import { 
  ArrowLeft, 
  Heart, 
  Zap, 
  Sword, 
  Shield, 
  Sparkles, 
  Flame, 
  Wind, 
  Activity, 
  Award, 
  Layers, 
  BookOpen, 
  Sprout, 
  CheckCircle2, 
  ArrowUpCircle,
  HelpCircle,
  AlertTriangle,
  RefreshCw,
  GitBranch,
  ShieldAlert,
  ChevronRight,
  TrendingUp,
  Cpu,
  Search,
  Filter,
  Swords,
  UserCheck,
  ShieldCheck,
  FlameKindling,
  Info,
  User,
  SlidersHorizontal,
  Compass,
  Scroll,
  Lock,
  Unlock,
  Crown,
  X
} from 'lucide-react';

interface DongfuProfileProps {
  cultivator: CultivatorState;
  onReturnToMap: () => void;
  onCirculateBreath: () => void;
  onMinorBreakthrough: (path: 'MAGICKA' | 'CORPORIA') => void;
  onTriggerMajorTribulation: (path: 'MAGICKA' | 'CORPORIA') => void;
  onSetPrimaryPath: (path: 'MAGICKA' | 'CORPORIA' | 'DUAL') => void;
  onInitiateImmortalPath?: (path: 'MAGICKA' | 'CORPORIA' | 'DUAL') => void;
  onChangePhysique?: (physiqueId: string) => void;
  onAwakenPhysique: () => void;
  onEquipSecondaryPhysique: (physiqueId: string | null) => void;
  onTransformPhysique: (targetPhysiqueId: string) => void;
  onToggleGender: () => void;
  onToggleDomain: () => void;
  onUpgradeTechnique: (techId: string) => void;
  onUpgradeSpiritArray: () => void;
  onPlantSeed: (plotId: number, seedId: string) => void;
  onHarvestPlot: (plotId: number) => void;
  onSpeedUpPlot: (plotId: number) => void;
  onCraftPill: (recipe: AlchemyRecipe, qualityBonus: number) => boolean;
  onEquipItem: (item: InventoryItem) => void;
  onFeedBeast: () => void;
  onUsePill: (item: InventoryItem) => void;
  onOpenDestinyRoll?: () => void;
  onActivateCore?: (type: CoreType) => void;
  onSetPrimaryCore?: (type: CoreType) => void;
  onToggleCoreDormant?: (type: CoreType) => void;
  onUpdateCoreInvestment?: (type: CoreType, investmentPercent: number) => void;
}

export const DongfuProfile: React.FC<DongfuProfileProps> = ({
  cultivator,
  onReturnToMap,
  onCirculateBreath,
  onMinorBreakthrough,
  onTriggerMajorTribulation,
  onSetPrimaryPath,
  onInitiateImmortalPath,
  onChangePhysique,
  onAwakenPhysique,
  onEquipSecondaryPhysique,
  onTransformPhysique,
  onToggleGender,
  onToggleDomain,
  onUpgradeTechnique,
  onUpgradeSpiritArray,
  onPlantSeed,
  onHarvestPlot,
  onSpeedUpPlot,
  onCraftPill,
  onEquipItem,
  onFeedBeast,
  onUsePill,
  onOpenDestinyRoll,
  onActivateCore,
  onSetPrimaryCore,
  onToggleCoreDormant,
  onUpdateCoreInvestment
}) => {
  const t = getT(cultivator.language);
  const [breathFx, setBreathFx] = useState(false);
  const [activeSection, setActiveSection] = useState<'OVERVIEW' | 'CORES_4' | 'PHYSIQUE' | 'PROVIDENCE' | 'GARDEN' | 'ALCHEMY' | 'EQUIPMENT' | 'BEAST'>('OVERVIEW');
  const [selectedPhysiqueInspect, setSelectedPhysiqueInspect] = useState<MasterPhysiqueDefinition | null>(null);

  // Extended Special Physique Hub Sub-tabs & Filter States
  const [physiqueSubTab, setPhysiqueSubTab] = useState<'OVERVIEW' | 'CODEX_100' | 'MATCHUP_SIM' | 'DOMAIN'>('OVERVIEW');
  const [searchQuery, setSearchQuery] = useState('');
  const [archetypeFilter, setArchetypeFilter] = useState('ALL');
  const [rarityFilter, setRarityFilter] = useState('ALL');
  const [genderFilter, setGenderFilter] = useState('ALL');
  const [matchupOpponentId, setMatchupOpponentId] = useState('phy_rank_82_nether_ice');

  // Alchemy states
  const [selectedRecipe, setSelectedRecipe] = useState<AlchemyRecipe>(ALCHEMY_RECIPES[0]);
  const [isRefining, setIsRefining] = useState(false);
  const [fireGauge, setFireGauge] = useState(50);
  const [alchemyMsg, setAlchemyMsg] = useState<string | null>(null);

  // Realm Data
  const isMortalMagicka = cultivator.magicka.majorIndex < 0;
  const isMortalCorporia = cultivator.corporia.majorIndex < 0;
  const hasTech = hasActiveTechnique(cultivator.techniques);
  const isDualPath = cultivator.primaryPath === 'DUAL';

  const magickaRealm = !isMortalMagicka ? (MAGICKA_REALMS[cultivator.magicka.majorIndex] || MAGICKA_REALMS[0]) : null;
  const corporiaRealm = !isMortalCorporia ? (CORPORIA_REALMS[cultivator.corporia.majorIndex] || CORPORIA_REALMS[0]) : null;

  const magickaSubLevel = cultivator.magicka.subLevel || (isMortalMagicka ? 0 : 1);
  const corporiaSubLevel = cultivator.corporia.subLevel || (isMortalCorporia ? 0 : 1);

  const magickaStage = isMortalMagicka ? 'EARLY' : getStageFromSubLevel(magickaSubLevel);
  const corporiaStage = isMortalCorporia ? 'EARLY' : getStageFromSubLevel(corporiaSubLevel);

  const getStageLabel = (stage: 'EARLY' | 'MID' | 'LATE' | 'PEAK') => {
    if (cultivator.language === 'de') {
      return stage === 'EARLY' ? 'Früh' : stage === 'MID' ? 'Mitte' : stage === 'LATE' ? 'Spät' : 'Gipfel';
    }
    if (cultivator.language === 'en') {
      return stage === 'EARLY' ? 'Early' : stage === 'MID' ? 'Mid' : stage === 'LATE' ? 'Late' : 'Peak';
    }
    return stage === 'EARLY' ? 'Sơ Kỳ' : stage === 'MID' ? 'Trung Kỳ' : stage === 'LATE' ? 'Hậu Kỳ' : 'Viên Mãn';
  };

  // Pure Canonical Stat Pipeline Evaluation (Zero calculation leakage!)
  const stats = calculateCultivatorStats(cultivator);
  const totalVitality = stats.vitality;
  const totalQi = stats.qi;
  const totalDharmaAtk = stats.dharmaAtk;
  const totalPhysAtk = stats.physAtk;
  const totalDharmaDef = stats.dharmaDef;
  const totalPhysDef = stats.physDef;
  const totalQiRate = hasTech ? stats.qiRatePerSec.toFixed(1) : '0.0';

  // Exp percentages
  const magickaExpPercent = Math.min(100, Math.floor((cultivator.magicka.currentExp / (cultivator.magicka.maxExp || 100)) * 100));
  const corporiaExpPercent = Math.min(100, Math.floor((cultivator.corporia.currentExp / (cultivator.corporia.maxExp || 100)) * 100));

  const magickaReady = !isMortalMagicka && cultivator.magicka.currentExp >= cultivator.magicka.maxExp;
  const corporiaReady = !isMortalCorporia && cultivator.corporia.currentExp >= cultivator.corporia.maxExp;

  const currentPrimaryPhysique = PHYSIQUE_REGISTRY[cultivator.specialPhysique?.id] || PHYSIQUE_REGISTRY['physique_nine_yang'];
  const currentSecondaryPhysique = cultivator.physiqueState?.secondaryId 
    ? PHYSIQUE_REGISTRY[cultivator.physiqueState.secondaryId] 
    : null;

  const handleBreath = () => {
    if (!hasTech) {
      sounds.playHarvest();
      return;
    }
    sounds.playMeditationGong();
    setBreathFx(true);
    setTimeout(() => setBreathFx(false), 500);
    onCirculateBreath();
  };

  // Alchemy Fire Mini-game
  useEffect(() => {
    let animId: number;
    let direction = 1;
    if (isRefining) {
      const step = () => {
        setFireGauge(prev => {
          let next = prev + direction * 2.5;
          if (next >= 100) { next = 100; direction = -1; }
          else if (next <= 0) { next = 0; direction = 1; }
          return next;
        });
        animId = requestAnimationFrame(step);
      };
      animId = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(animId);
  }, [isRefining]);

  const handleStartAlchemy = () => {
    const hasHerbs = selectedRecipe.requiredHerbs.every(req => {
      const item = cultivator.inventory.find(inv => inv.id === req.herbId);
      return (item?.count || 0) >= req.count;
    });

    if (!hasHerbs) {
      setAlchemyMsg('Không đủ thảo dược để khai lò luyện đan!');
      setTimeout(() => setAlchemyMsg(null), 3000);
      return;
    }

    setIsRefining(true);
    setAlchemyMsg('Đang điều tiết hỏa hầu! Hãy nhấn nút khi linh hỏa đi vào vùng hoàng kim!');
  };

  const handleFinishAlchemy = () => {
    setIsRefining(false);
    sounds.playPillCraft();
    const inGoldenZone = fireGauge >= 38 && fireGauge <= 62;
    const bonus = inGoldenZone ? 0.25 : 0;
    const ok = onCraftPill(selectedRecipe, bonus);

    if (ok) {
      setAlchemyMsg(inGoldenZone ? 'Xuất sắc! Luyện thành đan dược cực phẩm hoàn mỹ!' : 'Luyện đan thành công!');
    } else {
      setAlchemyMsg('Hỏa hầu bất ổn, đan dược hóa thành tro bụi!');
    }
    setTimeout(() => setAlchemyMsg(null), 4000);
  };

  // Secondary slot unlock condition: Golden Core (majorIndex >= 2) or Bone Forging (majorIndex >= 1)
  const isSecondaryUnlocked = cultivator.magicka.majorIndex >= 2 || cultivator.corporia.majorIndex >= 2;

  // Next Awakening Stage info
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
          <h2 className="font-serif font-bold text-base text-slate-100 flex items-center gap-2">
            <span>{t.dongfu}</span>
            <span className="text-xs text-amber-400 font-normal">· {cultivator.name}</span>
            <button
              onClick={onToggleGender}
              title="Nhấn để chuyển đổi giới tính nhân vật (Nam / Nữ) để kiểm định độ Tương Hợp Thể Chất"
              className="px-2 py-0.5 text-[10px] font-semibold rounded-full border border-slate-700 bg-slate-800 text-slate-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <User className="h-3 w-3 text-cyan-400" />
              <span>{cultivator.gender === 'MALE' ? 'Nam Tu' : 'Nữ Tu'}</span>
              <RefreshCw className="h-2.5 w-2.5 ml-0.5 text-slate-400" />
            </button>
          </h2>
        </div>

        {/* Section Navigation inside Dongfu */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setActiveSection('OVERVIEW')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              activeSection === 'OVERVIEW'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            {t.cultivatorProfile}
          </button>
          <button
            onClick={() => setActiveSection('CORES_4')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'CORES_4'
                ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400'
                : 'bg-slate-950/60 text-cyan-400/90 border-slate-800 hover:text-cyan-300'
            }`}
          >
            <GitBranch className="h-3.5 w-3.5 text-cyan-400" />
            <span>Tứ Đại Tu Lộ (4 Cores)</span>
          </button>
          <button
            onClick={() => setActiveSection('PHYSIQUE')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'PHYSIQUE'
                ? 'bg-amber-500/25 text-amber-200 border-amber-400'
                : 'bg-slate-950/60 text-amber-400/90 border-slate-800 hover:text-amber-300'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Thể Chất Đặc Thù</span>
          </button>
          <button
            onClick={() => setActiveSection('PROVIDENCE')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'PROVIDENCE'
                ? 'bg-purple-500/25 text-purple-200 border-purple-400'
                : 'bg-slate-950/60 text-purple-400/90 border-slate-800 hover:text-purple-300'
            }`}
          >
            <Compass className="h-3.5 w-3.5 text-purple-400" />
            <span>Thiên Mệnh & Khí Vận</span>
          </button>
          <button
            onClick={() => setActiveSection('GARDEN')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              activeSection === 'GARDEN'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            {t.herbGarden}
          </button>
          <button
            onClick={() => setActiveSection('ALCHEMY')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              activeSection === 'ALCHEMY'
                ? 'bg-orange-500/20 text-orange-300 border-orange-500/40'
                : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            {t.alchemy}
          </button>
          <button
            onClick={() => setActiveSection('EQUIPMENT')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              activeSection === 'EQUIPMENT'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            {t.equipment}
          </button>
          <button
            onClick={() => setActiveSection('BEAST')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              activeSection === 'BEAST'
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            {t.spiritBeast}
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 1. SECTION: CULTIVATOR PROFILE OVERVIEW */}
      {/* ======================================================== */}
      {activeSection === 'OVERVIEW' && (
        <div className="flex flex-col gap-6">
          {/* Header Card: Cultivator Identity & Special Physique Link */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-950 shadow-xl flex flex-col lg:flex-row gap-6 items-center">
            <div className="relative group shrink-0">
              <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/30 to-cyan-500/30 blur-md transition-all ${breathFx ? 'scale-105 opacity-100' : 'opacity-60'}`} />
              {cultivator.appearance ? (
                <div className="relative w-36 h-36 rounded-2xl overflow-hidden border border-amber-500/40 shadow-lg bg-slate-950 flex items-center justify-center">
                  <LpcAvatarPreview
                    lpcSelection={cultivator.appearance.lpcSelection}
                    config={{
                      gender: cultivator.gender || 'MALE',
                      skinTone: cultivator.appearance.skinTone || 'skin_porcelain',
                      bodyBuild: cultivator.appearance.bodyBuild || 'STANDARD',
                      hairStyle: cultivator.appearance.hairStyle || 'hair_daoist_bun',
                      hairColor: cultivator.appearance.hairColor || 'hair_black',
                      eyeStyle: cultivator.appearance.eyeStyle || 'eye_sharp',
                      eyeColor: cultivator.appearance.eyeColor || 'eye_black',
                      noseStyle: cultivator.appearance.noseStyle || 'nose_standard',
                      mouthStyle: cultivator.appearance.mouthStyle || 'mouth_neutral',
                      robeStyle: cultivator.appearance.robeStyle || 'robe_azure_daoist',
                      robeColor: cultivator.appearance.robeColor || '#0284c7'
                    }}
                    mode="PORTRAIT"
                    showControls={false}
                  />
                </div>
              ) : (
                <img
                  src="/src/assets/images/overmortal_cultivator_portrait_1791174716319.jpg"
                  alt={cultivator.name}
                  referrerPolicy="no-referrer"
                  className="relative w-36 h-36 rounded-2xl object-cover border border-amber-500/40 shadow-lg"
                />
              )}
            </div>

            <div className="flex-1 flex flex-col gap-2 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <h1 className="text-xl font-serif font-bold text-slate-100">{cultivator.name}</h1>
                <span className="text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  {cultivator.title}
                </span>
              </div>

              {/* Special Physique Banner with Potential Rank */}
              <div className="p-3.5 bg-slate-950/80 rounded-xl border border-amber-500/30 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-200">
                        {t.physique}: <span className="text-amber-300 font-serif">{currentPrimaryPhysique.vietnameseName}</span>
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40">
                        Tiềm Năng Rank: {currentPrimaryPhysique.potentialRank}/100
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300">
                        Tầng Thức Tỉnh: {currentAwakenStageNum}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{currentPrimaryPhysique.description}</p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveSection('PHYSIQUE')}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>Mở Rộng Thể Chất</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Currency & Real Combat Power Badges */}
            <div className="flex lg:flex-col gap-2 shrink-0">
              <div className="p-2.5 bg-slate-950/80 rounded-xl border border-emerald-500/30 text-xs text-center min-w-[125px]">
                <span className="text-slate-400 block mb-0.5 text-[10px] font-semibold uppercase tracking-wider">Lực Chiến Thực Tế</span>
                <span className="font-mono text-emerald-400 font-bold text-sm">{stats.effectiveCombatPower.toLocaleString()}</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-center min-w-[125px]">
                <span className="text-slate-500 block mb-0.5">{t.spiritStones}</span>
                <span className="font-mono text-amber-300 font-bold">{cultivator.spiritStones}</span>
              </div>
              <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800 text-xs text-center min-w-[125px]">
                <span className="text-slate-500 block mb-0.5">{t.daoPoints}</span>
                <span className="font-mono text-cyan-300 font-bold">{cultivator.daoPoints}</span>
              </div>
            </div>
          </div>

          {/* 6 Core Attributes Grid (Lục Đại Chỉ Số) - Calculated Canonically */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Activity className="h-4 w-4 text-amber-400" />
                <span>{t.sixAttributes} (6 Chỉ Số Cốt Lõi)</span>
              </h3>
              <span className="text-[11px] text-slate-400">
                Tính toán chuẩn xác từ Cảnh giới, Thể chất (Rank {currentPrimaryPhysique.potentialRank}), Võ học, Trang bị
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="p-3.5 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <Heart className="h-3.5 w-3.5 text-rose-400" />
                  {t.vitality}
                </span>
                <span className="font-mono text-base text-rose-300 font-bold tabular-nums">
                  {totalVitality}
                </span>
                <span className="text-[10px] text-slate-500 mt-1">Máu & Độ bền thân thể</span>
              </div>

              <div className="p-3.5 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <Zap className="h-3.5 w-3.5 text-cyan-400" />
                  {t.qi}
                </span>
                <span className="font-mono text-base text-cyan-300 font-bold tabular-nums">
                  {totalQi}
                </span>
                <span className="text-[10px] text-slate-500 mt-1">Dung lượng đan điền</span>
              </div>

              <div className="p-3.5 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                  {t.dharmaAtk}
                </span>
                <span className="font-mono text-base text-indigo-300 font-bold tabular-nums">
                  {totalDharmaAtk}
                </span>
                <span className="text-[10px] text-slate-500 mt-1">Sát thương pháp thuật</span>
              </div>

              <div className="p-3.5 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <Sword className="h-3.5 w-3.5 text-amber-400" />
                  {t.physAtk}
                </span>
                <span className="font-mono text-base text-amber-300 font-bold tabular-nums">
                  {totalPhysAtk}
                </span>
                <span className="text-[10px] text-slate-500 mt-1">Sát thương nhục thân</span>
              </div>

              <div className="p-3.5 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <Flame className="h-3.5 w-3.5 text-orange-400" />
                  {t.dharmaDef}
                </span>
                <span className="font-mono text-base text-orange-300 font-bold tabular-nums">
                  {totalDharmaDef}
                </span>
                <span className="text-[10px] text-slate-500 mt-1">Kháng đòn nguyên tố</span>
              </div>

              <div className="p-3.5 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <Shield className="h-3.5 w-3.5 text-emerald-400" />
                  {t.physDef}
                </span>
                <span className="font-mono text-base text-emerald-300 font-bold tabular-nums">
                  {totalPhysDef}
                </span>
                <span className="text-[10px] text-slate-500 mt-1">Chống đỡ đao kiếm</span>
              </div>
            </div>
          </div>

          {/* Path Selector: Pháp Tu / Thể Tu / Đồng Tu (Tiêu hao Linh Khí x2) */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-slate-300 block mb-0.5 flex items-center gap-1.5">
                <GitBranch className="h-4 w-4 text-amber-400" />
                Định Hướng Tu Luyện (Chủ Tu Pháp Môn):
              </span>
              <p className="text-[11px] text-slate-400">
                {cultivator.primaryPath === 'DUAL' 
                  ? 'Pháp Thể Đồng Tu: Đồng thời tôi luyện cả Pháp Tu & Thể Tu, nhận toàn bộ chỉ số nhưng tiêu hao Linh Khí gấp đôi (x2).'
                  : cultivator.primaryPath === 'MAGICKA'
                  ? 'Chuyên Tâm Pháp Tu: Tập trung tinh luyện Chân Nguyên và Pháp Thuật.'
                  : 'Chuyên Tâm Thể Tu: Tập trung tôi luyện Khí Huyết và Nhục Thân.'}
              </p>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs shrink-0">
              <button
                onClick={() => onSetPrimaryPath('MAGICKA')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                  cultivator.primaryPath === 'MAGICKA'
                    ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Pháp Tu
              </button>
              <button
                onClick={() => onSetPrimaryPath('CORPORIA')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                  cultivator.primaryPath === 'CORPORIA'
                    ? 'bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Thể Tu
              </button>
              <button
                onClick={() => onSetPrimaryPath('DUAL')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                  cultivator.primaryPath === 'DUAL'
                    ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>Đồng Tu</span>
                <span className="text-[9px] px-1 rounded bg-amber-950 text-amber-300 font-mono font-bold">x2</span>
              </button>
            </div>
          </div>

          {/* Cultivation Status & Dual Realm Progress Bar (10 Sub-Levels per Realm) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* MAGICKA REALM CARD */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-cyan-400">Pháp Tu (Magicka)</span>
                      {isDualPath && (
                        <span className="text-[9px] font-mono px-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                          Đồng Tu (x2 Linh Khí)
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif font-bold text-slate-100 text-sm sm:text-base flex items-center gap-2 mt-0.5">
                      {isMortalMagicka ? (
                        <span className="text-slate-400">Phàm Nhân (Chưa Nhập Đạo)</span>
                      ) : (
                        <>
                          <span>{magickaRealm?.vietnameseName}</span>
                          <span className="text-xs font-sans text-cyan-300 font-normal">
                            · {getStageLabel(magickaStage)} (Bậc {magickaSubLevel}/10)
                          </span>
                        </>
                      )}
                    </h4>
                  </div>

                  {/* Action Buttons: Khai Mở Tiên Lộ or Đột Phá */}
                  {isMortalMagicka ? (
                    <button
                      onClick={() => onInitiateImmortalPath?.('MAGICKA')}
                      disabled={!hasTech}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer flex items-center gap-1 ${
                        hasTech
                          ? 'bg-cyan-500/20 text-cyan-200 border-cyan-500/40 hover:bg-cyan-500/30 animate-pulse shadow-xs'
                          : 'bg-slate-950 text-slate-500 border-slate-800 opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{hasTech ? 'Khai Mở Tiên Lộ' : 'Cần Công Pháp'}</span>
                    </button>
                  ) : (
                    magickaReady && (
                      <button
                        onClick={() => {
                          if (magickaSubLevel === 10) {
                            onTriggerMajorTribulation('MAGICKA');
                          } else {
                            onMinorBreakthrough('MAGICKA');
                          }
                        }}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white border border-cyan-400/50 transition-all cursor-pointer animate-pulse shadow-md shadow-cyan-900/30"
                      >
                        {magickaSubLevel === 10 ? '⚡ Vượt Thiên Kiếp' : magickaSubLevel === 3 || magickaSubLevel === 6 || magickaSubLevel === 9 ? 'Đột Phá Bình Cảnh' : 'Tiểu Đột Phá'}
                      </button>
                    )
                  )}
                </div>

                {/* 10 Sub-level track indicator */}
                {!isMortalMagicka && (
                  <div className="flex items-center gap-1 my-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(lvl => {
                      const isPast = lvl < magickaSubLevel;
                      const isCurrent = lvl === magickaSubLevel;
                      const isPeak = lvl === 10;
                      return (
                        <div
                          key={lvl}
                          title={`Bậc ${lvl}/10: ${lvl <= 3 ? 'Sơ Kỳ (Bậc ' + lvl + ')' : lvl <= 6 ? 'Trung Kỳ (Bậc ' + lvl + ')' : lvl <= 9 ? 'Hậu Kỳ (Bậc ' + lvl + ')' : 'Viên Mãn Đỉnh Phong'}`}
                          className={`flex-1 h-2 rounded-full transition-all ${
                            isCurrent
                              ? isPeak
                                ? 'bg-amber-400 shadow-sm shadow-amber-400 ring-1 ring-amber-300'
                                : 'bg-cyan-400 shadow-sm shadow-cyan-400 ring-1 ring-cyan-300'
                              : isPast
                              ? 'bg-cyan-700/60'
                              : 'bg-slate-800'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}

                {/* Exp progress */}
                <div className="flex flex-col gap-1 my-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-[11px]">
                      {isMortalMagicka ? 'Linh Khí Nhập Thể:' : `Tiến Độ Bậc ${magickaSubLevel}/10:`}
                    </span>
                    <span className="font-mono text-[11px]">
                      {cultivator.magicka.currentExp} / {cultivator.magicka.maxExp} ({magickaExpPercent}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${isMortalMagicka ? 'bg-slate-600' : 'bg-cyan-400'}`} 
                      style={{ width: `${magickaExpPercent}%` }} 
                    />
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {isMortalMagicka 
                  ? 'Phàm nhân chưa khai mở đan điền, cần tham ngộ Tâm Kinh/Công Pháp để dẫn khí nhập thể.' 
                  : magickaRealm?.description}
              </p>
            </div>

            {/* CORPORIA REALM CARD */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-rose-400">Thể Tu (Corporia)</span>
                      {isDualPath && (
                        <span className="text-[9px] font-mono px-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                          Đồng Tu (x2 Linh Khí)
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif font-bold text-slate-100 text-sm sm:text-base flex items-center gap-2 mt-0.5">
                      {isMortalCorporia ? (
                        <span className="text-slate-400">Phàm Thể (Chưa Đoán Cốt)</span>
                      ) : (
                        <>
                          <span>{corporiaRealm?.vietnameseName}</span>
                          <span className="text-xs font-sans text-rose-300 font-normal">
                            · {getStageLabel(corporiaStage)} (Bậc {corporiaSubLevel}/10)
                          </span>
                        </>
                      )}
                    </h4>
                  </div>

                  {/* Action Buttons: Khai Mở Tiên Lộ or Đột Phá */}
                  {isMortalCorporia ? (
                    <button
                      onClick={() => onInitiateImmortalPath?.('CORPORIA')}
                      disabled={!hasTech}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer flex items-center gap-1 ${
                        hasTech
                          ? 'bg-rose-500/20 text-rose-200 border-rose-500/40 hover:bg-rose-500/30 animate-pulse shadow-xs'
                          : 'bg-slate-950 text-slate-500 border-slate-800 opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{hasTech ? 'Khai Mở Tiên Lộ' : 'Cần Võ Học'}</span>
                    </button>
                  ) : (
                    corporiaReady && (
                      <button
                        onClick={() => {
                          if (corporiaSubLevel === 10) {
                            onTriggerMajorTribulation('CORPORIA');
                          } else {
                            onMinorBreakthrough('CORPORIA');
                          }
                        }}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500 hover:to-orange-500 text-white border border-rose-400/50 transition-all cursor-pointer animate-pulse shadow-md shadow-rose-900/30"
                      >
                        {corporiaSubLevel === 10 ? '⚡ Vượt Thiên Kiếp' : corporiaSubLevel === 3 || corporiaSubLevel === 6 || corporiaSubLevel === 9 ? 'Đột Phá Bình Cảnh' : 'Tiểu Đột Phá'}
                      </button>
                    )
                  )}
                </div>

                {/* 10 Sub-level track indicator */}
                {!isMortalCorporia && (
                  <div className="flex items-center gap-1 my-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(lvl => {
                      const isPast = lvl < corporiaSubLevel;
                      const isCurrent = lvl === corporiaSubLevel;
                      const isPeak = lvl === 10;
                      return (
                        <div
                          key={lvl}
                          title={`Bậc ${lvl}/10: ${lvl <= 3 ? 'Sơ Kỳ (Bậc ' + lvl + ')' : lvl <= 6 ? 'Trung Kỳ (Bậc ' + lvl + ')' : lvl <= 9 ? 'Hậu Kỳ (Bậc ' + lvl + ')' : 'Viên Mãn Đỉnh Phong'}`}
                          className={`flex-1 h-2 rounded-full transition-all ${
                            isCurrent
                              ? isPeak
                                ? 'bg-amber-400 shadow-sm shadow-amber-400 ring-1 ring-amber-300'
                                : 'bg-rose-500 shadow-sm shadow-rose-400 ring-1 ring-rose-300'
                              : isPast
                              ? 'bg-rose-800/60'
                              : 'bg-slate-800'
                          }`}
                        />
                      );
                    })}
                  </div>
                )}

                {/* Exp progress */}
                <div className="flex flex-col gap-1 my-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-[11px]">
                      {isMortalCorporia ? 'Khí Huyết Tôi Thân:' : `Tiến Độ Bậc ${corporiaSubLevel}/10:`}
                    </span>
                    <span className="font-mono text-[11px]">
                      {cultivator.corporia.currentExp} / {cultivator.corporia.maxExp} ({corporiaExpPercent}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${isMortalCorporia ? 'bg-slate-600' : 'bg-rose-500'}`} 
                      style={{ width: `${corporiaExpPercent}%` }} 
                    />
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                {isMortalCorporia 
                  ? 'Phàm thể chưa thông kinh mạch, cần luyện Tuyệt Kĩ Võ Học để rèn cốt tẩy tủy.' 
                  : corporiaRealm?.description}
              </p>
            </div>
          </div>

          {/* Active Breath Circulation & Gathering Speed Panel */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-lg ${hasTech ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-900 text-slate-600'}`}>
                <Wind className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-200">{t.gatherSpeed}:</span>
                  <span className={`font-mono font-bold ${hasTech ? 'text-emerald-400' : 'text-slate-500'}`}>
                    +{totalQiRate} Linh Khí/giây
                  </span>
                  {isDualPath && hasTech && (
                    <span className="text-[10px] text-amber-300 font-mono bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-500/30">
                      Đồng Tu (Chia đôi 50/50)
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-500">
                  {hasTech 
                    ? `Tụ linh trận T${cultivator.spiritArrayLevel} · ${currentPrimaryPhysique.vietnameseName} · Thú cưng`
                    : 'Chưa có Tuyệt Kĩ Võ Học / Công Pháp để dẫn khí vào đan điền'}
                </span>
              </div>
            </div>

            <button
              onClick={handleBreath}
              disabled={!hasTech}
              className={`px-5 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-lg active:scale-95 ${
                hasTech
                  ? 'bg-gradient-to-r from-amber-500/20 to-amber-600/30 border-amber-500/40 text-amber-200 hover:from-amber-500/30 hover:to-amber-600/40 shadow-amber-500/10'
                  : 'bg-slate-900/60 border-slate-800 text-slate-500 opacity-60 cursor-not-allowed shadow-none'
              }`}
            >
              <Wind className="h-4 w-4" />
              <span>{hasTech ? `${t.breathDao}${isDualPath ? ' (Đồng Tu x2 Tiêu Hao)' : ''}` : 'Chưa Có Công Pháp (Không Thể Thổ Nạp)'}</span>
            </button>
          </div>

          {/* Tuyệt Kĩ Võ Học */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-cyan-400" />
                <span>{t.martialTechniques}</span>
              </h3>
              <div className="flex items-center gap-3 text-xs">
                {onOpenDestinyRoll && (
                  <button
                    onClick={onOpenDestinyRoll}
                    className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 hover:bg-purple-500/30 transition-colors flex items-center gap-1 cursor-pointer font-semibold"
                  >
                    <Compass className="h-3.5 w-3.5 text-purple-400" />
                    <span>Tầm Công Pháp Tại Luận Mệnh Đài</span>
                  </button>
                )}
                <span className="text-amber-400">
                  {t.daoPoints}: <span className="font-mono font-bold">{cultivator.daoPoints}</span>
                </span>
              </div>
            </div>

            {cultivator.techniques.length === 0 ? (
              <div className="p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 text-center flex flex-col items-center gap-3">
                <div className="p-3 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  <BookOpen className="h-8 w-8" />
                </div>
                <div className="max-w-md">
                  <h4 className="text-sm font-bold text-amber-300 font-serif">Chưa Có Tuyệt Kĩ Võ Học Hoặc Công Pháp</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Phàm nhân muốn thoát thai hoán cốt phải nắm giữ ít nhất một môn Tuyệt Kĩ Võ Học hoặc Tâm Pháp Công Pháp để dẫn linh khí thiên địa vào đan điền.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
                  {onOpenDestinyRoll && (
                    <button
                      onClick={onOpenDestinyRoll}
                      className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs border border-purple-400/50 shadow-md shadow-purple-900/30 flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-amber-300" />
                      <span>Quay Thiên Mệnh (10 Phân Nhánh Thiên Mệnh)</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {cultivator.techniques
                  .filter((tech, index, self) => index === self.findIndex(t => t.id === tech.id))
                  .map((tech, index) => {
                  const isMastered = tech.currentLayer >= tech.maxLayer;
                  const cost = tech.costDaoPoints * (tech.currentLayer + 1);
                  const canUpgrade = cultivator.daoPoints >= cost && !isMastered;

                  return (
                    <div key={`${tech.id}-${index}`} className="p-3.5 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-semibold text-slate-100">{tech.vietnameseName}</span>
                          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                            isMastered ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {isMastered ? t.mastered : `Tầng ${tech.currentLayer}/${tech.maxLayer}`}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 line-clamp-2 mb-2">{tech.description}</p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between mt-2">
                        <span className="text-[11px] text-slate-500">
                          {isMastered ? 'Tối đa' : `Cần: ${cost} Ngộ đạo`}
                        </span>
                        <button
                          onClick={() => onUpgradeTechnique(tech.id)}
                          disabled={!canUpgrade}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded border transition-colors ${
                            canUpgrade
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30 cursor-pointer'
                              : 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
                          }`}
                        >
                          Tham Ngộ
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1B. SECTION: TỨ ĐẠI TU LỘ (FOUR CORES) PANEL */}
      {/* ======================================================== */}
      {activeSection === 'CORES_4' && (
        <FourCorePanel
          cultivator={cultivator}
          onActivateCore={onActivateCore || (() => {})}
          onSetPrimaryCore={onSetPrimaryCore || (() => {})}
          onToggleCoreDormant={onToggleCoreDormant || (() => {})}
          onUpdateInvestment={onUpdateCoreInvestment || (() => {})}
          onOpenDestinyRoll={onOpenDestinyRoll}
        />
      )}

      {/* ======================================================== */}
      {/* 2. SECTION: CHUYÊN SÂU THỂ CHẤT ĐẶC THÙ (EXTENDED PHYSIQUE HUB) */}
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
                <span>Chính Thể & Thức Tỉnh</span>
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
                <span>Bách Thể Đồ Lục (100 Thể Chất)</span>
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
                <span>Đài Luận Đạo Tương Khắc</span>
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
                <span>Lĩnh Vực Thể Chất</span>
              </button>
            </div>

            {/* Quick Gender Affinity Indicator */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 hidden sm:inline">Giới tính tu sĩ:</span>
              <button
                onClick={onToggleGender}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer text-xs"
              >
                <User className="h-3.5 w-3.5 text-cyan-400" />
                <span>{cultivator.gender === 'MALE' ? 'Nam Tu' : 'Nữ Tu'}</span>
                <RefreshCw className="h-3 w-3 text-slate-400" />
              </button>
            </div>
          </div>

          {/* ================= SUB-TAB 1: OVERVIEW & AWAKENING ================= */}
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
                      <span className="text-xs font-semibold text-slate-200">Độ Tương Hợp Giới Tính:</span>
                      <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded border ${
                        stats.genderHarmonyMultiplier >= 1.05
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}>
                        {stats.genderHarmonyLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {currentPrimaryPhysique.genderConfig?.reconciliationMethod || 
                       'Giới tính không phải rào cản tuyệt đối! Âm Dương tương sinh tương khắc, có thể điều hòa qua đan dược hoặc biến dị.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-right">
                    <span className="text-[10px] text-slate-500 block">Thực Lực Chiến Đấu</span>
                    <span className="font-mono text-emerald-400 font-bold text-sm">{stats.effectiveCombatPower.toLocaleString()}</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-right">
                    <span className="text-[10px] text-slate-500 block">Tiềm Năng Thiên Phú</span>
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
                    <span className="text-[11px] text-amber-400 font-semibold block mb-0.5">CHÍNH THỂ (PRIMARY PHYSIQUE)</span>
                    <h3 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
                      <span>{currentPrimaryPhysique.vietnameseName}</span>
                      <span className="text-xs font-normal text-slate-400 font-sans">({currentPrimaryPhysique.englishName})</span>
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
                    <span className="text-[10px] text-slate-500 block mb-0.5">Nhóm Phẩm Chất</span>
                    <span className="font-semibold text-slate-200">{currentPrimaryPhysique.archetype}</span>
                  </div>
                  <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block mb-0.5">Giới Tính Thuận</span>
                    <span className="font-semibold text-slate-200">
                      {currentPrimaryPhysique.genderAffinity === 'MALE_DOMINANT' ? 'Thuận Dương (Nam)' :
                       currentPrimaryPhysique.genderAffinity === 'FEMALE_DOMINANT' ? 'Thuận Âm (Nữ)' : 'Hỗn Nguyên (Cả hai)'}
                    </span>
                  </div>
                  <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block mb-0.5">Hiệu Suất Pháp Tu</span>
                    <span className="font-mono font-semibold text-cyan-300">
                      {(currentPrimaryPhysique.cultivationPathAffinity.magickaEfficiency * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-500 block mb-0.5">Hiệu Suất Thể Tu</span>
                    <span className="font-mono font-semibold text-rose-300">
                      {(currentPrimaryPhysique.cultivationPathAffinity.corporiaEfficiency * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>

                {/* Compatibility Tags */}
                <div className="flex flex-col gap-1.5 text-xs mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-[11px] shrink-0">Công Pháp Tương Hợp (+25%):</span>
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
                      <span className="text-slate-400 text-[11px] shrink-0">Xung Khắc Khí Huyết (-40%):</span>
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
                    Cảnh Giới Thức Tỉnh Hiện Tại: <span className="text-amber-300 font-bold font-mono">Tầng {currentAwakenStageNum} / {currentPrimaryPhysique.awakeningStages.length}</span>
                  </span>
                  {nextAwakenStage && (
                    <span className="text-[11px] text-slate-500">
                      Tầng kế ({nextAwakenStage.vietnameseName}): Cần {nextAwakenStage.requiredDaoPoints} Ngộ Đạo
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
                    Đột Phá Thức Tỉnh Tầng Kế
                  </button>
                ) : (
                  <span className="text-xs text-emerald-400 font-semibold">Đã Thức Tỉnh Đại Viên Mãn</span>
                )}
              </div>
            </div>

            {/* Secondary Physique Slot & Synergy Status */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                    <div>
                      <span className="text-[11px] text-cyan-400 font-semibold block">PHỤ THỂ (SECONDARY PHYSIQUE)</span>
                      <h4 className="font-serif font-bold text-slate-100">
                        {currentSecondaryPhysique ? currentSecondaryPhysique.vietnameseName : 'Chưa Khảm Nạp Phụ Thể'}
                      </h4>
                    </div>

                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                      isSecondaryUnlocked 
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' 
                        : 'bg-slate-800 text-slate-500 border-slate-700'
                    }`}>
                      {isSecondaryUnlocked ? 'Ô Khảm Đã Khai Mở' : 'Khóa: Cần Kết Đan Kỳ'}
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
                        <span>{stats.isConflicting ? 'Cảnh Báo: Xung Đột Khí Huyết (-25% Toàn Chỉ Số)' : 'Cộng Hưởng Thể Chất (+15% Sức Mạnh)'}</span>
                        <span className="font-mono font-bold">{stats.isConflicting ? '-25%' : '+15%'}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-500 text-center italic mb-4">
                      {isSecondaryUnlocked
                        ? 'Đạo hữu có thể chọn thêm một thể chất phụ để dung hợp sức mạnh (hiệu suất 50%).'
                        : 'Hãy đột phá lên Kết Đan Kỳ (Pháp tu) hoặc Luyện Phủ Kỳ (Thể tu) để khai mở đan điền thứ hai.'}
                    </div>
                  )}
                </div>

                {isSecondaryUnlocked && (
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Chọn phụ thể tương thích:</span>
                    <button
                      onClick={() => {
                        const nextSec = currentSecondaryPhysique ? null : 'physique_indestructible_gold';
                        onEquipSecondaryPhysique(nextSec);
                        sounds.playBreakthrough();
                      }}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition-colors cursor-pointer"
                    >
                      {currentSecondaryPhysique ? 'Tháo Gỡ Phụ Thể' : 'Dung Hợp Bất Diệt Thể'}
                    </button>
                  </div>
                )}
              </div>

              {/* Transformation Rules (Huyết Mạch Chuyển Hóa) */}
              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/70 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <GitBranch className="h-4 w-4 text-orange-400" />
                    <h4 className="font-serif font-bold text-slate-100 text-xs">Huyết Mạch Chuyển Hóa & Tiến Hóa</h4>
                  </div>
                  <p className="text-[11px] text-slate-400 mb-3">
                    Chuyển hóa thể chất lên bậc cao hơn hoặc dung hợp biến dị khi đủ điều kiện thức tỉnh và linh thạch.
                  </p>

                  {currentPrimaryPhysique.transformationRules.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {currentPrimaryPhysique.transformationRules.map(rule => (
                        <div key={rule.targetPhysiqueId} className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs flex flex-col gap-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-amber-300">{rule.targetPhysiqueName}</span>
                            <span className="font-mono text-[10px] text-emerald-400">Tỷ lệ: {(rule.successRate * 100).toFixed(0)}%</span>
                          </div>
                          <span className="text-[10px] text-slate-500">Rủi ro: {rule.riskDescription}</span>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[10px] text-slate-400 font-mono">Chi phí: {rule.requiredStones} Linh thạch</span>
                            <button
                              onClick={() => {
                                onTransformPhysique(rule.targetPhysiqueId);
                                sounds.playBreakthrough();
                              }}
                              disabled={cultivator.spiritStones < rule.requiredStones || currentAwakenStageNum < rule.requiredAwakeningStage}
                              className="px-2.5 py-1 text-[10px] font-semibold rounded bg-orange-500/20 text-orange-300 border border-orange-500/40 hover:bg-orange-500/30 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              Khởi Động Chuyển Hóa
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 text-[11px] text-slate-500 italic bg-slate-950/50 rounded-xl border border-slate-800 text-center">
                      Thể chất này đã đạt tới bản nguyên tối cao, không có nhánh tiến hóa thấp hơn.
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
              <span>Tiến Trình Cửu Trọng Thức Tỉnh (Awakening Tree)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentPrimaryPhysique.awakeningStages.map(stage => {
                const isUnlocked = stage.stage <= currentAwakenStageNum;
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
                          Tầng {stage.stage}: {stage.vietnameseName}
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
                      <span>Cảnh giới: {MAGICKA_REALMS[stage.requiredRealmIndex]?.vietnameseName}</span>
                      <span>Khuếch đại: +{(stage.statMultiplierBonus * 100).toFixed(0)}%</span>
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
                  <span>Bách Thể Đồ Lục (100 Thể Chất Tu Tiên)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Hệ thống Data-driven hỗ trợ mở rộng 100+ thể chất. Rank 1-100 là Tiềm Năng Thiên Phú, không phải sức mạnh tuyệt đối!
                </p>
              </div>

              {/* Search input */}
              <div className="relative min-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Tìm kiếm thể chất, nguyên tố..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50"
                />
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 text-xs">
              <span className="text-slate-500 text-[11px] shrink-0 flex items-center gap-1">
                <Filter className="h-3 w-3" /> Phẩm Loại:
              </span>
              {[
                { key: 'ALL', label: 'Tất Cả' },
                { key: 'ELEMENTAL', label: 'Ngũ Hành / Dị Tố' },
                { key: 'BODY_TEMPER', label: 'Thể Phách / Nhục Thân' },
                { key: 'DAO_VESSEL', label: 'Đạo Thể / Thần Hồn' },
                { key: 'ANCIENT_BEAST', label: 'Thần Thú / Man Hoang' },
                { key: 'TEMPORAL', label: 'Không Gian / Luân Hồi' },
                { key: 'PRIMORDIAL', label: 'Hỗn Độn / Hồng Hoang' }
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
                <span className="text-slate-500 text-[11px]">Cấp bậc:</span>
                <select
                  value={rarityFilter}
                  onChange={e => setRarityFilter(e.target.value)}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs"
                >
                  <option value="ALL">Mọi Cấp Bậc</option>
                  <option value="MORTAL">Phàm Thể (Mortal)</option>
                  <option value="SPIRIT">Linh Thể (Spirit)</option>
                  <option value="KING">Vương Thể (King)</option>
                  <option value="SACRED">Thánh Thể (Sacred)</option>
                  <option value="EMPEROR">Đế Thể (Emperor)</option>
                  <option value="IMMORTAL">Tiên Thể (Immortal)</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-slate-500 text-[11px]">Giới tính thuận:</span>
                <select
                  value={genderFilter}
                  onChange={e => setGenderFilter(e.target.value)}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 text-xs"
                >
                  <option value="ALL">Mọi Giới Tính</option>
                  <option value="MALE_DOMINANT">Thuận Dương (Nam)</option>
                  <option value="FEMALE_DOMINANT">Thuận Âm (Nữ)</option>
                  <option value="NEUTRAL">Hỗn Nguyên / Trung Tính</option>
                  <option value="DUAL">Âm Dương Song Tu</option>
                </select>
              </div>

              <span className="text-slate-500 text-[11px] ml-auto">
                Hiển thị <span className="font-mono text-cyan-400 font-semibold">{
                  filterPhysiques({ archetype: archetypeFilter, rarity: rarityFilter, genderAffinity: genderFilter, search: searchQuery }).length
                }</span> thể chất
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
                      {phy.vietnameseName}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-sans block mb-2">{phy.englishName}</span>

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
                      <span>Xem Chi Tiết Đồ Lục</span>
                    </button>
                    {isCurrent && (
                      <span className="shrink-0 px-2 py-1 text-[10px] font-bold rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        Đang Mang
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
            {/* Header Explaining Potential Rank ≠ Combat Power */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950/40 via-slate-900 to-slate-950 border border-rose-500/30 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Swords className="h-5 w-5 text-rose-400" />
                <h3 className="font-serif font-bold text-slate-100 text-base">
                  Đài Luận Đạo Tương Khắc: Tiềm Năng Rank ≠ Lực Chiến Tuyệt Đối
                </h3>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Trong giới tu tiên, một thể chất Rank 60 (như Long Tượng Thần Thể) hoàn toàn có thể nghiền nát thể chất Rank 85-90 (như Cửu Thiên Kiếp Lôi hoặc Huyền Âm Băng Thể) nếu chiến đấu ở cự ly gần, nhục thân khắc chế lôi đình, hoặc sử dụng công pháp thổ hệ hút cạn lôi sát! Hãy chọn một đối thủ bên dưới để kiểm định tương khắc.
              </p>
            </div>

            {/* Matchup Arena Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              {/* Left: Player Physique */}
              <div className="md:col-span-5 p-5 rounded-2xl bg-slate-900/90 border border-amber-500/40 flex flex-col gap-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-[11px] text-amber-400 font-semibold uppercase">Bản Tôn (Phe Ta)</span>
                  <span className="font-mono text-xs font-bold text-amber-300 px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40">
                    Rank {currentPrimaryPhysique.potentialRank}
                  </span>
                </div>

                <div>
                  <h4 className="font-serif font-bold text-slate-100 text-base">{currentPrimaryPhysique.vietnameseName}</h4>
                  <span className="text-xs text-slate-400">{currentPrimaryPhysique.englishName}</span>
                </div>

                <div className="flex flex-wrap gap-1 text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                    Hệ: {currentPrimaryPhysique.archetype}
                  </span>
                  {currentPrimaryPhysique.tags.map(tg => (
                    <span key={tg} className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      {tg}
                    </span>
                  ))}
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs">
                  <span className="text-slate-400 block mb-1">Lợi Thế Sát Thương:</span>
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
                  {report.verdict === 'ATTACKER_FAVORED' ? 'Phe Ta Chiếm Thế' : report.verdict === 'DEFENDER_FAVORED' ? 'Đối Thủ Áp Chế' : 'Cân Bằng Thế Trận'}
                </span>
              </div>

              {/* Right: Opponent Physique Selector */}
              <div className="md:col-span-5 p-5 rounded-2xl bg-slate-900/90 border border-cyan-500/40 flex flex-col gap-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-[11px] text-cyan-400 font-semibold uppercase">Đối Thủ Luận Đạo</span>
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
                        [Rank {phy.potentialRank}] {phy.vietnameseName} ({phy.archetype})
                      </option>
                    ))}
                  </select>
                  <span className="text-xs text-slate-400">{opponentDef.englishName}</span>
                </div>

                <div className="flex flex-wrap gap-1 text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800">
                    Hệ: {opponentDef.archetype}
                  </span>
                  {opponentDef.tags.map(tg => (
                    <span key={tg} className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {tg}
                    </span>
                  ))}
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs">
                  <span className="text-slate-400 block mb-1">Lợi Thế Đối Phương:</span>
                  <span className="font-mono text-rose-400 font-bold text-base">+{report.defenderAdvantagePercent}%</span>
                </div>
              </div>
            </div>

            {/* Tactical Analysis Report */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-cyan-400" />
                <h4 className="text-xs font-semibold text-slate-200">Báo Cáo Tương Khắc & Phân Tích Thực Chiến</h4>
              </div>

              <p className="text-xs text-slate-300 font-medium leading-relaxed bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80">
                {report.tacticalAnalysis}
              </p>

              {report.countersApplied.length > 0 && (
                <div className="flex flex-col gap-1.5 pt-2">
                  <span className="text-[11px] text-slate-400">Các yếu tố tương khắc trực tiếp được kích hoạt:</span>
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
                  <span className="text-[11px] text-purple-400 font-semibold block mb-0.5">BẢN NGUYÊN LĨNH VỰC</span>
                  <h3 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
                    <span>{currentPrimaryPhysique.domainEffect.vietnameseName}</span>
                    <span className="text-xs font-normal text-slate-400 font-sans">({currentPrimaryPhysique.domainEffect.englishName})</span>
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border font-mono ${
                    stats.isDomainActive 
                      ? 'bg-purple-500/20 text-purple-300 border-purple-500/50 animate-pulse' 
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}>
                    {stats.isDomainActive ? 'Đang Khai Mở (Active)' : 'Chưa Kích Hoạt'}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {currentPrimaryPhysique.domainEffect.description}
              </p>

              {/* Domain Buffs & Effects */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block mb-0.5">Phạm Vi Áp Chế</span>
                  <span className="font-mono text-purple-300 font-bold text-sm">
                    {currentPrimaryPhysique.domainEffect.radiusMeters} Mét
                  </span>
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block mb-0.5">Tăng Sức Tấn Công</span>
                  <span className="font-mono text-emerald-400 font-bold text-sm">
                    +{currentPrimaryPhysique.domainEffect.effects.selfAtkBoostPercent || 20}%
                  </span>
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block mb-0.5">Giảm Tốc Địch Nhân</span>
                  <span className="font-mono text-rose-400 font-bold text-sm">
                    -{currentPrimaryPhysique.domainEffect.effects.enemySpeedReductionPercent || 25}%
                  </span>
                </div>

                <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 block mb-0.5">Giảm Sát Thương Nhận</span>
                  <span className="font-mono text-cyan-400 font-bold text-sm">
                    +{currentPrimaryPhysique.domainEffect.effects.selfDmgReductionPercent || 15}%
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  Thời gian duy trì: {currentPrimaryPhysique.domainEffect.durationSeconds}s · Hồi chiêu: {currentPrimaryPhysique.domainEffect.cooldownSeconds}s
                </span>

                <button
                  onClick={onToggleDomain}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer shadow-lg ${
                    stats.isDomainActive
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 hover:bg-rose-500/30'
                      : 'bg-purple-500/25 text-purple-200 border-purple-400 hover:bg-purple-500/35 shadow-purple-500/10'
                  }`}
                >
                  {stats.isDomainActive ? 'Thu Hồi Lĩnh Vực' : 'Khai Mở Lĩnh Vực Thể Chất'}
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 text-xs text-slate-400 flex flex-col items-center gap-2">
              <FlameKindling className="h-8 w-8 text-slate-600 mb-1" />
              <span className="font-semibold text-slate-200 text-sm">Thể chất hiện tại chưa hình thành Lĩnh Vực riêng biệt</span>
              <p className="max-w-md text-slate-500">
                Lĩnh Vực Thể Chất thường chỉ xuất hiện ở các thể chất từ hàng Vương Thể (Rank 60+) trở lên hoặc sau khi hoàn tất thức tỉnh Tầng 2.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )}

      {/* ======================================================== */}
      {/* 2.5. SECTION: THIÊN MỆNH & KHÍ VẬN (PROVIDENCE & DESTINY HUB) */}
      {/* ======================================================== */}
      {activeSection === 'PROVIDENCE' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          {/* Header Banner & Reroll Trigger */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/40 via-slate-900 to-amber-950/30 border border-purple-500/40 flex flex-col md:flex-row items-center justify-between gap-5 shadow-xl">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
                  Tiên Thiên Mệnh Cách · Khí Vận Quy Tụ
                </span>
                <span className="text-xs text-amber-400 font-mono">
                  {cultivator.destiny?.fatePattern?.archetypeName || 'Đạo Gia Tiên Thể'}
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-100 flex items-center gap-2">
                <span>{cultivator.destiny?.fatePattern?.vietnameseName || 'Ẩn Thế Chân Tiên'}</span>
                <span className="text-xs font-sans text-slate-400 font-normal">
                  ({cultivator.destiny?.fatePattern?.englishName || 'Hidden Immortal'})
                </span>
              </h3>
              <p className="text-xs text-slate-300 max-w-xl mt-1 leading-relaxed">
                {cultivator.destiny?.fatePattern?.corePhilosophy || 'Tích cốc tụ khí, bất hiển sơn bất lộ thủy, chờ đợi phi thăng qua cửu trọng thiên kiếp.'}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {onOpenDestinyRoll && (
                <button
                  onClick={onOpenDestinyRoll}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-500 hover:to-amber-500 text-slate-950 font-serif font-bold text-xs transition-all shadow-lg shadow-purple-950/50 cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  <span>Vào Đài Luận Mệnh (Reroll)</span>
                </button>
              )}
            </div>
          </div>

          {/* Providence 6 Core Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Khí Vận (Providence)', value: cultivator.destiny?.providence?.score ?? 88, color: 'text-amber-400', desc: 'Quy tụ thiên tài địa bảo' },
              { label: 'Phúc Duyên (Luck)', value: cultivator.destiny?.providence?.luck ?? 75, color: 'text-emerald-400', desc: 'Vận may rớt đồ & kỳ ngộ' },
              { label: 'Nhân Quả (Karma)', value: cultivator.destiny?.providence?.karma ?? 0, color: 'text-cyan-400', desc: 'Đan xen ân oán giang hồ' },
              { label: 'Thiên Đạo Chú Ý', value: cultivator.destiny?.providence?.heavenlyAttention ?? 45, color: 'text-purple-400', desc: 'Thu hút kiếp nạn & kình địch' },
              { label: 'Cơ Duyên Hệ Số', value: `${cultivator.destiny?.providence?.opportunityAffinity ?? 1.7}x`, color: 'text-yellow-300', desc: 'Tần suất xuất hiện mật cảnh' },
              { label: 'Kiếp Nạn Hệ Số', value: `${cultivator.destiny?.providence?.calamityAffinity ?? 0.8}x`, color: 'text-rose-400', desc: 'Cường độ lôi kiếp & hung hiểm' }
            ].map((metric, idx) => (
              <div key={idx} className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col justify-between">
                <span className="text-[10px] text-slate-400 block mb-1">{metric.label}</span>
                <span className={`text-xl font-bold font-mono ${metric.color}`}>{metric.value}</span>
                <span className="text-[9px] text-slate-500 mt-1">{metric.desc}</span>
              </div>
            ))}
          </div>

          {/* 4 Innate Aptitudes (Linh Căn, Huyết Mạch, Đạo Cốt, Thần Hồn) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Linh Căn */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-emerald-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <span>🌱</span>
                  <span>Linh Căn (Spiritual Root)</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-600/40 uppercase font-mono">
                  {cultivator.destiny?.spiritualRoot?.rarity || 'EARTH'}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-slate-100 mb-1">
                {cultivator.destiny?.spiritualRoot?.vietnameseName || 'Ly Hỏa Thuần Dương Căn'}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.spiritualRoot?.description || 'Lửa thuần dương thiêu đốt tà ma, công pháp hỏa hệ uy lực tăng vọt.'}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] text-emerald-300">
                <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/30">
                  Độ Tinh Khiết: {cultivator.destiny?.spiritualRoot?.purity || 78}%
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-700/30">
                  Tốc Độ Hấp Thu: +{Math.round((cultivator.destiny?.spiritualRoot?.absorptionRateBonus || 0.45) * 100)}%
                </span>
              </div>
            </div>

            {/* 2. Huyết Mạch */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-rose-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
                  <span>🩸</span>
                  <span>Huyết Mạch (Bloodline)</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-600/40 uppercase font-mono">
                  {cultivator.destiny?.bloodline?.rarity || 'SAINT'}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-slate-100 mb-1">
                {cultivator.destiny?.bloodline?.vietnameseName || 'Thượng Cổ Thần Tộc Hoàng Kim Huyết'}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.bloodline?.description || 'Dòng máu của Cổ Thần viễn cổ, thân xác sánh ngang tinh tú, một quyền làm vỡ nát hư không.'}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] text-rose-300">
                <span className="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-700/30">
                  Độ Thức Tỉnh: {cultivator.destiny?.bloodline?.purityPercentage || 85}%
                </span>
                <span className="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-700/30">
                  Huyết Áp Uy Lực: {cultivator.destiny?.bloodline?.bloodlinePressure || 80}đ
                </span>
              </div>
            </div>

            {/* 3. Đạo Cốt */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-cyan-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
                  <span>🦴</span>
                  <span>Đạo Cốt (Dao Bone)</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-600/40 uppercase font-mono">
                  {cultivator.destiny?.daoBone?.rarity || 'PROFOUND'}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-slate-100 mb-1">
                {cultivator.destiny?.daoBone?.vietnameseName || 'Bách Luyện Kiếm Cốt'}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.daoBone?.description || 'Mỗi đốt xương đều khắc họa kiếm văn tự nhiên, ngộ kiếm pháp nhanh gấp đôi người thường.'}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] text-cyan-300">
                <span className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-700/30">
                  Tuyệt Kĩ Tiên Thiên: {cultivator.destiny?.daoBone?.innateTechniqueName || 'Kiếm Khí Xuất Thể'}
                </span>
                <span className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-700/30">
                  Tăng Ngộ Tính: +{Math.round((cultivator.destiny?.daoBone?.comprehensionBonusPercent || 0.2) * 100)}%
                </span>
              </div>
            </div>

            {/* 4. Thần Hồn Thiên Phú */}
            <div className="p-4 rounded-xl bg-slate-900/70 border border-purple-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-purple-400 flex items-center gap-1.5">
                  <span>🔮</span>
                  <span>Thần Hồn (Soul Aptitude)</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-600/40 uppercase font-mono">
                  {cultivator.destiny?.soulAptitude?.rarity || 'PROFOUND'}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-slate-100 mb-1">
                {cultivator.destiny?.soulAptitude?.vietnameseName || 'Thanh Minh Đạo Tâm Hồn'}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.soulAptitude?.description || 'Tâm như mặt hồ phẳng lặng không gợn sóng, đan ma và huyễn cảnh khó lay chuyển.'}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] text-purple-300">
                <span className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-700/30">
                  Phạm Vi Thần Thức: {cultivator.destiny?.soulAptitude?.divineSenseRangeMeters || 80}m
                </span>
                <span className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-700/30">
                  Kháng Huyễn Cảnh: +{cultivator.destiny?.soulAptitude?.illusionResistancePercent || 35}%
                </span>
              </div>
            </div>
          </div>

          {/* Starting Artifact & Starting Opportunity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/70 border border-amber-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                  <span>🛡️</span>
                  <span>Bản Mệnh Pháp Bảo Phong Ấn</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-600/40 uppercase font-mono">
                  {cultivator.destiny?.startingArtifact?.visibleRarity || 'PROFOUND'}
                </span>
              </div>
              <h4 className="text-sm font-serif font-bold text-slate-100 mb-1">
                {cultivator.destiny?.startingArtifact?.vietnameseName || 'Cổ Kính Rỉ Đồng Phong Ấn'}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.startingArtifact?.description || 'Tấm gương đồng cũ kỹ phủ đầy rêu phong, mặt gương mờ đục nhưng tỏa ra nhiệt lượng âm ỉ kỳ lạ.'}
              </p>
              {cultivator.destiny?.startingArtifact?.isSealed && (
                <div className="p-2 rounded bg-amber-950/40 border border-amber-600/30 text-[11px] text-amber-200">
                  <span className="font-semibold">Điều kiện giải phong: </span>
                  <span>{cultivator.destiny.startingArtifact.unsealCondition || 'Đột phá lên Trúc Cơ Đỉnh Phong'}</span>
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-teal-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-teal-400 flex items-center gap-1.5">
                  <span>🗝️</span>
                  <span>Tiên Duyên Khởi Điểm</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-600/40 uppercase font-mono">
                  {cultivator.destiny?.startingOpportunity?.dangerLevel || 'MODERATE'}
                </span>
              </div>
              <h4 className="text-sm font-serif font-bold text-slate-100 mb-1">
                {cultivator.destiny?.startingOpportunity?.vietnameseName || 'Kiếm Trũng Vạn Táng'}
              </h4>
              <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                {cultivator.destiny?.startingOpportunity?.description || 'Di tích chôn cất hàng vạn thanh kiếm của một kiếm phái cổ đại sau trận huyết chiến diệt môn.'}
              </p>
              <div className="p-2 rounded bg-teal-950/40 border border-teal-600/30 text-[11px] text-teal-200">
                <span className="font-semibold">Manh mối vị trí: </span>
                <span>{cultivator.destiny?.startingOpportunity?.locationHint || 'Hẻm Núi Đoạn Hồn'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. SECTION: HERB GARDEN */}
      {/* ======================================================== */}
      {activeSection === 'GARDEN' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">{t.herbGarden}</h3>
            <span className="text-xs text-slate-400">Gieo trồng thảo dược để luyện đan</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cultivator.herbPlots.map(plot => {
              const seed = HERB_SEEDS.find(s => s.id === plot.seedId);
              let progress = 0;
              let secondsRemaining = 0;
              let isReady = false;

              if (plot.plantedAt && seed) {
                const elapsedSeconds = (Date.now() - plot.plantedAt) / 1000;
                progress = Math.min(100, Math.floor((elapsedSeconds / plot.duration) * 100));
                secondsRemaining = Math.max(0, Math.ceil(plot.duration - elapsedSeconds));
                isReady = progress >= 100;
              }

              return (
                <div key={plot.id} className="p-4 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between min-h-[170px]">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-200">Ô Đất #{plot.id}</span>
                      <span className="text-[11px] text-slate-400">
                        {seed ? seed.vietnameseName : 'Đất Trống'}
                      </span>
                    </div>

                    {seed ? (
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-400">{seed.name}</span>
                          <span className={`font-mono ${isReady ? 'text-emerald-400 font-semibold' : 'text-amber-400'}`}>
                            {isReady ? 'Có thể thu hoạch!' : `Còn ${secondsRemaining}s`}
                          </span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <div className={`h-full ${isReady ? 'bg-emerald-400' : 'bg-emerald-600'}`} style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-500 py-3 italic">
                        Đất màu mỡ sẵn sàng gieo hạt giống.
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-end gap-2">
                    {seed ? (
                      isReady ? (
                        <button
                          onClick={() => onHarvestPlot(plot.id)}
                          className="w-full py-1.5 text-xs font-medium rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 transition-colors cursor-pointer"
                        >
                          Thu Hoạch
                        </button>
                      ) : (
                        <button
                          onClick={() => onSpeedUpPlot(plot.id)}
                          className="w-full py-1.5 text-xs font-medium rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:bg-slate-700 transition-colors cursor-pointer"
                        >
                          Tưới Nước Linh Tuyền (-10s)
                        </button>
                      )
                    ) : (
                      <div className="w-full flex items-center gap-1">
                        {HERB_SEEDS.map(s => (
                          <button
                            key={s.id}
                            onClick={() => onPlantSeed(plot.id, s.id)}
                            disabled={cultivator.spiritStones < s.cost}
                            title={`${s.vietnameseName} (${s.cost} Linh Thạch)`}
                            className={`flex-1 py-1 text-[10px] font-medium rounded border transition-colors ${
                              cultivator.spiritStones >= s.cost
                                ? 'bg-slate-800 text-slate-300 hover:text-amber-300 border-slate-700'
                                : 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
                            }`}
                          >
                            {s.vietnameseName.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. SECTION: ALCHEMY CAULDRON */}
      {/* ======================================================== */}
      {activeSection === 'ALCHEMY' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-slate-300">Đan Phương (Pill Recipes)</span>
            <div className="flex flex-col gap-2">
              {ALCHEMY_RECIPES.map(recipe => (
                <div
                  key={recipe.id}
                  onClick={() => setSelectedRecipe(recipe)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedRecipe.id === recipe.id
                      ? 'bg-amber-500/10 border-amber-500/50 shadow-xs'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-semibold text-slate-100">{recipe.vietnameseName}</div>
                  <span className="text-[11px] text-slate-400">{recipe.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 p-5 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div>
                  <h4 className="font-semibold text-slate-100">{selectedRecipe.vietnameseName} ({selectedRecipe.name})</h4>
                  <p className="text-xs text-slate-400">{selectedRecipe.description}</p>
                </div>
                <div className="text-xs text-slate-300 font-mono">
                  Tỷ lệ: {(selectedRecipe.baseSuccessRate * 100).toFixed(0)}%
                </div>
              </div>

              <div className="flex flex-col gap-2 mb-4">
                <span className="text-xs font-semibold text-slate-300">Dược liệu cần có</span>
                <div className="grid grid-cols-2 gap-3">
                  {selectedRecipe.requiredHerbs.map(req => {
                    const haveItem = cultivator.inventory.find(i => i.id === req.herbId);
                    const count = haveItem?.count || 0;
                    const isEnough = count >= req.count;
                    return (
                      <div key={req.herbId} className="flex items-center justify-between p-2.5 bg-slate-950/70 rounded-lg border border-slate-800 text-xs">
                        <span className="text-slate-300">{req.vietnameseName}</span>
                        <span className={`font-mono ${isEnough ? 'text-emerald-400' : 'text-rose-400 font-semibold'}`}>
                          {count} / {req.count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {isRefining && (
                <div className="flex flex-col gap-2 p-4 bg-slate-950/80 rounded-xl border border-amber-500/40 mb-4">
                  <span className="text-xs font-semibold text-amber-300">Điều Tiết Linh Hỏa (38% - 62%)</span>
                  <div className="relative w-full bg-slate-800 h-6 rounded-lg overflow-hidden border border-slate-700">
                    <div className="absolute left-[38%] right-[38%] top-0 bottom-0 bg-amber-500/30 border-x border-amber-400 z-0" />
                    <div className="absolute top-0 bottom-0 w-2.5 bg-orange-500 rounded z-10" style={{ left: `calc(${fireGauge}% - 5px)` }} />
                  </div>
                </div>
              )}

              {alchemyMsg && (
                <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs mb-3 text-center">
                  {alchemyMsg}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              {isRefining ? (
                <button
                  onClick={handleFinishAlchemy}
                  className="px-6 py-2.5 text-xs font-semibold rounded-lg bg-orange-500 text-white hover:bg-orange-600 cursor-pointer shadow-lg"
                >
                  Khóa Hỏa Hầu & Ngưng Đan
                </button>
              ) : (
                <button
                  onClick={handleStartAlchemy}
                  className="px-6 py-2.5 text-xs font-semibold rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 cursor-pointer"
                >
                  Khai Lò Luyện Đan
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. SECTION: EQUIPMENT & INVENTORY */}
      {/* ======================================================== */}
      {activeSection === 'EQUIPMENT' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-slate-300">Pháp Bảo Trang Bị</span>
            {[
              { slot: 'WEAPON' as const, label: 'Bản Mệnh Phi Kiếm (Vũ khí)', item: cultivator.equipment.weapon },
              { slot: 'ROBE' as const, label: 'Hộ Thể Đạo Bào (Y phục)', item: cultivator.equipment.robe },
              { slot: 'RING' as const, label: 'Trữ Vật Linh Giới (Nhẫn)', item: cultivator.equipment.ring },
              { slot: 'TREASURE' as const, label: 'Thiên Địa Chí Bảo (Pháp bảo)', item: cultivator.equipment.treasure }
            ].map(({ slot, label, item }) => (
              <div key={slot} className="p-3 bg-slate-900/70 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 block">{label}</span>
                  <span className={`text-xs font-medium ${item ? 'text-slate-200' : 'text-slate-600 italic'}`}>
                    {item ? item.vietnameseName : 'Trống'}
                  </span>
                </div>
                {item && item.stats && (
                  <span className="text-[11px] text-amber-400 font-mono">
                    {item.stats.dharmaAtk ? `+${item.stats.dharmaAtk} Pháp` : ''}
                    {item.stats.vitality ? `+${item.stats.vitality} HP` : ''}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="text-xs font-semibold text-slate-300">Túi Trữ Vật (Hành trang)</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto">
              {cultivator.inventory.map(item => (
                <div key={item.id} className="p-3 bg-slate-900/70 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-slate-200">{item.vietnameseName}</span>
                      <span className="text-xs font-mono text-amber-400">x{item.count}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-2">{item.description}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-800/80 flex justify-end gap-2 mt-2">
                    {item.category === 'EQUIPMENT' && (
                      <button
                        onClick={() => onEquipItem(item)}
                        className="px-2.5 py-1 text-[11px] font-medium rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 cursor-pointer"
                      >
                        Trang Bị
                      </button>
                    )}
                    {item.category === 'PILL' && (
                      <button
                        onClick={() => onUsePill(item)}
                        className="px-2.5 py-1 text-[11px] font-medium rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 cursor-pointer"
                      >
                        Uống Đan
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. SECTION: SPIRIT BEAST */}
      {/* ======================================================== */}
      {activeSection === 'BEAST' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-5 bg-slate-900/70 rounded-xl border border-slate-800">
          <div className="flex flex-col items-center justify-center p-4 bg-slate-950/70 rounded-xl border border-slate-800 text-center">
            <img
              src="/src/assets/images/overmortal_beast_fox_1791174738917.jpg"
              alt={cultivator.spiritBeast.name}
              referrerPolicy="no-referrer"
              className="w-36 h-36 object-cover rounded-xl border border-cyan-500/40 shadow-lg mb-3"
            />
            <h4 className="font-semibold text-slate-100 text-sm">{cultivator.spiritBeast.vietnameseName}</h4>
            <span className="text-xs text-cyan-400 font-serif">{cultivator.spiritBeast.name}</span>
          </div>

          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                <span className="text-xs text-slate-400">Đẳng Cấp Linh Thú</span>
                <span className="text-xs font-mono text-cyan-400 font-semibold">Cấp {cultivator.spiritBeast.level} / {cultivator.spiritBeast.maxLevel}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block mb-0.5">Tốc Độ Tụ Khí Hộ Thể</span>
                  <span className="font-mono text-emerald-400 font-semibold">+{cultivator.spiritBeast.bonusQiRate} Linh Khí/giây</span>
                </div>
                <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block mb-0.5">Sức Tấn Công Hỗ Trợ</span>
                  <span className="font-mono text-amber-400 font-semibold">+{cultivator.spiritBeast.bonusAtk} Công Kích</span>
                </div>
              </div>

              <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 mb-4">
                <span className="text-xs font-semibold text-slate-200 block mb-1">
                  Tuyệt Chiêu: {cultivator.spiritBeast.skillName}
                </span>
                <p className="text-xs text-slate-400">{cultivator.spiritBeast.skillDesc}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <span className="text-xs text-slate-400">Chi phí nuôi dưỡng: <span className="font-mono text-amber-300">100 Linh Thạch</span></span>
              <button
                onClick={onFeedBeast}
                disabled={cultivator.spiritStones < 100}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 cursor-pointer"
              >
                Cho Ăn Tiên Đan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inspect Modal for any Physique from the 100 Codex */}
      {selectedPhysiqueInspect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 rounded-2xl bg-slate-900 border border-amber-500/40 shadow-2xl flex flex-col gap-4">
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
                  <span>{selectedPhysiqueInspect.vietnameseName}</span>
                  <span className="text-xs font-normal text-slate-400 font-sans">({selectedPhysiqueInspect.englishName})</span>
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
                <span className="font-semibold text-slate-200">Đặc tính Giới tính:</span>
                <span className="font-mono text-cyan-300">
                  {selectedPhysiqueInspect.genderAffinity === 'MALE_DOMINANT' ? 'Thuận Dương (Nam)' :
                   selectedPhysiqueInspect.genderAffinity === 'FEMALE_DOMINANT' ? 'Thuận Âm (Nữ)' : 'Hỗn Nguyên (Cả hai)'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {selectedPhysiqueInspect.genderConfig?.reconciliationMethod || 
                 'Không áp đặt giới hạn tuyệt đối. Dù là nam hay nữ đều có thể tu luyện, có thể phối hợp đan dược để kích hoạt biến dị.'}
              </p>
            </div>

            {/* Cultivation Affinities */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Pháp Tu</span>
                <span className="font-mono font-bold text-cyan-300">
                  {(selectedPhysiqueInspect.cultivationPathAffinity.magickaEfficiency * 100).toFixed(0)}%
                </span>
              </div>
              <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Thể Tu</span>
                <span className="font-mono font-bold text-rose-300">
                  {(selectedPhysiqueInspect.cultivationPathAffinity.corporiaEfficiency * 100).toFixed(0)}%
                </span>
              </div>
              <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Đột Phá</span>
                <span className="font-mono font-bold text-emerald-300">
                  +{(selectedPhysiqueInspect.cultivationPathAffinity.breakthroughBonus * 100).toFixed(0)}%
                </span>
              </div>
              <div className="p-2.5 bg-slate-950/50 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Kháng Kiếp Lôi</span>
                <span className="font-mono font-bold text-amber-300">
                  +{selectedPhysiqueInspect.cultivationPathAffinity.tribulationResistance}%
                </span>
              </div>
            </div>

            {/* Compatible & Conflicting Tags */}
            <div className="flex flex-col gap-1.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-[11px] shrink-0">Công Pháp Tương Hợp (+25%):</span>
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
                  <span className="text-slate-400 text-[11px] shrink-0">Xung Khắc (-40%):</span>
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
              <span className="text-xs font-semibold text-slate-200">Các Tầng Thức Tỉnh:</span>
              <div className="flex flex-col gap-2">
                {selectedPhysiqueInspect.awakeningStages.map(st => (
                  <div key={st.stage} className="p-2.5 bg-slate-950/70 rounded-xl border border-slate-800 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-amber-300">Tầng {st.stage}: {st.vietnameseName}</span>
                      <span className="text-[10px] text-slate-500 font-mono">Cần: {st.requiredDaoPoints} Ngộ Đạo</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{st.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <div className="text-xs">
                {cultivator.specialPhysique?.id === selectedPhysiqueInspect.id ? (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium">
                    ✓ Đang Sở Hữu Thể Chất Này
                  </span>
                ) : (
                  <span className="text-slate-400 text-[11px]">
                    Thức tỉnh qua Luận Mệnh Đài hoặc Kỳ Duyên
                  </span>
                )}
              </div>

              <button
                onClick={() => setSelectedPhysiqueInspect(null)}
                className="px-5 py-2 text-xs font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
