import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowLeft,
  Swords,
  Shield,
  Heart,
  Zap,
  Coins,
  Play,
  Pause,
  RotateCcw,
  ScrollText,
  Trophy,
  Eye,
  Ghost,
  Flame,
  BookOpen,
  AlertTriangle,
  X,
  Skull,
  Pill,
  Beef,
  Wind,
  ChevronDown,
  ChevronRight,
  Check,
  Lock,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import {
  AutoRestoreConfig,
  CultivatorState,
  InventoryItem,
  SecretRealm,
  TechniqueArtKind
} from '../types/cultivation';
import {
  DEFAULT_AUTO_RESTORE_CONFIG,
  MAGICKA_REALMS,
  getLocalizedItemName,
  getLocalizedItemDesc
} from '../utils/cultivationData';
import arenaMountainBg from '../assets/images/arena_mountain_bg_1798254073982.jpg';
import arenaOverseasBg from '../assets/images/arena_overseas_bg_1798254072999.jpg';
import arenaWithinSeasBg from '../assets/images/arena_within_seas_bg_1798254073247.jpg';
import arenaWildernessBg from '../assets/images/arena_wilderness_bg_1798254073738.jpg';
import {
  getBeastRankInfo,
  getLocalizedBeastRank,
  getTechniqueAttackProfile
} from '../features/bestiary/shanHaiJingData';
import {
  OUTER_REALM_GROUPS,
  OuterRealmClassicGroup,
  RoguelikeBoonCard,
  detectEquippedWeaponKind,
  generateRoguelikeBoonCards,
  getBeastTraitLabel,
  getCoreBasicStrikes,
  getRecommendedCounterCore,
  getWeaponCoreLabel,
  pickWeightedMonster,
  rollNextBoonWaveInterval
} from '../features/bestiary/outerRealmHierarchy';
import {
  STAMINA_COST_PER_RUN,
  formatRecoveryCountdown,
  resolveCurrentStamina
} from '../features/bestiary/stamina';
import { rollPromotionBreakthroughLoot } from '../features/tribulation/realmBreakthroughData';
import { UnifiedAvatarPreview } from './UnifiedAvatarPreview';
import { BeastActorMode, BeastSpriteActor } from './BeastSpriteActor';
import {
  GRADE_META,
  MASTERY_META,
  SUB_RANK_META,
  getArtKindLabel,
  getTechniqueEffectiveMultiplier,
  normalizeTechnique
} from '../features/techniques/techniqueSystem';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { CoreType } from '../features/cores/types';
import { sounds } from '../utils/audio';
import {
  OuterRealmLuckyAnomalyResult,
  resolveOpportunityDestination,
  rollOuterRealmLuckyAnomaly
} from '../features/providence/unlockRegistry';
import { EntityStatInspectModal } from './EntityStatInspectModal';
import {
  ELEMENT_REGISTRY,
  calculateElementalDamage,
  getLocalizedElementName,
  resolveAttackElementFromText
} from '../features/stats/elements';
import { buildMonsterStatSheet } from '../features/stats/entity-stats';

export interface SecretRealmCombatEvent {
  physicalHitDamage?: number;
  wonBelow20Hp?: boolean;
  swordSteleFound?: boolean;
  swordExpGain?: number;
  soulExpGain?: number;
  capturedSpirit?: {
    monsterId: string;
    name: string;
    vietnameseName: string;
    atkBonus: number;
    isBoss: boolean;
  };
}

export interface MeatConsumptionOutcome {
  expCorporia: number;
  realmDropped: boolean;
  droppedCoreLabel?: string;
}

interface SecretRealmCanvasProps {
  cultivator: CultivatorState;
  onReturnToMap: () => void;
  onRewardExp: (amount: number, path: CoreType | 'MAGICKA' | 'CORPORIA' | 'BALANCED') => void;
  onConsumeQi: (amount: number) => void;
  onRestoreQi: (amount: number) => void;
  onConsumeRunStamina?: () => boolean;
  onUsePill: (item: InventoryItem) => void;
  onResolveBeastMeat: (item: InventoryItem, outcome: MeatConsumptionOutcome) => void;
  onAddSpiritStones: (amount: number) => void;
  onAddItem: (item: InventoryItem) => void;
  onIncrementMonsterSlain: () => void;
  onCombatEvent?: (ev: SecretRealmCombatEvent) => void;
  onOpenStageQuiz?: (coreType: CoreType) => void;
  onRetreatToDongfu?: (beastName: string, beastRank: number) => void;
  onPermanentDeathByBeast?: (beastName: string, beastRank: number) => void;
  onTechniqueUsed?: (techId: string) => void;
  onUpdateAutoRestoreConfig?: (config: AutoRestoreConfig) => void;
  onZoneCleared?: (zoneId: string) => void;
  onLuckyAnomalyTriggered?: (anomaly: OuterRealmLuckyAnomalyResult) => void;
}

type MonsterDef = SecretRealm['monsters'][number];

interface CombatStatusState {
  atkBuffPercent: number;
  defBuffPercent: number;
  buffTurns: number;
  poisonDamage: number;
  poisonTurns: number;
  debuffPercent: number;
  debuffTurns: number;
}

const EMPTY_STATUS: CombatStatusState = {
  atkBuffPercent: 0,
  defBuffPercent: 0,
  buffTurns: 0,
  poisonDamage: 0,
  poisonTurns: 0,
  debuffPercent: 0,
  debuffTurns: 0
};

// Strictly ephemeral run-local Roguelike buffs (never persisted or leaked to other views)
interface EphemeralRunBuffs {
  dharmaAtkPct: number;
  physAtkPct: number;
  dharmaDefPct: number;
  physDefPct: number;
  vitalityPct: number;
}

const EMPTY_RUN_BUFFS: EphemeralRunBuffs = {
  dharmaAtkPct: 0,
  physAtkPct: 0,
  dharmaDefPct: 0,
  physDefPct: 0,
  vitalityPct: 0
};

const STAGE_GATE_SUBLEVELS = [3, 6, 9];

function formatCompactPower(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(num % 1_000_000 === 0 ? 0 : 1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(num % 1_000 === 0 ? 0 : 1)}K`;
  return num.toLocaleString();
}

export const SecretRealmCanvas: React.FC<SecretRealmCanvasProps> = ({
  cultivator,
  onReturnToMap,
  onRewardExp,
  onConsumeQi,
  onRestoreQi,
  onConsumeRunStamina,
  onUsePill,
  onResolveBeastMeat,
  onAddSpiritStones,
  onAddItem,
  onIncrementMonsterSlain,
  onCombatEvent,
  onOpenStageQuiz,
  onRetreatToDongfu,
  onPermanentDeathByBeast,
  onTechniqueUsed,
  onUpdateAutoRestoreConfig,
  onZoneCleared,
  onLuckyAnomalyTriggered
}) => {
  const lang = cultivator.language || 'vi';
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const groupLabel = (g: OuterRealmClassicGroup) =>
    lang === 'vi' ? g.vietnameseName : lang === 'de' ? g.germanName : g.name;
  const realmLabel = (r: SecretRealm) =>
    lang === 'vi' ? r.vietnameseName : lang === 'de' ? r.germanName || r.name : r.name;
  const partOnlyLabel = (r: SecretRealm) =>
    lang === 'vi'
      ? r.partVietnameseLabel || r.vietnameseName
      : lang === 'de'
      ? r.partGermanLabel || r.germanName || r.name
      : r.partLabel || r.name;
  const realmDesc = (r: SecretRealm) =>
    lang === 'en'
      ? r.englishDescription || r.description
      : lang === 'de'
      ? r.germanDescription || r.englishDescription || r.description
      : r.description;
  const monsterLabel = (m: MonsterDef) =>
    lang === 'vi' ? m.vietnameseName : lang === 'de' ? m.germanName || m.name : m.name;

  const baseStats = calculateCultivatorStats(cultivator);

  // Strictly local temporary Roguelike run buffs (reset on zone switch or unmount)
  const [runBuffs, setRunBuffs] = useState<EphemeralRunBuffs>(EMPTY_RUN_BUFFS);

  const stats = useMemo(
    () => ({
      ...baseStats,
      dharmaAtk: Math.round(baseStats.dharmaAtk * (1 + runBuffs.dharmaAtkPct / 100)),
      physAtk: Math.round(baseStats.physAtk * (1 + runBuffs.physAtkPct / 100)),
      dharmaDef: Math.round(baseStats.dharmaDef * (1 + runBuffs.dharmaDefPct / 100)),
      physDef: Math.round(baseStats.physDef * (1 + runBuffs.physDefPct / 100)),
      maxVitality: Math.round(baseStats.maxVitality * (1 + runBuffs.vitalityPct / 100))
    }),
    [baseStats, runBuffs]
  );

  const maxHp = Math.max(100, stats.maxVitality);
  const maxQi = Math.max(50, stats.maxQi);
  const currentQi = Math.max(0, Math.min(maxQi, stats.qi));
  const qiCostMult = stats.qiCostMultiplier || 1;

  const weaponKind = detectEquippedWeaponKind(cultivator);
  const weaponCoreLabel = getWeaponCoreLabel(weaponKind, lang);

  const coreDisplayName = (c: CoreType) => {
    switch (c) {
      case 'THE_TU':
        return msg('Thể Tu', 'Corporia', 'Körper');
      case 'KHI_TU':
        return weaponCoreLabel;
      case 'HON_TU':
        return msg('Hồn Tu', 'Soul', 'Seele');
      case 'PHAP_TU':
      default:
        return msg('Pháp Tu', 'Magicka', 'Magicka');
    }
  };

  const basePlayerDef = Math.round((stats.dharmaDef + stats.physDef) * 0.35);

  const playerHighestMajor = Math.max(
    cultivator.magicka?.majorIndex ?? 0,
    cultivator.corporia?.majorIndex ?? 0,
    cultivator.cores?.cores?.KHI_TU?.majorIndex ?? 0,
    cultivator.cores?.cores?.HON_TU?.majorIndex ?? 0
  );

  const swordMajor = Math.max(0, cultivator.cores?.cores?.KHI_TU?.majorIndex ?? 0);
  const soulMajor = Math.max(0, cultivator.cores?.cores?.HON_TU?.majorIndex ?? 0);
  const formationBlades = Math.max(
    cultivator.swordState?.formationBlades || 1,
    1 + swordMajor * 12
  );
  const divineSense = cultivator.soulState?.divineSense || stats.divineSense || 40;
  const activeSpirit = cultivator.soulState?.capturedSpirits?.find(
    s => s.id === cultivator.soulState?.activeSummonId
  );

  const learnedTechniques = (cultivator.techniques || []).filter(
    (tech, idx, arr) => idx === arr.findIndex(t => t.id === tech.id)
  );
  const aggressiveTechniques = learnedTechniques.filter(t => getTechniqueAttackProfile(t).isAggressive);
  const hasAnySoulSpirit =
    Boolean(activeSpirit) || (cultivator.soulState?.capturedSpirits?.length || 0) > 0;
  const isBareStarter =
    aggressiveTechniques.length === 0 && !hasAnySoulSpirit && weaponKind === 'NONE';

  const rawCoreBasicStrikes = useMemo(
    () => getCoreBasicStrikes(cultivator, stats, lang),
    [cultivator, stats, lang]
  );

  // When player has no learned attack technique, no soul spirit, and no weapon: restrict strictly to 1 Basic Body Strike
  const coreBasicStrikes = useMemo(() => {
    if (!isBareStarter) return rawCoreBasicStrikes;
    const bodyStrike = rawCoreBasicStrikes.find(b => b.coreType === 'THE_TU') || rawCoreBasicStrikes[0];
    return [
      {
        ...bodyStrike,
        name:
          lang === 'vi'
            ? 'Quyền Cước Phàm Thể'
            : lang === 'de'
            ? 'Einfacher Körperschlag'
            : 'Basic Body Strike',
        description:
          lang === 'vi'
            ? 'Đòn đánh duy nhất khi chưa có công pháp, linh hồn hoặc binh khí.'
            : lang === 'de'
            ? 'Einziger Schlag ohne Technik, Seele oder Waffe.'
            : 'Your sole attack until you learn a technique, bind a soul spirit, or equip a weapon.'
      }
    ];
  }, [isBareStarter, rawCoreBasicStrikes, lang]);

  // Detect any core waiting on a minor Stage Breakthrough Quiz (subLevel 3, 6, or 9 at full EXP)
  const pendingStageQuizCores = useMemo(() => {
    const coresMap = cultivator.cores?.cores;
    if (!coresMap) return [] as Array<{ core: CoreType; subLevel: number }>;
    return (['PHAP_TU', 'THE_TU', 'KHI_TU', 'HON_TU'] as CoreType[])
      .map(core => {
        const obj = coresMap[core];
        if (!obj) return null;
        if (STAGE_GATE_SUBLEVELS.includes(obj.subLevel) && (obj.currentExp ?? 0) >= Math.max(1, obj.maxExp ?? 1000)) {
          return { core, subLevel: obj.subLevel };
        }
        return null;
      })
      .filter((x): x is { core: CoreType; subLevel: number } => Boolean(x));
  }, [cultivator.cores?.cores]);

  const initialGroup = OUTER_REALM_GROUPS[0];
  const initialZone = initialGroup.parts[0];

  const [volumeFilter, setVolumeFilter] = useState<'ALL' | 'MOUNTAIN' | 'OVERSEAS' | 'WITHIN_SEAS' | 'WILDERNESS'>('ALL');
  const [expandedClassicIds, setExpandedClassicIds] = useState<string[]>([initialGroup.classicId]);
  const [selectedZoneId, setSelectedZoneId] = useState<string>(initialZone.id);

  const activeRealm = useMemo(() => {
    for (const g of OUTER_REALM_GROUPS) {
      const found = g.parts.find(p => p.id === selectedZoneId);
      if (found) return found;
    }
    return initialZone;
  }, [selectedZoneId, initialZone]);

  const totalWaves = Math.max(5, activeRealm.monsters.length * 5);

  // Live stamina tick for real-time +5/hour recovery countdown
  const [staminaTick, setStaminaTick] = useState<number>(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setStaminaTick(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const staminaInfo = useMemo(
    () => resolveCurrentStamina(cultivator, staminaTick),
    [cultivator, staminaTick]
  );
  const runStaminaPaidRef = useRef<boolean>(false);
  const restartingRunRef = useRef<boolean>(false);
  const autoRestartTimerRef = useRef<number | null>(null);

  const [currentMonster, setCurrentMonster] = useState<MonsterDef>(() =>
    pickWeightedMonster(initialZone.monsters)
  );
  const [inspectMonsterOpen, setInspectMonsterOpen] = useState<boolean>(false);
  const currentMonsterSheet = useMemo(
    () => currentMonster.statSheet || buildMonsterStatSheet(currentMonster, lang),
    [currentMonster, lang]
  );
  const [monsterHp, setMonsterHp] = useState<number>(currentMonster.hp);
  const [playerHp, setPlayerHp] = useState<number>(maxHp);
  const [autoBattle, setAutoBattle] = useState<boolean>(false);
  const autoBattleRef = useRef<boolean>(false);
  autoBattleRef.current = autoBattle;
  const [autoRestart, setAutoRestart] = useState<boolean>(false);
  const autoRestartRef = useRef<boolean>(false);
  autoRestartRef.current = autoRestart;
  const [hasStartedRun, setHasStartedRun] = useState<boolean>(false);

  // Battle Arena visual fx state
  const [playerAnimState, setPlayerAnimState] = useState<'IDLE' | 'CAST'>('IDLE');
  const [beastAnimMode, setBeastAnimMode] = useState<BeastActorMode>('IDLE');
  const fxIdRef = useRef<number>(1);
  const [projectiles, setProjectiles] = useState<Array<{ id: number; core: CoreType }>>([]);
  const [floatingDmg, setFloatingDmg] = useState<
    Array<{ id: number; text: string; isCrit: boolean; isCounter: boolean; side: 'BEAST' | 'PLAYER' }>
  >([]);

  // Wave & providence-weighted temporary boon state
  const [wave, setWave] = useState<number>(1);
  const [nextBoonInWaves, setNextBoonInWaves] = useState<number>(() =>
    rollNextBoonWaveInterval(cultivator)
  );
  const [pendingBoons, setPendingBoons] = useState<RoguelikeBoonCard[] | null>(null);
  const [resumeAutoAfterBoon, setResumeAutoAfterBoon] = useState<boolean>(false);
  const [runCompleted, setRunCompleted] = useState<boolean>(false);
  const [beastListOpen, setBeastListOpen] = useState<boolean>(true);

  // Multi-select attack loadout (includes Basic Strikes + Learned Techniques)
  const [selectedAttackIds, setSelectedAttackIds] = useState<string[]>(() => {
    if (isBareStarter) return ['basic_THE_TU'];
    const defaults = ['basic_PHAP_TU', 'basic_THE_TU', 'basic_HON_TU'];
    if (weaponKind !== 'NONE') defaults.push('basic_KHI_TU');
    return defaults;
  });
  const [techCoreFilter, setTechCoreFilter] = useState<'ALL' | CoreType>('ALL');
  const [combatStatus, setCombatStatus] = useState<CombatStatusState>(EMPTY_STATUS);

  const [techModalOpen, setTechModalOpen] = useState<boolean>(false);
  const [recoverModalOpen, setRecoverModalOpen] = useState<boolean>(false);
  const [recoverTab, setRecoverTab] = useState<'MEDITATE' | 'PILLS' | 'MEAT'>('MEDITATE');
  const [localAutoRestore, setLocalAutoRestore] = useState<AutoRestoreConfig>(() => ({
    ...DEFAULT_AUTO_RESTORE_CONFIG,
    ...(cultivator.autoRestoreConfig || {})
  }));
  const autoRestoreConfig: AutoRestoreConfig = cultivator.autoRestoreConfig
    ? { ...DEFAULT_AUTO_RESTORE_CONFIG, ...cultivator.autoRestoreConfig }
    : localAutoRestore;
  const lastAutoRestoreAtRef = useRef<number>(0);
  const [pendingRiskMeat, setPendingRiskMeat] = useState<{
    item: InventoryItem;
    poisonPct: number;
    debuffPct: number;
    realmDropPct: number;
    expReward: number;
    isOverRealm: boolean;
  } | null>(null);

  const [swordIntent, setSwordIntent] = useState<number>(cultivator.swordState?.swordIntent || 0);
  const [astralUsed, setAstralUsed] = useState<boolean>(false);
  const [isAstralForm, setIsAstralForm] = useState<boolean>(false);
  const [sessionKills, setSessionKills] = useState<number>(0);
  const [sessionStones, setSessionStones] = useState<number>(0);
  const [battleLog, setBattleLog] = useState<string[]>([
    msg(
      `Bước vào [${initialZone.vietnameseName}], gặp [${initialZone.monsters[0].vietnameseName}]!`,
      `Entered [${initialZone.name}] and encountered [${initialZone.monsters[0].name}]!`,
      `[${initialZone.germanName || initialZone.name}] betreten und [${initialZone.monsters[0].germanName || initialZone.monsters[0].name}] getroffen!`
    )
  ]);
  const [hitFlash, setHitFlash] = useState<'NONE' | 'MONSTER' | 'PLAYER'>('NONE');

  // Keep valid selection if weapon/soul/techniques change or player is a bare starter
  useEffect(() => {
    setSelectedAttackIds(prev => {
      if (isBareStarter) return ['basic_THE_TU'];
      const validLearnedIds = new Set(aggressiveTechniques.map(t => t.id));
      const filtered = prev.filter(id => {
        if (id === 'basic_KHI_TU') return weaponKind !== 'NONE';
        if (id.startsWith('basic_')) return true;
        return validLearnedIds.has(id);
      });
      return filtered.length > 0 ? filtered : ['basic_THE_TU'];
    });
  }, [weaponKind, learnedTechniques.length, isBareStarter]);

  // Apply combat status modifiers to effective ATK / DEF display
  const effectiveAtkMult =
    (1 + (combatStatus.buffTurns > 0 ? combatStatus.atkBuffPercent / 100 : 0)) *
    (1 - (combatStatus.debuffTurns > 0 ? combatStatus.debuffPercent / 100 : 0));
  const effectiveDefMult =
    (1 + (combatStatus.buffTurns > 0 ? combatStatus.defBuffPercent / 100 : 0)) *
    (1 - (combatStatus.debuffTurns > 0 ? combatStatus.debuffPercent / 100 : 0));
  const basePlayerAtkDisplay = Math.max(
    12,
    Math.round(Math.max(...coreBasicStrikes.filter(b => b.isAvailable).map(b => b.damage), 18) * effectiveAtkMult)
  );
  const playerDef = Math.max(0, Math.round(basePlayerDef * effectiveDefMult));

  const toggleAttackId = (id: string, isAvailable = true) => {
    if (!isAvailable) return;
    setSelectedAttackIds(prev => {
      if (prev.includes(id)) {
        const next = prev.filter(x => x !== id);
        return next.length > 0 ? next : prev; // keep at least 1 active
      }
      return [...prev, id];
    });
  };

  const toggleClassicExpand = (classicId: string) => {
    setExpandedClassicIds(prev =>
      prev.includes(classicId) ? prev.filter(id => id !== classicId) : [...prev, classicId]
    );
  };

  // Situation-aware attack selector: chooses best affordable armed attack matching beast trait
  const chooseBestAttackForMonster = (monster: MonsterDef): {
    label: string;
    coreType: CoreType;
    qiCost: number;
    baseDamage: number;
    isTechnique: boolean;
    isCounter: boolean;
    lowQiFallback: boolean;
    techId?: string;
    artKind?: TechniqueArtKind;
    secretCost?: { hpPercent?: number; qiPercent?: number };
  } => {
    const recommendedCore = getRecommendedCounterCore(monster.combatTrait);

    const armedTechs = aggressiveTechniques
      .filter(t => selectedAttackIds.includes(t.id))
      .map(t => {
        const normalized = normalizeTechnique(t);
        const profile = getTechniqueAttackProfile(normalized);
        const qiCost = Math.max(1, Math.round(profile.qiCost * qiCostMult));
        const coreStrike = coreBasicStrikes.find(b => b.coreType === profile.coreTarget);
        const baseScaleDmg =
          coreStrike && coreStrike.isAvailable
            ? coreStrike.damage
            : Math.max(20, (stats.dharmaAtk + stats.physAtk) * 0.55);
        const masteryAndGradeMult = Math.max(0.25, getTechniqueEffectiveMultiplier(normalized));
        const secretBurst = normalized.artKind === 'SECRET_ART' ? 1.55 : 1.0;
        const label =
          lang === 'vi'
            ? normalized.vietnameseName
            : lang === 'de'
            ? normalized.germanName || normalized.name
            : normalized.name;
        return {
          techId: normalized.id,
          artKind: normalized.artKind,
          secretCost: normalized.secretCost,
          label,
          coreType: profile.coreTarget,
          qiCost,
          baseDamage: Math.round(baseScaleDmg * Math.max(0.55, masteryAndGradeMult) * secretBurst),
          isTechnique: true,
          affordable:
            currentQi >= qiCost &&
            (profile.coreTarget !== 'KHI_TU' || weaponKind !== 'NONE')
        };
      });

    const armedBasics = coreBasicStrikes
      .filter(b => b.isAvailable && selectedAttackIds.includes(b.id))
      .map(b => ({
        label: b.name,
        coreType: b.coreType,
        qiCost: 0,
        baseDamage: b.damage,
        isTechnique: false,
        affordable: true
      }));

    // 1. Prefer affordable armed technique countering the beast's combatTrait
    const counterTech = armedTechs
      .filter(a => a.affordable && a.coreType === recommendedCore)
      .sort((a, b) => b.baseDamage - a.baseDamage)[0];
    if (counterTech) return { ...counterTech, isCounter: true, lowQiFallback: false };

    // 2. Otherwise prefer matching 0-Qi Basic Strike countering the trait
    const counterBasic = armedBasics.find(a => a.coreType === recommendedCore);
    if (counterBasic) {
      const hadUnaffordableCounterTech = armedTechs.some(
        a => !a.affordable && a.coreType === recommendedCore
      );
      return { ...counterBasic, isCounter: true, lowQiFallback: hadUnaffordableCounterTech };
    }

    // 3. Otherwise highest-damage affordable armed technique
    const bestTech = armedTechs
      .filter(a => a.affordable)
      .sort((a, b) => b.baseDamage - a.baseDamage)[0];
    if (bestTech) return { ...bestTech, isCounter: false, lowQiFallback: false };

    // 4. Otherwise strongest armed basic strike (or fallback Magicka Bolt)
    const bestBasic = armedBasics.sort((a, b) => b.baseDamage - a.baseDamage)[0];
    const fallbackHadTech = armedTechs.some(a => !a.affordable);
    if (bestBasic) return { ...bestBasic, isCounter: false, lowQiFallback: fallbackHadTech };

    const safeDefault = coreBasicStrikes.find(b => b.isAvailable) || coreBasicStrikes[0];
    return {
      label: safeDefault.name,
      coreType: safeDefault.coreType,
      qiCost: 0,
      baseDamage: safeDefault.damage,
      isTechnique: false,
      isCounter: safeDefault.coreType === recommendedCore,
      lowQiFallback: fallbackHadTech
    };
  };

  const addLog = (text: string) => {
    setBattleLog(prev => [text, ...prev].slice(0, 14));
  };

  const maybePromoteBeast = (base: MonsterDef, realmMonsters: MonsterDef[]): MonsterDef => {
    // Skip random promotion rule if the zone only has 1 Boss (solo-boss zone)
    const isSoloBossZone =
      realmMonsters.length === 1 && Boolean(realmMonsters[0].isBoss || realmMonsters[0].role === 'BOSS');
    if (isSoloBossZone || base.isBoss || base.role === 'BOSS' || base.isElite || base.role === 'ELITE') {
      return base;
    }
    const roll = Math.random();
    if (roll < 0.05) {
      return {
        ...base,
        isBoss: true,
        isElite: false,
        role: 'BOSS',
        hp: Math.round(base.hp * 2.8),
        atk: Math.round(base.atk * 1.8),
        exp: Math.round(base.exp * 4),
        spiritStones: Math.round(base.spiritStones * 4)
      };
    }
    if (roll < 0.2) {
      return {
        ...base,
        isElite: true,
        isBoss: false,
        role: 'ELITE',
        hp: Math.round(base.hp * 1.7),
        atk: Math.round(base.atk * 1.35),
        exp: Math.round(base.exp * 2),
        spiritStones: Math.round(base.spiritStones * 2)
      };
    }
    return base;
  };

  const spawnMonster = (realm: SecretRealm, targetWave?: number) => {
    const isFinalWave = typeof targetWave === 'number' && targetWave >= realm.monsters.length * 5;
    const bossCandidates = realm.monsters.filter(m => m.role === 'BOSS' || m.isBoss);
    const baseNext =
      isFinalWave && bossCandidates.length > 0
        ? bossCandidates[Math.floor(Math.random() * bossCandidates.length)]
        : pickWeightedMonster(realm.monsters);
    const next = maybePromoteBeast(baseNext, realm.monsters);
    setCurrentMonster(next);
    setMonsterHp(next.hp);
    const mName = monsterLabel(next);
    const rLabel = getLocalizedBeastRank(next.beastRank, lang);
    const traitLabel = getBeastTraitLabel(next.combatTrait, lang);
    const roleTag = next.role === 'BOSS' || next.isBoss ? ' [BOSS]' : next.role === 'ELITE' || next.isElite ? ' [ELITE]' : '';
    const waveTag = typeof targetWave === 'number' ? `W${targetWave}/${realm.monsters.length * 5} · ` : '';

    if (divineSense >= 60 && Math.random() < Math.min(0.45, divineSense / 240)) {
      const hiddenStones = Math.round(12 + divineSense * 0.3);
      onAddSpiritStones(hiddenStones);
      setSessionStones(s => s + hiddenStones);
      addLog(
        msg(
          `${waveTag}Thần Thức (${divineSense}m) phát hiện bảo tàng! +${hiddenStones} Linh Thạch · [${mName}${roleTag} · ${rLabel} · ${traitLabel}] xuất hiện!`,
          `${waveTag}Divine Sense (${divineSense}m) spotted a hidden cache! +${hiddenStones} Stones · [${mName}${roleTag} · ${rLabel} · ${traitLabel}] appeared!`,
          `${waveTag}Geistessinn (${divineSense}m) fand einen Schatz! +${hiddenStones} Steine · [${mName}${roleTag} · ${rLabel}] erschien!`
        )
      );
      return;
    }

    addLog(
      msg(
        `${waveTag}[${mName}${roleTag}] (${rLabel} · ${traitLabel}) lao ra từ sương mù Ngoại Vực!`,
        `${waveTag}[${mName}${roleTag}] (${rLabel} · ${traitLabel}) emerged in the Outer Realm!`,
        `${waveTag}[${mName}${roleTag}] (${rLabel} · ${traitLabel}) erschien im Äußeren Reich!`
      )
    );
  };

  const clearAutoRestartTimer = () => {
    restartingRunRef.current = false;
    if (autoRestartTimerRef.current) {
      window.clearTimeout(autoRestartTimerRef.current);
      autoRestartTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearAutoRestartTimer();
  }, []);

  const ensureRunStaminaPaid = (): boolean => {
    if (runStaminaPaidRef.current) return true;
    if (onConsumeRunStamina && !onConsumeRunStamina()) {
      setAutoBattle(false);
      autoBattleRef.current = false;
      clearAutoRestartTimer();
      const latest = resolveCurrentStamina(cultivator, Date.now());
      addLog(
        msg(
          `Không đủ Thể Lực! Cần ${STAMINA_COST_PER_RUN} (đang có ${latest.current}/${latest.max}). Hồi +${STAMINA_COST_PER_RUN} sau ${formatRecoveryCountdown(latest.nextRecoveryMs)}.`,
          `Not enough Stamina! Need ${STAMINA_COST_PER_RUN} (${latest.current}/${latest.max}). +${STAMINA_COST_PER_RUN} in ${formatRecoveryCountdown(latest.nextRecoveryMs)}.`,
          `Nicht genug Ausdauer! (${latest.current}/${latest.max}).`
        )
      );
      return false;
    }
    runStaminaPaidRef.current = true;
    return true;
  };

  const resetRunForRealm = (realm: SecretRealm, opts?: { keepAuto?: boolean; chargeNow?: boolean }) => {
    clearAutoRestartTimer();
    const keepAuto = Boolean(opts?.keepAuto);
    const chargeNow = Boolean(opts?.chargeNow);

    if (chargeNow) {
      runStaminaPaidRef.current = false;
      if (!ensureRunStaminaPaid()) {
        setRunCompleted(true);
        return false;
      }
    } else {
      runStaminaPaidRef.current = false;
    }

    setRunBuffs(EMPTY_RUN_BUFFS);
    setWave(1);
    setHasStartedRun(keepAuto || chargeNow);
    setNextBoonInWaves(rollNextBoonWaveInterval(cultivator));
    setPendingBoons(null);
    setResumeAutoAfterBoon(false);
    setRunCompleted(false);
    setAutoBattle(keepAuto);
    autoBattleRef.current = keepAuto;
    setAstralUsed(false);
    setIsAstralForm(false);
    setCombatStatus(EMPTY_STATUS);
    setProjectiles([]);
    setFloatingDmg([]);
    const first = maybePromoteBeast(pickWeightedMonster(realm.monsters), realm.monsters);
    setCurrentMonster(first);
    setMonsterHp(first.hp);
    setPlayerHp(Math.max(100, baseStats.maxVitality));
    const rName = realmLabel(realm);
    const wavesCount = realm.monsters.length * 5;
    setBattleLog([
      msg(
        `${keepAuto ? '[Tự Động] ' : ''}Tiến nhập Ngoại Vực [${rName}] (${wavesCount} đợt sóng · tốn ${STAMINA_COST_PER_RUN} Thể Lực/lượt)!`,
        `${keepAuto ? '[Auto] ' : ''}Entered Outer Realm [${rName}] (${wavesCount} waves · ${STAMINA_COST_PER_RUN} Stamina/run)!`,
        `${keepAuto ? '[Auto] ' : ''}Äußeres Reich [${rName}] betreten (${wavesCount} Wellen)!`
      )
    ]);
    return true;
  };

  const getPartUnlockInfo = (group: OuterRealmClassicGroup, partIdx: number) => {
    const part = group.parts[partIdx];
    if (partIdx === 0) {
      return {
        unlocked: true,
        realmOk: true,
        prevClearedOk: true,
        itemOk: true,
        requiredRealmLabel: '',
        prevPartLabel: '',
        requiredItemLabel: ''
      };
    }
    const prevPart = group.parts[partIdx - 1];
    const reqMajor = Math.max(0, Math.min(MAGICKA_REALMS.length - 1, part.minRealmRequired || 0));
    const realmDef = MAGICKA_REALMS[reqMajor];
    const requiredRealmLabel =
      lang === 'en' ? realmDef.name : lang === 'de' ? realmDef.germanName : realmDef.vietnameseName;
    const realmOk = playerHighestMajor >= reqMajor;

    const clearedIds = cultivator.clearedOuterRealmZoneIds || [];
    const prevClearedOk = clearedIds.includes(prevPart.id);
    const prevPartLabel = partOnlyLabel(prevPart);

    // Deterministic special drop from the previous part (prefer CORE or higher-quality drop)
    const candidateDrops = prevPart.monsters.flatMap(m => m.drops || []);
    const specialDrop =
      candidateDrops.find(d => d.dropKind === 'CORE') ||
      candidateDrops.find(d => d.quality && d.quality !== 'COMMON' && d.dropKind !== 'MEAT') ||
      candidateDrops[0];

    const requiredItemLabel = specialDrop
      ? lang === 'en'
        ? specialDrop.name
        : lang === 'de'
        ? specialDrop.germanName || specialDrop.name
        : specialDrop.vietnameseName
      : '';

    const itemOk = specialDrop
      ? (cultivator.inventory || []).some(
          i =>
            i.count > 0 &&
            (i.id === specialDrop.itemId ||
              i.vietnameseName === specialDrop.vietnameseName ||
              i.name === specialDrop.name)
        )
      : true;

    return {
      unlocked: realmOk && prevClearedOk && itemOk,
      realmOk,
      prevClearedOk,
      itemOk,
      requiredRealmLabel,
      prevPartLabel,
      requiredItemLabel
    };
  };

  const handleSelectRealm = (realm: SecretRealm, group?: OuterRealmClassicGroup, partIdx?: number) => {
    if (group && typeof partIdx === 'number' && partIdx > 0) {
      const info = getPartUnlockInfo(group, partIdx);
      if (!info.unlocked) {
        sounds.playError();
        const reasons: string[] = [];
        if (!info.realmOk) reasons.push(msg(`Cảnh giới ${info.requiredRealmLabel}`, `Realm ${info.requiredRealmLabel}`, `Reich ${info.requiredRealmLabel}`));
        if (!info.prevClearedOk) reasons.push(msg(`Vượt ${info.prevPartLabel}`, `Clear ${info.prevPartLabel}`, `Besiege ${info.prevPartLabel}`));
        if (!info.itemOk && info.requiredItemLabel) reasons.push(msg(`Có [${info.requiredItemLabel}]`, `Own [${info.requiredItemLabel}]`, `Besitze [${info.requiredItemLabel}]`));
        addLog(
          msg(
            `Chưa thể tiến nhập [${partOnlyLabel(realm)}]! Cần: ${reasons.join(' · ')}.`,
            `Locked [${partOnlyLabel(realm)}]! Requires: ${reasons.join(' · ')}.`,
            `Gesperrt [${partOnlyLabel(realm)}]! Benötigt: ${reasons.join(' · ')}.`
          )
        );
        return;
      }
    }
    setSelectedZoneId(realm.id);
    resetRunForRealm(realm, { keepAuto: false, chargeNow: false });
  };

  const pickBestBoonCard = (cards: RoguelikeBoonCard[]): RoguelikeBoonCard => {
    const rank: Record<RoguelikeBoonCard['rarity'], number> = {
      LEGENDARY: 4,
      EPIC: 3,
      RARE: 2,
      COMMON: 1
    };
    return [...cards].sort(
      (a, b) => rank[b.rarity] - rank[a.rarity] || b.percentBonus - a.percentBonus
    )[0];
  };

  const applyBoonCard = (card: RoguelikeBoonCard, isAutoPick: boolean) => {
    if (!isAutoPick) sounds.playSuccess();
    setRunBuffs(prev => {
      const next = { ...prev };
      if (card.stat === 'DHARMA_ATK') next.dharmaAtkPct += card.percentBonus;
      if (card.stat === 'PHYS_ATK') next.physAtkPct += card.percentBonus;
      if (card.stat === 'DHARMA_DEF') next.dharmaDefPct += card.percentBonus;
      if (card.stat === 'PHYS_DEF') next.physDefPct += card.percentBonus;
      if (card.stat === 'VITALITY') next.vitalityPct += card.percentBonus;
      return next;
    });
    if (card.stat === 'VITALITY') {
      const hpBoost = Math.round(baseStats.maxVitality * (card.percentBonus / 100));
      setPlayerHp(hp => hp + hpBoost);
    }
    const cardLabel = lang === 'vi' ? card.labelVi : lang === 'de' ? card.labelDe : card.labelEn;
    addLog(
      msg(
        `${isAutoPick ? '[Tự Động] Tự chọn' : 'Nhận'} Gia Trì Tạm Thời (chỉ trong lượt Ngoại Vực): ${cardLabel}!`,
        `${isAutoPick ? '[Auto] Auto-picked' : 'Picked'} Temporary Boon (run-only): ${cardLabel}!`,
        `${isAutoPick ? '[Auto] ' : ''}Temporärer Segen gewählt: ${cardLabel}!`
      )
    );
  };

  const handlePickBoon = (card: RoguelikeBoonCard) => {
    applyBoonCard(card, false);
    setPendingBoons(null);
    if (resumeAutoAfterBoon && !runCompleted) {
      setAutoBattle(true);
      autoBattleRef.current = true;
    }
    setResumeAutoAfterBoon(false);
  };

  const handleToggleAutoBattle = () => {
    if (autoBattle) {
      clearAutoRestartTimer();
      setAutoBattle(false);
      autoBattleRef.current = false;
      return;
    }
    if (runCompleted) {
      resetRunForRealm(activeRealm, { keepAuto: true, chargeNow: true });
      return;
    }
    if (!ensureRunStaminaPaid()) return;
    setHasStartedRun(true);
    if (pendingBoons && pendingBoons.length > 0) {
      applyBoonCard(pickBestBoonCard(pendingBoons), true);
      setPendingBoons(null);
      setResumeAutoAfterBoon(false);
    }
    setAutoBattle(true);
    autoBattleRef.current = true;
  };

  const tickStatusTurns = (hpBefore: number): number => {
    const activePoison =
      combatStatus.poisonTurns > 0 && combatStatus.poisonDamage > 0 ? combatStatus.poisonDamage : 0;
    const nextHp = activePoison > 0 ? Math.max(1, hpBefore - activePoison) : hpBefore;

    if (activePoison > 0) {
      addLog(
        msg(
          `Yêu độc phát tác: -${activePoison} Sinh Lực (còn ${combatStatus.poisonTurns - 1} lượt).`,
          `Beast poison ticks for -${activePoison} HP (${combatStatus.poisonTurns - 1} turns left).`,
          `Bestiengift verursacht -${activePoison} LP (${combatStatus.poisonTurns - 1} Runden).`
        )
      );
    }

    if (combatStatus.buffTurns > 0 || combatStatus.poisonTurns > 0 || combatStatus.debuffTurns > 0) {
      setCombatStatus(prev => ({
        atkBuffPercent: prev.buffTurns > 1 ? prev.atkBuffPercent : 0,
        defBuffPercent: prev.buffTurns > 1 ? prev.defBuffPercent : 0,
        buffTurns: Math.max(0, prev.buffTurns - 1),
        poisonDamage: prev.poisonTurns > 1 ? prev.poisonDamage : 0,
        poisonTurns: Math.max(0, prev.poisonTurns - 1),
        debuffPercent: prev.debuffTurns > 1 ? prev.debuffPercent : 0,
        debuffTurns: Math.max(0, prev.debuffTurns - 1)
      }));
    }

    return nextHp;
  };

  const performAttack = () => {
    if (pendingBoons || runCompleted || restartingRunRef.current) return;
    if (!ensureRunStaminaPaid()) return;
    if (!hasStartedRun) setHasStartedRun(true);
    if (playerHp <= 0) {
      setPlayerHp(maxHp);
      setAstralUsed(false);
      setIsAstralForm(false);
      addLog(
        msg(
          'Vận công hồi phục toàn bộ Sinh Lực.',
          'Circulated Qi and restored full Vitality.',
          'Vitalität vollständig wiederhergestellt.'
        )
      );
      return;
    }

    sounds.playSwordSlash();
    const isCrit = Math.random() < Math.min(0.85, stats.critRate || 0.1);
    const variance = 0.88 + Math.random() * 0.24;

    const chosen = chooseBestAttackForMonster(currentMonster);
    let totalQiSpent = chosen.qiCost;
    let secretCostNote = '';
    if (chosen.artKind === 'SECRET_ART' && chosen.secretCost) {
      const hpCost = chosen.secretCost.hpPercent
        ? Math.max(1, Math.round(maxHp * (chosen.secretCost.hpPercent / 100)))
        : 0;
      const extraQiCost = chosen.secretCost.qiPercent
        ? Math.max(1, Math.round(maxQi * (chosen.secretCost.qiPercent / 100)))
        : 0;
      if (hpCost > 0) {
        setPlayerHp(prev => Math.max(1, prev - hpCost));
      }
      totalQiSpent += extraQiCost;
      secretCostNote = msg(
        ` [Cấm Thuật -${hpCost} HP${extraQiCost ? ` / -${extraQiCost} Qi` : ''}]`,
        ` [Forbidden -${hpCost} HP${extraQiCost ? ` / -${extraQiCost} Qi` : ''}]`,
        ` [Verboten -${hpCost} LP${extraQiCost ? ` / -${extraQiCost} Qi` : ''}]`
      );
    }
    if (totalQiSpent > 0) {
      onConsumeQi(totalQiSpent);
    }
    if (chosen.techId && onTechniqueUsed) {
      onTechniqueUsed(chosen.techId);
    }

    // Sword Intent Burst: Man & Sword as One at 100% (only when weapon equipped)
    const isSwordBurst = swordIntent >= 100 && weaponKind !== 'NONE';
    const nextSwordIntent =
      weaponKind === 'NONE'
        ? swordIntent
        : isSwordBurst
        ? 0
        : Math.min(100, swordIntent + (chosen.coreType === 'KHI_TU' ? 24 : chosen.isTechnique ? 18 : 10));
    setSwordIntent(nextSwordIntent);

    // Flying Weapon Formation + Soul Banner Spirit assist + Soul Power + Penetration + Crit Damage
    const bladeBonus = weaponKind !== 'NONE' ? 1 + Math.min(0.8, (formationBlades - 1) * 0.015) : 1;
    const spiritAssist = activeSpirit ? activeSpirit.atkBonus : 0;
    const soulStrikeBonus = Math.round((stats.soulPower || 0) * (chosen.coreType === 'HON_TU' ? 0.55 : 0.14));
    const penMult =
      chosen.coreType === 'PHAP_TU' || chosen.coreType === 'HON_TU'
        ? 1 + (stats.dharmaPenetrationPercent || 0) / 180
        : 1 + (stats.armorPenetrationPercent || 0) / 180;
    const counterMult = chosen.isCounter ? 1.28 : 1.0;
    const burstMultiplier = isSwordBurst ? 1.9 : 1;
    const critMult = isCrit ? Math.max(1.5, (stats.critDamagePercent || 165) / 100) : 1;

    const rawPlayerDmg = Math.max(
      6,
      Math.round(
        (chosen.baseDamage * effectiveAtkMult * bladeBonus + spiritAssist + soulStrikeBonus) *
          penMult *
          counterMult *
          variance *
          critMult *
          burstMultiplier
      )
    );
    const playerAtkEl = resolveAttackElementFromText(chosen.label, stats.elements.primaryElement);
    const elemOut = calculateElementalDamage({
      baseDamage: rawPlayerDmg,
      attackElement: playerAtkEl,
      attackerAmpMap: stats.elements.amplification,
      defenderElement: currentMonsterSheet.elements.primaryElement,
      defenderResMap: currentMonsterSheet.elements.resistance
    });
    const dmg = elemOut.finalDamage;

    const nextMonsterHp = Math.max(0, monsterHp - dmg);
    setMonsterHp(nextMonsterHp);
    setHitFlash('MONSTER');
    setPlayerAnimState('CAST');
    setBeastAnimMode('HIT');

    // Launch core-colored projectile from avatar -> beast + floating damage number
    const projId = fxIdRef.current++;
    const dmgId = fxIdRef.current++;
    setProjectiles(prev => [...prev.slice(-3), { id: projId, core: chosen.coreType }]);
    setFloatingDmg(prev => [
      ...prev.slice(-4),
      {
        id: dmgId,
        text: `${isCrit ? 'CRIT ' : ''}-${dmg.toLocaleString()}`,
        isCrit,
        isCounter: chosen.isCounter,
        side: 'BEAST'
      }
    ]);
    window.setTimeout(() => {
      setProjectiles(prev => prev.filter(p => p.id !== projId));
    }, 340);
    window.setTimeout(() => {
      setFloatingDmg(prev => prev.filter(d => d.id !== dmgId));
    }, 720);
    window.setTimeout(() => {
      setHitFlash('NONE');
      setPlayerAnimState('IDLE');
      setBeastAnimMode(m => (m === 'HIT' ? 'IDLE' : m));
    }, 240);

    const mName = monsterLabel(currentMonster);
    const counterTag = chosen.isCounter
      ? msg(' [Khắc Chế +28%]', ' [Counter +28%]', ' [Konter +28%]')
      : '';
    const elemTag =
      elemOut.relation === 'ADVANTAGE'
        ? msg(' [Khắc Hệ +25%]', ' [Element +25%]', ' [Element +25%]')
        : elemOut.relation === 'DISADVANTAGE'
        ? msg(' [Bị Khắc Hệ -20%]', ' [Element -20%]', ' [Element -20%]')
        : '';
    const qiTag = chosen.qiCost > 0 ? ` (-${chosen.qiCost} Qi)` : '';
    const lowQiNote = chosen.lowQiFallback
      ? msg(' (Thiếu Qi -> chiêu cơ bản)', ' (Low Qi -> basic strike)', ' (Wenig Qi -> Basis)')
      : '';

    if (isSwordBurst) {
      addLog(
        msg(
          `NHÂN KHÍ HỢP NHẤT (${formationBlades})! [${chosen.label}]${secretCostNote}${elemTag} gây ${dmg} ST lên [${mName}]!`,
          `WEAPON UNITY (${formationBlades})! [${chosen.label}]${secretCostNote}${elemTag} dealt ${dmg} DMG to [${mName}]!`,
          `WAFFENEINHEIT (${formationBlades})!${elemTag} ${dmg} Schaden an [${mName}]!`
        )
      );
    } else {
      addLog(
        msg(
          `[${chosen.label}]${qiTag}${secretCostNote}${counterTag}${elemTag} gây ${dmg}${isCrit ? ' Chí Mạng' : ''} ST lên [${mName}]${lowQiNote}.`,
          `[${chosen.label}]${qiTag}${secretCostNote}${counterTag}${elemTag} dealt ${dmg}${isCrit ? ' CRIT' : ''} DMG to [${mName}]${lowQiNote}.`,
          `[${chosen.label}]${qiTag}${secretCostNote}${counterTag}${elemTag} verursacht ${dmg}${isCrit ? ' KRIT' : ''} Schaden an [${mName}]${lowQiNote}.`
        )
      );
    }

    if (nextMonsterHp <= 0) {
      sounds.playSuccess();
      const wonBelow20 = playerHp > 0 && playerHp <= maxHp * 0.2;
      const fortuneStoneBonus = Math.round(
        currentMonster.spiritStones * (1 + (stats.fortuneDropPercent || 0) / 250)
      );
      onRewardExp(currentMonster.exp, chosen.coreType);
      onAddSpiritStones(fortuneStoneBonus);
      onIncrementMonsterSlain();
      setSessionKills(k => k + 1);
      setSessionStones(s => s + fortuneStoneBonus);

      const foundStele = Boolean(currentMonster.hasSwordStele && Math.random() < 0.35);
      const capturedSpirit =
        currentMonster.isElite || currentMonster.isBoss
          ? {
              monsterId: currentMonster.id,
              name: currentMonster.name,
              vietnameseName: currentMonster.vietnameseName,
              atkBonus: Math.round(currentMonster.atk * 0.75 + 10),
              isBoss: Boolean(currentMonster.isBoss)
            }
          : undefined;

      if (onCombatEvent && (wonBelow20 || foundStele || capturedSpirit || chosen.coreType === 'KHI_TU' || chosen.coreType === 'HON_TU')) {
        onCombatEvent({
          wonBelow20Hp: wonBelow20,
          swordSteleFound: foundStele,
          swordExpGain: isSwordBurst ? 45 : 15,
          soulExpGain: capturedSpirit ? 60 : 12,
          capturedSpirit
        });
      }

      let extraNotes = '';
      if (wonBelow20) {
        extraNotes += msg(' · Phá Nhi Hậu Lập (<20% HP)!', ' · Break & Rebuild Bonus!', ' · Durchbruch unter 20% LP!');
      }
      if (foundStele) {
        extraNotes += msg(' · Ngộ Cổ Kiếm Bi!', ' · Weapon Stele Found!', ' · Waffenstele gefunden!');
      }
      if (capturedSpirit) {
        extraNotes += msg(' · Thu Phục Linh Hồn!', ' · Soul Captured!', ' · Seele gefangen!');
      }

      let dropMsg = '';
      const fortuneDropMult = 1 + (stats.fortuneDropPercent || 0) / 100;
      for (const drop of currentMonster.drops) {
        if (Math.random() <= Math.min(0.95, drop.chance * fortuneDropMult)) {
          onAddItem({
            id: drop.itemId,
            name: drop.name,
            vietnameseName: drop.vietnameseName,
            germanName: drop.germanName,
            category: drop.category || 'HERB',
            quality: drop.quality || 'COMMON',
            count: 1,
            recipeId: drop.recipeId,
            techniqueTemplate: drop.techniqueTemplate,
            effect: drop.effect,
            description: drop.description || `Thu thập tại ${activeRealm.vietnameseName}.`,
            englishDescription: drop.englishDescription || `Found in ${activeRealm.name}.`
          });
          const dropName = lang === 'vi' ? drop.vietnameseName : lang === 'de' ? drop.germanName || drop.name : drop.name;
          dropMsg = msg(` · Rơi [${dropName}] x1!`, ` · Dropped [${dropName}] x1!`, ` · Beute: [${dropName}] x1!`);
        }
      }

      // Bonus breakthrough materials & pill drops from Elite/Boss beasts
      if (currentMonster.isBoss || currentMonster.isElite || currentMonster.role === 'BOSS' || currentMonster.role === 'ELITE') {
        const promoVariant = currentMonster.isBoss || currentMonster.role === 'BOSS' ? 'BOSS' : 'ELITE';
        const bonusDrops = rollPromotionBreakthroughLoot(currentMonster.beastRank || 1, promoVariant, lang);
        for (const item of bonusDrops) {
          onAddItem(item);
          const itemLabel = lang === 'vi' ? item.vietnameseName : lang === 'de' ? item.germanName || item.name : item.name;
          dropMsg += ` · +[${itemLabel}]`;
        }
      }

      const wasBossWave = wave >= totalWaves || Boolean(currentMonster.isBoss || currentMonster.role === 'BOSS');
      const luckyAnomaly = rollOuterRealmLuckyAnomaly(cultivator, activeRealm, wasBossWave);
      if (luckyAnomaly) {
        onLuckyAnomalyTriggered?.(luckyAnomaly);
        const anomalyTitle =
          lang === 'en' ? luckyAnomaly.titleEn : lang === 'de' ? luckyAnomaly.titleDe : luckyAnomaly.titleVi;
        extraNotes += ` · [${anomalyTitle}]${
          luckyAnomaly.aptitudePillPercent ? ` (+${luckyAnomaly.aptitudePillPercent}% ${msg('Đan Tư Chất', 'Aptitude Pill', 'Begabung')})` : ''
        }`;
      }

      addLog(
        msg(
          `Trảm sát [${mName}]! +${currentMonster.exp.toLocaleString()} Tu Vi (${coreDisplayName(chosen.coreType)}), +${currentMonster.spiritStones.toLocaleString()} Đá${dropMsg}${extraNotes}`,
          `Slain [${mName}]! +${currentMonster.exp.toLocaleString()} EXP (${coreDisplayName(chosen.coreType)}), +${currentMonster.spiritStones.toLocaleString()} Stones${dropMsg}${extraNotes}`,
          `[${mName}] besiegt! +${currentMonster.exp.toLocaleString()} EXP, +${currentMonster.spiritStones.toLocaleString()} Steine${dropMsg}${extraNotes}`
        )
      );

      // Wave progression
      if (wave >= totalWaves) {
        const clearBonus = Math.max(100, currentMonster.spiritStones * 5);
        onAddSpiritStones(clearBonus);
        onZoneCleared?.(activeRealm.id);
        setSessionStones(s => s + clearBonus);
        runStaminaPaidRef.current = false;
        sounds.playBreakthrough();

        if (autoRestartRef.current) {
          const keepAutoNow = autoBattleRef.current;
          restartingRunRef.current = true;
          addLog(
            msg(
              `Hoàn thành ${totalWaves} đợt sóng [${realmLabel(activeRealm)}]! Thưởng +${clearBonus.toLocaleString()} Linh Thạch. Tự động chạy lại...`,
              `Cleared all ${totalWaves} waves of [${realmLabel(activeRealm)}]! Bonus +${clearBonus.toLocaleString()} Stones. Auto-restarting next run...`,
              `Alle ${totalWaves} Wellen abgeschlossen! Starte automatisch neu...`
            )
          );
          if (autoRestartTimerRef.current) {
            window.clearTimeout(autoRestartTimerRef.current);
          }
          autoRestartTimerRef.current = window.setTimeout(() => {
            autoRestartTimerRef.current = null;
            restartingRunRef.current = false;
            if (!autoRestartRef.current) return;
            resetRunForRealm(activeRealm, { keepAuto: keepAutoNow, chargeNow: true });
          }, 650);
          return;
        }

        setRunCompleted(true);
        setAutoBattle(false);
        autoBattleRef.current = false;
        addLog(
          msg(
            `Vượt qua trọn bộ ${totalWaves} đợt sóng [${realmLabel(activeRealm)}]! Thưởng +${clearBonus.toLocaleString()} Linh Thạch. Chỉ số tạm thời sẽ xóa khi rời hoặc đánh lại.`,
            `Cleared all ${totalWaves} waves of [${realmLabel(activeRealm)}]! Bonus +${clearBonus.toLocaleString()} Stones. Temporary boons reset on leave/restart.`,
            `Alle ${totalWaves} Wellen abgeschlossen! Bonus +${clearBonus.toLocaleString()} Steine.`
          )
        );
        return;
      }

      const nextWave = wave + 1;
      setWave(nextWave);
      if (nextBoonInWaves <= 1) {
        const cards = generateRoguelikeBoonCards(nextWave, cultivator);
        setNextBoonInWaves(rollNextBoonWaveInterval(cultivator));
        if (autoBattleRef.current) {
          applyBoonCard(pickBestBoonCard(cards), true);
          setTimeout(() => spawnMonster(activeRealm, nextWave), 320);
          return;
        }
        setResumeAutoAfterBoon(false);
        setPendingBoons(cards);
        spawnMonster(activeRealm, nextWave);
        return;
      } else {
        setNextBoonInWaves(n => Math.max(1, n - 1));
      }

      setTimeout(() => spawnMonster(activeRealm, nextWave), 320);
      return;
    }

    // Apply poison/buff/debuff turn ticks + Monster counter-attack (with Evasion & Soul Shield mitigation)
    const hpAfterStatus = tickStatusTurns(playerHp);
    const evaded = Math.random() * 100 < (stats.evasionPercent || 0);
    const baseMonsterDmg = Math.max(3, Math.round(currentMonster.atk * (0.85 + Math.random() * 0.3) - playerDef));
    const monsterElemOut = calculateElementalDamage({
      baseDamage: baseMonsterDmg,
      attackElement: currentMonsterSheet.elements.primaryElement,
      attackerAmpMap: currentMonsterSheet.elements.amplification,
      defenderElement: stats.elements.primaryElement,
      defenderResMap: stats.elements.resistance
    });
    const rawBeastDmg = monsterElemOut.finalDamage;
    const soulBarrierAbsorb = Math.min(Math.round(rawBeastDmg * 0.45), Math.round((stats.soulShield || 0) * 0.08));
    const mDmg = evaded ? 0 : Math.max(1, rawBeastDmg - soulBarrierAbsorb);

    setHitFlash(evaded ? 'NONE' : 'PLAYER');
    setBeastAnimMode('ATTACK');
    const pDmgId = fxIdRef.current++;
    setFloatingDmg(prev => [
      ...prev.slice(-4),
      {
        id: pDmgId,
        text: evaded ? msg('NÉ', 'DODGE', 'AUSWEICH') : `-${mDmg.toLocaleString()}`,
        isCrit: false,
        isCounter: evaded,
        side: 'PLAYER'
      }
    ]);
    window.setTimeout(() => setFloatingDmg(prev => prev.filter(d => d.id !== pDmgId)), 720);
    window.setTimeout(() => {
      setHitFlash('NONE');
      setBeastAnimMode(m => (m === 'ATTACK' ? 'IDLE' : m));
    }, 260);

    if (evaded) {
      addLog(
        msg(
          `Thân pháp linh hoạt! Bạn đã né tránh hoàn toàn đòn phản kích từ [${mName}].`,
          `Swift evasion! You dodged [${mName}]'s counter-attack cleanly.`,
          `Schnelles Ausweichen gegen [${mName}]!`
        )
      );
    }

    if (!evaded && currentMonster.isPoisonous && Math.random() < 0.22) {
      const venomDmg = Math.max(4, Math.round(currentMonster.atk * 0.2));
      setCombatStatus(prev => ({
        ...prev,
        poisonDamage: Math.max(prev.poisonDamage, venomDmg),
        poisonTurns: Math.max(prev.poisonTurns, 3)
      }));
      addLog(
        msg(
          `[${mName}] phun yêu độc (${venomDmg} ST/lượt trong 3 lượt)!`,
          `[${mName}] inflicted beast venom (${venomDmg} DMG/turn for 3 turns)!`,
          `[${mName}] vergiftete dich (${venomDmg} Schaden/Runde)!`
        )
      );
    }

    if (onCombatEvent && mDmg > 0) {
      onCombatEvent({ physicalHitDamage: mDmg });
    }

    const nextPlayerHp = Math.max(0, hpAfterStatus - mDmg);
    if (nextPlayerHp <= 0) {
      const slayerRank = currentMonster.beastRank || monsterRankInfo.rank || 1;
      // Rank > 3: Immediate permanent death (no Astral Escape rescue)
      if (slayerRank > 3) {
        setPlayerHp(0);
        setAutoBattle(false);
        sounds.playError();
        addLog(
          msg(
            `Tử trận dưới tay [${mName}] (Cấp ${slayerRank})! Tử vong vĩnh viễn, không thể phục sinh.`,
            `Slain by [${mName}] (Rank ${slayerRank})! Immediate permanent death — save deleted.`,
            `Von [${mName}] (Rang ${slayerRank}) erschlagen! Endgültiger Tod.`
          )
        );
        if (onPermanentDeathByBeast) {
          onPermanentDeathByBeast(mName, slayerRank);
        }
        return;
      }

      if (!astralUsed && !currentMonster.soulShatterSkill && soulMajor >= 0) {
        setAstralUsed(true);
        setIsAstralForm(true);
        const revivedHp = Math.max(40, Math.round(maxHp * 0.35));
        setPlayerHp(revivedHp);
        sounds.playMeditationGong();
        addLog(
          msg(
            `Nhục thân trọng thương! Nguyên Thần Xuất Khiếu tạm thoát hiểm (${revivedHp} HP)!`,
            `Body shattered! Astral Escape triggered (${revivedHp} HP)!`,
            `Körper gebrochen! Astralflucht aktiviert (${revivedHp} LP)!`
          )
        );
        return;
      }

      setPlayerHp(0);
      setAutoBattle(false);
      sounds.playError();
      addLog(
        msg(
          `Khí huyết cạn kiệt trước [${mName}] (Cấp ${slayerRank})! Tự động đưa về Động Phủ hồi sức.`,
          `Defeated by [${mName}] (Rank ${slayerRank})! Automatically returned to Cave Abode.`,
          `Von [${mName}] (Rang ${slayerRank}) besiegt! Automatisch zum Höhlenwohnsitz zurück.`
        )
      );
      if (onRetreatToDongfu) {
        onRetreatToDongfu(mName, slayerRank);
      }
    } else {
      setPlayerHp(nextPlayerHp);
    }
  };

  // Helper to update Auto-Restore config (persists to CultivatorState if callback provided)
  const updateAutoRestore = (patch: Partial<AutoRestoreConfig>) => {
    const next: AutoRestoreConfig = { ...autoRestoreConfig, ...patch };
    setLocalAutoRestore(next);
    if (onUpdateAutoRestoreConfig) {
      onUpdateAutoRestoreConfig(next);
    }
  };

  // Auto-Battle automatic pill / beast meat restoration check
  const tryAutoRestoreIfLow = (currentHpNow: number) => {
    if (!autoBattleRef.current || !autoRestoreConfig.enabled) return false;
    if (maxHp <= 0) return false;
    const hpPctNow = (currentHpNow / maxHp) * 100;
    if (hpPctNow > autoRestoreConfig.thresholdPct) return false;
    const now = Date.now();
    if (now - lastAutoRestoreAtRef.current < 550) return false;

    const inv = cultivator.inventory || [];
    const healingPills = inv.filter(
      i =>
        i.category === 'PILL' &&
        i.count > 0 &&
        !i.isBreakthroughPill &&
        !i.id.startsWith('pill_break_') &&
        (i.effect?.healHpPercent ?? 30) > 0
    );
    const meatCandidates = inv.filter(i => {
      if (i.category !== 'MEAT' || i.count <= 0) return false;
      if (autoRestoreConfig.avoidRiskyMeat && getMeatRiskProfile(i).isOverRealm) return false;
      return true;
    });

    const pickPill = () =>
      healingPills.length > 0
        ? [...healingPills].sort((a, b) => (a.effect?.healHpPercent ?? 30) - (b.effect?.healHpPercent ?? 30))[0]
        : null;
    const pickMeat = () =>
      meatCandidates.length > 0
        ? [...meatCandidates].sort((a, b) => (a.effect?.healHpPercent ?? 25) - (b.effect?.healHpPercent ?? 25))[0]
        : null;

    if (autoRestoreConfig.priority === 'PILLS_FIRST') {
      const p = pickPill();
      if (p) {
        lastAutoRestoreAtRef.current = now;
        handleUsePillInRecovery(p);
        return true;
      }
      const m = pickMeat();
      if (m) {
        lastAutoRestoreAtRef.current = now;
        executeMeatConsumption(m);
        return true;
      }
    } else {
      const m = pickMeat();
      if (m) {
        lastAutoRestoreAtRef.current = now;
        executeMeatConsumption(m);
        return true;
      }
      const p = pickPill();
      if (p) {
        lastAutoRestoreAtRef.current = now;
        handleUsePillInRecovery(p);
        return true;
      }
    }
    return false;
  };

  // Trigger auto-restore right after HP drops below threshold during Auto-Battle
  useEffect(() => {
    if (autoBattle && playerHp > 0 && playerHp < maxHp) {
      tryAutoRestoreIfLow(playerHp);
    }
  }, [autoBattle, playerHp, maxHp, autoRestoreConfig.enabled, autoRestoreConfig.thresholdPct, autoRestoreConfig.priority, autoRestoreConfig.avoidRiskyMeat]);

  // Stable Auto-Battle loop via ref so 1-second cultivation ticks do not reset the interval
  const performAttackRef = useRef<() => void>(performAttack);
  performAttackRef.current = performAttack;

  const autoRef = useRef<number | null>(null);
  useEffect(() => {
    if (!autoBattle) {
      if (autoRef.current) {
        window.clearInterval(autoRef.current);
        autoRef.current = null;
      }
      return;
    }
    const starter = window.setTimeout(() => performAttackRef.current(), 350);
    autoRef.current = window.setInterval(() => {
      performAttackRef.current();
    }, 1050);
    return () => {
      window.clearTimeout(starter);
      if (autoRef.current) {
        window.clearInterval(autoRef.current);
        autoRef.current = null;
      }
    };
  }, [autoBattle]);

  const handleMeditateRecover = () => {
    sounds.playMeditationGong();
    setPlayerHp(maxHp);
    const qiRestore = Math.max(25, Math.round(maxQi * 0.55));
    onRestoreQi(qiRestore);
    setAstralUsed(false);
    setIsAstralForm(false);
    setCombatStatus(EMPTY_STATUS);
    setRecoverModalOpen(false);
    addLog(
      msg(
        `Đả tọa điều tức hoàn tất: Hồi đầy Sinh Lực, +${qiRestore} Chân Nguyên và thanh lọc trạng thái xấu.`,
        `Meditation complete: Restored full Vitality, +${qiRestore} Qi Energy, and cleared negative effects.`,
        `Meditation beendet: Volle Lebenskraft, +${qiRestore} Qi und negative Effekte gereinigt.`
      )
    );
  };

  const handleUsePillInRecovery = (item: InventoryItem) => {
    onUsePill(item);
    const hpPct = item.effect?.healHpPercent ?? 30;
    const qiPct = item.effect?.restoreQiPercent ?? 35;
    const hpGain = Math.round(maxHp * (hpPct / 100));
    const qiGain = Math.round(maxQi * (qiPct / 100));
    setPlayerHp(hp => Math.min(maxHp, hp + hpGain));
    onRestoreQi(qiGain);
    if (item.effect?.curePoison) {
      setCombatStatus(prev => ({ ...prev, poisonDamage: 0, poisonTurns: 0, debuffPercent: 0, debuffTurns: 0 }));
    }
    const itemName = getLocalizedItemName(item, lang);
    addLog(
      msg(
        `Phục dụng [${itemName}]: +${hpGain} HP, +${qiGain} Chân Nguyên${item.effect?.curePoison ? ', giải trừ độc tố' : ''}.`,
        `Consumed [${itemName}]: +${hpGain} HP, +${qiGain} Qi${item.effect?.curePoison ? ', cured poison' : ''}.`,
        `[${itemName}] eingenommen: +${hpGain} LP, +${qiGain} Qi.`
      )
    );
  };

  const getMeatRiskProfile = (item: InventoryItem) => {
    const beastRank = item.effect?.beastRank || 1;
    const rankInfo = getBeastRankInfo(beastRank);
    const isOverRealm = rankInfo.minPlayerMajorIndex > playerHighestMajor;
    const basePoison = Math.round((item.effect?.poisonChance ?? 0.12) * 100);
    const baseDebuff = Math.round((item.effect?.debuffChance ?? 0.15) * 100);
    const baseRealmDrop = Math.round((item.effect?.realmDropChance ?? 0.05) * 100);

    const poisonPct = isOverRealm ? Math.min(90, basePoison + 25) : basePoison;
    const debuffPct = isOverRealm ? Math.min(85, baseDebuff + 25) : baseDebuff;
    const realmDropPct = isOverRealm ? Math.min(65, baseRealmDrop + 22) : baseRealmDrop;
    const expBase = item.effect?.expCorporia || rankInfo.meatBaseExp;
    const expReward = isOverRealm ? Math.round(expBase * 2.0) : expBase;

    return { beastRank, rankInfo, isOverRealm, poisonPct, debuffPct, realmDropPct, expReward };
  };

  const executeMeatConsumption = (item: InventoryItem) => {
    const risk = getMeatRiskProfile(item);
    const hpPct = item.effect?.healHpPercent ?? 25;
    const qiPct = item.effect?.restoreQiPercent ?? 15;
    const hpGain = Math.round(maxHp * (hpPct / 100));
    const qiGain = Math.round(maxQi * (qiPct / 100));

    const rolledPoison = Math.random() * 100 < risk.poisonPct;
    const rolledDebuff = Math.random() * 100 < risk.debuffPct;
    const rolledRealmDrop = Math.random() * 100 < risk.realmDropPct;

    setPlayerHp(hp => Math.min(maxHp, hp + hpGain));
    onRestoreQi(qiGain);

    const atkBuff = (item.effect?.buffAtkPercent ?? 12) * (risk.isOverRealm ? 2 : 1);
    const defBuff = (item.effect?.buffDefPercent ?? 8) * (risk.isOverRealm ? 2 : 1);
    const bTurns = item.effect?.buffTurns ?? 5;

    setCombatStatus(prev => ({
      atkBuffPercent: Math.max(prev.atkBuffPercent, atkBuff),
      defBuffPercent: Math.max(prev.defBuffPercent, defBuff),
      buffTurns: Math.max(prev.buffTurns, bTurns),
      poisonDamage: rolledPoison ? Math.max(prev.poisonDamage, Math.round(maxHp * 0.06)) : prev.poisonDamage,
      poisonTurns: rolledPoison ? Math.max(prev.poisonTurns, 4) : prev.poisonTurns,
      debuffPercent: rolledDebuff ? Math.max(prev.debuffPercent, 20) : prev.debuffPercent,
      debuffTurns: rolledDebuff ? Math.max(prev.debuffTurns, 4) : prev.debuffTurns
    }));

    onResolveBeastMeat(item, {
      expCorporia: risk.expReward,
      realmDropped: rolledRealmDrop
    });

    const itemName = getLocalizedItemName(item, lang);
    const warnings: string[] = [];
    if (rolledPoison) warnings.push(msg('Trúng Yêu Độc', 'Poisoned', 'Vergiftet'));
    if (rolledDebuff) warnings.push(msg('Khí Huyết Nghịch Chuyển (-20%)', 'Weakened (-20%)', 'Geschwächt (-20%)'));
    if (rolledRealmDrop) warnings.push(msg('Tụt Cảnh Giới Vĩnh Viễn!', 'Permanent Realm Regression!', 'Permanenter Stufenverlust!'));

    if (rolledRealmDrop || rolledPoison) sounds.playError();
    else sounds.playBreakthrough();

    addLog(
      msg(
        `Thôn phệ [${itemName}]: +${risk.expReward} Thể Tu, +${atkBuff}% ATK (${bTurns} lượt)${warnings.length ? ` · Phản phệ: ${warnings.join(', ')}` : ' · Luyện hóa hoàn mỹ!'}.`,
        `Consumed [${itemName}]: +${risk.expReward} Body EXP, +${atkBuff}% ATK (${bTurns}t)${warnings.length ? ` · Backlash: ${warnings.join(', ')}` : ' · Clean absorption!'}.`,
        `[${itemName}] verzehrt: +${risk.expReward} Körper-EXP${warnings.length ? ` · Nebenwirkung: ${warnings.join(', ')}` : ''}.`
      )
    );
    setPendingRiskMeat(null);
  };

  const handleClickConsumeMeat = (item: InventoryItem) => {
    const risk = getMeatRiskProfile(item);
    if (risk.isOverRealm) {
      setPendingRiskMeat({
        item,
        poisonPct: risk.poisonPct,
        debuffPct: risk.debuffPct,
        realmDropPct: risk.realmDropPct,
        expReward: risk.expReward,
        isOverRealm: true
      });
      return;
    }
    executeMeatConsumption(item);
  };

  const monsterPercent = Math.max(0, Math.min(100, (monsterHp / currentMonster.hp) * 100));
  const playerPercent = Math.max(0, Math.min(100, (playerHp / maxHp) * 100));
  const qiPercent = Math.max(0, Math.min(100, (currentQi / maxQi) * 100));

  const filteredGroups = OUTER_REALM_GROUPS.filter(
    g => volumeFilter === 'ALL' || g.volume === volumeFilter
  );
  const pillsInBag = (cultivator.inventory || []).filter(i => i.category === 'PILL' && i.count > 0);
  const meatInBag = (cultivator.inventory || []).filter(i => i.category === 'MEAT' && i.count > 0);

  const monsterRankLabel = getLocalizedBeastRank(currentMonster.beastRank, lang);
  const monsterRankInfo = getBeastRankInfo(currentMonster.beastRank);
  const monsterTraitLabel = getBeastTraitLabel(currentMonster.combatTrait, lang);
  const recommendedCounter = getRecommendedCounterCore(currentMonster.combatTrait);

  const filteredBasics = coreBasicStrikes.filter(
    b => techCoreFilter === 'ALL' || b.coreType === techCoreFilter
  );
  const filteredTechs = aggressiveTechniques.filter(t => {
    if (techCoreFilter === 'ALL') return true;
    return getTechniqueAttackProfile(t).coreTarget === techCoreFilter;
  });

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onReturnToMap}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{msg('Bản Đồ', 'World Map', 'Karte')}</span>
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-amber-200">
              {msg('Ngoại Vực', 'Outer Realm', 'Äußeres Reich')}
            </h1>
            <p className="text-xs text-slate-400">
              {msg(
                `Chiến đấu theo đợt (Số yêu thú × 5 đợt) · Tốn ${STAMINA_COST_PER_RUN} Thể Lực/lượt (hồi +5 mỗi giờ).`,
                `Wave battles (Beasts × 5 waves) · Costs ${STAMINA_COST_PER_RUN} Stamina/run (+5 every real-time hour).`,
                `Wellenkämpfe (Bestien × 5) · Kostet ${STAMINA_COST_PER_RUN} Ausdauer/Lauf (+5 pro Stunde).`
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono font-semibold ${
            staminaInfo.current < STAMINA_COST_PER_RUN
              ? 'bg-rose-950/60 border-rose-500/50 text-rose-200'
              : 'bg-slate-900 border-emerald-500/40 text-emerald-200'
          }`}>
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              {msg('Thể Lực:', 'Stamina:', 'Ausdauer:')} {staminaInfo.current.toLocaleString()}/{staminaInfo.max.toLocaleString()}
            </span>
            {staminaInfo.current < staminaInfo.max && (
              <span className="text-[10px] text-slate-300 font-normal">
                (+{STAMINA_COST_PER_RUN} · {formatRecoveryCountdown(staminaInfo.nextRecoveryMs)})
              </span>
            )}
          </div>
          <span className="flex items-center gap-1.5 text-amber-200 font-mono font-semibold">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            {msg('Đã trảm:', 'Slain:', 'Besiegt:')} {sessionKills}
          </span>
          <span className="text-slate-600">·</span>
          <span className="flex items-center gap-1.5 text-emerald-300 font-mono font-semibold">
            <Coins className="w-3.5 h-3.5 text-emerald-400" />+{sessionStones.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Pending Stage Breakthrough Quiz Notification */}
      {pendingStageQuizCores.length > 0 && onOpenStageQuiz && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-amber-500/15 border border-amber-400/50 text-xs">
          <div className="flex items-center gap-2 text-amber-100">
            <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
            <span>
              {msg(
                'Đã chạm ngưỡng Tiểu Cảnh Giới (Tầng 3/6/9)! Hoàn thành khảo hạch 1–10 câu để đột phá (sai 1 câu tụt 1 tiểu cảnh giới).',
                'Stage gate reached (Lv. 3/6/9)! Complete a 1–10 question trial to advance (1 wrong answer drops 1 stage).',
                'Stufengrenze erreicht (St. 3/6/9)! Bestehe die Prüfung mit 1–10 Fragen.'
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {pendingStageQuizCores.map(item => (
              <button
                key={item.core}
                type="button"
                onClick={() => {
                  setAutoBattle(false);
                  onOpenStageQuiz(item.core);
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold cursor-pointer whitespace-nowrap"
              >
                {msg('Khảo Hạch', 'Stage Trial', 'Prüfung')}: {coreDisplayName(item.core)} ({item.subLevel}→{item.subLevel + 1})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Combat Mechanics Unboxed Metadata Strip */}
      <div className="flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs tabular-nums">
        <span className="flex items-center gap-1.5 text-rose-300 font-medium">
          <Swords className="w-3.5 h-3.5" />
          {weaponCoreLabel} · {msg('Trận:', 'Formation:', 'Formation:')} {weaponKind === 'NONE' ? 0 : formationBlades}
        </span>
        <span className="text-slate-600">·</span>
        <span className="flex items-center gap-1.5 text-amber-300 font-medium">
          <Flame className="w-3.5 h-3.5" />
          {msg('Binh Ý:', 'Weapon Intent:', 'Waffenwille:')} {swordIntent}%
        </span>
        <span className="text-slate-600">·</span>
        <span className="flex items-center gap-1.5 text-purple-300 font-medium">
          <Eye className="w-3.5 h-3.5" />
          {msg('Thần Thức:', 'Divine Sense:', 'Geistessinn:')} {divineSense}m
        </span>
        {activeSpirit && (
          <>
            <span className="text-slate-600">·</span>
            <span className="flex items-center gap-1.5 text-cyan-300 font-medium">
              <Ghost className="w-3.5 h-3.5" />
              {lang === 'vi' ? activeSpirit.vietnameseName : activeSpirit.name} (+{activeSpirit.atkBonus} ATK)
            </span>
          </>
        )}
      </div>

      {/* 72-Sub-Zone Outer Realm Directory + Arena Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left List: 18 Classic Areas x 4 Ranked Sub-Parts */}
        <div className="xl:col-span-4 rounded-2xl bg-slate-900/85 border border-slate-800 p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif font-bold text-sm text-amber-200">
              {msg('Danh Mục Ngoại Vực', 'Outer Realm Zones', 'Äußeres Reich')}
            </h2>
            <span className="text-[11px] font-mono text-slate-400 tabular-nums">
              {stats.effectiveCombatPower.toLocaleString()} {msg('LC', 'PWR', 'KFT')}
            </span>
          </div>

          {(() => {
            const startOpp = cultivator.destiny?.startingOpportunity;
            const completedOpps = cultivator.journeyState?.completedOpportunityIds || [];
            if (!startOpp || completedOpps.includes(startOpp.id)) return null;
            const syncedOpp = resolveOpportunityDestination(startOpp.id, startOpp.rarity);
            const oppTitle = lang === 'en' ? startOpp.name : startOpp.vietnameseName;
            const zoneLabel =
              lang === 'en'
                ? syncedOpp.outerRealmLabel.en
                : lang === 'de'
                ? syncedOpp.outerRealmLabel.de
                : syncedOpp.outerRealmLabel.vi;
            return (
              <div className="p-2.5 rounded-xl bg-amber-950/35 border border-amber-500/35 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-200 truncate">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{oppTitle}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5">{zoneLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setVolumeFilter(syncedOpp.outerRealmVolume);
                    if (!expandedClassicIds.includes(syncedOpp.outerRealmClassicId)) {
                      setExpandedClassicIds(prev => [...prev, syncedOpp.outerRealmClassicId]);
                    }
                  }}
                  className="px-2 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[10px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {msg('Lọc Đúng Vực', 'Locate Zone', 'Zone finden')}
                </button>
              </div>
            );
          })()}

          <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px]">
            {(
              [
                ['ALL', msg('Tất Cả (18)', 'All (18)', 'Alle')],
                ['MOUNTAIN', msg('Sơn Vực', 'Mountains', 'Berge')],
                ['OVERSEAS', msg('Hải Ngoại', 'Overseas', 'Übersee')],
                ['WITHIN_SEAS', msg('Hải Nội', 'Within Seas', 'Binnenmeer')],
                ['WILDERNESS', msg('Đại Hoang', 'Wilderness', 'Wildnis')]
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setVolumeFilter(key)}
                className={`px-2 py-1 rounded-md font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  volumeFilter === key
                    ? 'bg-amber-500/20 text-amber-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 max-h-[540px] overflow-y-auto pr-1">
            {filteredGroups.map(group => {
              const isExpanded = expandedClassicIds.includes(group.classicId);
              const containsActive = group.parts.some(p => p.id === activeRealm.id);

              return (
                <div
                  key={group.classicId}
                  className={`rounded-xl border transition-colors ${
                    containsActive ? 'border-amber-500/45 bg-slate-950/85' : 'border-slate-800/90 bg-slate-950/55'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleClassicExpand(group.classicId)}
                    className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {isExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                      <span className="font-serif font-semibold text-xs text-slate-100 truncate">
                        {groupLabel(group)}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono tabular-nums text-slate-400 shrink-0 whitespace-nowrap">
                      R{group.minRank}{group.maxRank > group.minRank ? `–${group.maxRank}` : ''} · {formatCompactPower(group.minPower)}–{formatCompactPower(group.maxPower)}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="px-2.5 pb-2.5 flex flex-col gap-1.5 border-t border-slate-800/70 pt-2">
                      {group.parts.map((part, partIdx) => {
                        const isPartActive = part.id === activeRealm.id;
                        const isCleared = Boolean(cultivator.clearedOuterRealmZoneIds?.includes(part.id));
                        const unlockInfo = getPartUnlockInfo(group, partIdx);
                        const isUnderpowered = stats.effectiveCombatPower < part.recommendedPower;
                        const maxRank = part.maxBeastRank || Math.max(...part.monsters.map(m => m.beastRank || 1));
                        const hasBoss = part.hasBoss ?? part.monsters.some(m => m.role === 'BOSS' || m.isBoss);
                        const rankColor =
                          maxRank >= 10
                            ? 'text-amber-300'
                            : maxRank >= 7
                            ? 'text-orange-300'
                            : maxRank >= 4
                            ? 'text-rose-300'
                            : 'text-emerald-300';
                        return (
                          <div
                            key={part.id}
                            role="button"
                            tabIndex={0}
                            onClick={() => handleSelectRealm(part, group, partIdx)}
                            onKeyDown={e => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleSelectRealm(part, group, partIdx);
                              }
                            }}
                            className={`w-full px-2.5 py-2 rounded-lg border text-left transition-colors ${
                              !unlockInfo.unlocked
                                ? 'bg-slate-950/65 border-slate-800/80 text-slate-500 cursor-not-allowed opacity-85'
                                : isPartActive
                                ? 'bg-amber-500/15 border-amber-400 text-amber-100 cursor-pointer'
                                : 'bg-slate-900/75 border-slate-800 hover:border-slate-600 text-slate-300 cursor-pointer'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-medium truncate flex items-center gap-1">
                                {!unlockInfo.unlocked && <Lock className="w-3 h-3 text-slate-500 shrink-0" />}
                                {unlockInfo.unlocked && isCleared && <Check className="w-3 h-3 text-emerald-400 shrink-0" />}
                                <span className="truncate">{partOnlyLabel(part)}</span>
                              </span>
                              <span
                                className={`text-[10px] font-mono tabular-nums whitespace-nowrap shrink-0 ${
                                  !unlockInfo.unlocked
                                    ? 'text-slate-500'
                                    : isUnderpowered
                                    ? 'text-rose-300'
                                    : 'text-emerald-300'
                                }`}
                              >
                                {formatCompactPower(part.recommendedPower)}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2 text-[10px] mt-0.5 tabular-nums">
                              <span className="text-slate-400">
                                {part.monsters.length} {msg('sinh vật', 'beasts', 'Wesen')} · {part.monsters.length * 5} {msg('đợt', 'waves', 'Wellen')}
                              </span>
                              <span className={`font-mono font-semibold shrink-0 ${rankColor}`}>
                                Max R{maxRank}{hasBoss ? ' · BOSS' : ''}{maxRank >= 4 ? ' !' : ''}
                              </span>
                            </div>
                            {!unlockInfo.unlocked && (
                              <div className="mt-1 pt-1 border-t border-slate-800/70 flex flex-col gap-1 text-[9.5px] leading-tight">
                                <div className="flex flex-wrap gap-x-2 gap-y-0.5">
                                  <span className={unlockInfo.realmOk ? 'text-emerald-400' : 'text-rose-300'}>
                                    {unlockInfo.realmOk ? '✓' : '✗'} {unlockInfo.requiredRealmLabel}
                                  </span>
                                  <span className={unlockInfo.prevClearedOk ? 'text-emerald-400' : 'text-rose-300'}>
                                    {unlockInfo.prevClearedOk ? '✓' : '✗'} {msg('Vượt', 'Clear', 'Sieg')} {unlockInfo.prevPartLabel}
                                  </span>
                                  {unlockInfo.requiredItemLabel && (
                                    <span className={unlockInfo.itemOk ? 'text-emerald-400' : 'text-amber-300'}>
                                      {unlockInfo.itemOk ? '✓' : '✗'} {unlockInfo.requiredItemLabel}
                                    </span>
                                  )}
                                </div>
                                {partIdx > 0 && (
                                  <div className="flex justify-end">
                                    <button
                                      type="button"
                                      onClick={e => {
                                        e.stopPropagation();
                                        handleSelectRealm(group.parts[partIdx - 1], group, partIdx - 1);
                                      }}
                                      className="px-2 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-200 text-[10px] font-medium cursor-pointer"
                                    >
                                      {msg('Farm Phần Trước', 'Farm Prev Part', 'Vorh. Teil farmen')}
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Combat Arena + Battle Chronicle */}
        <div className="xl:col-span-8 flex flex-col gap-5">
          <div className="rounded-2xl bg-gradient-to-b from-slate-900 to-[#070d14] border border-amber-500/30 p-5 flex flex-col gap-5">
            {/* Active Sub-Zone Summary */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <h2 className="font-serif font-bold text-base text-amber-200">{realmLabel(activeRealm)}</h2>
                <p className="text-xs text-slate-400">{realmDesc(activeRealm)}</p>
              </div>
              <div className="flex flex-col items-end gap-0.5 text-xs font-mono tabular-nums">
                <span className="text-slate-200 font-semibold">
                  {msg('Lực chiến:', 'Rec. Power:', 'Empf. Kraft:')} {activeRealm.recommendedPower.toLocaleString()}
                </span>
                <span
                  className={`text-[10px] font-semibold ${
                    (activeRealm.maxBeastRank || 1) >= 4 ? 'text-rose-400' : 'text-emerald-300'
                  }`}
                >
                  Max R{activeRealm.maxBeastRank || Math.max(...activeRealm.monsters.map(m => m.beastRank || 1))}
                  {(activeRealm.hasBoss ?? activeRealm.monsters.some(m => m.role === 'BOSS' || m.isBoss)) ? ' · BOSS' : ''}
                  {(activeRealm.maxBeastRank || 1) >= 4 ? msg(' · Tử vong vĩnh viễn', ' · Permadeath Risk', ' · Endgültiger Tod') : ''}
                </span>
              </div>
            </div>

            {/* Wave Progress & Ephemeral Run Boons Strip */}
            <div className="flex flex-col gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950/75 border border-slate-800/90 text-xs tabular-nums">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 font-mono">
                  <span className="text-amber-200 font-bold">
                    {msg('Đợt', 'Wave', 'Welle')} {hasStartedRun ? wave : 0} / {totalWaves}
                  </span>
                  <span className="text-slate-600">·</span>
                  <span className="text-slate-400">
                    {activeRealm.monsters.length} {msg('yêu thú', 'beasts', 'Bestien')} × 5
                  </span>
                  <span className="text-slate-600">·</span>
                  <span className="text-cyan-300 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    {!hasStartedRun
                      ? msg('Chờ xuất kích', 'Ready to engage', 'Bereit zum Kampf')
                      : runCompleted
                      ? msg('Đã hoàn thành!', 'Cleared!', 'Abgeschlossen!')
                      : msg(`Gia trì tiếp theo sau ${nextBoonInWaves} đợt`, `Next Boon in ${nextBoonInWaves} wave(s)`, `Nächster Segen in ${nextBoonInWaves} Welle(n)`)}
                  </span>
                </div>
                {runCompleted && (
                  <button
                    type="button"
                    onClick={() => resetRunForRealm(activeRealm, { keepAuto: false, chargeNow: true })}
                    className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold cursor-pointer"
                  >
                    {msg('Đánh Lại', 'Restart Run', 'Neu starten')}
                  </button>
                )}
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-orange-400 to-rose-500 transition-all duration-300"
                  style={{ width: `${hasStartedRun ? Math.min(100, Math.round((wave / totalWaves) * 100)) : 0}%` }}
                />
              </div>
              {(runBuffs.dharmaAtkPct > 0 ||
                runBuffs.physAtkPct > 0 ||
                runBuffs.dharmaDefPct > 0 ||
                runBuffs.physDefPct > 0 ||
                runBuffs.vitalityPct > 0) && (
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono pt-1 border-t border-slate-800/70">
                  <span className="text-slate-500">{msg('Gia trì lượt này:', 'Run-only:', 'Nur dieser Lauf:')}</span>
                  {runBuffs.dharmaAtkPct > 0 && <span className="text-cyan-300">{msg('Pháp Công', 'Dharma ATK', 'Dharma-ANG')} +{runBuffs.dharmaAtkPct}%</span>}
                  {runBuffs.physAtkPct > 0 && <span className="text-amber-300">{msg('Thể Công', 'Phys ATK', 'Körper-ANG')} +{runBuffs.physAtkPct}%</span>}
                  {runBuffs.dharmaDefPct > 0 && <span className="text-sky-300">{msg('Pháp Phòng', 'Dharma DEF', 'Dharma-VER')} +{runBuffs.dharmaDefPct}%</span>}
                  {runBuffs.physDefPct > 0 && <span className="text-emerald-300">{msg('Thể Phòng', 'Phys DEF', 'Körper-VER')} +{runBuffs.physDefPct}%</span>}
                  {runBuffs.vitalityPct > 0 && <span className="text-rose-300">{msg('Sinh Lực', 'Vitality', 'Vitalität')} +{runBuffs.vitalityPct}%</span>}
                </div>
              )}
            </div>

            {/* Enhanced Animated 2D Battle Arena with Volume-Matched Backdrop */}
            {(() => {
              const vol = activeRealm.volume || 'MOUNTAIN';
              const backdropSrc =
                vol === 'OVERSEAS'
                  ? arenaOverseasBg
                  : vol === 'WITHIN_SEAS'
                  ? arenaWithinSeasBg
                  : vol === 'WILDERNESS'
                  ? arenaWildernessBg
                  : arenaMountainBg;
              const partTint =
                vol === 'OVERSEAS'
                  ? 'from-teal-950/55 via-slate-950/35 to-slate-950/85'
                  : vol === 'WITHIN_SEAS'
                  ? 'from-emerald-950/45 via-slate-950/30 to-slate-950/85'
                  : vol === 'WILDERNESS'
                  ? 'from-amber-950/50 via-rose-950/25 to-slate-950/88'
                  : 'from-indigo-950/45 via-slate-950/30 to-slate-950/85';
              // Subtle per-chapter visual hue shift so different parts inside the same volume feel distinct
              const hueShift = ((activeRealm.id || '').split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 24) - 12;
              return (
            <div className="relative rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-950 via-[#0e1525] to-slate-950 overflow-hidden min-h-[268px] flex flex-col justify-between p-4">
              <img
                src={backdropSrc}
                alt=""
                style={{ filter: `hue-rotate(${hueShift}deg) brightness(0.86) saturate(0.95)` }}
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-bottom"
              />
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${partTint}`} />
              {/* Top Minimal HUD Bars */}
              <div className="relative z-20 grid grid-cols-2 gap-4 items-start">
                {/* Player Top-Left HUD */}
                <div className="flex flex-col gap-1.5 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-serif font-bold text-cyan-200 truncate">
                      {cultivator.name} {isAstralForm ? msg('· Nguyên Thần', '· Astral', '· Astral') : ''}
                    </span>
                    <span className="font-mono text-[10px] text-slate-400 tabular-nums shrink-0 hidden sm:inline">
                      ATK ~{basePlayerAtkDisplay} · DEF {playerDef}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-200"
                      style={{ width: `${playerPercent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 tabular-nums">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3 text-rose-400" />
                      {playerHp.toLocaleString()}/{maxHp.toLocaleString()}
                    </span>
                    <span className="text-sky-300 flex items-center gap-1">
                      <Zap className="w-3 h-3 text-sky-400" />
                      {currentQi.toLocaleString()}/{maxQi.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-indigo-400 transition-all duration-200"
                      style={{ width: `${qiPercent}%` }}
                    />
                  </div>
                  {(combatStatus.buffTurns > 0 || combatStatus.poisonTurns > 0 || combatStatus.debuffTurns > 0) && (
                    <div className="flex flex-wrap items-center gap-2 text-[10px] tabular-nums">
                      {combatStatus.buffTurns > 0 && <span className="text-emerald-300">+{combatStatus.atkBuffPercent}% ATK ({combatStatus.buffTurns}t)</span>}
                      {combatStatus.poisonTurns > 0 && <span className="text-purple-300">-{combatStatus.poisonDamage} {msg('Độc', 'Poison', 'Gift')}</span>}
                      {combatStatus.debuffTurns > 0 && <span className="text-rose-300">-{combatStatus.debuffPercent}%</span>}
                    </div>
                  )}
                </div>

                {/* Beast Top-Right HUD */}
                <div className="flex flex-col gap-1.5 min-w-0 text-right">
                  <div className="flex items-center justify-end gap-1.5 text-xs">
                    {(currentMonster.isBoss || currentMonster.role === 'BOSS') && (
                      <span className="text-[10px] font-mono font-bold text-rose-400 uppercase tracking-wider shrink-0">BOSS</span>
                    )}
                    {(currentMonster.isElite || currentMonster.role === 'ELITE') && !currentMonster.isBoss && (
                      <span className="text-[10px] font-mono font-bold text-amber-300 uppercase tracking-wider shrink-0">ELITE</span>
                    )}
                    <span className="font-serif font-bold text-rose-200 truncate">
                      {monsterLabel(currentMonster)}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-rose-600 transition-all duration-200 ml-auto"
                      style={{ width: `${monsterPercent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 tabular-nums">
                    <span style={{ color: monsterRankInfo.color }}>
                      R{monsterRankInfo.rank} · {monsterTraitLabel}
                    </span>
                    <span className="flex items-center gap-1">
                      <Shield className="w-3 h-3 text-amber-400" />
                      {monsterHp.toLocaleString()}/{currentMonster.hp.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-2 text-[10px] font-mono text-slate-400 tabular-nums">
                    <span className={ELEMENT_REGISTRY[currentMonsterSheet.elements.primaryElement].textColorClass}>
                      {getLocalizedElementName(currentMonsterSheet.elements.primaryElement, lang)}
                    </span>
                    <span>·</span>
                    <span>ATK {currentMonster.atk.toLocaleString()}</span>
                    <span>·</span>
                    <span className="text-cyan-300">{msg('Khắc:', 'Counter:', 'Konter:')} {coreDisplayName(recommendedCounter)}</span>
                    <span>·</span>
                    <button
                      type="button"
                      onClick={() => setInspectMonsterOpen(true)}
                      className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                    >
                      {msg('Xem chi tiết', 'Inspect', 'Details')}
                    </button>
                  </div>
                  {(currentMonster.beastRank || monsterRankInfo.rank) > 3 && (
                    <div className="text-[10px] font-semibold text-rose-400 flex items-center justify-end gap-1">
                      <Skull className="w-3 h-3 shrink-0" />
                      <span>{msg('Bại trận = tử vong vĩnh viễn', 'Defeat = Permadeath', 'Niederlage = Tod')}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Arena Stage Floor — both fighters' feet rest flush on the exact same horizon line */}
              <div className="relative z-10 flex items-end justify-between px-4 sm:px-10 pt-8 pb-4 min-h-[156px]">
                {/* Shared Horizon Ground Line */}
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 h-px bg-gradient-to-r from-transparent via-slate-600/80 to-transparent" />

                {/* Left Fighter: Player Avatar (facing RIGHT toward beast, bottom-aligned) */}
                <div className="relative flex flex-col items-center justify-end" style={{ height: 116 }}>
                  {/* Floating damage taken by player */}
                  {floatingDmg
                    .filter(d => d.side === 'PLAYER')
                    .map(d => (
                      <span
                        key={d.id}
                        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 font-mono text-sm font-bold text-rose-400 animate-battle-float-dmg whitespace-nowrap z-30"
                      >
                        {d.text}
                      </span>
                    ))}
                  <div
                    className={`relative z-10 flex items-end justify-center origin-bottom ${
                      playerAnimState === 'CAST' ? 'animate-battle-player-cast' : 'animate-battle-idle-bob'
                    } ${hitFlash === 'PLAYER' ? 'opacity-75' : 'opacity-100'}`}
                  >
                    <UnifiedAvatarPreview
                      appearance={cultivator.appearance}
                      mapleSelection={cultivator.appearance?.mapleSelection}
                      mode="BATTLE"
                      faceRight
                      zoom={1.35}
                      poseOverride={playerAnimState === 'CAST' ? 'alert' : 'stand1'}
                    />
                  </div>
                  <div className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-16 h-2.5 rounded-full bg-black/55 blur-[3px]" />
                </div>

                {/* Center Core-Colored Projectile Lane */}
                <div className="pointer-events-none relative flex-1 h-24 mx-2 mb-3 overflow-visible">
                  {projectiles.map(p => {
                    const colorClass =
                      p.core === 'PHAP_TU'
                        ? 'bg-cyan-400 shadow-[0_0_18px_4px_rgba(34,211,238,0.85)]'
                        : p.core === 'THE_TU'
                        ? 'bg-amber-400 shadow-[0_0_18px_4px_rgba(245,158,11,0.85)]'
                        : p.core === 'KHI_TU'
                        ? 'bg-rose-400 shadow-[0_0_18px_4px_rgba(251,113,133,0.85)]'
                        : 'bg-purple-400 shadow-[0_0_18px_4px_rgba(168,85,247,0.85)]';
                    return (
                      <div
                        key={p.id}
                        className={`absolute left-0 top-1/2 -translate-y-1/2 rounded-full animate-battle-projectile ${
                          p.core === 'KHI_TU' ? 'w-10 h-2' : 'w-6 h-4'
                        } ${colorClass}`}
                      />
                    );
                  })}
                </div>

                {/* Right Fighter: Animated Beast Sprite (bottom-aligned on the exact same line) */}
                <div className="relative flex flex-col items-center justify-end" style={{ height: 116 }}>
                  {/* Floating damage dealt to beast */}
                  {floatingDmg
                    .filter(d => d.side === 'BEAST')
                    .map(d => (
                      <span
                        key={d.id}
                        className={`pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 font-mono font-bold animate-battle-float-dmg whitespace-nowrap z-30 ${
                          d.isCrit
                            ? 'text-base text-amber-300'
                            : d.isCounter
                            ? 'text-sm text-cyan-300'
                            : 'text-sm text-white'
                        }`}
                      >
                        {d.text}
                      </span>
                    ))}
                  <div className="relative z-10 flex items-end justify-center">
                    <BeastSpriteActor monster={currentMonster} mode={beastAnimMode} size={116} />
                  </div>
                  <div className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 w-20 h-2.5 rounded-full bg-black/55 blur-[3px]" />
                </div>
              </div>
            </div>
              );
            })()}

            {/* Inline 1-Row 3-Button Boon Selector (hidden when Wave=0 or Auto-Battle ON) */}
            {hasStartedRun && !autoBattle && pendingBoons && pendingBoons.length > 0 && (
              <div className="grid grid-cols-3 gap-2 pt-1">
                {pendingBoons.map(card => {
                  const rarityStyle =
                    card.rarity === 'LEGENDARY'
                      ? 'border-purple-400/80 bg-purple-950/50 hover:bg-purple-900/60 text-purple-100'
                      : card.rarity === 'EPIC'
                      ? 'border-amber-400/80 bg-amber-950/45 hover:bg-amber-900/55 text-amber-100'
                      : card.rarity === 'RARE'
                      ? 'border-cyan-400/80 bg-cyan-950/45 hover:bg-cyan-900/55 text-cyan-100'
                      : 'border-slate-600 bg-slate-900 hover:bg-slate-800 text-slate-100';
                  const label = lang === 'vi' ? card.labelVi : lang === 'de' ? card.labelDe : card.labelEn;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handlePickBoon(card)}
                      className={`px-2.5 py-2 rounded-xl border text-center flex flex-col items-center justify-center gap-0.5 transition-transform hover:-translate-y-0.5 cursor-pointer min-w-0 ${rarityStyle}`}
                    >
                      <span className="text-[9px] font-mono uppercase tracking-wider opacity-80">
                        {card.rarity}
                      </span>
                      <span className="font-serif font-bold text-xs truncate w-full">{label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Controls Row: Loadout + Recover + Auto-Battle + Auto-Restart + Attack */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setTechModalOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-cyan-500/40 text-xs font-semibold text-cyan-200 cursor-pointer transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>
                  {msg(
                    `Chiêu Thức (${selectedAttackIds.length})`,
                    `Loadout (${selectedAttackIds.length})`,
                    `Angriffe (${selectedAttackIds.length})`
                  )}
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPendingRiskMeat(null);
                    setRecoverModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-emerald-300 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>
                    {autoRestoreConfig.enabled
                      ? msg(`Hồi Phục (${autoRestoreConfig.thresholdPct}%)`, `Recover (${autoRestoreConfig.thresholdPct}%)`, `Erholen (${autoRestoreConfig.thresholdPct}%)`)
                      : msg('Hồi Phục', 'Recover', 'Erholen')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleToggleAutoBattle}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    autoBattle
                      ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                      : 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200 hover:bg-cyan-500/25'
                  }`}
                >
                  {autoBattle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>
                    {autoBattle
                      ? msg('Dừng Tự Động', 'Stop Auto', 'Auto Stopp')
                      : msg('Tự Động Đánh', 'Auto-Battle', 'Auto-Kampf')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRestart(v => !v)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    autoRestart
                      ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${autoRestart ? 'text-amber-300' : ''}`} />
                  <span>
                    {autoRestart
                      ? msg('Tự Chạy Lại: Bật', 'Auto-Restart: On', 'Neustart: An')
                      : msg('Tự Chạy Lại: Tắt', 'Auto-Restart: Off', 'Neustart: Aus')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={performAttack}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-bold shadow-lg shadow-amber-900/30 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Swords className="w-4 h-4" />
                  <span>{msg('Công Kích', 'Attack', 'Angreifen')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Battle Chronicle */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs font-semibold text-amber-200 border-b border-slate-800 pb-2">
              <span className="flex items-center gap-2">
                <ScrollText className="w-4 h-4 text-amber-400" />
                <span>{msg('Chiến Báo Ngoại Vực', 'Outer Realm Chronicle', 'Kampfbericht')}</span>
              </span>
              <span className="text-[11px] font-normal text-slate-400">
                {msg('Tự chọn chiêu khắc chế thuộc tính thú', 'Auto-picks counter attack by beast trait', 'Wählt Kontertechnik je Bestie')}
              </span>
            </div>
            <div className="flex flex-col gap-2 text-xs max-h-56 overflow-y-auto">
              {battleLog.map((line, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded-lg border ${
                    idx === 0
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-100'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* Resident Beasts & Encounter Chance % Panel */}
          <div className="rounded-2xl bg-slate-900/85 border border-slate-800 p-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setBeastListOpen(o => !o)}
              className="flex items-center justify-between w-full text-left text-xs font-semibold text-amber-200 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                {beastListOpen ? <ChevronDown className="w-4 h-4 text-amber-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                <span>
                  {msg(
                    `Yêu Thú & Tỷ Lệ Gặp (${activeRealm.monsters.length} loài · ${totalWaves} đợt)`,
                    `Resident Beasts & Encounter % (${activeRealm.monsters.length} species · ${totalWaves} waves)`,
                    `Bestien & Begegnungsrate (${activeRealm.monsters.length} · ${totalWaves} Wellen)`
                  )}
                </span>
              </span>
              <span className="text-[11px] font-normal text-slate-400">
                {msg('Boss hiếm · Thường dễ gặp', 'Bosses rare · Creeps frequent', 'Bosse selten · Normal häufig')}
              </span>
            </button>

            {beastListOpen && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1 pt-2 border-t border-slate-800">
                {activeRealm.monsters.map(m => {
                  const role = m.role || (m.isBoss ? 'BOSS' : m.isElite ? 'ELITE' : 'CREEP');
                  const rInfo = getBeastRankInfo(m.beastRank);
                  const dropKinds = new Set(m.drops.map(d => d.dropKind || (d.category === 'TECHNIQUE' ? 'TECHNIQUE' : d.category === 'MEAT' ? 'MEAT' : d.category === 'SOUL_ORB' ? 'CORE' : 'MISC')));
                  const roleColor =
                    role === 'BOSS'
                      ? 'text-rose-300 bg-rose-500/15 border-rose-500/40'
                      : role === 'ELITE'
                      ? 'text-amber-300 bg-amber-500/15 border-amber-500/40'
                      : 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30';
                  return (
                    <div
                      key={m.id}
                      className="p-2.5 rounded-xl bg-slate-950/75 border border-slate-800 flex items-start gap-2.5 text-xs"
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-lg border border-white/10 shrink-0"
                        style={{ backgroundColor: `${m.color}22` }}
                      >
                        {m.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif font-bold text-slate-100 truncate">{monsterLabel(m)}</span>
                          <span className="font-mono font-bold text-cyan-300 tabular-nums shrink-0">
                            {(m.encounterChancePercent ?? 0).toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px]">
                          <span className={`px-1.5 py-0.5 rounded border font-semibold ${roleColor}`}>{role}</span>
                          <span style={{ color: rInfo.color }} className="font-mono">
                            {msg('Cấp', 'R', 'R')}{m.beastRank}
                          </span>
                          <span className="text-slate-500">·</span>
                          <span className="text-slate-400">
                            {[
                              dropKinds.has('MEAT') ? msg('Thịt', 'Meat', 'Fleisch') : null,
                              dropKinds.has('CORE') ? msg('Yêu Đan', 'Core', 'Kern') : null,
                              dropKinds.has('EQUIPMENT') ? msg('Trang Bị', 'Gear', 'Ausrüstung') : null,
                              dropKinds.has('MISC') ? msg('Tạp Vật', 'Misc', 'Sonst.') : null,
                              dropKinds.has('TECHNIQUE') ? msg('Cổ Tịch', 'Scroll', 'Rolle') : null
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Multi-Select Attack Technique & Core Basic Strike Dialog */}
      {techModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-700 p-5 flex flex-col gap-4 max-h-[86vh]">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-serif font-bold text-base text-cyan-200">
                  {msg('Trang Bị Tổ Hợp Chiêu Thức (Đa Chọn)', 'Multi-Select Attack Loadout', 'Mehrfach-Angriffsauswahl')}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {msg(
                    'Chọn nhiều chiêu cùng lúc. Khi giao chiến, hệ thống tự chọn chiêu khắc chế phù hợp nhất với thuộc tính của yêu thú (ưu tiên chiêu đủ Qi, sau đó đến đòn cơ bản).',
                    'Equip multiple attacks at once. Combat & Auto-Battle automatically cast the best affordable counter for each beast trait.',
                    'Wähle mehrere Angriffe gleichzeitig. Der Kampf nutzt automatisch den besten Konter.'
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTechModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 4-Core Filter Tabs */}
            <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800 text-xs">
              {(
                [
                  ['ALL', msg('Tất Cả', 'All Cores', 'Alle')],
                  ['PHAP_TU', msg('Pháp Tu', 'Magicka', 'Magicka')],
                  ['THE_TU', msg('Thể Tu', 'Corporia', 'Körper')],
                  ['KHI_TU', weaponCoreLabel],
                  ['HON_TU', msg('Hồn Tu', 'Soul', 'Seele')]
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTechCoreFilter(key)}
                  className={`flex-1 px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                    techCoreFilter === key
                      ? 'bg-cyan-500/20 text-cyan-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 overflow-y-auto pr-1">
              {/* Core Basic Strikes (0 Qi, Realm + Stat Scaled; 1 starter strike if unarmed with no technique/soul) */}
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1">
                {isBareStarter
                  ? msg('1 Chiêu Cơ Bản Khởi Đầu (Chưa có công pháp, hồn linh hoặc binh khí)', '1 Starter Body Strike (No technique, soul, or weapon)', '1 Startschlag')
                  : msg('4 Chiêu Cơ Bản (0 Qi · Tăng theo Cảnh Giới & Chỉ Số)', 'Core Basic Strikes (0 Qi · Realm & Stat Scaled)', '4 Basisangriffe (0 Qi)')}
              </div>

              {filteredBasics.map(basic => {
                const isSelected = selectedAttackIds.includes(basic.id) && basic.isAvailable;
                return (
                  <button
                    key={basic.id}
                    type="button"
                    disabled={!basic.isAvailable}
                    onClick={() => toggleAttackId(basic.id, basic.isAvailable)}
                    className={`p-3.5 rounded-xl border text-left transition-colors flex items-start justify-between gap-3 ${
                      !basic.isAvailable
                        ? 'bg-slate-950/40 border-slate-800/70 opacity-60 cursor-not-allowed'
                        : isSelected
                        ? 'bg-amber-500/15 border-amber-400 cursor-pointer'
                        : 'bg-slate-950/75 border-slate-800 hover:border-slate-600 cursor-pointer'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-sm text-slate-100">{basic.name}</span>
                        <span className="text-[11px] font-mono text-emerald-300 tabular-nums">
                          0 Qi · ~{basic.damage.toLocaleString()} DMG
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{basic.description}</p>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${
                        !basic.isAvailable
                          ? 'border-slate-700 text-slate-500'
                          : isSelected
                          ? 'bg-amber-400 border-amber-300 text-slate-950'
                          : 'border-slate-600 text-transparent'
                      }`}
                    >
                      {!basic.isAvailable ? <Lock className="w-3.5 h-3.5" /> : <Check className="w-4 h-4" />}
                    </div>
                  </button>
                );
              })}

              {/* Learned Attack Techniques */}
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1 pt-2 border-t border-slate-800">
                {msg('Công Pháp Công Kích Đã Học', 'Learned Attack Techniques', 'Erlernte Angriffstechniken')} ({filteredTechs.length})
              </div>

              {filteredTechs.length === 0 ? (
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-center text-xs text-slate-400">
                  {msg(
                    'Chưa có công pháp công kích phù hợp bộ lọc này.',
                    'No learned attack techniques match this core filter yet.',
                    'Keine erlernten Techniken für diesen Filter.'
                  )}
                </div>
              ) : (
                filteredTechs.map(rawTech => {
                  const tech = normalizeTechnique(rawTech);
                  const profile = getTechniqueAttackProfile(tech);
                  const effectiveCost = Math.max(1, Math.round(profile.qiCost * qiCostMult));
                  const requiresMissingWeapon = profile.coreTarget === 'KHI_TU' && weaponKind === 'NONE';
                  const isSelected = selectedAttackIds.includes(tech.id) && !requiresMissingWeapon;
                  const tName =
                    lang === 'vi' ? tech.vietnameseName : lang === 'de' ? tech.germanName || tech.name : tech.name;
                  const gMeta = GRADE_META[tech.grade || 'MORTAL'];
                  const sMeta = SUB_RANK_META[tech.subRank || 'LOW'];
                  const mMeta = MASTERY_META[tech.masteryStage || 'BEGINNER'];

                  return (
                    <button
                      key={tech.id}
                      type="button"
                      disabled={requiresMissingWeapon}
                      onClick={() => toggleAttackId(tech.id, !requiresMissingWeapon)}
                      className={`p-3.5 rounded-xl border text-left transition-colors flex items-start justify-between gap-3 ${
                        requiresMissingWeapon
                          ? 'bg-slate-950/40 border-slate-800/70 opacity-60 cursor-not-allowed'
                          : isSelected
                          ? 'bg-cyan-500/15 border-cyan-400 cursor-pointer'
                          : 'bg-slate-950/75 border-slate-800 hover:border-slate-600 cursor-pointer'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-serif font-bold text-sm text-cyan-200">{tName}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold ${gMeta.colorClass}`}>
                            {lang === 'vi' ? gMeta.vi : lang === 'de' ? gMeta.de : gMeta.en} · {lang === 'vi' ? sMeta.vi : lang === 'de' ? sMeta.de : sMeta.en}
                          </span>
                          <span className="text-[11px] font-mono text-sky-300 tabular-nums">
                            -{effectiveCost} Qi · {Math.round(mMeta.powerMult * 100)}% ({lang === 'vi' ? mMeta.vi : lang === 'de' ? mMeta.de : mMeta.en}) · {coreDisplayName(profile.coreTarget)}
                          </span>
                        </div>
                        {tech.artKind === 'SECRET_ART' && tech.secretCost && (
                          <div className="text-[11px] text-rose-300 mt-0.5">
                            {getArtKindLabel('SECRET_ART', lang)}: -{tech.secretCost.hpPercent || 0}% HP / -{tech.secretCost.qiPercent || 0}% Qi
                          </div>
                        )}
                        {requiresMissingWeapon && (
                          <div className="text-[11px] text-rose-300 mt-0.5">
                            {msg('Yêu cầu trang bị binh khí để thi triển!', 'Equip a weapon to use this technique!', 'Waffe ausrüsten erforderlich!')}
                          </div>
                        )}
                        <p className="text-xs text-slate-400 mt-1">{tech.description}</p>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${
                          requiresMissingWeapon
                            ? 'border-slate-700 text-slate-500'
                            : isSelected
                            ? 'bg-cyan-400 border-cyan-300 text-slate-950'
                            : 'border-slate-600 text-transparent'
                        }`}
                      >
                        {requiresMissingWeapon ? <Lock className="w-3.5 h-3.5" /> : <Check className="w-4 h-4" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <span className="text-xs text-slate-400 font-mono tabular-nums">
                {msg('Đang trang bị:', 'Armed:', 'Aktiv:')} {selectedAttackIds.length}
              </span>
              <button
                type="button"
                onClick={() => setTechModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                {msg('Xác Nhận', 'Done', 'Fertig')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Multi-Option Recovery Modal */}
      {recoverModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-700 p-5 flex flex-col gap-4 max-h-[88vh]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-serif font-bold text-base text-emerald-300">
                  {msg('Hồi Phục & Tẩm Bổ Chiến Đấu', 'Combat Recovery & Nourishment', 'Kampferholung & Stärkung')}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {msg(
                    'Chọn đả tọa điều tức, dùng đan dược hoặc thôn phệ thịt yêu thú. Thịt vượt cảnh giới rủi ro cao nhưng thưởng gấp đôi.',
                    'Choose meditation, medical pills, or beast meat. Over-realm meat risks poison, debuffs, or permanent realm loss for double Body EXP.',
                    'Wähle Meditation, Pillen oder Bestienfleisch.'
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRecoverModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Auto-Battle Restore Settings */}
            <div className="p-3.5 rounded-xl bg-slate-950/85 border border-cyan-500/25 flex flex-col gap-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex items-center gap-2 font-semibold text-cyan-200 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={autoRestoreConfig.enabled}
                    onChange={e => updateAutoRestore({ enabled: e.target.checked })}
                    className="accent-cyan-400 w-3.5 h-3.5 cursor-pointer"
                  />
                  <span>{msg('Tự động hồi phục khi Tự Động Đánh', 'Auto-Restore in Auto-Battle', 'Auto-Erholung im Auto-Kampf')}</span>
                </label>

                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px]">
                  <button
                    type="button"
                    onClick={() => updateAutoRestore({ priority: 'PILLS_FIRST' })}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                      autoRestoreConfig.priority === 'PILLS_FIRST'
                        ? 'bg-cyan-500/25 text-cyan-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {msg('Ưu tiên Đan Dược', 'Pills First', 'Pillen zuerst')}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateAutoRestore({ priority: 'MEAT_FIRST' })}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                      autoRestoreConfig.priority === 'MEAT_FIRST'
                        ? 'bg-amber-500/25 text-amber-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {msg('Ưu tiên Thịt Thú', 'Beast Meat First', 'Fleisch zuerst')}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 flex-1 min-w-[200px]">
                  <span className="text-slate-400 whitespace-nowrap">
                    {msg('Dùng khi HP dưới:', 'Trigger below HP:', 'Auslösen unter LP:')}
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={90}
                    step={5}
                    value={autoRestoreConfig.thresholdPct}
                    onChange={e => updateAutoRestore({ thresholdPct: Number(e.target.value) })}
                    className="flex-1 accent-emerald-400 cursor-pointer"
                  />
                  <span className="font-mono font-bold text-emerald-300 w-9 text-right tabular-nums">
                    {autoRestoreConfig.thresholdPct}%
                  </span>
                </div>

                <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={autoRestoreConfig.avoidRiskyMeat}
                    onChange={e => updateAutoRestore({ avoidRiskyMeat: e.target.checked })}
                    className="accent-amber-400 w-3.5 h-3.5 cursor-pointer"
                  />
                  <span>{msg('Tránh thịt vượt cảnh giới', 'Skip over-realm risky meat', 'Riskantes Fleisch meiden')}</span>
                </label>
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800 text-xs">
              <button
                type="button"
                onClick={() => setRecoverTab('MEDITATE')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg font-semibold cursor-pointer transition-colors ${
                  recoverTab === 'MEDITATE' ? 'bg-emerald-500/20 text-emerald-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Wind className="w-3.5 h-3.5" />
                <span>{msg('Đả Tọa', 'Meditate', 'Meditieren')}</span>
              </button>
              <button
                type="button"
                onClick={() => setRecoverTab('PILLS')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg font-semibold cursor-pointer transition-colors ${
                  recoverTab === 'PILLS' ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Pill className="w-3.5 h-3.5" />
                <span>{msg(`Đan Dược (${pillsInBag.length})`, `Pills (${pillsInBag.length})`, `Pillen (${pillsInBag.length})`)}</span>
              </button>
              <button
                type="button"
                onClick={() => setRecoverTab('MEAT')}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg font-semibold cursor-pointer transition-colors ${
                  recoverTab === 'MEAT' ? 'bg-amber-500/20 text-amber-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Beef className="w-3.5 h-3.5" />
                <span>{msg(`Thịt Yêu Thú (${meatInBag.length})`, `Beast Meat (${meatInBag.length})`, `Fleisch (${meatInBag.length})`)}</span>
              </button>
            </div>

            <div className="overflow-y-auto pr-1 flex flex-col gap-3">
              {recoverTab === 'MEDITATE' && (
                <div className="p-5 rounded-xl bg-slate-950/80 border border-emerald-500/30 flex flex-col gap-4">
                  <div className="text-xs text-slate-300 leading-relaxed">
                    {msg(
                      'Tạm dừng giao chiến, vận chuyển chu thiên đại đạo để hồi phục 100% Sinh Lực, +55% Chân Nguyên và giải trừ hoàn toàn độc tố, suy yếu.',
                      'Pause to circulate your Dao Meridian: restores 100% Vitality, +55% Qi Energy, and cleanses all poison or debuffs.',
                      'Stellt 100% LP & +55% Qi wieder her und reinigt alle Schwächungen.'
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleMeditateRecover}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    {msg('Bắt Đầu Đả Tọa Hồi Phục', 'Rest & Meditate Now', 'Jetzt meditieren')}
                  </button>
                </div>
              )}

              {recoverTab === 'PILLS' && (
                pillsInBag.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400 bg-slate-950/60 rounded-xl border border-slate-800">
                    {msg('Trong túi không có Đan Dược nào.', 'No medical pills in bag.', 'Keine Heilpillen im Beutel.')}
                  </div>
                ) : (
                  pillsInBag.map(pill => {
                    const isBreakPill = Boolean(pill.isBreakthroughPill || pill.id.startsWith('pill_break_'));
                    const hpPct = pill.effect?.healHpPercent ?? 30;
                    const qiPct = pill.effect?.restoreQiPercent ?? 35;
                    const hpGain = Math.round(maxHp * (hpPct / 100));
                    const qiGain = Math.round(maxQi * (qiPct / 100));
                    return (
                    <div
                      key={pill.id}
                      className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-serif font-bold text-cyan-200 truncate">
                          {getLocalizedItemName(pill, lang)} ×{pill.count}
                        </div>
                        <div className="text-[11px] font-mono tabular-nums mt-0.5 flex flex-wrap items-center gap-2">
                          {isBreakPill ? (
                            <span className="text-amber-300">
                              {msg('Đan dược Độ Kiếp (Tự động hồi bỏ qua)', 'Tribulation Pill (Skipped by Auto-Restore)', 'Tribulationspille')}
                            </span>
                          ) : (
                            <>
                              <span className="text-emerald-300">+{hpGain.toLocaleString()} HP ({hpPct}%)</span>
                              <span className="text-slate-600">·</span>
                              <span className="text-sky-300">+{qiGain.toLocaleString()} Qi ({qiPct}%)</span>
                              {pill.effect?.curePoison && (
                                <>
                                  <span className="text-slate-600">·</span>
                                  <span className="text-teal-300">{msg('Giải độc', 'Cures Poison', 'Heilt Gift')}</span>
                                </>
                              )}
                            </>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5">{getLocalizedItemDesc(pill, lang)}</div>
                      </div>
                      <button
                        type="button"
                        disabled={isBreakPill}
                        onClick={() => handleUsePillInRecovery(pill)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 ${
                          isBreakPill
                            ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                            : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 cursor-pointer'
                        }`}
                      >
                        {isBreakPill ? msg('Dùng Độ Kiếp', 'Tribulation', 'Tribulation') : msg('Phục Dụng', 'Consume', 'Einnehmen')}
                      </button>
                    </div>
                    );
                  })
                )
              )}

              {recoverTab === 'MEAT' && (
                <>
                  {pendingRiskMeat && (
                    <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/60 flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-rose-200 font-bold text-xs">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>
                          {msg(
                            `Cảnh Báo Cảnh Giới Không Đủ: [${getLocalizedItemName(pendingRiskMeat.item, lang)}]`,
                            `Realm Insufficient Warning: [${getLocalizedItemName(pendingRiskMeat.item, lang)}]`,
                            `Warnung – Rang zu niedrig: [${getLocalizedItemName(pendingRiskMeat.item, lang)}]`
                          )}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono tabular-nums">
                        <div className="p-2 rounded-lg bg-slate-950/80 text-emerald-300">
                          +{pendingRiskMeat.expReward.toLocaleString()} EXP (2x)
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 text-purple-300">
                          {msg('Độc:', 'Poison:', 'Gift:')} {pendingRiskMeat.poisonPct}%
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 text-amber-300">
                          {msg('Suy Yếu:', 'Debuff:', 'Schwächung:')} {pendingRiskMeat.debuffPct}%
                        </div>
                        <div className="p-2 rounded-lg bg-slate-950/80 text-rose-300">
                          {msg('Tụt Cảnh Giới:', 'Realm Drop:', 'Stufenverlust:')} {pendingRiskMeat.realmDropPct}%
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setPendingRiskMeat(null)}
                          className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 cursor-pointer"
                        >
                          {msg('Hủy Bỏ', 'Cancel', 'Abbrechen')}
                        </button>
                        <button
                          type="button"
                          onClick={() => executeMeatConsumption(pendingRiskMeat.item)}
                          className="px-4 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-bold cursor-pointer"
                        >
                          {msg('Mạo Hiểm Thôn Phệ', 'Consume Anyway (High Risk)', 'Trotzdem verzehren')}
                        </button>
                      </div>
                    </div>
                  )}

                  {meatInBag.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400 bg-slate-950/60 rounded-xl border border-slate-800">
                      {msg('Chưa có thịt yêu thú trong túi. Hãy trảm dị thú Ngoại Vực để thu thập.', 'No beast meat in bag. Slay Outer Realm beasts to harvest meat.', 'Kein Bestienfleisch im Beutel.')}
                    </div>
                  ) : (
                    meatInBag.map(meat => {
                      const risk = getMeatRiskProfile(meat);
                      const rankName = getLocalizedBeastRank(risk.beastRank, lang);
                      const mHpPct = meat.effect?.healHpPercent ?? 25;
                      const mQiPct = meat.effect?.restoreQiPercent ?? 15;
                      const mHpGain = Math.round(maxHp * (mHpPct / 100));
                      const mQiGain = Math.round(maxQi * (mQiPct / 100));
                      return (
                        <div
                          key={meat.id}
                          className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-serif font-bold text-amber-200 truncate">
                              {getLocalizedItemName(meat, lang)} ×{meat.count}
                            </div>
                            <div className="text-[11px] font-mono tabular-nums mt-1 flex flex-wrap items-center gap-2">
                              <span className="text-emerald-300 font-semibold">+{mHpGain.toLocaleString()} HP ({mHpPct}%)</span>
                              <span className="text-slate-600">·</span>
                              <span className="text-sky-300 font-semibold">+{mQiGain.toLocaleString()} Qi ({mQiPct}%)</span>
                              <span className="text-slate-600">·</span>
                              <span className="text-amber-300">+{risk.expReward.toLocaleString()} Body EXP</span>
                            </div>
                            <div className="text-[11px] font-mono tabular-nums mt-0.5 flex flex-wrap items-center gap-2">
                              <span style={{ color: risk.rankInfo.color }}>
                                {msg('Cấp', 'Rank', 'Rang')} {risk.beastRank}: {rankName}
                              </span>
                              <span className="text-slate-600">·</span>
                              <span className="text-purple-300">{msg('Độc', 'Poison', 'Gift')} {risk.poisonPct}%</span>
                              <span className="text-slate-600">·</span>
                              <span className="text-rose-300">{msg('Tụt Cảnh Giới', 'Realm Drop', 'Stufenverlust')} {risk.realmDropPct}%</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleClickConsumeMeat(meat)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 ${
                              risk.isOverRealm
                                ? 'bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/50 text-rose-200'
                                : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                            }`}
                          >
                            {msg('Thôn Phệ', 'Consume', 'Verzehren')}
                          </button>
                        </div>
                      );
                    })
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
      {inspectMonsterOpen && (
        <EntityStatInspectModal
          sheet={currentMonsterSheet}
          lang={lang}
          onClose={() => setInspectMonsterOpen(false)}
        />
      )}
    </div>
  );
};
