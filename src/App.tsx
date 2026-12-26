import React, { useState, useEffect, useRef } from 'react';
import { 
  CultivatorState, 
  InventoryItem, 
  AlchemyRecipe, 
  SpecialPhysique,
  Technique,
  AppLanguage,
  AutoRestoreConfig
} from './types/cultivation';
import { 
  STAGE_EXP_TABLE,
  SUB_LEVEL_EXP_TABLE,
  MAGICKA_REALMS,
  CORPORIA_REALMS,
  SWORD_QI_REALMS,
  SOUL_REALMS,
  HERB_SEEDS,
  INITIAL_INVENTORY, 
  DEFAULT_MISSIONS,
  SPECIAL_PHYSIQUES,
  MARKET_ITEMS,
  DEFAULT_AUTO_RESTORE_CONFIG,
  DEFAULT_CORPORIA_TRAINING,
  DEFAULT_SWORD_STATE,
  DEFAULT_SOUL_STATE,
  hasActiveTechnique,
  getStageFromSubLevel,
  getMaxExpForSubLevel,
  getLocalizedItemName
} from './utils/cultivationData';
import {
  PHYSIQUE_REGISTRY,
  getDomainRequirements,
  DOMAIN_REQUIRED_SOUL_REALM_INDEX
} from './features/physique/registry';
import { calculateCultivatorStats } from './features/physique/stat-engine';
import { migrateLegacyBaseStatsToPrimary } from './features/stats/entity-stats';
import {
  BREATH_FATIGUE_RESET_MS,
  getBreathCirculationEfficiency
} from './features/cultivation/breath-balance';
import {
  TEMPERING_ENVIRONMENTS,
  DISCIPLE_RANKS,
  calculateCultivatorAptitude,
  getRankRequirements
} from './features/sects/sectData';
import {
  BIG_DIPPER_STARS,
  getBigDipperMasteredStars,
  getBigDipperUnlockedCounts,
  getDipperNodeExpCost
} from './features/corporia/bigDipperData';
import {
  generateRankedMissions,
  getDefaultSectWorldState,
  getDisplayedSectPower,
  getSectById,
  getSectTierBonus,
  replaceConqueredSect,
  rotateSectHallState
} from './features/sects/sectPool';
import { PAVILION_BY_GROUP, getPavilionSeedById } from './features/sects/pavilionCatalog';
import { sounds } from './utils/audio';
import { getT } from './utils/i18n';
import { TopBar, WorldLocation } from './components/TopBar';
import { WorldMap } from './components/WorldMap';
import { DongfuProfile } from './components/DongfuProfile';
import { SecludedIdleView, SecludedIdleSessionStats } from './components/SecludedIdleView';
import { CultivationJourney } from './components/CultivationJourney';
import {
  SecretRealmCanvas,
  SecretRealmCombatEvent,
  MeatConsumptionOutcome
} from './components/SecretRealmCanvas';
import { SectMarketplace } from './components/SectMarketplace';
import { TribulationModal, TribulationFailurePenalty, TribulationOfferings } from './components/TribulationModal';
import {
  calculateBreakthroughRewards,
  consumeBreakthroughOfferings
} from './features/tribulation/realmBreakthroughData';
import { StageBreakthroughQuizModal } from './components/StageBreakthroughQuizModal';
import { HeartDemonModal } from './components/HeartDemonModal';
import {
  detectEquippedWeaponKind,
  getWeaponCoreLabel
} from './features/bestiary/outerRealmHierarchy';
import {
  STAMINA_COST_PER_RUN,
  consumeStaminaForRun,
  formatRecoveryCountdown,
  resolveCurrentStamina
} from './features/bestiary/stamina';
import {
  MASTERY_META,
  TECHNIQUE_QUIZ_COOLDOWN_MS,
  getCoreLabel,
  getCoreTechniqueSlotsStatus,
  getNextMasteryStage,
  getTechniqueLayerQuizCost,
  getTechniqueLayerQuizPenalty,
  normalizeTechnique
} from './features/techniques/techniqueSystem';
import { DestinyRollModal } from './components/DestinyRollModal';
import { GoogleAuthGateway } from './components/GoogleAuthGateway';
import { CharacterCreationScreen } from './components/CharacterCreationScreen';
import { PaymentShopModal } from './components/PaymentShopModal';
import { WorldAccessLimitModal } from './components/WorldAccessLimitModal';
import { DeleteCharacterConfirmModal } from './components/DeleteCharacterConfirmModal';
import { ConfirmModal } from './components/ConfirmModal';
import { evaluateDestinySoulAffinity, getDefaultDestiny } from './features/providence/registry';
import { CharacterDestiny } from './features/providence/types';
import { JourneyResolutionResult } from './features/journey/journeyData';
import { OuterRealmLuckyAnomalyResult } from './features/providence/unlockRegistry';
import {
  APTITUDE_PILL_MAX_BONUS,
  APTITUDE_PILL_MAX_PROGRESS,
  AptitudePillTierPercent,
  addInventoryItemStack,
  convertRemainingRollsToStarterWeapon,
  createAptitudePillItem,
  getAptitudePillBonusInfo,
  getAptitudePillDef,
  getAptitudePillPercentFromItem
} from './features/providence/aptitudeSystem';
import {
  calculateTechniqueDonationReward,
  resolveTechniqueQualityInfo
} from './features/stats/qualitySystem';
import {
  ScriptureLibraryEntry,
  buildDonatedLibraryRecord,
  getScriptureFloorCount
} from './features/sects/scripturePavilion';
import { CoreType } from './features/cores/types';
import { 
  getCoreAwakeningStatus,
  getInitialCoresState, 
  syncCultivatorWithCores
} from './features/cores/core-engine';
import { Sparkles, Loader2 } from 'lucide-react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { 
  auth, 
  signInWithGoogle, 
  signOutUser, 
  saveCultivatorToCloud, 
  loadCultivatorFromCloud,
  deleteCultivatorFromCloud
} from './services/firebase';

const STORAGE_KEY = 'overmortal_xiulian_save_v2';
const LANGUAGE_STORAGE_KEY = 'overmortal_language';

const DEFAULT_HERB_PLOTS = [
  { id: 1, seedId: null, plantedAt: null, duration: 0 },
  { id: 2, seedId: null, plantedAt: null, duration: 0 },
  { id: 3, seedId: null, plantedAt: null, duration: 0 },
  { id: 4, seedId: null, plantedAt: null, duration: 0 }
];

const normalizeCoreTarget = (target: CoreType | 'MAGICKA' | 'CORPORIA'): CoreType => {
  if (target === 'MAGICKA') return 'PHAP_TU';
  if (target === 'CORPORIA') return 'THE_TU';
  return target;
};

const getRealmsForCore = (core: CoreType) => {
  switch (core) {
    case 'THE_TU':
      return CORPORIA_REALMS;
    case 'KHI_TU':
      return SWORD_QI_REALMS;
    case 'HON_TU':
      return SOUL_REALMS;
    case 'PHAP_TU':
    default:
      return MAGICKA_REALMS;
  }
};

const sanitizeCultivator = (state: CultivatorState): CultivatorState => {
  if (!state) return state;
  const rawTechs = Array.isArray(state.techniques) ? state.techniques : [];
  const uniqueTechs = rawTechs.filter((tech, index, self) => tech && index === self.findIndex(t => t.id === tech.id));
  const physiqueState = state.physiqueState || {
    primaryId: state.specialPhysique?.id || 'physique_mortal_none',
    secondaryId: null,
    awakeningStage: 1,
    awakeningProgress: 0,
    conditionState: 'STABLE',
    unlockedPassives: [],
    unlockedActives: [],
    cooldowns: {},
    synergyScore: 0,
    conflictPenalty: 0
  };

  const cleanedInventory = (Array.isArray(state.inventory) ? state.inventory : INITIAL_INVENTORY)
    .filter(item => item && typeof item.count === 'number' && item.count > 0);

  const rawPlots = Array.isArray(state.herbPlots) && state.herbPlots.length > 0 ? state.herbPlots : DEFAULT_HERB_PLOTS;
  const repairedPlots = rawPlots.map(p =>
    p.seedId && !p.plantedAt
      ? { ...p, seedId: null, plantedAt: null, duration: 0 }
      : p
  );

  const rawCores = state.cores?.cores ? state.cores : getInitialCoresState('PHAP_TU');
  const hasAnyProgress = Boolean(
    state.hasCirculatedQi ||
    (state.magicka?.majorIndex ?? 0) > 0 ||
    (state.corporia?.majorIndex ?? 0) > 0 ||
    (state.magicka?.subLevel ?? 1) > 1 ||
    (state.corporia?.subLevel ?? 1) > 1 ||
    (state.magicka?.currentExp ?? 0) > 0 ||
    (state.corporia?.currentExp ?? 0) > 0 ||
    Object.values(rawCores.cores || {}).some(
      c => (c.majorIndex ?? 0) > 0 || (c.subLevel ?? 1) > 1 || (c.currentExp ?? 0) > 0
    )
  );

  const migratedPrimary = migrateLegacyBaseStatsToPrimary(state);

  return syncCultivatorWithCores({
    ...state,
    basePrimaryStats: migratedPrimary,
    gender: state.gender || 'MALE',
    techniques: uniqueTechs,
    inventory: cleanedInventory,
    sectMissions: Array.isArray(state.sectMissions) ? state.sectMissions : DEFAULT_MISSIONS,
    herbPlots: repairedPlots,
    equipment: state.equipment || { weapon: null, robe: null, ring: null, treasure: null },
    spiritBeast: state.spiritBeast !== undefined ? state.spiritBeast : null,
    unlockedRecipes: Array.isArray(state.unlockedRecipes) ? state.unlockedRecipes : [],
    hasCirculatedQi: hasAnyProgress,
    destiny: state.destiny || getDefaultDestiny(),
    cores: rawCores,
    sectId: state.sectId ?? null,
    sectAlignment: state.sectAlignment ?? null,
    discipleRank: typeof state.discipleRank === 'number' ? state.discipleRank : 0,
    corporiaTraining: {
      ...DEFAULT_CORPORIA_TRAINING,
      ...(state.corporiaTraining || {}),
      resistances: {
        ...DEFAULT_CORPORIA_TRAINING.resistances,
        ...(state.corporiaTraining?.resistances || {})
      },
      unlockedAcupoints: Array.isArray(state.corporiaTraining?.unlockedAcupoints)
        ? state.corporiaTraining!.unlockedAcupoints
        : [],
      dipperUnlockedCounts: getBigDipperUnlockedCounts(state.corporiaTraining),
      dipperMasteredStars: getBigDipperMasteredStars(state.corporiaTraining),
      passiveTraits: Array.isArray(state.corporiaTraining?.passiveTraits)
        ? state.corporiaTraining!.passiveTraits
        : []
    },
    autoRestoreConfig: {
      ...DEFAULT_AUTO_RESTORE_CONFIG,
      ...(state.autoRestoreConfig || {})
    },
    swordState: {
      ...DEFAULT_SWORD_STATE,
      ...(state.swordState || {})
    },
    blacksmithState: {
      masteryExp: state.blacksmithState?.masteryExp || 0,
      forgedCount: state.blacksmithState?.forgedCount || 0,
      reforgedCount: state.blacksmithState?.reforgedCount || 0,
      smeltedCount: state.blacksmithState?.smeltedCount || 0
    },
    soulState: {
      ...DEFAULT_SOUL_STATE,
      ...(state.soulState || {}),
      capturedSpirits: Array.isArray(state.soulState?.capturedSpirits)
        ? state.soulState!.capturedSpirits
        : []
    },
    physiqueState: {
      ...physiqueState,
      unlockedPassives: Array.isArray(physiqueState.unlockedPassives) ? physiqueState.unlockedPassives : [],
      unlockedActives: Array.isArray(physiqueState.unlockedActives) ? physiqueState.unlockedActives : [],
      cooldowns: physiqueState.cooldowns || {}
    },
    spiritStones: typeof state.spiritStones === 'number' ? state.spiritStones : 0,
    daoPoints: typeof state.daoPoints === 'number' ? state.daoPoints : 0,
    sectContribution: typeof state.sectContribution === 'number' ? state.sectContribution : 0,
    currentQi: typeof state.currentQi === 'number' ? state.currentQi : (state.baseQi || 50),
    totalMonstersSlain: typeof state.totalMonstersSlain === 'number' ? state.totalMonstersSlain : 0,
    totalPillsCrafted: typeof state.totalPillsCrafted === 'number' ? state.totalPillsCrafted : 0,
    lastOnlineTimestamp: typeof state.lastOnlineTimestamp === 'number' ? state.lastOnlineTimestamp : Date.now(),
    spiritArrayLevel: typeof state.spiritArrayLevel === 'number' ? state.spiritArrayLevel : 1,
    soundEnabled: typeof state.soundEnabled === 'boolean' ? state.soundEnabled : true,
    availableDestinyRolls: typeof state.availableDestinyRolls === 'number' ? state.availableDestinyRolls : 5,
    hasPurchasedWorldAccess: Boolean(state.hasPurchasedWorldAccess),
    lastAutoSaveAt: typeof state.lastAutoSaveAt === 'number' ? state.lastAutoSaveAt : undefined,
    unlockedPhysiqueIds: Array.from(
      new Set([
        ...(Array.isArray(state.unlockedPhysiqueIds) ? state.unlockedPhysiqueIds : []),
        ...(state.specialPhysique?.id ? [state.specialPhysique.id] : [])
      ])
    ),
    journeyState: state.journeyState
      ? {
          totalJourneysCompleted: state.journeyState.totalJourneysCompleted || 0,
          totalEventsEncountered: state.journeyState.totalEventsEncountered || 0,
          discoveredNodeIds: Array.isArray(state.journeyState.discoveredNodeIds)
            ? state.journeyState.discoveredNodeIds
            : [],
          completedOpportunityIds: Array.isArray(state.journeyState.completedOpportunityIds)
            ? state.journeyState.completedOpportunityIds
            : [],
          lastMapId: state.journeyState.lastMapId,
          lastJourneyAt: state.journeyState.lastJourneyAt
        }
      : undefined
  });
};

const AUTO_SAVE_INTERVAL_MS = 30 * 60 * 1000;

export default function App() {
  const [currentLocation, setCurrentLocation] = useState<WorldLocation>('WORLD_MAP');
  const currentLocationRef = useRef<WorldLocation>(currentLocation);
  currentLocationRef.current = currentLocation;
  const [idleSessionStats, setIdleSessionStats] = useState<SecludedIdleSessionStats>({
    startedAt: Date.now(),
    elapsedSec: 0,
    qiExpGained: 0,
    bodyExpGained: 0,
    temperingPointsGained: 0,
    stonesGained: 0,
    staminaRecovered: 0
  });
  const idleTickRef = useRef(0);
  const [tribulationActive, setTribulationActive] = useState<{ active: boolean; target: CoreType; unarmedMode?: boolean }>({
    active: false,
    target: 'PHAP_TU',
    unarmedMode: false
  });
  const [heartDemonOpen, setHeartDemonOpen] = useState<boolean>(false);
  const [stageQuizCore, setStageQuizCore] = useState<CoreType | null>(null);
  const [offlineReport, setOfflineReport] = useState<{ offlineSec: number; expGained: number; stonesGained: number } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // App-level language state
  const [appLanguage, setAppLanguage] = useState<AppLanguage>(() => {
    if (typeof window !== 'undefined') {
      const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY) as AppLanguage;
      if (savedLang === 'vi' || savedLang === 'en' || savedLang === 'de') return savedLang;
    }
    return 'vi';
  });

  // Auth & Progression States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isCreatingCharacter, setIsCreatingCharacter] = useState(false);
  
  // Modals
  const [isCloudSaving, setIsCloudSaving] = useState(false);
  const [isCloudLoading, setIsCloudLoading] = useState(false);
  const [isDestinyRollOpen, setIsDestinyRollOpen] = useState(false);
  const [isPaymentShopOpen, setIsPaymentShopOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeletingCharacter, setIsDeletingCharacter] = useState(false);
  const [isResetConfirmModalOpen, setIsResetConfirmModalOpen] = useState(false);
  const [restrictedLocationModal, setRestrictedLocationModal] = useState<{ isOpen: boolean; locationName: string }>({
    isOpen: false,
    locationName: ''
  });

  // Initialize Cultivator State (null if no active character exists)
  const [cultivator, setCultivator] = useState<CultivatorState | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.name && typeof parsed.name === 'string' && parsed.name.trim().length > 0) {
            if (!parsed.gender) parsed.gender = 'MALE';
            if (!parsed.destiny) parsed.destiny = getDefaultDestiny();
            if (parsed.availableDestinyRolls === undefined) parsed.availableDestinyRolls = 5;
            if (parsed.hasPurchasedWorldAccess === undefined) parsed.hasPurchasedWorldAccess = false;
            return sanitizeCultivator(parsed);
          }
        } catch (e) {
          console.error('Failed to parse saved cultivator state:', e);
        }
      }
    }
    return null;
  });

  const cultivatorRef = useRef<CultivatorState | null>(cultivator);
  cultivatorRef.current = cultivator;

  const currentUserRef = useRef<User | null>(currentUser);
  currentUserRef.current = currentUser;

  const lastAutoSaveAtRef = useRef<number>(Date.now());
  const [autoSaveCountdownMs, setAutoSaveCountdownMs] = useState<number>(AUTO_SAVE_INTERVAL_MS);

  const navigateTo = (loc: WorldLocation) => {
    if (loc === 'IDLE') {
      idleTickRef.current = 0;
      setIdleSessionStats({
        startedAt: Date.now(),
        elapsedSec: 0,
        qiExpGained: 0,
        bodyExpGained: 0,
        temperingPointsGained: 0,
        stonesGained: 0,
        staminaRecovered: 0
      });
    }
    setCurrentLocation(loc);
  };

  const t = getT(appLanguage);

  const msg = (vi: string, en: string, de: string) =>
    appLanguage === 'en' ? en : appLanguage === 'de' ? de : vi;
  const msgRef = useRef(msg);
  msgRef.current = msg;

  const isDestinyLocked = Boolean(
    cultivator?.hasCirculatedQi ||
    (cultivator?.magicka?.majorIndex ?? 0) > 0 ||
    (cultivator?.corporia?.majorIndex ?? 0) > 0 ||
    (cultivator?.magicka?.subLevel ?? 1) > 1 ||
    (cultivator?.corporia?.subLevel ?? 1) > 1 ||
    (cultivator?.magicka?.currentExp ?? 0) > 0 ||
    (cultivator?.corporia?.currentExp ?? 0) > 0 ||
    Object.values(cultivator?.cores?.cores || {}).some(
      c => (c.majorIndex ?? 0) > 0 || (c.subLevel ?? 1) > 1 || (c.currentExp ?? 0) > 0
    )
  );
  const canRerollDestiny = !isDestinyLocked;

  // One-time conversion of remaining Destiny Rolls into a 6-tier Starter Weapon when Destiny locks
  useEffect(() => {
    if (!cultivator || !isDestinyLocked || cultivator.hasConvertedRollsToWeapon) return;
    const remainingRolls = Math.max(0, Math.floor(cultivator.availableDestinyRolls || 0));
    if (remainingRolls <= 0) {
      setCultivator(prev =>
        prev && !prev.hasConvertedRollsToWeapon
          ? { ...prev, hasConvertedRollsToWeapon: true }
          : prev
      );
      return;
    }
    const conversion = convertRemainingRollsToStarterWeapon(remainingRolls, appLanguage);
    if (!conversion) {
      setCultivator(prev =>
        prev && !prev.hasConvertedRollsToWeapon
          ? { ...prev, availableDestinyRolls: 0, hasConvertedRollsToWeapon: true }
          : prev
      );
      return;
    }
    setCultivator(prev => {
      if (!prev || prev.hasConvertedRollsToWeapon) return prev;
      const updated: CultivatorState = {
        ...prev,
        availableDestinyRolls: 0,
        hasConvertedRollsToWeapon: true,
        inventory: addInventoryItemStack(prev.inventory || [], conversion.item)
      };
      if (currentUser) {
        saveCultivatorToCloud(currentUser.uid, currentUser.uid, updated).catch(console.error);
      }
      return updated;
    });
    sounds.playBreakthrough();
    const tierLabel =
      appLanguage === 'en'
        ? conversion.tier.labelEn
        : appLanguage === 'de'
        ? conversion.tier.labelDe
        : conversion.tier.labelVi;
    const weaponLabel =
      appLanguage === 'en'
        ? conversion.tier.weaponNameEn
        : appLanguage === 'de'
        ? conversion.tier.weaponNameDe
        : conversion.tier.weaponNameVi;
    showToast(
      msg(
        `Thiên Mệnh đã khóa! Quy đổi ${remainingRolls} lượt còn lại thành [${weaponLabel}] (${tierLabel}).`,
        `Destiny sealed! Converted ${remainingRolls} remaining rolls into [${weaponLabel}] (${tierLabel}).`,
        `Schicksal besiegelt! ${remainingRolls} verbleibende Würfe wurden in [${weaponLabel}] (${tierLabel}) umgewandelt.`
      )
    );
  }, [cultivator?.hasConvertedRollsToWeapon, cultivator?.availableDestinyRolls, isDestinyLocked, appLanguage, currentUser]);

  const [penanceTick, setPenanceTick] = useState(() => Date.now());
  const penanceRemainingMs = Math.max(0, (cultivator?.sectWorldState?.penanceCooldownUntil || 0) - penanceTick);
  const isRepentanceLocked = penanceRemainingMs > 0;

  useEffect(() => {
    if (!cultivator?.sectWorldState?.penanceCooldownUntil || cultivator.sectWorldState.penanceCooldownUntil <= Date.now()) {
      return;
    }
    const timer = window.setInterval(() => setPenanceTick(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [cultivator?.sectWorldState?.penanceCooldownUntil]);

  // Breath circulation fatigue tracker (resets to 0 / 100% after 10s of inactivity)
  const [breathStreak, setBreathStreak] = useState(0);
  const [breathLastClickAt, setBreathLastClickAt] = useState<number | null>(null);
  const [breathNowMs, setBreathNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (breathStreak <= 0 || breathLastClickAt === null) return;
    const timer = window.setInterval(() => {
      const now = Date.now();
      if (now - breathLastClickAt >= BREATH_FATIGUE_RESET_MS) {
        setBreathStreak(0);
        setBreathLastClickAt(null);
      } else {
        setBreathNowMs(now);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [breathStreak, breathLastClickAt]);

  const breathEfficiency = getBreathCirculationEfficiency(breathStreak);
  const breathResetSecondsLeft =
    breathStreak > 0 && breathLastClickAt !== null
      ? Math.max(0, Math.ceil((BREATH_FATIGUE_RESET_MS - (breathNowMs - breathLastClickAt)) / 1000))
      : 0;

  // Per-technique comprehension quiz cooldowns (10s penalty on wrong answer)
  const [techniqueQuizCooldowns, setTechniqueQuizCooldowns] = useState<Record<string, number>>({});

  const formatPenanceHMS = (ms: number) => {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${h}g ${String(m).padStart(2, '0')}p ${String(s).padStart(2, '0')}s`;
  };

  const handleOpenDestinyRoll = () => {
    if (isDestinyLocked) {
      sounds.playError();
      showToast(
        msg(
          'Đạo hữu đã bắt đầu vận chuyển linh khí tu luyện, Thiên Mệnh đã định — không thể quay lại!',
          'You have already begun circulating Qi. Your Destiny is sealed and can no longer be re-rolled.',
          'Du hast bereits mit der Qi-Zirkulation begonnen. Dein Schicksal ist besiegelt.'
        )
      );
      return;
    }
    setIsDestinyRollOpen(true);
  };

  const showToast = (messageText: string) => {
    setToastMessage(messageText);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleChangeLanguage = (lang: AppLanguage) => {
    setAppLanguage(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    }
    setCultivator(prev => prev ? { ...prev, language: lang } : null);
  };

  // Sync sound settings with audio engine
  useEffect(() => {
    if (cultivator) {
      sounds.enabled = cultivator.soundEnabled;
    }
  }, [cultivator?.soundEnabled]);

  // Offline Progress Calculation on Mount (only if cultivator exists)
  useEffect(() => {
    if (!cultivator) return;
    const now = Date.now();
    const offlineSec = Math.floor((now - cultivator.lastOnlineTimestamp) / 1000);

    if (offlineSec >= 15) {
      const cappedSec = Math.min(offlineSec, 28800); // 8 hours max offline
      const hasTech = hasActiveTechnique(cultivator.techniques);
      const stats = calculateCultivatorStats(cultivator);
      const qiRate = hasTech ? stats.qiRatePerSec : 0;
      // Ambient Qi rate only advances Magicka Core (PHAP_TU)
      const totalExp = Math.floor(cappedSec * qiRate * 0.8);
      const stonesGained = Math.floor(cappedSec * 0.25);

      setCultivator(prev => {
        if (!prev) return null;
        const synced = syncCultivatorWithCores(prev);
        const nextMagicka = { ...synced.magicka };
        const isMagActive = synced.cores.cores.PHAP_TU?.state === 'ACTIVE';

        if (isMagActive && hasTech && totalExp > 0) {
          nextMagicka.currentExp = nextMagicka.currentExp + totalExp;
        }

        return syncCultivatorWithCores({
          ...synced,
          magicka: nextMagicka,
          spiritStones: prev.spiritStones + stonesGained,
          lastOnlineTimestamp: now
        });
      });

      setOfflineReport({
        offlineSec: cappedSec,
        expGained: totalExp,
        stonesGained
      });
    }
  }, []);

  // Sync state to LocalStorage (or clean up if cultivator is null)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (cultivator && cultivator.name) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cultivator));
      if (currentUser) {
        localStorage.setItem(`${STORAGE_KEY}_${currentUser.uid}`, JSON.stringify(cultivator));
      }
    } else {
      localStorage.removeItem(STORAGE_KEY);
      if (currentUser) {
        localStorage.removeItem(`${STORAGE_KEY}_${currentUser.uid}`);
      }
    }
  }, [cultivator, currentUser]);

  // Listen for Firebase Auth state changes & Sync Cloud Data
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          const cloudData = await loadCultivatorFromCloud(user.uid);
          if (cloudData && cloudData.name && typeof cloudData.name === 'string' && cloudData.name.trim().length > 0) {
            const today = new Date().toISOString().split('T')[0];
            const updated = { ...cloudData };
            
            // Check daily login blessing (Destiny Rolls pre-lock, +2% Aptitude Pill post-lock)
            if (updated.lastDailyFreeRollDate !== today) {
              const isLoadedLocked = Boolean(
                updated.hasCirculatedQi ||
                (updated.magicka?.majorIndex ?? 0) > 0 ||
                (updated.corporia?.majorIndex ?? 0) > 0 ||
                (updated.magicka?.subLevel ?? 1) > 1 ||
                (updated.corporia?.subLevel ?? 1) > 1 ||
                (updated.magicka?.currentExp ?? 0) > 0 ||
                (updated.corporia?.currentExp ?? 0) > 0 ||
                (Object.values(updated.cores?.cores || {}) as Array<{ majorIndex?: number; subLevel?: number; currentExp?: number }>).some(
                  c => (c.majorIndex ?? 0) > 0 || (c.subLevel ?? 1) > 1 || (c.currentExp ?? 0) > 0
                )
              );
              if (isLoadedLocked) {
                const dailyPill = createAptitudePillItem(2, 1);
                updated.inventory = addInventoryItemStack(updated.inventory || [], dailyPill);
                updated.lastDailyFreeRollDate = today;
                saveCultivatorToCloud(user.uid, user.uid, updated).catch(console.error);
                showToast(
                  msg(
                    'Điểm danh hôm nay: Nhận 1 Tẩy Tủy Lộ (+2% Tư Chất)!',
                    'Daily blessing: Claimed 1 Marrow-Cleansing Dew (+2% Aptitude)!',
                    'Täglicher Segen: 1 Mark-Läuterungstau (+2% Begabung) erhalten!'
                  )
                );
              } else {
                updated.availableDestinyRolls = (updated.availableDestinyRolls || 0) + 5;
                updated.lastDailyFreeRollDate = today;
                saveCultivatorToCloud(user.uid, user.uid, updated).catch(console.error);
                showToast(
                  msg(
                    'Đã nhận 5 lượt quay Thiên Mệnh miễn phí của ngày hôm nay!',
                    'Received 5 daily free Destiny Rolls!',
                    '5 tägliche Schicksalswürfe erhalten!'
                  )
                );
              }
            }
            
            const sanitized = sanitizeCultivator(updated);
            setCultivator(sanitized);
            if (sanitized.language) {
              setAppLanguage(sanitized.language);
            }
            setIsCreatingCharacter(false);
          } else {
            // Check local storage for this user or trigger character creation
            const localSaved = localStorage.getItem(`${STORAGE_KEY}_${user.uid}`);
            if (localSaved) {
              try {
                const parsed = JSON.parse(localSaved);
                if (parsed && parsed.name && typeof parsed.name === 'string' && parsed.name.trim().length > 0) {
                  const sanitized = sanitizeCultivator(parsed);
                  setCultivator(sanitized);
                  setIsCreatingCharacter(false);
                  saveCultivatorToCloud(user.uid, user.uid, sanitized).catch(console.error);
                } else {
                  setCultivator(null);
                  localStorage.removeItem(`${STORAGE_KEY}_${user.uid}`);
                  localStorage.removeItem(STORAGE_KEY);
                  setIsCreatingCharacter(true);
                }
              } catch {
                setCultivator(null);
                localStorage.removeItem(`${STORAGE_KEY}_${user.uid}`);
                localStorage.removeItem(STORAGE_KEY);
                setIsCreatingCharacter(true);
              }
            } else {
              setCultivator(null);
              localStorage.removeItem(STORAGE_KEY);
              setIsCreatingCharacter(true);
            }
          }
        } catch (e) {
          console.error('Error syncing cloud character:', e);
          setIsCreatingCharacter(true);
        }
      } else {
        setCultivator(null);
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    try {
      const user = await signInWithGoogle();
      setCurrentUser(user);
      showToast(msg(`Đăng nhập thành công: ${user.displayName || user.email}`, `Signed in: ${user.displayName || user.email}`, `Angemeldet: ${user.displayName || user.email}`));
    } catch (e) {
      console.error(e);
      showToast(msg('Đăng nhập thất bại. Vui lòng thử lại.', 'Sign-in failed. Please try again.', 'Anmeldung fehlgeschlagen.'));
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      setCurrentUser(null);
      showToast(msg('Đã đăng xuất tài khoản.', 'Signed out.', 'Abgemeldet.'));
    } catch (e) {
      console.error(e);
    }
  };

  const handleCloudSave = async () => {
    if (!currentUser) {
      showToast(msg('Cần đăng nhập Google để lưu dữ liệu lên đám mây.', 'Sign in with Google to save to the cloud.', 'Für Cloud-Speicherung anmelden.'));
      return;
    }
    if (!cultivator) {
      showToast(msg('Chưa có nhân vật để lưu lên đám mây.', 'No character to save.', 'Kein Charakter zum Speichern.'));
      return;
    }
    setIsCloudSaving(true);
    try {
      const now = Date.now();
      const snapshot = { ...cultivator, lastAutoSaveAt: now };
      await saveCultivatorToCloud(currentUser.uid, currentUser.uid, snapshot);
      lastAutoSaveAtRef.current = now;
      setCultivator(prev => (prev ? { ...prev, lastAutoSaveAt: now } : null));
      sounds.playMeditationGong();
      showToast(msg('Đã lưu hồ sơ tu vi lên đám mây thành công!', 'Saved cultivation profile to cloud!', 'Profil in der Cloud gespeichert!'));
    } catch (e) {
      console.error(e);
      showToast(msg('Lỗi khi lưu lên đám mây.', 'Cloud save failed.', 'Cloud-Speicherfehler.'));
    } finally {
      setIsCloudSaving(false);
    }
  };

  const handleCloudLoad = async () => {
    if (!currentUser) {
      showToast(msg('Cần đăng nhập Google để tải dữ liệu từ đám mây.', 'Sign in with Google to load from the cloud.', 'Für Cloud-Laden anmelden.'));
      return;
    }
    setIsCloudLoading(true);
    try {
      const data = await loadCultivatorFromCloud(currentUser.uid);
      if (data && data.name) {
        const sanitized = sanitizeCultivator(data);
        setCultivator(sanitized);
        if (sanitized.language) {
          setAppLanguage(sanitized.language);
        }
        setIsCreatingCharacter(false);
        sounds.playBreakthrough();
        showToast(msg('Đã khôi phục hồ sơ tu vi từ đám mây!', 'Restored cultivation profile from cloud!', 'Profil aus der Cloud geladen!'));
      } else {
        showToast(msg('Chưa tìm thấy bản lưu nào trên đám mây.', 'No cloud save found.', 'Kein Cloud-Spielstand gefunden.'));
      }
    } catch (e) {
      console.error(e);
      showToast(msg('Lỗi khi tải từ đám mây.', 'Cloud load failed.', 'Cloud-Ladefehler.'));
    } finally {
      setIsCloudLoading(false);
    }
  };

  // Character Creation Finisher
  const handleFinishCharacterCreation = async (newCultivator: CultivatorState) => {
    const updated = sanitizeCultivator({ ...newCultivator, language: appLanguage });
    setCultivator(updated);
    setIsCreatingCharacter(false);
    setCurrentLocation('DONGFU');

    if (currentUser) {
      try {
        await saveCultivatorToCloud(currentUser.uid, currentUser.uid, updated);
        localStorage.setItem(`${STORAGE_KEY}_${currentUser.uid}`, JSON.stringify(updated));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to save newly created cultivator to cloud:', err);
      }
    }
    showToast(
      msg(
        `Khởi tạo nhân vật [${updated.name}] thành công! Nhận 5 lượt quay Thiên Mệnh.`,
        `Created cultivator [${updated.name}]! Received 5 Destiny Rolls.`,
        `Kultivierer [${updated.name}] erstellt! +5 Schicksalswürfe.`
      )
    );
    setIsDestinyRollOpen(true);
  };

  // Open Delete Character Modal
  const handleDeleteCharacter = () => {
    if (!currentUser || !cultivator) return;
    setIsDeleteModalOpen(true);
  };

  // Confirm Delete Character (Enforcing 1 character per account)
  const handleConfirmDeleteCharacter = async () => {
    if (!currentUser) return;
    setIsDeletingCharacter(true);
    sounds.playHarvest();
    const oldName = cultivator?.name || 'nhân vật';
    try {
      // 1. Delete document from Firestore
      await deleteCultivatorFromCloud(currentUser.uid);
      // 2. Clear local storage
      localStorage.removeItem(`${STORAGE_KEY}_${currentUser.uid}`);
      localStorage.removeItem(STORAGE_KEY);

      // 3. Clear in-memory state
      setCultivator(null);
      setIsDeleteModalOpen(false);

      // 4. Immediately switch to Character Creation mode
      setIsCreatingCharacter(true);
      showToast(`Đã xoá nhân vật [${oldName}] thành công. Bắt đầu luân hồi tái sinh!`);
    } catch (err) {
      console.error('Failed to delete cultivator from cloud:', err);
      showToast('Lỗi khi xoá nhân vật trên đám mây.');
    } finally {
      setIsDeletingCharacter(false);
    }
  };

  // Consume 1 Destiny Roll from pool
  const handleConsumeRoll = (): boolean => {
    if (!cultivator || (cultivator.availableDestinyRolls || 0) <= 0) {
      return false;
    }
    setCultivator(prev => {
      if (!prev) return null;
      const updated = {
        ...prev,
        availableDestinyRolls: (prev.availableDestinyRolls || 0) - 1
      };
      if (currentUser) {
        saveCultivatorToCloud(currentUser.uid, currentUser.uid, updated).catch(console.error);
      }
      return updated;
    });
    return true;
  };

  // Success Purchase from Payment Shop (Pre-lock Destiny Rolls)
  const handleSuccessPurchase = async (rollsAdded: number, unlockWorld: boolean) => {
    const effectiveRolls = isDestinyLocked ? 0 : rollsAdded;
    setCultivator(prev => {
      if (!prev) return null;
      const updated = {
        ...prev,
        availableDestinyRolls: (prev.availableDestinyRolls || 0) + effectiveRolls,
        hasPurchasedWorldAccess: prev.hasPurchasedWorldAccess || unlockWorld
      };
      if (currentUser) {
        saveCultivatorToCloud(currentUser.uid, currentUser.uid, updated).catch(console.error);
      }
      return updated;
    });
    if (effectiveRolls > 0) {
      showToast(
        msg(
          `Nạp thành công +${effectiveRolls} lượt quay Thiên Mệnh!`,
          `Claimed +${effectiveRolls} Destiny Rolls!`,
          `+${effectiveRolls} Schicksalswürfe erhalten!`
        )
      );
    } else if (unlockWorld) {
      showToast(
        msg(
          'Đã mở khóa Thiên Đạo Lệnh!',
          'World Access Pass unlocked!',
          'Weltzugangspass freigeschaltet!'
        )
      );
    }
  };

  // Claim Aptitude Pill Pack from Payment Shop (Post-lock mode)
  const handleClaimAptitudePill = (tierPercent: AptitudePillTierPercent, unlockWorld: boolean) => {
    const pillDef = getAptitudePillDef(tierPercent);
    const pillItem = createAptitudePillItem(tierPercent, 1);
    setCultivator(prev => {
      if (!prev) return null;
      const updated: CultivatorState = {
        ...prev,
        inventory: addInventoryItemStack(prev.inventory || [], pillItem),
        hasPurchasedWorldAccess: prev.hasPurchasedWorldAccess || unlockWorld
      };
      if (currentUser) {
        saveCultivatorToCloud(currentUser.uid, currentUser.uid, updated).catch(console.error);
      }
      return updated;
    });
    const pillName =
      appLanguage === 'en' ? pillDef.nameEn : appLanguage === 'de' ? pillDef.nameDe : pillDef.nameVi;
    showToast(
      msg(
        `Đã nhận [${pillName}] (+${tierPercent}% Tư Chất)${unlockWorld ? ' & mở Thiên Đạo Lệnh!' : '!'}`,
        `Claimed [${pillName}] (+${tierPercent}% Aptitude)${unlockWorld ? ' & World Pass!' : '!'}`,
        `[${pillName}] (+${tierPercent}% Begabung) erhalten${unlockWorld ? ' & Weltpass!' : '!'}`
      )
    );
  };

  // Handle attempt to access restricted world locations
  const handleAttemptRestrictedLocation = (locationName: string) => {
    setRestrictedLocationModal({
      isOpen: true,
      locationName
    });
  };

  // 30-Minute Auto-Save Ticker (Local + Firestore Cloud)
  useEffect(() => {
    const autoTimer = window.setInterval(() => {
      const cur = cultivatorRef.current;
      if (!cur || !cur.name) {
        setAutoSaveCountdownMs(AUTO_SAVE_INTERVAL_MS);
        return;
      }
      const now = Date.now();
      const elapsed = now - lastAutoSaveAtRef.current;
      const remaining = Math.max(0, AUTO_SAVE_INTERVAL_MS - elapsed);
      setAutoSaveCountdownMs(remaining);

      if (elapsed >= AUTO_SAVE_INTERVAL_MS) {
        lastAutoSaveAtRef.current = now;
        setAutoSaveCountdownMs(AUTO_SAVE_INTERVAL_MS);
        const snapshot: CultivatorState = { ...cur, lastAutoSaveAt: now };
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
          if (currentUserRef.current) {
            localStorage.setItem(`${STORAGE_KEY}_${currentUserRef.current.uid}`, JSON.stringify(snapshot));
          }
        }
        if (currentUserRef.current) {
          saveCultivatorToCloud(currentUserRef.current.uid, currentUserRef.current.uid, snapshot).catch(console.error);
        }
        setCultivator(prev => (prev ? { ...prev, lastAutoSaveAt: now } : null));
        showToast(
          msgRef.current(
            'Đã tự động lưu tiến độ (Đám mây & Cục bộ · Chu kỳ 30 phút)!',
            'Auto-saved cultivation progress (Cloud & Local · 30m cycle)!',
            'Fortschritt automatisch gespeichert (Cloud & Lokal · 30m)!'
          )
        );
      }
    }, 1000);
    return () => window.clearInterval(autoTimer);
  }, []);

  // Main 1-Second Idle Game Loop
  // - Qi rate feeds Magicka Core (PHAP_TU) ONLY when >= 1 technique is learned
  // - Environmental Tempering feeds Corporia Core (THE_TU), tempering points, and resistances
  // - Dedicated Secluded Idle mode ('IDLE') grants +50% Qi & Body EXP rate, ambient Body tempering, Spirit Stones, and 2x Stamina recovery pace
  // - Physique Domain consumes Qi Energy per second; triggers Soul-scaled cooldown on depletion
  useEffect(() => {
    const interval = setInterval(() => {
      const isIdleMode = currentLocationRef.current === 'IDLE';
      const curSnapshot = cultivatorRef.current;
      if (isIdleMode && curSnapshot) {
        idleTickRef.current += 1;
        const snapSynced = syncCultivatorWithCores(curSnapshot);
        const snapStats = calculateCultivatorStats(snapSynced);
        const snapHasTech = hasActiveTechnique(snapSynced.techniques);
        const snapQiGain = snapHasTech && snapStats.qiRatePerSec > 0 ? snapStats.qiRatePerSec * 1.5 : 0;
        const snapEnv = snapSynced.corporiaTraining?.activeEnvId
          ? TEMPERING_ENVIRONMENTS.find(e => e.id === snapSynced.corporiaTraining?.activeEnvId)
          : null;
        const snapBodyGain = snapEnv
          ? snapEnv.bodyExpPerTick * 1.5
          : Math.max(1.5, snapStats.qiRatePerSec * 0.35) * 1.5;
        const snapTempGain = snapEnv ? Math.round(snapEnv.temperingPointsPerTick * 1.5) : 1;
        const snapStoneGain = idleTickRef.current % 3 === 0 ? 1 : 0;
        const now = Date.now();
        const prevStam = resolveCurrentStamina(snapSynced, now);
        const acceleratedStam =
          prevStam.current < prevStam.max
            ? resolveCurrentStamina(
                { ...snapSynced, stamina: prevStam.current, staminaUpdatedAt: prevStam.updatedAt - 1000 },
                now
              )
            : prevStam;
        const stamDelta = Math.max(0, acceleratedStam.current - prevStam.current);
        setIdleSessionStats(s => ({
          ...s,
          elapsedSec: s.elapsedSec + 1,
          qiExpGained: s.qiExpGained + snapQiGain,
          bodyExpGained: s.bodyExpGained + snapBodyGain,
          temperingPointsGained: s.temperingPointsGained + snapTempGain,
          stonesGained: s.stonesGained + snapStoneGain,
          staminaRecovered: s.staminaRecovered + stamDelta
        }));
      }

      const idleStoneAward = isIdleMode && idleTickRef.current % 3 === 0 ? 1 : 0;

      setCultivator(prev => {
        if (!prev) return null;
        const now = Date.now();
        const synced = syncCultivatorWithCores(prev);
        const stats = calculateCultivatorStats(synced);
        const hasTech = hasActiveTechnique(synced.techniques);
        const nextMagicka = { ...synced.magicka };
        const nextCorporia = { ...synced.corporia };
        let gainedAny = false;
        const idleMult = isIdleMode ? 1.5 : 1;

        const isMagActive = synced.cores.cores.PHAP_TU?.state === 'ACTIVE';
        const isCorpActive = synced.cores.cores.THE_TU?.state === 'ACTIVE';

        if (isMagActive && hasTech && stats.qiRatePerSec > 0) {
          nextMagicka.currentExp = nextMagicka.currentExp + stats.qiRatePerSec * idleMult;
          gainedAny = true;
        }

        // Corporia Environmental Tempering Tick (+ ambient tempering during Secluded Idle when Corporia is active)
        let nextCorpTraining = synced.corporiaTraining
          ? {
              ...synced.corporiaTraining,
              resistances: { ...synced.corporiaTraining.resistances }
            }
          : {
              ...DEFAULT_CORPORIA_TRAINING,
              resistances: { ...DEFAULT_CORPORIA_TRAINING.resistances }
            };

        if (nextCorpTraining.activeEnvId) {
          const env = TEMPERING_ENVIRONMENTS.find(e => e.id === nextCorpTraining.activeEnvId);
          if (env) {
            nextCorporia.currentExp = nextCorporia.currentExp + env.bodyExpPerTick * idleMult;
            nextCorpTraining.temperingPoints += isIdleMode
              ? Math.round(env.temperingPointsPerTick * 1.5)
              : env.temperingPointsPerTick;
            const resKey = env.hazardType.toLowerCase() as keyof typeof nextCorpTraining.resistances;
            if (Math.random() < 0.25 && resKey in nextCorpTraining.resistances) {
              nextCorpTraining.resistances[resKey] = Math.min(
                85,
                nextCorpTraining.resistances[resKey] + env.resistanceGain
              );
            }
            gainedAny = true;
          }
        } else if (isIdleMode && isCorpActive) {
          nextCorporia.currentExp = nextCorporia.currentExp + Math.max(1.5, stats.qiRatePerSec * 0.35) * 1.5;
          nextCorpTraining.temperingPoints += 1;
          gainedAny = true;
        }

        // Runtime Qi Energy regeneration & Physique Domain upkeep
        let nextCurrentQi = typeof synced.currentQi === 'number' ? synced.currentQi : stats.maxQi;
        let nextPhysiqueState = { ...synced.physiqueState };

        if (nextPhysiqueState.isDomainActive) {
          const phyDef = PHYSIQUE_REGISTRY[synced.specialPhysique?.id || 'physique_mortal_none'];
          const soulMajor = Math.max(0, synced.cores?.cores?.HON_TU?.majorIndex ?? 0);
          const magickaMajor = Math.max(0, synced.cores?.cores?.PHAP_TU?.majorIndex ?? 0);
          const domainReqs = getDomainRequirements(phyDef, soulMajor, magickaMajor);
          nextCurrentQi = Math.max(0, nextCurrentQi - domainReqs.upkeepQiPerSec);
          if (nextCurrentQi <= 0) {
            nextPhysiqueState.isDomainActive = false;
            nextPhysiqueState.domainCooldownUntil = now + domainReqs.cooldownSeconds * 1000;
          }
        } else {
          const qiRegen = Math.max(4, Math.round(stats.maxQi * (isIdleMode ? 0.08 : 0.04)));
          nextCurrentQi = Math.min(stats.maxQi, nextCurrentQi + qiRegen);
        }

        // 2x Stamina recovery pace while in Secluded Idle mode
        let nextStamina = synced.stamina;
        let nextStaminaUpdatedAt = synced.staminaUpdatedAt;
        if (isIdleMode) {
          const baseStam = resolveCurrentStamina(synced, now);
          if (baseStam.current < baseStam.max) {
            const accelerated = resolveCurrentStamina(
              { ...synced, stamina: baseStam.current, staminaUpdatedAt: baseStam.updatedAt - 1000 },
              now
            );
            nextStamina = accelerated.current;
            nextStaminaUpdatedAt = accelerated.updatedAt;
          }
        }

        return syncCultivatorWithCores({
          ...synced,
          magicka: nextMagicka,
          corporia: nextCorporia,
          corporiaTraining: nextCorpTraining,
          currentQi: Math.round(nextCurrentQi),
          physiqueState: nextPhysiqueState,
          spiritStones: (synced.spiritStones || 0) + idleStoneAward,
          stamina: nextStamina,
          staminaUpdatedAt: nextStaminaUpdatedAt,
          hasCirculatedQi: synced.hasCirculatedQi || gainedAny,
          lastOnlineTimestamp: now
        });
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Circulate Breath of Dao (Thổ Nạp Tụ Khí) - Initial Qi Breath unlocks Magicka Gate; otherwise feeds Magicka Core
  const handleCirculateBreath = () => {
    if (!cultivator) return;
    const isMagActive = cultivator.cores?.cores?.PHAP_TU?.state === 'ACTIVE';

    if (isMagActive && !hasActiveTechnique(cultivator.techniques)) {
      sounds.playHarvest();
      showToast(
        msg(
          'Chưa có Công Pháp (0/0)! Hãy thu thập bí tịch ở Ngoại Vực hoặc gia nhập Tông Môn trước.',
          'No Cultivation Technique (0 learned)! Loot manuals in the Outer Realm or join a Sect first.',
          'Keine Technik erlernt! Finde Bücher im Äußeren Reich oder tritt einer Sekte bei.'
        )
      );
      return;
    }

    const now = Date.now();
    const baseStreak =
      breathLastClickAt !== null && now - breathLastClickAt < BREATH_FATIGUE_RESET_MS
        ? breathStreak
        : 0;
    const nextStreak = baseStreak + 1;
    const prevEff = getBreathCirculationEfficiency(baseStreak);
    const nextEff = getBreathCirculationEfficiency(nextStreak);

    setBreathStreak(nextStreak);
    setBreathLastClickAt(now);
    setBreathNowMs(now);

    if (nextEff.isExhausted) {
      sounds.playError();
      showToast(
        msg(
          'Kinh mạch quá tải (0% hiệu quả sau 5.000 lượt). Dừng nhấn 10 giây để hồi phục lại 100%.',
          'Meridians exhausted (0% after 5,000 clicks). Pause 10 seconds to restore 100% efficiency.',
          'Meridiane erschöpft (0% nach 5.000 Klicks). 10s pausieren, um 100% wiederherzustellen.'
        )
      );
      return;
    }

    const stats = calculateCultivatorStats(cultivator);
    const rawBaseGain = isMagActive
      ? 35 + stats.qiRatePerSec * 2 + Math.random() * 20
      : 20;
    const gainExp = Math.max(1, Math.floor(rawBaseGain * nextEff.multiplier));
    const qiGain = Math.max(1, Math.round((isMagActive ? 15 : 25) * nextEff.multiplier));
    const gotEpiphany = isMagActive && Math.random() < 0.22 * nextEff.multiplier;
    const stoneBonus = gotEpiphany ? Math.max(1, Math.floor((20 + Math.random() * 25) * nextEff.multiplier)) : 0;
    const daoBonus = gotEpiphany ? Math.max(1, Math.round(15 * nextEff.multiplier)) : 0;

    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const nextMagicka = { ...synced.magicka };
      nextMagicka.currentExp = nextMagicka.currentExp + gainExp;

      const nextMissions = (Array.isArray(prev.sectMissions) ? prev.sectMissions : DEFAULT_MISSIONS).map(m => {
        if (m.type === 'MEDITATE' && !m.completed) {
          const nextProg = m.progress + 1;
          return { ...m, progress: nextProg, completed: nextProg >= m.target };
        }
        return m;
      });

      return syncCultivatorWithCores({
        ...synced,
        magicka: nextMagicka,
        currentQi: Math.min(stats.maxQi, (synced.currentQi || 0) + qiGain),
        hasCirculatedQi: true,
        spiritStones: prev.spiritStones + stoneBonus,
        daoPoints: prev.daoPoints + daoBonus,
        sectMissions: nextMissions
      });
    });

    if (!isMagActive) {
      sounds.playMeditationGong();
      showToast(
        msg(
          `Thổ nạp sơ khởi thành công (+${gainExp} Linh Cơ)! Giờ có thể dùng 50 Linh Thạch để Thức Tỉnh Pháp Tu.`,
          `Initial Qi Breath complete (+${gainExp} Qi Spark)! Spend 50 Spirit Stones to Awaken Magicka Core.`,
          `Erster Qi-Atem (+${gainExp})! Erwecke nun den Magicka-Kern für 50 Geistersteine.`
        )
      );
    } else if (gotEpiphany) {
      sounds.playBreakthrough();
      showToast(
        msg(
          `Đột ngột ngộ đạo! Pháp Tu +${gainExp} Tu Vi, +${stoneBonus} Linh Thạch, +${daoBonus} Đạo Điểm.`,
          `Sudden Dao Epiphany! Magicka +${gainExp} EXP, +${stoneBonus} Stones, +${daoBonus} Dao Points.`,
          `Dao-Erleuchtung! Magicka +${gainExp} EXP, +${stoneBonus} Geiststeine, +${daoBonus} Dao-Punkte.`
        )
      );
    } else if (nextEff.tierIndex > prevEff.tierIndex) {
      showToast(
        msg(
          `Kinh mạch bắt đầu mỏi sau ${nextStreak - 1} lượt: hiệu quả còn ${nextEff.percentLabel}. Dừng 10s để hồi 100%.`,
          `Meridian fatigue after ${nextStreak - 1} clicks: efficiency now ${nextEff.percentLabel}. Pause 10s to reset.`,
          `Meridianermüdung nach ${nextStreak - 1} Klicks: Effizienz ${nextEff.percentLabel}. 10s pausieren zum Reset.`
        )
      );
    }
  };

  // Awaken a Core (PHAP_TU -> THE_TU -> KHI_TU -> HON_TU)
  const handleAwakenCore = (coreType: CoreType) => {
    if (!cultivator) return;
    const status = getCoreAwakeningStatus(cultivator, coreType);
    if (status.isActive) return;

    if (!status.canAwaken) {
      sounds.playError();
      showToast(
        langMessageForAwakenFailure(status, appLanguage)
      );
      return;
    }

    sounds.playBreakthrough();
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const liveStatus = getCoreAwakeningStatus(synced, coreType);
      if (!liveStatus.canAwaken) return prev;

      const curCore = synced.cores.cores[coreType];
      const nextCore = {
        ...curCore,
        state: 'ACTIVE' as const,
        awakenedAt: Date.now()
      };

      return syncCultivatorWithCores({
        ...synced,
        spiritStones: Math.max(0, synced.spiritStones - liveStatus.spiritStoneCost),
        daoPoints: Math.max(0, synced.daoPoints - liveStatus.daoPointCost),
        hasCirculatedQi: true,
        cores: {
          ...synced.cores,
          cores: {
            ...synced.cores.cores,
            [coreType]: nextCore
          }
        }
      });
    });

    const coreLabel =
      coreType === 'THE_TU'
        ? msg('Thể Tu', 'Corporia Core', 'Körper-Kern')
        : coreType === 'KHI_TU'
        ? getWeaponCoreLabel(detectEquippedWeaponKind(cultivator), appLanguage)
        : coreType === 'HON_TU'
        ? msg('Hồn Tu', 'Soul Core', 'Seelen-Kern')
        : msg('Pháp Tu', 'Magicka Core', 'Magicka-Kern');

    showToast(
      msg(
        `Thức tỉnh thành công Đạo Cơ [${coreLabel}]! Chỉ số bản mệnh đã bùng nổ.`,
        `Awakened [${coreLabel}]! Core multipliers and Dao powers are now active.`,
        `[${coreLabel}] erwacht! Kern-Boni sind jetzt aktiv.`
      )
    );
  };

  function langMessageForAwakenFailure(
    status: ReturnType<typeof getCoreAwakeningStatus>,
    lang: AppLanguage
  ): string {
    if (lang === 'en') {
      return status.passiveHintEn || 'Awakening requirements not yet met.';
    }
    if (lang === 'de') {
      return status.passiveHintDe || 'Erweckungsbedingungen noch nicht erfüllt.';
    }
    return status.passiveHintVi || 'Chưa đủ điều kiện thức tỉnh Đạo Cơ.';
  }

  // Passive Corporia Progression from Heavenly Tribulation Lightning Strikes (even while THE_TU is LOCKED)
  const handleTribulationStrikePassive = (strikesThisTick: number, unarmedMode: boolean) => {
    if (strikesThisTick <= 0) return;
    const bodyExpGain = strikesThisTick * (unarmedMode ? 65 : 42);
    const temperGain = strikesThisTick * (unarmedMode ? 4 : 2);

    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const nextCorporia = {
        ...synced.corporia,
        currentExp: (synced.corporia.currentExp || 0) + bodyExpGain
      };
      const curCorp = synced.corporiaTraining
        ? {
            ...synced.corporiaTraining,
            resistances: { ...synced.corporiaTraining.resistances }
          }
        : {
            ...DEFAULT_CORPORIA_TRAINING,
            resistances: { ...DEFAULT_CORPORIA_TRAINING.resistances }
          };
      curCorp.temperingPoints = (curCorp.temperingPoints || 0) + temperGain;
      curCorp.resistances.thunder = Math.min(85, (curCorp.resistances.thunder || 0) + strikesThisTick);

      return syncCultivatorWithCores({
        ...synced,
        corporia: nextCorporia,
        corporiaTraining: curCorp
      });
    });
  };

  // Sub-Level Minor Breakthrough (Supports all 4 cores; no Focus Mode penalty)
  const handleMinorBreakthrough = (targetOrPath: CoreType | 'MAGICKA' | 'CORPORIA') => {
    if (!cultivator) return;
    const coreType = normalizeCoreTarget(targetOrPath);
    sounds.playBreakthrough();

    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const targetCore = { ...synced.cores.cores[coreType] };
      if (targetCore.majorIndex < 0) return prev;

      const curSubLevel = targetCore.subLevel || 1;
      if (curSubLevel < 10) {
        const nextSubLevel = curSubLevel + 1;
        const nextStage = getStageFromSubLevel(nextSubLevel);
        const prevStage = targetCore.stage;

        const prevMaxExp = Math.max(1, targetCore.maxExp || getMaxExpForSubLevel(targetCore.majorIndex, curSubLevel));
        const leftoverExp = Math.max(0, (targetCore.currentExp || 0) - prevMaxExp);

        targetCore.subLevel = nextSubLevel;
        targetCore.stage = nextStage;
        targetCore.currentExp = leftoverExp;
        targetCore.maxExp = getMaxExpForSubLevel(targetCore.majorIndex, nextSubLevel);

        if (nextStage !== prevStage) {
          const stageNames = {
            EARLY: msg('Sơ Kỳ', 'Early', 'Früh'),
            MID: msg('Trung Kỳ', 'Mid', 'Mittel'),
            LATE: msg('Hậu Kỳ', 'Late', 'Spät'),
            PEAK: msg('Viên Mãn Đỉnh Phong', 'Peak Perfection', 'Spitze')
          };
          showToast(
            msg(
              `Đột phá bình cảnh! Tiến nhập [${stageNames[nextStage]}] Bậc ${nextSubLevel}/10!`,
              `Stage Breakthrough! Entered [${stageNames[nextStage]}] Layer ${nextSubLevel}/10!`,
              `Stufendurchbruch! [${stageNames[nextStage]}] Ebene ${nextSubLevel}/10 erreicht!`
            )
          );
        } else {
          showToast(
            msg(
              `Tiểu đột phá thành công! Tiến cảnh tới Bậc ${nextSubLevel}/10.`,
              `Minor Breakthrough succeeded! Advanced to Layer ${nextSubLevel}/10.`,
              `Kleiner Durchbruch gelungen! Ebene ${nextSubLevel}/10.`
            )
          );
        }

        const nextMagicka =
          coreType === 'PHAP_TU'
            ? {
                majorIndex: targetCore.majorIndex,
                subLevel: targetCore.subLevel,
                stage: targetCore.stage,
                currentExp: targetCore.currentExp,
                maxExp: targetCore.maxExp
              }
            : synced.magicka;

        const nextCorporia =
          coreType === 'THE_TU'
            ? {
                majorIndex: targetCore.majorIndex,
                subLevel: targetCore.subLevel,
                stage: targetCore.stage,
                currentExp: targetCore.currentExp,
                maxExp: targetCore.maxExp
              }
            : synced.corporia;

        return syncCultivatorWithCores({
          ...synced,
          magicka: nextMagicka,
          corporia: nextCorporia,
          cores: {
            ...synced.cores,
            cores: {
              ...synced.cores.cores,
              [coreType]: targetCore
            }
          },
          hasCirculatedQi: true,
          basePrimaryStats: (() => {
            const p = migrateLegacyBaseStatsToPrimary(prev);
            return {
              mentalPower: p.mentalPower + (coreType === 'HON_TU' ? 9 : coreType === 'PHAP_TU' ? 4 : 2),
              neuralReaction: p.neuralReaction + (coreType === 'KHI_TU' ? 7 : coreType === 'THE_TU' ? 4 : 3),
              cellularIntensity: p.cellularIntensity + (coreType === 'THE_TU' ? 9 : 3),
              qiSea: p.qiSea + (coreType === 'PHAP_TU' ? 9 : coreType === 'HON_TU' ? 4 : 3),
              wisdom: p.wisdom + (coreType === 'HON_TU' || coreType === 'PHAP_TU' ? 4 : 2),
              luck: p.luck + 1
            };
          })(),
          baseVitality: prev.baseVitality + 65,
          baseQi: prev.baseQi + 40,
          baseDharmaAtk: prev.baseDharmaAtk + (coreType === 'PHAP_TU' || coreType === 'HON_TU' ? 14 : 6),
          basePhysAtk: prev.basePhysAtk + (coreType === 'THE_TU' || coreType === 'KHI_TU' ? 14 : 6),
          baseDharmaDef: prev.baseDharmaDef + 6,
          basePhysDef: prev.basePhysDef + 6
        });
      }
      return prev;
    });
  };

  // Trigger Major Tribulation Modal (or Heart Demon Trial for Soul Core)
  const handleTriggerMajorTribulation = (
    targetOrPath: CoreType | 'MAGICKA' | 'CORPORIA',
    unarmedMode: boolean = false
  ) => {
    const target = normalizeCoreTarget(targetOrPath);
    if (target === 'HON_TU') {
      setHeartDemonOpen(true);
      return;
    }
    setTribulationActive({ active: true, target, unarmedMode });
  };

  const handleTriggerHeartDemonTrial = () => {
    setHeartDemonOpen(true);
  };

  // Major Realm Breakthrough Success (10x–50x surge across all 9 main stats including Speed, Reaction, Reflection)
  const handleMajorTribulationSuccess = (
    targetOrPath: CoreType | 'MAGICKA' | 'CORPORIA',
    strikesEndured: number,
    unarmedBonus?: boolean,
    offerings?: TribulationOfferings
  ) => {
    const coreType = normalizeCoreTarget(targetOrPath);
    setTribulationActive({ active: false, target: coreType, unarmedMode: false });

    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const targetCore = { ...synced.cores.cores[coreType] };
      const prevMaxExp = Math.max(
        1,
        targetCore.maxExp || getMaxExpForSubLevel(targetCore.majorIndex, targetCore.subLevel || 10)
      );
      const leftoverExp = Math.max(0, (targetCore.currentExp || 0) - prevMaxExp);
      targetCore.majorIndex += 1;
      targetCore.subLevel = 1;
      targetCore.stage = 'EARLY';
      targetCore.currentExp = leftoverExp;
      targetCore.maxExp = getMaxExpForSubLevel(targetCore.majorIndex, 1);

      const realms = getRealmsForCore(coreType);
      const realmInfo = realms[Math.min(realms.length - 1, targetCore.majorIndex)];
      const newRealmName =
        appLanguage === 'en'
          ? realmInfo?.name
          : appLanguage === 'de'
          ? realmInfo?.germanName
          : realmInfo?.vietnameseName;

      const safeStrikes = Math.max(0, Math.min(999, Math.floor(strikesEndured)));
      const rewards = calculateBreakthroughRewards(targetCore.majorIndex, safeStrikes, Boolean(unarmedBonus));

      const nextInventory = offerings
        ? consumeBreakthroughOfferings(synced.inventory || [], offerings.spec, offerings.selectedPillCounts)
        : synced.inventory || [];
      const daoSpent = offerings ? offerings.spec.daoCost : 0;
      const stoneSpent = offerings ? offerings.spec.stoneCost : 0;

      let nextPhysique = synced.specialPhysique;
      let nextPhysiqueState = { ...synced.physiqueState };
      let nextCorpTraining = synced.corporiaTraining
        ? { ...synced.corporiaTraining }
        : { ...DEFAULT_CORPORIA_TRAINING, resistances: { ...DEFAULT_CORPORIA_TRAINING.resistances } };

      if (unarmedBonus) {
        nextCorpTraining.unarmedLightningClears += 1;
        if (!nextCorpTraining.passiveTraits.includes('Unarmed Lightning Body')) {
          nextCorpTraining.passiveTraits = [...nextCorpTraining.passiveTraits, 'Unarmed Lightning Body'];
        }
        if (nextPhysiqueState.primaryId === 'physique_mortal_none' && PHYSIQUE_REGISTRY['phy_heaven_purple_thunder']) {
          const tDef = PHYSIQUE_REGISTRY['phy_heaven_purple_thunder'];
          nextPhysique = {
            id: tDef.id,
            name: tDef.vietnameseName,
            englishName: tDef.englishName,
            germanName: tDef.germanName,
            rarity: 'HEAVEN',
            description: tDef.description,
            modifiers: {
              vitalityBonusPercent: tDef.modifiers.vitalityBonusPercent ?? 20,
              qiRateBonus: tDef.modifiers.qiRateBonus ?? 2.0,
              dharmaAtkBonusPercent: tDef.modifiers.dharmaAtkBonusPercent ?? 20,
              physAtkBonusPercent: tDef.modifiers.physAtkBonusPercent ?? 20,
              defenseBonusPercent: tDef.modifiers.defenseBonusPercent ?? 15,
              critRateBonus: tDef.modifiers.critRateBonus ?? 0.05
            }
          };
          nextPhysiqueState.primaryId = tDef.id;
        }
      }

      showToast(
        msg(
          `Đột phá [${newRealmName}] (${rewards.multiplier}×${unarmedBonus ? ' · Tay Không +50%' : ''})! +${rewards.vitality.toLocaleString()} Sinh Lực, +${rewards.qi.toLocaleString()} Qi, +${rewards.dharmaAtk.toLocaleString()} Pháp Công, +${rewards.physAtk.toLocaleString()} Thể Công, +${rewards.dharmaDef.toLocaleString()} Pháp Phòng, +${rewards.physDef.toLocaleString()} Thể Phòng, +${rewards.speed.toLocaleString()} Tốc Độ, +${rewards.reaction.toLocaleString()} Phản Ứng, +${rewards.reflection.toLocaleString()} Phản Xạ!`,
          `Ascended to [${newRealmName}] (${rewards.multiplier}×${unarmedBonus ? ' · Unarmed +50%' : ''})! +${rewards.vitality.toLocaleString()} VIT, +${rewards.qi.toLocaleString()} Qi, +${rewards.dharmaAtk.toLocaleString()} DATK, +${rewards.physAtk.toLocaleString()} PATK, +${rewards.dharmaDef.toLocaleString()} DDEF, +${rewards.physDef.toLocaleString()} PDEF, +${rewards.speed.toLocaleString()} SPD, +${rewards.reaction.toLocaleString()} RCT, +${rewards.reflection.toLocaleString()} RFL!`,
          `Aufgestiegen zu [${newRealmName}] (${rewards.multiplier}×)! Alle 9 Hauptwerte stark erhöht!`
        )
      );

      const nextMagicka =
        coreType === 'PHAP_TU'
          ? {
              majorIndex: targetCore.majorIndex,
              subLevel: targetCore.subLevel,
              stage: targetCore.stage,
              currentExp: targetCore.currentExp,
              maxExp: targetCore.maxExp
            }
          : synced.magicka;

      const nextCorporia =
        coreType === 'THE_TU'
          ? {
              majorIndex: targetCore.majorIndex,
              subLevel: targetCore.subLevel,
              stage: targetCore.stage,
              currentExp: targetCore.currentExp,
              maxExp: targetCore.maxExp
            }
          : synced.corporia;

      return syncCultivatorWithCores({
        ...synced,
        inventory: nextInventory,
        magicka: nextMagicka,
        corporia: nextCorporia,
        corporiaTraining: nextCorpTraining,
        specialPhysique: nextPhysique,
        physiqueState: nextPhysiqueState,
        cores: {
          ...synced.cores,
          cores: {
            ...synced.cores.cores,
            [coreType]: targetCore
          }
        },
        hasCirculatedQi: true,
        basePrimaryStats: (() => {
          const p = migrateLegacyBaseStatsToPrimary(prev);
          return {
            mentalPower: Math.round(p.mentalPower * (coreType === 'HON_TU' ? 1.45 : 1.25)) + (coreType === 'HON_TU' ? 18 : 8),
            neuralReaction: Math.round(p.neuralReaction * 1.25) + Math.round((rewards.speed + rewards.reaction) * 0.15) + 6,
            cellularIntensity: Math.round(p.cellularIntensity * (coreType === 'THE_TU' ? 1.42 : 1.28)) + 10,
            qiSea: Math.round(p.qiSea * (coreType === 'PHAP_TU' ? 1.42 : 1.26)) + 10,
            wisdom: Math.round(p.wisdom * 1.22) + 8,
            luck: p.luck + 4
          };
        })(),
        baseVitality: Math.floor(prev.baseVitality * 1.45) + rewards.vitality,
        baseQi: Math.floor(prev.baseQi * 1.45) + rewards.qi,
        baseDharmaAtk: Math.floor(prev.baseDharmaAtk * 1.45) + rewards.dharmaAtk,
        basePhysAtk: Math.floor(prev.basePhysAtk * 1.45) + rewards.physAtk,
        baseDharmaDef: Math.floor(prev.baseDharmaDef * 1.3) + rewards.dharmaDef,
        basePhysDef: Math.floor(prev.basePhysDef * 1.3) + rewards.physDef,
        baseSpeed: (prev.baseSpeed || 0) + rewards.speed,
        baseReaction: (prev.baseReaction || 0) + rewards.reaction,
        baseReflection: (prev.baseReflection || 0) + rewards.reflection,
        daoPoints: Math.max(0, prev.daoPoints - daoSpent) + 200,
        spiritStones: Math.max(0, prev.spiritStones - stoneSpent) + 500
      });
    });
  };

  // Permanent Death: wipe localStorage + Firestore save permanently and restart character creation
  const handlePermanentDeath = async (deadCoreLabel: string, realmsLost: number) => {
    setTribulationActive({ active: false, target: 'PHAP_TU', unarmedMode: false });
    sounds.playError();
    const uid = currentUser?.uid;
    try {
      if (uid) {
        await deleteCultivatorFromCloud(uid);
        localStorage.removeItem(`${STORAGE_KEY}_${uid}`);
      }
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.error('Failed to clear save during permanent death:', err);
    }
    setCultivator(null);
    setStageQuizCore(null);
    setCurrentLocation('WORLD_MAP');
    setIsCreatingCharacter(true);
    showToast(
      msg(
        `Nguyên Thần Tan Biến! [${deadCoreLabel}] rớt ${realmsLost} đại cảnh giới xuống dưới Cảnh Giới đầu tiên — tử vong vĩnh viễn, không thể phục sinh.`,
        `Permanent Death! [${deadCoreLabel}] dropped ${realmsLost} major realm(s) below the First Realm. Save permanently deleted.`,
        `Endgültiger Tod! [${deadCoreLabel}] fiel ${realmsLost} Großreich(e) unter das erste Reich. Spielstand gelöscht.`
      )
    );
  };

  // Immediate Permanent Death when killed by an Outer Realm beast above Rank 3
  const handlePermanentDeathByBeast = async (beastName: string, beastRank: number) => {
    sounds.playError();
    const uid = currentUser?.uid;
    try {
      if (uid) {
        await deleteCultivatorFromCloud(uid);
        localStorage.removeItem(`${STORAGE_KEY}_${uid}`);
      }
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.error('Failed to clear save after Rank 4+ beast kill:', err);
    }
    setCultivator(null);
    setStageQuizCore(null);
    setCurrentLocation('WORLD_MAP');
    setIsCreatingCharacter(true);
    showToast(
      msg(
        `Tử vong vĩnh viễn! Bị yêu thú Cấp ${beastRank} [${beastName}] sát hại — dữ liệu tu luyện đã bị xóa bỏ.`,
        `Permanent Death! Slain by Rank ${beastRank} beast [${beastName}] — save permanently deleted.`,
        `Endgültiger Tod! Von Rang-${beastRank}-Bestie [${beastName}] erschlagen — Spielstand gelöscht.`
      )
    );
  };

  // Auto-move back to Cave Abode when defeated by a Rank <= 3 beast
  const handleRetreatToDongfu = (beastName: string, beastRank: number) => {
    setCurrentLocation('DONGFU');
    showToast(
      msg(
        `Bại trận trước [${beastName}] (Cấp ${beastRank}). Đã tự động đưa về Động Phủ hồi phục.`,
        `Defeated by [${beastName}] (Rank ${beastRank}). Automatically returned to Cave Abode.`,
        `Von [${beastName}] (Rang ${beastRank}) besiegt. Zum Höhlenwohnsitz zurückgekehrt.`
      )
    );
  };

  // Heavenly Tribulation Failure Handler: lose EXP + drop 1 sub-level (offerings consumed, never permadeath)
  const handleTribulationFail = (
    targetOrPath: CoreType | 'MAGICKA' | 'CORPORIA',
    penalty: TribulationFailurePenalty,
    offerings?: TribulationOfferings
  ) => {
    const coreType = normalizeCoreTarget(targetOrPath);
    const coreLabel =
      coreType === 'THE_TU'
        ? msg('Thể Tu', 'Corporia', 'Körper')
        : coreType === 'KHI_TU'
        ? cultivator
          ? getWeaponCoreLabel(detectEquippedWeaponKind(cultivator), appLanguage)
          : msg('Binh Khí', 'Weapon', 'Waffe')
        : coreType === 'HON_TU'
        ? msg('Hồn Tu', 'Soul', 'Seele')
        : msg('Pháp Tu', 'Magicka', 'Magicka');

    setTribulationActive({ active: false, target: coreType, unarmedMode: false });

    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const targetCore = { ...synced.cores.cores[coreType] };
      let maj = Math.max(0, targetCore.majorIndex);
      let sub = Math.max(1, targetCore.subLevel || 1);

      const subLost = Math.max(1, penalty.subLevelsLost || 1);
      let remaining = subLost;
      while (remaining > 0) {
        if (sub > 1) {
          sub -= 1;
        } else if (maj > 0) {
          maj -= 1;
          sub = 10;
        } else {
          break;
        }
        remaining -= 1;
      }

      targetCore.majorIndex = maj;
      targetCore.subLevel = sub;
      targetCore.stage = getStageFromSubLevel(sub);
      targetCore.currentExp = 0;
      targetCore.maxExp = getMaxExpForSubLevel(maj, sub);

      const nextInventory = offerings
        ? consumeBreakthroughOfferings(synced.inventory || [], offerings.spec, offerings.selectedPillCounts)
        : synced.inventory || [];
      const daoSpent = offerings ? offerings.spec.daoCost : 0;
      const stoneSpent = offerings ? offerings.spec.stoneCost : 0;

      const nextMagicka =
        coreType === 'PHAP_TU'
          ? {
              majorIndex: targetCore.majorIndex,
              subLevel: targetCore.subLevel,
              stage: targetCore.stage,
              currentExp: targetCore.currentExp,
              maxExp: targetCore.maxExp
            }
          : synced.magicka;
      const nextCorporia =
        coreType === 'THE_TU'
          ? {
              majorIndex: targetCore.majorIndex,
              subLevel: targetCore.subLevel,
              stage: targetCore.stage,
              currentExp: targetCore.currentExp,
              maxExp: targetCore.maxExp
            }
          : synced.corporia;

      showToast(
        msg(
          `Thiên Kiếp thất bại! [${coreLabel}] mất hết tu vi tầng hiện tại và tụt ${subLost} tiểu cảnh giới. Đã tiêu hao nguyên liệu & đan dược.`,
          `Tribulation failed! [${coreLabel}] lost current EXP and dropped ${subLost} sub-level(s). Offerings consumed.`,
          `Tribulation gescheitert! [${coreLabel}] verlor EXP und fiel um ${subLost} Unterstufe(n).`
        )
      );

      return syncCultivatorWithCores({
        ...synced,
        inventory: nextInventory,
        daoPoints: Math.max(0, prev.daoPoints - daoSpent),
        spiritStones: Math.max(0, prev.spiritStones - stoneSpent),
        magicka: nextMagicka,
        corporia: nextCorporia,
        cores: {
          ...synced.cores,
          cores: {
            ...synced.cores.cores,
            [coreType]: targetCore
          }
        }
      });
    });
  };

  // Stage Breakthrough Quiz Success (advances 3->4, 6->7, 9->10)
  const handleStageQuizSuccess = (coreType: CoreType) => {
    setStageQuizCore(null);
    handleMinorBreakthrough(coreType);
  };

  // Stage Breakthrough Quiz Failure (1 wrong answer drops 1 minor stage)
  const handleStageQuizFail = (coreType: CoreType) => {
    setStageQuizCore(null);
    sounds.playError();
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const targetCore = { ...synced.cores.cores[coreType] };
      let maj = Math.max(0, targetCore.majorIndex);
      let sub = Math.max(1, targetCore.subLevel || 1);

      // Drop 1 minor stage (3 sub-levels back to previous stage start, floored at Realm 0 Lv. 1)
      let remaining = 3;
      while (remaining > 0) {
        if (sub > 1) {
          sub -= 1;
        } else if (maj > 0) {
          maj -= 1;
          sub = 10;
        } else {
          break;
        }
        remaining -= 1;
      }

      targetCore.majorIndex = maj;
      targetCore.subLevel = sub;
      targetCore.stage = getStageFromSubLevel(sub);
      targetCore.currentExp = 0;
      targetCore.maxExp = getMaxExpForSubLevel(maj, sub);

      const nextMagicka =
        coreType === 'PHAP_TU'
          ? {
              majorIndex: targetCore.majorIndex,
              subLevel: targetCore.subLevel,
              stage: targetCore.stage,
              currentExp: targetCore.currentExp,
              maxExp: targetCore.maxExp
            }
          : synced.magicka;
      const nextCorporia =
        coreType === 'THE_TU'
          ? {
              majorIndex: targetCore.majorIndex,
              subLevel: targetCore.subLevel,
              stage: targetCore.stage,
              currentExp: targetCore.currentExp,
              maxExp: targetCore.maxExp
            }
          : synced.corporia;

      showToast(
        msg(
          `Khảo hạch thất bại (sai 1 câu)! Tu vi tụt 1 tiểu cảnh giới xuống Tầng ${sub}/10.`,
          `Stage Trial failed (1 wrong answer)! Dropped 1 minor stage to Layer ${sub}/10.`,
          `Prüfung gescheitert! Um 1 Stufe gefallen (Ebene ${sub}/10).`
        )
      );

      return syncCultivatorWithCores({
        ...synced,
        magicka: nextMagicka,
        corporia: nextCorporia,
        cores: {
          ...synced.cores,
          cores: {
            ...synced.cores.cores,
            [coreType]: targetCore
          }
        }
      });
    });
  };

  // Heart Demon Trial Success (Soul Core Major Breakthrough)
  const handleHeartDemonSuccess = () => {
    setHeartDemonOpen(false);
    sounds.playBreakthrough();

    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const targetCore = { ...synced.cores.cores.HON_TU };
      const prevMaxExp = Math.max(
        1,
        targetCore.maxExp || getMaxExpForSubLevel(targetCore.majorIndex, targetCore.subLevel || 10)
      );
      const leftoverExp = Math.max(0, (targetCore.currentExp || 0) - prevMaxExp);
      targetCore.majorIndex += 1;
      targetCore.subLevel = 1;
      targetCore.stage = 'EARLY';
      targetCore.currentExp = leftoverExp;
      targetCore.maxExp = getMaxExpForSubLevel(targetCore.majorIndex, 1);

      const realmInfo = SOUL_REALMS[Math.min(SOUL_REALMS.length - 1, targetCore.majorIndex)];
      const newRealmName =
        appLanguage === 'en' ? realmInfo.name : appLanguage === 'de' ? realmInfo.germanName : realmInfo.vietnameseName;

      const curSoul = synced.soulState || { ...DEFAULT_SOUL_STATE, capturedSpirits: [] };

      showToast(
        msg(
          `Vượt Tâm Ma Kiếp thành công! Hồn Tu bước vào [${newRealmName}] · +35 Thần Thức!`,
          `Heart Demon Trial cleared! Soul Core entered [${newRealmName}] · +35 Divine Sense!`,
          `Herzdämon-Prüfung bestanden! [${newRealmName}] erreicht!`
        )
      );

      return syncCultivatorWithCores({
        ...synced,
        cores: {
          ...synced.cores,
          cores: {
            ...synced.cores.cores,
            HON_TU: targetCore
          }
        },
        soulState: {
          ...curSoul,
          divineSense: curSoul.divineSense + 35,
          heartDemonClears: curSoul.heartDemonClears + 1
        },
        hasCirculatedQi: true,
        basePrimaryStats: (() => {
          const p = migrateLegacyBaseStatsToPrimary(prev);
          return {
            mentalPower: Math.round(p.mentalPower * 1.45) + 22,
            neuralReaction: Math.round(p.neuralReaction * 1.2) + 8,
            cellularIntensity: Math.round(p.cellularIntensity * 1.18) + 6,
            qiSea: Math.round(p.qiSea * 1.32) + 12,
            wisdom: Math.round(p.wisdom * 1.28) + 10,
            luck: p.luck + 3
          };
        })(),
        baseVitality: Math.floor(prev.baseVitality * 1.35) + 80,
        baseQi: Math.floor(prev.baseQi * 1.4) + 60,
        baseDharmaAtk: Math.floor(prev.baseDharmaAtk * 1.4) + 25,
        baseDharmaDef: Math.floor(prev.baseDharmaDef * 1.35) + 20,
        daoPoints: prev.daoPoints + 200,
        spiritStones: prev.spiritStones + 500
      });
    });
  };

  // Outer Realm & Journey Rewards (respects Core Awakening & Soul Destiny EXP Gate)
  const handleRewardExp = (amount: number, path: CoreType | 'MAGICKA' | 'CORPORIA' | 'BALANCED') => {
    const applyExpWithAutoBreak = (
      coreObj: { majorIndex: number; subLevel: number; stage: 'EARLY' | 'MID' | 'LATE' | 'PEAK'; currentExp: number; maxExp: number },
      gain: number,
      isCoreActive: boolean
    ) => {
      let maj = Math.max(0, coreObj.majorIndex);
      let sub = Math.max(1, coreObj.subLevel || 1);
      let maxExp = Math.max(1, coreObj.maxExp || getMaxExpForSubLevel(maj, sub));
      let curExp = (coreObj.currentExp || 0) + gain;
      let autoLeveled = 0;

      // Locked cores accumulate EXP only until awakened; Active cores auto-advance normal sub-levels
      if (isCoreActive) {
        while (curExp >= maxExp && sub < 10 && ![3, 6, 9].includes(sub)) {
          curExp -= maxExp;
          sub += 1;
          maxExp = getMaxExpForSubLevel(maj, sub);
          autoLeveled += 1;
        }
      }

      return {
        updated: {
          ...coreObj,
          majorIndex: maj,
          subLevel: sub,
          stage: getStageFromSubLevel(sub),
          currentExp: curExp,
          maxExp
        },
        autoLeveled
      };
    };

    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      let nextMagicka = { ...synced.magicka };
      let nextCorporia = { ...synced.corporia };
      const nextCores = { ...synced.cores.cores };
      let totalAutoLevels = 0;

      const joinedSect = getSectById(synced.sectId);
      const sectTierBonus = getSectTierBonus(joinedSect, synced.discipleRank ?? 0);
      const soulAff = evaluateDestinySoulAffinity(synced.destiny);
      const bonusFor = (c: CoreType, amt: number) => {
        const sectScaled =
          sectTierBonus.specialtyCore === c && sectTierBonus.specialtyExpBonusPercent > 0
            ? Math.round(amt * (1 + sectTierBonus.specialtyExpBonusPercent / 100))
            : amt;
        if (c === 'HON_TU') {
          return Math.max(1, Math.round(sectScaled * soulAff.soulExpMultiplier));
        }
        return sectScaled;
      };

      if (path === 'BALANCED') {
        const share = Math.max(1, Math.round(amount * 0.25));
        const rMag = applyExpWithAutoBreak(
          nextMagicka,
          bonusFor('PHAP_TU', share),
          nextCores.PHAP_TU.state === 'ACTIVE'
        );
        nextMagicka = rMag.updated;
        totalAutoLevels += rMag.autoLeveled;

        const rCorp = applyExpWithAutoBreak(
          nextCorporia,
          bonusFor('THE_TU', share),
          nextCores.THE_TU.state === 'ACTIVE'
        );
        nextCorporia = rCorp.updated;
        totalAutoLevels += rCorp.autoLeveled;

        const rKhi = applyExpWithAutoBreak(
          {
            majorIndex: nextCores.KHI_TU.majorIndex,
            subLevel: nextCores.KHI_TU.subLevel,
            stage: nextCores.KHI_TU.stage || 'EARLY',
            currentExp: nextCores.KHI_TU.currentExp || 0,
            maxExp: nextCores.KHI_TU.maxExp || 1000
          },
          bonusFor('KHI_TU', share),
          nextCores.KHI_TU.state === 'ACTIVE'
        );
        nextCores.KHI_TU = { ...nextCores.KHI_TU, ...rKhi.updated };
        totalAutoLevels += rKhi.autoLeveled;

        const rHon = applyExpWithAutoBreak(
          {
            majorIndex: nextCores.HON_TU.majorIndex,
            subLevel: nextCores.HON_TU.subLevel,
            stage: nextCores.HON_TU.stage || 'EARLY',
            currentExp: nextCores.HON_TU.currentExp || 0,
            maxExp: nextCores.HON_TU.maxExp || 1000
          },
          bonusFor('HON_TU', share),
          nextCores.HON_TU.state === 'ACTIVE'
        );
        nextCores.HON_TU = { ...nextCores.HON_TU, ...rHon.updated };
        totalAutoLevels += rHon.autoLeveled;
      } else {
        const coreType = normalizeCoreTarget(path);
        const boostedAmount = bonusFor(coreType, amount);
        const isActive = nextCores[coreType]?.state === 'ACTIVE';
        if (coreType === 'PHAP_TU') {
          const res = applyExpWithAutoBreak(nextMagicka, boostedAmount, isActive);
          nextMagicka = res.updated;
          totalAutoLevels += res.autoLeveled;
        } else if (coreType === 'THE_TU') {
          const res = applyExpWithAutoBreak(nextCorporia, boostedAmount, isActive);
          nextCorporia = res.updated;
          totalAutoLevels += res.autoLeveled;
        } else {
          const res = applyExpWithAutoBreak(
            {
              majorIndex: nextCores[coreType].majorIndex,
              subLevel: nextCores[coreType].subLevel,
              stage: nextCores[coreType].stage || 'EARLY',
              currentExp: nextCores[coreType].currentExp || 0,
              maxExp: nextCores[coreType].maxExp || 1000
            },
            boostedAmount,
            isActive
          );
          nextCores[coreType] = { ...nextCores[coreType], ...res.updated };
          totalAutoLevels += res.autoLeveled;
        }
      }

      if (totalAutoLevels > 0) {
        sounds.playBreakthrough();
        showToast(
          msg(
            `Tự động tiểu đột phá +${totalAutoLevels} tầng trong Ngoại Vực!`,
            `Auto-advanced +${totalAutoLevels} sub-level(s) inside the Outer Realm!`,
            `Automatisch +${totalAutoLevels} Unterstufe(n) aufgestiegen!`
          )
        );
      }

      return syncCultivatorWithCores({
        ...synced,
        magicka: nextMagicka,
        corporia: nextCorporia,
        cores: { ...synced.cores, cores: nextCores },
        hasCirculatedQi: true,
        basePrimaryStats: (() => {
          const p = migrateLegacyBaseStatsToPrimary(prev);
          return {
            mentalPower: p.mentalPower + totalAutoLevels * 4,
            neuralReaction: p.neuralReaction + totalAutoLevels * 4,
            cellularIntensity: p.cellularIntensity + totalAutoLevels * 5,
            qiSea: p.qiSea + totalAutoLevels * 5,
            wisdom: p.wisdom + totalAutoLevels * 3,
            luck: p.luck + totalAutoLevels
          };
        })(),
        baseVitality: prev.baseVitality + totalAutoLevels * 65,
        baseQi: prev.baseQi + totalAutoLevels * 40,
        baseDharmaAtk: prev.baseDharmaAtk + totalAutoLevels * 10,
        basePhysAtk: prev.basePhysAtk + totalAutoLevels * 10,
        baseDharmaDef: prev.baseDharmaDef + totalAutoLevels * 6,
        basePhysDef: prev.basePhysDef + totalAutoLevels * 6
      });
    });
  };

  // Runtime Qi Energy Consumption & Restoration (Combat Techniques & Recovery)
  const handleConsumeQi = (amount: number) => {
    if (amount <= 0) return;
    setCultivator(prev => {
      if (!prev) return null;
      const stats = calculateCultivatorStats(prev);
      const cur = typeof prev.currentQi === 'number' ? prev.currentQi : stats.maxQi;
      return {
        ...prev,
        currentQi: Math.max(0, Math.round(cur - amount))
      };
    });
  };

  const handleRestoreCombatQi = (amount: number) => {
    if (amount <= 0) return;
    setCultivator(prev => {
      if (!prev) return null;
      const stats = calculateCultivatorStats(prev);
      const cur = typeof prev.currentQi === 'number' ? prev.currentQi : stats.maxQi;
      return {
        ...prev,
        currentQi: Math.min(stats.maxQi, Math.round(cur + amount))
      };
    });
  };

  // Outer Realm Stamina Consumption (5 per run, recovers +5 per real-time hour)
  const handleConsumeRunStamina = (): boolean => {
    const snapshot = cultivatorRef.current;
    if (!snapshot) return false;
    const now = Date.now();
    const res = consumeStaminaForRun(snapshot, now);
    if (!res.ok) {
      showToast(
        msg(
          `Không đủ Thể Lực! Cần ${STAMINA_COST_PER_RUN} (đang có ${res.stamina}/${res.max}). Hồi +${STAMINA_COST_PER_RUN} sau ${formatRecoveryCountdown(res.nextRecoveryMs)}.`,
          `Not enough Stamina! Need ${STAMINA_COST_PER_RUN} (${res.stamina}/${res.max}). +${STAMINA_COST_PER_RUN} in ${formatRecoveryCountdown(res.nextRecoveryMs)}.`,
          `Nicht genug Ausdauer! (${res.stamina}/${res.max}).`
        )
      );
      return false;
    }
    const nextState: CultivatorState = {
      ...snapshot,
      stamina: res.stamina,
      staminaUpdatedAt: res.staminaUpdatedAt
    };
    cultivatorRef.current = nextState;
    setCultivator(prev => {
      if (!prev) return null;
      return {
        ...prev,
        stamina: res.stamina,
        staminaUpdatedAt: res.staminaUpdatedAt
      };
    });
    return true;
  };

  // Risky Beast Meat Resolution inside Combat Recovery (may lower permanent realm if over-realm backlash hits)
  const handleResolveBeastMeat = (item: InventoryItem, outcome: MeatConsumptionOutcome) => {
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const nextInv = (prev.inventory || [])
        .map(i => (i.id === item.id ? { ...i, count: Math.max(0, i.count - 1) } : i))
        .filter(i => i.count > 0);

      const nextMagicka = { ...synced.magicka };
      const nextCorporia = { ...synced.corporia };
      const nextCores = { ...synced.cores.cores };
      const curCorp = synced.corporiaTraining || DEFAULT_CORPORIA_TRAINING;

      // Apply Corporia EXP & Tempering bonus
      nextCorporia.currentExp = nextCorporia.currentExp + outcome.expCorporia;

      let regressionMsg = '';
      if (outcome.realmDropped) {
        // Prefer regressing Corporia or highest progressed core above baseline (majorIndex 0, subLevel 1)
        const rawCandidates: { key: CoreType; major: number; sub: number }[] = [
          { key: 'THE_TU', major: nextCorporia.majorIndex, sub: nextCorporia.subLevel },
          { key: 'PHAP_TU', major: nextMagicka.majorIndex, sub: nextMagicka.subLevel },
          { key: 'KHI_TU', major: nextCores.KHI_TU.majorIndex, sub: nextCores.KHI_TU.subLevel },
          { key: 'HON_TU', major: nextCores.HON_TU.majorIndex, sub: nextCores.HON_TU.subLevel }
        ];
        const candidates = rawCandidates.filter(c => c.major > 0 || c.sub > 1);

        if (candidates.length > 0) {
          candidates.sort((a, b) => (b.major * 20 + b.sub) - (a.major * 20 + a.sub));
          const target = candidates[0];
          const stepDown = (majorIndex: number, subLevel: number) => {
            const newMajor = subLevel > 1 ? majorIndex : Math.max(0, majorIndex - 1);
            const newSub = subLevel > 1 ? subLevel - 1 : 10;
            const newMax = getMaxExpForSubLevel(newMajor, newSub);
            return {
              majorIndex: newMajor,
              subLevel: newSub,
              stage: getStageFromSubLevel(newSub),
              maxExp: newMax,
              currentExp: Math.round(newMax * 0.4)
            };
          };

          const dropped = stepDown(target.major, target.sub);
          if (target.key === 'THE_TU') {
            Object.assign(nextCorporia, dropped);
            regressionMsg = msg('Thể Tu bị tụt 1 tiểu cảnh giới!', 'Corporia Realm dropped 1 sub-level!', 'Körper-Stufe um 1 gesunken!');
          } else if (target.key === 'PHAP_TU') {
            Object.assign(nextMagicka, dropped);
            regressionMsg = msg('Pháp Tu bị tụt 1 tiểu cảnh giới!', 'Magicka Realm dropped 1 sub-level!', 'Magicka-Stufe um 1 gesunken!');
          } else {
            nextCores[target.key] = { ...nextCores[target.key], ...dropped };
            regressionMsg =
              target.key === 'KHI_TU'
                ? msg('Khí Tu bị tụt 1 tiểu cảnh giới!', 'Artifact Realm dropped 1 sub-level!', 'Artefakt-Stufe um 1 gesunken!')
                : msg('Hồn Tu bị tụt 1 tiểu cảnh giới!', 'Soul Realm dropped 1 sub-level!', 'Seelen-Stufe um 1 gesunken!');
          }
        }
      }

      if (regressionMsg) {
        showToast(regressionMsg);
      } else {
        showToast(
          msg(
            `Thôn phệ [${getLocalizedItemName(item, appLanguage)}] · +${outcome.expCorporia} Thể Tu!`,
            `Consumed [${getLocalizedItemName(item, appLanguage)}] · +${outcome.expCorporia} Body EXP!`,
            `+${outcome.expCorporia} Körper-EXP!`
          )
        );
      }

      return syncCultivatorWithCores({
        ...synced,
        inventory: nextInv,
        magicka: nextMagicka,
        corporia: nextCorporia,
        cores: { ...synced.cores, cores: nextCores },
        corporiaTraining: {
          ...curCorp,
          temperingPoints: curCorp.temperingPoints + 15
        },
        hasCirculatedQi: true
      });
    });
  };

  // Secret Realm Combat Event Hooks (Break & Rebuild, Sword Stele, Elite Spirit Capture)
  const handleCombatEvent = (ev: SecretRealmCombatEvent) => {
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const nextCorporia = { ...synced.corporia };
      const nextCores = { ...synced.cores.cores };
      const nextCorpTraining = {
        ...(synced.corporiaTraining || DEFAULT_CORPORIA_TRAINING),
        resistances: { ...(synced.corporiaTraining?.resistances || DEFAULT_CORPORIA_TRAINING.resistances) }
      };
      const nextSword = { ...(synced.swordState || DEFAULT_SWORD_STATE) };
      const nextSoul = {
        ...(synced.soulState || DEFAULT_SOUL_STATE),
        capturedSpirits: [...(synced.soulState?.capturedSpirits || [])]
      };

      if (ev.physicalHitDamage && ev.physicalHitDamage > 0) {
        const gainPts = Math.max(1, Math.round(ev.physicalHitDamage * 0.15));
        nextCorpTraining.temperingPoints += gainPts;
        nextCorporia.currentExp = nextCorporia.currentExp + gainPts * 4;
      }
      if (ev.wonBelow20Hp) {
        nextCorpTraining.nearDeathSurvivedCount += 1;
        nextCorpTraining.temperingPoints += 15;
        nextCorporia.currentExp = nextCorporia.currentExp + 240;
      }
      if (ev.swordSteleFound) {
        nextSword.stelesComprehended += 1;
        nextSword.swordIntent = Math.min(100, nextSword.swordIntent + 25);
        nextCores.KHI_TU = {
          ...nextCores.KHI_TU,
          currentExp: (nextCores.KHI_TU.currentExp || 0) + 180
        };
      }
      if (ev.swordExpGain) {
        nextCores.KHI_TU = {
          ...nextCores.KHI_TU,
          currentExp: (nextCores.KHI_TU.currentExp || 0) + ev.swordExpGain
        };
      }
      if (ev.soulExpGain) {
        nextCores.HON_TU = {
          ...nextCores.HON_TU,
          currentExp: (nextCores['HON_TU'].currentExp || 0) + ev.soulExpGain
        };
      }
      if (ev.capturedSpirit) {
        const maxCap = nextSoul.bannerTier * 3 + 2;
        if (!nextSoul.capturedSpirits.some(s => s.id === ev.capturedSpirit!.monsterId)) {
          if (nextSoul.capturedSpirits.length >= maxCap) {
            nextSoul.capturedSpirits.shift();
          }
          nextSoul.capturedSpirits.push({
            id: ev.capturedSpirit.monsterId,
            name: ev.capturedSpirit.name,
            vietnameseName: ev.capturedSpirit.vietnameseName,
            rarity: ev.capturedSpirit.isBoss ? 'EPIC' : 'RARE',
            atkBonus: ev.capturedSpirit.atkBonus,
            skillDesc: ev.capturedSpirit.isBoss
              ? 'Cổ Hồn Boss: Trợ chiến bùng nổ sát thương.'
              : 'Tinh Anh Hồn: Gia tăng sát thương công kích.'
          });
        }
      }

      return syncCultivatorWithCores({
        ...synced,
        corporia: nextCorporia,
        corporiaTraining: nextCorpTraining,
        swordState: nextSword,
        soulState: nextSoul,
        cores: { ...synced.cores, cores: nextCores },
        hasCirculatedQi: true
      });
    });
  };

  const handleAddSpiritStones = (amount: number) => {
    setCultivator(prev => prev ? { ...prev, spiritStones: prev.spiritStones + amount } : null);
  };

  const handleAddItem = (newItem: InventoryItem) => {
    if (!newItem || newItem.count <= 0) return;
    setCultivator(prev => {
      if (!prev) return null;
      const curInv = (Array.isArray(prev.inventory) ? prev.inventory : []).filter(i => i.count > 0);
      const existing = curInv.find(i => i.id === newItem.id);
      let updatedInventory: InventoryItem[];

      if (existing) {
        updatedInventory = curInv.map(i =>
          i.id === newItem.id ? { ...i, count: i.count + newItem.count } : i
        );
      } else {
        updatedInventory = [...curInv, newItem];
      }

      const nextMissions = (Array.isArray(prev.sectMissions) ? prev.sectMissions : DEFAULT_MISSIONS).map(m => {
        if (m.type === 'COLLECT' && !m.completed && newItem.category === 'HERB') {
          const nextProg = m.progress + newItem.count;
          return { ...m, progress: nextProg, completed: nextProg >= m.target };
        }
        return m;
      });

      return {
        ...prev,
        inventory: updatedInventory,
        sectMissions: nextMissions
      };
    });
  };

  const handleIncrementMonsterSlain = () => {
    setCultivator(prev => {
      if (!prev) return null;
      const nextCount = (prev.totalMonstersSlain || 0) + 1;
      const nextMissions = (Array.isArray(prev.sectMissions) ? prev.sectMissions : DEFAULT_MISSIONS).map(m => {
        if (m.type === 'SLAY' && !m.completed) {
          const nextProg = m.progress + 1;
          return { ...m, progress: nextProg, completed: nextProg >= m.target };
        }
        return m;
      });

      return {
        ...prev,
        totalMonstersSlain: nextCount,
        sectMissions: nextMissions
      };
    });
  };

  // Dongfu Herb Garden Actions (uses owned SEED items from inventory)
  const handlePlantSeed = (plotId: number, seedId: string) => {
    if (!cultivator) return;
    const ownedSeed = (cultivator.inventory || []).find(i => i.id === seedId && i.category === 'SEED' && i.count > 0);
    if (!ownedSeed) {
      showToast(
        msg(
          'Bạn không có hạt giống này trong túi đồ! Hãy ghé Phường Thị để mua thêm.',
          'You do not own this seed! Visit the Sect Market to obtain more.',
          'Kein entsprechender Samen im Inventar! Besuche den Sektenmarkt.'
        )
      );
      return;
    }

    const seedDef = getPavilionSeedById(seedId) || HERB_SEEDS.find(s => s.id === seedId);
    const growthSeconds = seedDef?.growthTimeSeconds || 30;

    setCultivator(prev => {
      if (!prev) return null;
      const plots = Array.isArray(prev.herbPlots) && prev.herbPlots.length > 0 ? prev.herbPlots : DEFAULT_HERB_PLOTS;
      const nextInv = (prev.inventory || [])
        .map(i => (i.id === seedId ? { ...i, count: i.count - 1 } : i))
        .filter(i => i.count > 0);

      return {
        ...prev,
        inventory: nextInv,
        herbPlots: plots.map(p =>
          p.id === plotId
            ? { ...p, seedId, plantedAt: Date.now(), duration: growthSeconds }
            : p
        )
      };
    });
    showToast(
      msg(
        `Đã gieo trồng [${getLocalizedItemName(ownedSeed, appLanguage)}] vào ô đất #${plotId}.`,
        `Planted [${getLocalizedItemName(ownedSeed, appLanguage)}] in Plot #${plotId}.`,
        `[${getLocalizedItemName(ownedSeed, appLanguage)}] auf Feld #${plotId} gepflanzt.`
      )
    );
  };

  const handleHarvestPlot = (plotId: number) => {
    if (!cultivator) return;
    const plots = Array.isArray(cultivator.herbPlots) ? cultivator.herbPlots : [];
    const plot = plots.find(p => p.id === plotId);
    if (!plot || !plot.seedId || !plot.plantedAt) return;

    const seedDef = getPavilionSeedById(plot.seedId) || HERB_SEEDS.find(s => s.id === plot.seedId);
    const yieldInfo = seedDef?.harvestYield || {
      herbId: 'herb_spirit_grass',
      count: 2,
      name: 'Spirit Grass',
      vietnameseName: 'Linh Thảo'
    };

    sounds.playHarvest();
    handleAddItem({
      id: yieldInfo.herbId,
      name: yieldInfo.name,
      vietnameseName: yieldInfo.vietnameseName,
      category: 'HERB',
      quality: plot.seedId === 'seed_fire_ginseng' ? 'RARE' : plot.seedId === 'seed_jade_lotus' ? 'UNCOMMON' : 'COMMON',
      count: yieldInfo.count,
      description: 'Thu hoạch từ dược viên động phủ.',
      englishDescription: 'Freshly harvested from your Cave Abode Herb Garden.',
      germanDescription: 'Frisch aus dem Kräutergarten geerntet.'
    });

    setCultivator(prev => prev ? ({
      ...prev,
      herbPlots: (Array.isArray(prev.herbPlots) ? prev.herbPlots : DEFAULT_HERB_PLOTS).map(p =>
        p.id === plotId ? { ...p, seedId: null, plantedAt: null, duration: 0 } : p
      )
    }) : null);
    showToast(
      msg(
        `Thu hoạch thành công +${yieldInfo.count} ${yieldInfo.vietnameseName}!`,
        `Harvested +${yieldInfo.count} ${yieldInfo.name}!`,
        `+${yieldInfo.count} ${yieldInfo.name} geerntet!`
      )
    );
  };

  const handleSpeedUpPlot = (plotId: number) => {
    sounds.playMeditationGong();
    setCultivator(prev => prev ? ({
      ...prev,
      herbPlots: (Array.isArray(prev.herbPlots) ? prev.herbPlots : DEFAULT_HERB_PLOTS).map(p =>
        p.id === plotId && p.plantedAt
          ? { ...p, plantedAt: p.plantedAt - 10000 }
          : p
      )
    }) : null);
  };

  // Dongfu Spirit Gathering Array Upgrade
  const handleUpgradeSpiritArray = () => {
    if (!cultivator) return;
    const cost = Math.floor(150 * Math.pow(1.6, cultivator.spiritArrayLevel));
    if (cultivator.spiritStones < cost) return;

    sounds.playBreakthrough();
    setCultivator(prev => prev ? ({
      ...prev,
      spiritStones: prev.spiritStones - cost,
      spiritArrayLevel: prev.spiritArrayLevel + 1
    }) : null);
    showToast(
      msg(
        `Tụ Linh Trận thăng cấp lên Bậc ${cultivator.spiritArrayLevel + 1}!`,
        `Spirit Gathering Array upgraded to Tier ${cultivator.spiritArrayLevel + 1}!`,
        `Geistsammel-Array auf Stufe ${cultivator.spiritArrayLevel + 1} verbessert!`
      )
    );
  };

  // Alchemy Crafting (prunes x0 herbs automatically, boosted by Forge & Alchemy Mastery)
  const handleCraftPill = (recipe: AlchemyRecipe, qualityBonus: number): boolean => {
    const alchemyStatBonus = cultivator ? (calculateCultivatorStats(cultivator).forgeAlchemyBonusPercent || 0) / 200 : 0;
    const success = Math.random() < Math.min(0.98, recipe.baseSuccessRate + qualityBonus + alchemyStatBonus);

    setCultivator(prev => {
      if (!prev) return null;
      let nextInv = (prev.inventory || []).map(i => ({ ...i }));
      recipe.requiredHerbs.forEach(req => {
        const item = nextInv.find(i => i.id === req.herbId);
        if (item) {
          item.count = Math.max(0, item.count - req.count);
        }
      });

      if (success) {
        const existingPill = nextInv.find(i => i.id === recipe.targetPillId);
        if (existingPill) {
          existingPill.count += 1;
        } else {
          nextInv.push({
            id: recipe.targetPillId,
            name: recipe.name,
            vietnameseName: recipe.vietnameseName,
            germanName: recipe.germanName,
            category: 'PILL',
            quality: recipe.difficulty > 1 ? 'RARE' : 'COMMON',
            count: 1,
            description: recipe.description,
            englishDescription: recipe.englishDescription,
            germanDescription: recipe.germanDescription,
            effect:
              recipe.targetPillId === 'pill_foundation'
                ? { expMagicka: 450, expCorporia: 250 }
                : { expMagicka: 150, expCorporia: 60 }
          });
        }
      }

      nextInv = nextInv.filter(i => i.count > 0);

      return {
        ...prev,
        inventory: nextInv,
        totalPillsCrafted: prev.totalPillsCrafted + (success ? 1 : 0)
      };
    });

    return success;
  };

  // Equip Item (deducts 1 from bag, returns displaced item to bag, removes x0)
  const handleEquipItem = (item: InventoryItem) => {
    if (!item.equipSlot || item.count <= 0) return;
    sounds.playSwordSlash();

    setCultivator(prev => {
      if (!prev) return null;
      const slot = item.equipSlot!.toLowerCase() as keyof typeof prev.equipment;
      const previousEquipped = prev.equipment[slot];

      let nextInv = (prev.inventory || [])
        .map(i => (i.id === item.id ? { ...i, count: i.count - 1 } : i))
        .filter(i => i.count > 0);

      if (previousEquipped) {
        const existing = nextInv.find(i => i.id === previousEquipped.id);
        if (existing) {
          nextInv = nextInv.map(i => (i.id === previousEquipped.id ? { ...i, count: i.count + 1 } : i));
        } else {
          nextInv.push({ ...previousEquipped, count: 1 });
        }
      }

      return {
        ...prev,
        inventory: nextInv,
        equipment: {
          ...prev.equipment,
          [slot]: { ...item, count: 1 }
        }
      };
    });
    showToast(
      msg(
        `Đã trang bị [${getLocalizedItemName(item, appLanguage)}]!`,
        `Equipped [${getLocalizedItemName(item, appLanguage)}]!`,
        `[${getLocalizedItemName(item, appLanguage)}] ausgerüstet!`
      )
    );
  };

  // Learn Pill Recipe from inventory scroll (prunes x0)
  const handleLearnRecipe = (item: InventoryItem) => {
    if (item.category !== 'RECIPE' || !item.recipeId) return;
    sounds.playBreakthrough();

    setCultivator(prev => {
      if (!prev) return null;
      const currentRecipes = Array.isArray(prev.unlockedRecipes) ? prev.unlockedRecipes : [];
      if (currentRecipes.includes(item.recipeId!)) {
        showToast(
          msg(
            'Đạo hữu đã lĩnh ngộ đan phương này rồi!',
            'You have already learned this pill recipe.',
            'Du kennst dieses Rezept bereits.'
          )
        );
        return prev;
      }

      const nextInv = (prev.inventory || [])
        .map(i => (i.id === item.id ? { ...i, count: i.count - 1 } : i))
        .filter(i => i.count > 0);

      showToast(
        msg(
          `Lĩnh ngộ thành công [${getLocalizedItemName(item, appLanguage)}]! Có thể luyện đan tại Đan Lô.`,
          `Learned [${getLocalizedItemName(item, appLanguage)}]! Now available in Alchemy.`,
          `[${getLocalizedItemName(item, appLanguage)}] erlernt! Jetzt in der Alchemie verfügbar.`
        )
      );

      return {
        ...prev,
        unlockedRecipes: [...currentRecipes, item.recipeId!],
        inventory: nextInv
      };
    });
  };

  // Learn Technique Manual from inventory (enforces per-core realm capacity; optional replaceTechId deletes old permanently with no refund)
  const handleLearnTechnique = (item: InventoryItem, replaceTechId?: string) => {
    if (item.category !== 'TECHNIQUE' || !item.techniqueTemplate) return;

    setCultivator(prev => {
      if (!prev) return null;
      const curTechs = Array.isArray(prev.techniques) ? prev.techniques : [];
      const newTech = normalizeTechnique({ ...item.techniqueTemplate! });
      if (curTechs.some(t => t.id === newTech.id)) {
        showToast(
          msg(
            'Đạo hữu đã lĩnh ngộ công pháp này rồi!',
            'You have already learned this technique.',
            'Du kennst diese Technik bereits.'
          )
        );
        return prev;
      }

      const targetCore = newTech.coreType || 'PHAP_TU';
      const slotInfo = getCoreTechniqueSlotsStatus(prev.cores?.cores, curTechs, targetCore);
      if (!slotInfo.isActive) {
        sounds.playError();
        showToast(
          msg(
            `Cần thức tỉnh lõi [${getCoreLabel(targetCore, 'vi')}] trước khi lĩnh ngộ công pháp thuộc hệ này.`,
            `Awaken [${getCoreLabel(targetCore, 'en')}] core before learning manuals for it.`,
            `Erwecke zuerst den Kern [${getCoreLabel(targetCore, 'de')}].`
          )
        );
        return prev;
      }

      if (slotInfo.isFull && !replaceTechId) {
        sounds.playError();
        showToast(
          msg(
            `Lõi [${getCoreLabel(targetCore, 'vi')}] đã đầy (${slotInfo.used}/${slotInfo.capacity}). Hãy chọn 1 công pháp cũ để phế bỏ trước.`,
            `[${getCoreLabel(targetCore, 'en')}] slots full (${slotInfo.used}/${slotInfo.capacity}). Choose an old technique to discard.`,
            `Plätze für [${getCoreLabel(targetCore, 'de')}] voll (${slotInfo.used}/${slotInfo.capacity}).`
          )
        );
        return prev;
      }

      let baseTechs = curTechs;
      let replacedLabel = '';
      if (replaceTechId) {
        const targetOld = curTechs.find(t => t.id === replaceTechId);
        if (!targetOld) return prev;
        replacedLabel = appLanguage === 'en' ? targetOld.name : appLanguage === 'de' ? targetOld.germanName || targetOld.name : targetOld.vietnameseName;
        baseTechs = curTechs.filter(t => t.id !== replaceTechId);
        setTechniqueQuizCooldowns(prevCd => {
          if (!(replaceTechId in prevCd)) return prevCd;
          const next = { ...prevCd };
          delete next[replaceTechId];
          return next;
        });
      }

      const nextInv = (prev.inventory || [])
        .map(i => (i.id === item.id ? { ...i, count: i.count - 1 } : i))
        .filter(i => i.count > 0);

      sounds.playBreakthrough();
      showToast(
        replaceTechId
          ? msg(
              `Đã phế bỏ [${replacedLabel}] và lĩnh ngộ [${getLocalizedItemName(item, appLanguage)}]!`,
              `Abandoned [${replacedLabel}] and learned [${getLocalizedItemName(item, appLanguage)}]!`,
              `[${replacedLabel}] verworfen und [${getLocalizedItemName(item, appLanguage)}] erlernt!`
            )
          : msg(
              `Lĩnh ngộ thành công [${getLocalizedItemName(item, appLanguage)}]!`,
              `Learned [${getLocalizedItemName(item, appLanguage)}]!`,
              `[${getLocalizedItemName(item, appLanguage)}] erlernt!`
            )
      );

      return {
        ...prev,
        techniques: [...baseTechs, newTech],
        inventory: nextInv
      };
    });
  };

  // Permanently forget a learned technique (no refund)
  const handleForgetTechnique = (techId: string) => {
    setCultivator(prev => {
      if (!prev) return null;
      const curTechs = Array.isArray(prev.techniques) ? prev.techniques : [];
      const target = curTechs.find(t => t.id === techId);
      if (!target) return prev;
      const techName =
        appLanguage === 'en' ? target.name : appLanguage === 'de' ? target.germanName || target.name : target.vietnameseName;
      setTechniqueQuizCooldowns(prevCd => {
        if (!(techId in prevCd)) return prevCd;
        const next = { ...prevCd };
        delete next[techId];
        return next;
      });
      sounds.playClick();
      showToast(
        msg(
          `Đã phế bỏ vĩnh viễn [${techName}] (không hoàn lại).`,
          `Permanently abandoned [${techName}] (no refund).`,
          `[${techName}] dauerhaft entfernt (keine Rückerstattung).`
        )
      );
      return {
        ...prev,
        techniques: curTechs.filter(t => t.id !== techId)
      };
    });
  };

  // Bond Spirit Beast from inventory token (prunes x0)
  const handleBondBeast = (item: InventoryItem) => {
    if (item.category !== 'BEAST_TOKEN' || !item.beastTemplate) return;
    sounds.playBreakthrough();

    setCultivator(prev => {
      if (!prev) return null;
      const nextInv = (prev.inventory || [])
        .map(i => (i.id === item.id ? { ...i, count: i.count - 1 } : i))
        .filter(i => i.count > 0);

      const template = item.beastTemplate!;
      const nextBeast = prev.spiritBeast
        ? {
            ...prev.spiritBeast,
            level: Math.min(prev.spiritBeast.maxLevel, prev.spiritBeast.level + 1),
            affinity: Math.min(100, prev.spiritBeast.affinity + 15),
            bonusQiRate: prev.spiritBeast.bonusQiRate + 0.4
          }
        : { ...template };

      showToast(
        msg(
          `Khế ước thành công cùng [${template.vietnameseName}]!`,
          `Bonded with Spirit Beast [${template.name}]!`,
          `Pakt mit Geisterbestie [${template.germanName || template.name}] geschlossen!`
        )
      );

      return {
        ...prev,
        spiritBeast: nextBeast,
        inventory: nextInv
      };
    });
  };

  // Consume Pill (prunes x0, supports 5-tier Aptitude Pills capped at +5 / 500%, locks destiny once Qi gained)
  const handleUsePill = (item: InventoryItem) => {
    if (item.count <= 0) return;

    const aptPercent = getAptitudePillPercentFromItem(item);
    if (aptPercent > 0) {
      const curInfo = getAptitudePillBonusInfo(cultivator?.aptitudePillProgressPercent);
      if (curInfo.isMaxed) {
        sounds.playError();
        showToast(
          msg(
            `Đã đạt trần +${APTITUDE_PILL_MAX_BONUS} điểm Tư Chất (500%)! Đan dược vẫn được giữ trong túi.`,
            `Reached max +${APTITUDE_PILL_MAX_BONUS} bonus Aptitude (500%)! Pill remains in inventory.`,
            `Maximale +${APTITUDE_PILL_MAX_BONUS} Begabung (500%) erreicht! Pille bleibt im Inventar.`
          )
        );
        return;
      }

      const nextProgress = Math.min(APTITUDE_PILL_MAX_PROGRESS, curInfo.progressPercent + aptPercent);
      const nextInfo = getAptitudePillBonusInfo(nextProgress);
      const crossedPoint = nextInfo.bonusPoints > curInfo.bonusPoints;
      if (crossedPoint) sounds.playBreakthrough();
      else sounds.playPillCraft();

      setCultivator(prev => {
        if (!prev) return null;
        const innerCur = getAptitudePillBonusInfo(prev.aptitudePillProgressPercent);
        if (innerCur.isMaxed) return prev;
        const nextInv = (Array.isArray(prev.inventory) ? prev.inventory : [])
          .map(i => (i.id === item.id ? { ...i, count: Math.max(0, i.count - 1) } : i))
          .filter(i => i.count > 0);
        const appliedProgress = Math.min(APTITUDE_PILL_MAX_PROGRESS, innerCur.progressPercent + aptPercent);
        return {
          ...prev,
          aptitudePillProgressPercent: appliedProgress,
          inventory: nextInv
        };
      });

      const pName = getLocalizedItemName(item, appLanguage);
      if (crossedPoint) {
        showToast(
          msg(
            `Dùng [${pName}] (+${aptPercent}%)! Tư Chất tăng +1 (Hiện tại: +${nextInfo.bonusPoints}/${APTITUDE_PILL_MAX_BONUS} · ${nextInfo.progressPercent}%).`,
            `Consumed [${pName}] (+${aptPercent}%)! Aptitude +1 (Now: +${nextInfo.bonusPoints}/${APTITUDE_PILL_MAX_BONUS} · ${nextInfo.progressPercent}%).`,
            `[${pName}] (+${aptPercent}%) verwendet! Begabung +1 (+${nextInfo.bonusPoints}/${APTITUDE_PILL_MAX_BONUS} · ${nextInfo.progressPercent}%).`
          )
        );
      } else {
        showToast(
          msg(
            `Dùng [${pName}] (+${aptPercent}% tiến độ Tư Chất · ${nextInfo.remainderPercent}/100% · +${nextInfo.bonusPoints}/${APTITUDE_PILL_MAX_BONUS}).`,
            `Consumed [${pName}] (+${aptPercent}% Aptitude progress · ${nextInfo.remainderPercent}/100% · +${nextInfo.bonusPoints}/${APTITUDE_PILL_MAX_BONUS}).`,
            `[${pName}] (+${aptPercent}% Begabungs-Fortschritt · ${nextInfo.remainderPercent}/100%).`
          )
        );
      }
      return;
    }

    sounds.playPillCraft();
    setCultivator(prev => {
      if (!prev) return null;
      const nextInv = (Array.isArray(prev.inventory) ? prev.inventory : [])
        .map(i => (i.id === item.id ? { ...i, count: Math.max(0, i.count - 1) } : i))
        .filter(i => i.count > 0);

      const synced = syncCultivatorWithCores(prev);
      const nextMagicka = { ...synced.magicka };
      const nextCorporia = { ...synced.corporia };
      const nextCores = { ...synced.cores.cores };

      if (
        item.effect?.expMagicka ||
        item.effect?.expCorporia ||
        item.effect?.expSword ||
        item.effect?.expSoul
      ) {
        if (item.effect.expMagicka && nextMagicka.majorIndex >= 0) {
          nextMagicka.currentExp = nextMagicka.currentExp + item.effect.expMagicka;
        }
        if (item.effect.expCorporia && nextCorporia.majorIndex >= 0) {
          nextCorporia.currentExp = nextCorporia.currentExp + item.effect.expCorporia;
        }
        if (item.effect.expSword && nextCores.KHI_TU.majorIndex >= 0) {
          nextCores.KHI_TU = {
            ...nextCores.KHI_TU,
            currentExp: (nextCores.KHI_TU.currentExp || 0) + item.effect.expSword
          };
        }
        if (item.effect.expSoul && nextCores.HON_TU.majorIndex >= 0) {
          const soulAff = evaluateDestinySoulAffinity(synced.destiny);
          const effectiveSoulExp = Math.max(1, Math.round(item.effect.expSoul * soulAff.soulExpMultiplier));
          nextCores.HON_TU = {
            ...nextCores.HON_TU,
            currentExp: (nextCores.HON_TU.currentExp || 0) + effectiveSoulExp
          };
        }
        showToast(
          msg(
            `Đã dùng [${getLocalizedItemName(item, appLanguage)}]! Tăng tu vi đan điền.`,
            `Consumed [${getLocalizedItemName(item, appLanguage)}]! Cultivation EXP increased.`,
            `[${getLocalizedItemName(item, appLanguage)}] verwendet! Kultivierungs-EXP erhöht.`
          )
        );
      } else if (item.id === 'pill_qi_condensing' || item.id === 'pill_qi_gathering') {
        if (nextMagicka.majorIndex >= 0) {
          nextMagicka.currentExp = nextMagicka.currentExp + 250;
        }
        showToast(
          msg(
            `Uống ${getLocalizedItemName(item, appLanguage)}! +250 Tu Vi Pháp Tu.`,
            `Consumed ${getLocalizedItemName(item, appLanguage)}! +250 Magicka EXP.`,
            `${getLocalizedItemName(item, appLanguage)} verwendet! +250 Magicka-EXP.`
          )
        );
      } else if (item.id === 'pill_foundation') {
        if (nextMagicka.majorIndex >= 0) {
          nextMagicka.currentExp = nextMagicka.currentExp + 450;
        }
        if (nextCorporia.majorIndex >= 0) {
          nextCorporia.currentExp = nextCorporia.currentExp + 250;
        }
        showToast(
          msg(
            `Uống Trúc Cơ Đan! +450 Tu Vi Pháp Tu & +250 Thể Tu.`,
            `Consumed Foundation Pill! +450 Magicka EXP & +250 Corporia EXP.`,
            `Grundlagenpille verwendet! +450 Magicka-EXP & +250 Körper-EXP.`
          )
        );
      } else if (item.id === 'pill_bone_tempering') {
        if (nextCorporia.majorIndex >= 0) {
          nextCorporia.currentExp = nextCorporia.currentExp + 300;
        }
        showToast(
          msg(
            'Uống Thối Cốt Đan! +300 Tu Vi Thể Tu.',
            'Consumed Bone Tempering Pill! +300 Corporia EXP.',
            'Knochenhärtungspille verwendet! +300 Körper-EXP.'
          )
        );
      }

      return syncCultivatorWithCores({
        ...synced,
        magicka: nextMagicka,
        corporia: nextCorporia,
        cores: {
          ...synced.cores,
          cores: nextCores
        },
        inventory: nextInv,
        hasCirculatedQi: true
      });
    });
  };

  // Feed Spirit Beast
  const handleFeedBeast = () => {
    if (!cultivator || !cultivator.spiritBeast || cultivator.spiritStones < 100) return;
    sounds.playHarvest();

    const nextLvl = Math.min(cultivator.spiritBeast.maxLevel, cultivator.spiritBeast.level + 1);
    setCultivator(prev => prev && prev.spiritBeast ? ({
      ...prev,
      spiritStones: prev.spiritStones - 100,
      spiritBeast: {
        ...prev.spiritBeast,
        level: Math.min(prev.spiritBeast.maxLevel, prev.spiritBeast.level + 1),
        bonusQiRate: prev.spiritBeast.bonusQiRate + 0.5,
        bonusAtk: prev.spiritBeast.bonusAtk + 5,
        affinity: Math.min(100, prev.spiritBeast.affinity + 2)
      }
    }) : prev);
    showToast(
      msg(
        `Linh thú đã thăng lên Cấp ${nextLvl}!`,
        `Spirit Beast advanced to Level ${nextLvl}!`,
        `Geisterbestie auf Stufe ${nextLvl} aufgestiegen!`
      )
    );
  };

  // Upgrade Technique: advance 5-stage Mastery first, then raise layer once Transcendent
  const handleUpgradeTechnique = (techId: string) => {
    setCultivator(prev => {
      if (!prev) return null;
      const curTechs = Array.isArray(prev.techniques) ? prev.techniques : [];
      const rawTech = curTechs.find(te => te.id === techId);
      if (!rawTech) return prev;
      const tech = normalizeTechnique(rawTech);
      const stage = tech.masteryStage || 'BEGINNER';
      const nextStage = getNextMasteryStage(stage);
      const techName = appLanguage === 'vi' ? tech.vietnameseName : tech.name;

      if (nextStage) {
        const cost = MASTERY_META[stage].daoCost;
        if (prev.daoPoints < cost) return prev;
        const nextMeta = MASTERY_META[nextStage];
        const nextTechs = curTechs.map(te =>
          te.id === techId
            ? {
                ...tech,
                masteryStage: nextStage,
                masteryXp: 0,
                masteryMaxXp: nextMeta.maxXp
              }
            : te
        );
        sounds.playBreakthrough();
        showToast(
          msg(
            `[${techName}] đột phá tinh thông: ${nextMeta.vi}!`,
            `[${techName}] mastery advanced to ${nextMeta.en}!`,
            `[${techName}] erreichte ${nextMeta.de}!`
          )
        );
        return {
          ...prev,
          daoPoints: prev.daoPoints - cost,
          techniques: nextTechs
        };
      }

      // Layer advancement now goes through TechniqueLayerQuizModal -> handleResolveTechniqueLayerQuiz
      return prev;
    });
  };

  // Resolve comprehension quiz result when advancing a technique to the next layer
  const handleResolveTechniqueLayerQuiz = (techId: string, isCorrect: boolean) => {
    setCultivator(prev => {
      if (!prev) return null;
      const curTechs = Array.isArray(prev.techniques) ? prev.techniques : [];
      const rawTech = curTechs.find(te => te.id === techId);
      if (!rawTech) return prev;
      const tech = normalizeTechnique(rawTech);
      if (tech.currentLayer >= tech.maxLayer) return prev;

      const techName =
        appLanguage === 'en' ? tech.name : appLanguage === 'de' ? tech.germanName || tech.name : tech.vietnameseName;
      const cost = getTechniqueLayerQuizCost(tech);

      if (isCorrect) {
        if (prev.daoPoints < cost) return prev;
        const nextLayer = tech.currentLayer + 1;
        const nextTechs = curTechs.map(te =>
          te.id === techId
            ? {
                ...tech,
                currentLayer: nextLayer,
                masteryStage: 'BEGINNER' as const,
                masteryXp: 0,
                masteryMaxXp: MASTERY_META.BEGINNER.maxXp
              }
            : te
        );
        setTechniqueQuizCooldowns(prevCd => {
          if (!(techId in prevCd)) return prevCd;
          const next = { ...prevCd };
          delete next[techId];
          return next;
        });
        sounds.playBreakthrough();
        showToast(
          msg(
            `Tham ngộ thành công [${techName}] Tầng ${nextLayer}! Bắt đầu lĩnh ngộ từ Nhập Môn.`,
            `Comprehended [${techName}] Layer ${nextLayer}! Mastery starts fresh at Beginner.`,
            `[${techName}] Ebene ${nextLayer} gemeistert! Meisterschaft startet neu.`
          )
        );
        return {
          ...prev,
          daoPoints: Math.max(0, prev.daoPoints - cost),
          techniques: nextTechs
        };
      }

      const penalty = Math.min(prev.daoPoints, getTechniqueLayerQuizPenalty(tech));
      setTechniqueQuizCooldowns(prevCd => ({
        ...prevCd,
        [techId]: Date.now() + TECHNIQUE_QUIZ_COOLDOWN_MS
      }));
      sounds.playError();
      showToast(
        msg(
          `Tham ngộ [${techName}] thất bại: mất ${penalty} Đạo Điểm (25%) và chờ 10 giây.`,
          `Trial failed for [${techName}]: lost ${penalty} Dao Points (25%) and 10s cooldown.`,
          `Prüfung fehlgeschlagen: ${penalty} Dao-Punkte (25%) verloren, 10s Pause.`
        )
      );
      return {
        ...prev,
        daoPoints: Math.max(0, prev.daoPoints - penalty)
      };
    });
  };

  // Casting a technique in Outer Realm combat grants Mastery XP and auto-promotes stage
  const handleTechniqueUsed = (techId: string) => {
    setCultivator(prev => {
      if (!prev) return null;
      const curTechs = Array.isArray(prev.techniques) ? prev.techniques : [];
      const rawTech = curTechs.find(te => te.id === techId);
      if (!rawTech) return prev;
      const tech = normalizeTechnique(rawTech);
      const stage = tech.masteryStage || 'BEGINNER';
      if (stage === 'TRANSCENDENT') return prev;

      const curXp = (tech.masteryXp ?? 0) + 5;
      const maxXp = Math.max(1, tech.masteryMaxXp ?? MASTERY_META[stage].maxXp);
      const nextStage = getNextMasteryStage(stage);

      if (curXp >= maxXp && nextStage) {
        const nextMeta = MASTERY_META[nextStage];
        const techName = appLanguage === 'vi' ? tech.vietnameseName : tech.name;
        showToast(
          msg(
            `Thực chiến ngộ đạo! [${techName}] thăng lên ${nextMeta.vi}!`,
            `Combat epiphany! [${techName}] reached ${nextMeta.en}!`,
            `Kampfeinsicht! [${techName}] erreichte ${nextMeta.de}!`
          )
        );
        return {
          ...prev,
          techniques: curTechs.map(te =>
            te.id === techId
              ? {
                  ...tech,
                  masteryStage: nextStage,
                  masteryXp: 0,
                  masteryMaxXp: nextMeta.maxXp
                }
              : te
          )
        };
      }

      return {
        ...prev,
        techniques: curTechs.map(te =>
          te.id === techId ? { ...tech, masteryXp: curXp } : te
        )
      };
    });
  };

  // Change Special Physique
  const handleChangePhysique = (physiqueId: string) => {
    const def = PHYSIQUE_REGISTRY[physiqueId];
    if (!def) return;

    setCultivator(prev => prev ? syncCultivatorWithCores({
      ...prev,
      unlockedPhysiqueIds: Array.from(new Set([...(prev.unlockedPhysiqueIds || []), def.id])),
      specialPhysique: {
        id: def.id,
        name: def.vietnameseName,
        englishName: def.englishName,
        germanName: def.germanName,
        rarity: def.rarity === 'IMMORTAL' ? 'IMMORTAL' : def.rarity === 'EMPEROR' || def.rarity === 'SACRED' ? 'HEAVEN' : 'EARTH',
        description: def.description,
        modifiers: {
          vitalityBonusPercent: 20,
          qiRateBonus: 3.0,
          dharmaAtkBonusPercent: 20,
          physAtkBonusPercent: 20,
          defenseBonusPercent: 15,
          critRateBonus: 0.05
        }
      },
      physiqueState: {
        ...prev.physiqueState,
        primaryId: def.id,
        awakeningStage: 1,
        awakeningProgress: 0,
        conditionState: 'STABLE'
      }
    }) : null);
    const pName = appLanguage === 'en' ? def.englishName : appLanguage === 'de' ? def.germanName : def.vietnameseName;
    showToast(msg(`Đã thức tỉnh thể chất: ${pName}!`, `Awakened Physique: ${pName}!`, `Konstitution erwacht: ${pName}!`));
  };

  // Cultivation Journey Encounter Outcome Handler
  const handleApplyJourneyResult = (
    result: JourneyResolutionResult,
    mapId: string,
    isFinalStep: boolean
  ) => {
    if (result.expGain > 0) {
      handleRewardExp(result.expGain, result.coreTarget);
    }
    if (result.lootItem) {
      handleAddItem(result.lootItem);
    }
    setCultivator(prev => {
      if (!prev) return null;
      const baseDestiny = prev.destiny || getDefaultDestiny();
      const curProv = baseDestiny.providence || {
        luck: 50,
        fortune: 50,
        karma: 0,
        heavenlyAttention: 30,
        opportunityAffinity: 1.0,
        calamityAffinity: 1.0
      };
      const curJourney = prev.journeyState || {
        totalJourneysCompleted: 0,
        totalEventsEncountered: 0,
        discoveredNodeIds: [],
        completedOpportunityIds: []
      };
      const existingCompletedOpps = curJourney.completedOpportunityIds || [];
      const nextCompletedOpps =
        result.completedOpportunityId &&
        !existingCompletedOpps.includes(result.completedOpportunityId)
          ? [...existingCompletedOpps, result.completedOpportunityId]
          : existingCompletedOpps;

      const nextUnlockedPhys =
        result.unlockedPhysiqueId && !(prev.unlockedPhysiqueIds || []).includes(result.unlockedPhysiqueId)
          ? [...(prev.unlockedPhysiqueIds || []), result.unlockedPhysiqueId]
          : prev.unlockedPhysiqueIds || [];

      const nextLuck = Math.max(10, Math.min(200, (curProv.luck ?? 50) + result.luckDelta));
      const nextKarma = Math.max(-200, Math.min(200, (curProv.karma ?? 0) + result.karmaDelta));
      const nextHeaven = Math.max(0, Math.min(200, (curProv.heavenlyAttention ?? 30) + result.heavenAttentionDelta));
      const nextOppAff = Number(
        Math.max(0.5, Math.min(3.0, (curProv.opportunityAffinity ?? 1.0) + result.opportunityDelta)).toFixed(2)
      );

      const nextInventory =
        result.aptitudePillPercent && !result.lootItem
          ? addInventoryItemStack(prev.inventory || [], createAptitudePillItem(result.aptitudePillPercent, 1))
          : prev.inventory;

      return {
        ...prev,
        spiritStones: Math.max(0, (prev.spiritStones || 0) + result.stonesDelta),
        daoPoints: Math.max(0, (prev.daoPoints || 0) + result.daoPointsDelta),
        availableDestinyRolls: isDestinyLocked
          ? prev.availableDestinyRolls || 0
          : (prev.availableDestinyRolls || 0) + result.destinyRollsAdded,
        inventory: nextInventory,
        unlockedPhysiqueIds: nextUnlockedPhys,
        destiny: {
          ...baseDestiny,
          providence: {
            ...curProv,
            luck: nextLuck,
            fortune: nextLuck,
            karma: nextKarma,
            heavenlyAttention: nextHeaven,
            opportunityAffinity: nextOppAff
          }
        },
        journeyState: {
          ...curJourney,
          totalEventsEncountered: curJourney.totalEventsEncountered + 1,
          totalJourneysCompleted: curJourney.totalJourneysCompleted + (isFinalStep ? 1 : 0),
          discoveredNodeIds: curJourney.discoveredNodeIds.includes(mapId)
            ? curJourney.discoveredNodeIds
            : [...curJourney.discoveredNodeIds, mapId],
          completedOpportunityIds: nextCompletedOpps,
          lastMapId: mapId,
          lastJourneyAt: Date.now()
        }
      };
    });

    if (result.aptitudePillPercent || result.unlockedPhysiqueId || (!isDestinyLocked && result.destinyRollsAdded > 0)) {
      sounds.playBreakthrough();
      const extraParts: string[] = [];
      if (result.aptitudePillPercent) {
        const pDef = getAptitudePillDef(result.aptitudePillPercent);
        const pName = appLanguage === 'en' ? pDef.nameEn : appLanguage === 'de' ? pDef.nameDe : pDef.nameVi;
        extraParts.push(`+[${pName}] (+${result.aptitudePillPercent}% ${msg('Tư Chất', 'Aptitude', 'Begabung')})`);
      } else if (!isDestinyLocked && result.destinyRollsAdded > 0) {
        extraParts.push(`+${result.destinyRollsAdded} ${msg('Lượt Thiên Mệnh', 'Destiny Roll(s)', 'Schicksalswurf')}`);
      }
      if (result.unlockedPhysiqueName) {
        extraParts.push(
          msg(
            `Mở khóa Thể Chất [${result.unlockedPhysiqueName.vi}]`,
            `Unlocked Physique [${result.unlockedPhysiqueName.en}]`,
            `Körper freigeschaltet [${result.unlockedPhysiqueName.en}]`
          )
        );
      }
      showToast(extraParts.join(' · '));
    }
  };

  // Synced Outer Realm Lucky & Starting Opportunity Anomaly Handler
  const handleOuterRealmLuckyAnomaly = (anomaly: OuterRealmLuckyAnomalyResult) => {
    setCultivator(prev => {
      if (!prev) return null;
      const baseDestiny = prev.destiny || getDefaultDestiny();
      const curProv = baseDestiny.providence || {
        luck: 50,
        fortune: 50,
        karma: 0,
        heavenlyAttention: 30,
        opportunityAffinity: 1.0,
        calamityAffinity: 1.0
      };
      const curJourney = prev.journeyState || {
        totalJourneysCompleted: 0,
        totalEventsEncountered: 0,
        discoveredNodeIds: [],
        completedOpportunityIds: []
      };
      const existingCompletedOpps = curJourney.completedOpportunityIds || [];
      const nextCompletedOpps =
        anomaly.completedOpportunityId &&
        !existingCompletedOpps.includes(anomaly.completedOpportunityId)
          ? [...existingCompletedOpps, anomaly.completedOpportunityId]
          : existingCompletedOpps;
      const nextLuck = Math.max(10, Math.min(200, (curProv.luck ?? 50) + anomaly.luckDelta));
      const nextKarma = Math.max(-200, Math.min(200, (curProv.karma ?? 0) + anomaly.karmaDelta));

      const nextInventory = anomaly.aptitudePillPercent
        ? addInventoryItemStack(prev.inventory || [], createAptitudePillItem(anomaly.aptitudePillPercent, 1))
        : prev.inventory;

      return {
        ...prev,
        spiritStones: (prev.spiritStones || 0) + anomaly.stonesAdded,
        availableDestinyRolls: isDestinyLocked
          ? prev.availableDestinyRolls || 0
          : (prev.availableDestinyRolls || 0) + anomaly.destinyRollsAdded,
        inventory: nextInventory,
        destiny: {
          ...baseDestiny,
          providence: {
            ...curProv,
            luck: nextLuck,
            fortune: nextLuck,
            karma: nextKarma
          }
        },
        journeyState: {
          ...curJourney,
          completedOpportunityIds: nextCompletedOpps
        }
      };
    });

    if (anomaly.aptitudePillPercent || anomaly.completedOpportunityId) {
      sounds.playBreakthrough();
      const title =
        appLanguage === 'en' ? anomaly.titleEn : appLanguage === 'de' ? anomaly.titleDe : anomaly.titleVi;
      showToast(
        `${title}${
          anomaly.aptitudePillPercent
            ? ` · +${anomaly.aptitudePillPercent}% ${msg('Đan Tư Chất', 'Aptitude Pill', 'Begabungspille')}`
            : ''
        }`
      );
    }
  };

  // Awaken Physique to next stage
  const handleAwakenPhysique = () => {
    if (!cultivator) return;
    const currentPrimary = PHYSIQUE_REGISTRY[cultivator.specialPhysique?.id] || PHYSIQUE_REGISTRY['physique_nine_yang'];
    const curStage = cultivator.physiqueState?.awakeningStage || 1;
    const nextStage = currentPrimary.awakeningStages.find(s => s.stage === curStage + 1);

    if (!nextStage) {
      showToast(msg('Thể chất đã đạt tới đại viên mãn tối cao!', 'Physique has reached supreme perfection!', 'Konstitution hat höchste Perfektion erreicht!'));
      return;
    }

    if (cultivator.daoPoints < nextStage.requiredDaoPoints) {
      showToast(
        msg(
          `Không đủ điểm Ngộ Đạo! Cần ${nextStage.requiredDaoPoints} Ngộ Đạo.`,
          `Not enough Dao Points! Requires ${nextStage.requiredDaoPoints} Dao Points.`,
          `Nicht genug Dao-Punkte! Benötigt ${nextStage.requiredDaoPoints}.`
        )
      );
      return;
    }

    sounds.playBreakthrough();
    setCultivator(prev => prev ? ({
      ...prev,
      daoPoints: prev.daoPoints - nextStage.requiredDaoPoints,
      physiqueState: {
        ...prev.physiqueState,
        awakeningStage: curStage + 1,
        unlockedPassives: [
          ...(Array.isArray(prev.physiqueState?.unlockedPassives) ? prev.physiqueState.unlockedPassives : []),
          ...(Array.isArray(nextStage.unlockedPassives) ? nextStage.unlockedPassives.map(p => p.id) : [])
        ]
      }
    }) : null);
    const stageName = appLanguage === 'vi' ? nextStage.vietnameseName : nextStage.name;
    showToast(
      msg(
        `Thức tỉnh thành công ${stageName}! Uy lực thể chất tăng mạnh!`,
        `Awakened ${stageName}! Physique power surged!`,
        `${stageName} erwacht! Konstitutionskraft gesteigert!`
      )
    );
  };

  // Equip / Unequip Secondary Physique
  const handleEquipSecondaryPhysique = (physiqueId: string | null) => {
    setCultivator(prev => prev ? ({
      ...prev,
      physiqueState: {
        ...prev.physiqueState,
        secondaryId: physiqueId
      }
    }) : null);
    if (physiqueId) {
      const def = PHYSIQUE_REGISTRY[physiqueId];
      const name = appLanguage === 'en' ? def?.englishName : appLanguage === 'de' ? def?.germanName : def?.vietnameseName;
      showToast(
        msg(
          `Đã dung hợp phụ thể: [${name || physiqueId}]!`,
          `Fused Secondary Physique: [${name || physiqueId}]!`,
          `Zweitkonstitution fusioniert: [${name || physiqueId}]!`
        )
      );
    } else {
      showToast(msg('Đã tháo gỡ phụ thể khỏi đan điền.', 'Unfused Secondary Physique.', 'Zweitkonstitution gelöst.'));
    }
  };

  // Transform / Evolve Physique
  const handleTransformPhysique = (targetPhysiqueId: string) => {
    const targetDef = PHYSIQUE_REGISTRY[targetPhysiqueId];
    if (!targetDef) return;

    sounds.playBreakthrough();
    handleChangePhysique(targetPhysiqueId);
    const pName = appLanguage === 'en' ? targetDef.englishName : appLanguage === 'de' ? targetDef.germanName : targetDef.vietnameseName;
    showToast(
      msg(
        `Tiến hóa huyết mạch thành công! Đã lột xác thành ${pName}!`,
        `Bloodline Evolution complete! Transformed into ${pName}!`,
        `Blutlinien-Evolution abgeschlossen: ${pName}!`
      )
    );
  };

  // (Post-creation gender toggle removed per user design)

  // Mechanism-Specific Handlers (Corporia, Sword, Soul, 50 Sects)
  const handleSelectTemperingEnv = (envId: string | null) => {
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      if (envId) {
        const env = TEMPERING_ENVIRONMENTS.find(e => e.id === envId);
        if (!env) return prev;
        if (env.sectAlignmentLock && prev.sectAlignment !== env.sectAlignmentLock) {
          showToast(msg('Chưa gia nhập Tông Môn phù hợp!', 'Must join matching Sect first!', 'Passende Sekte erforderlich!'));
          return prev;
        }
        if (env.sectAlignmentLock && (prev.discipleRank ?? 0) < env.minDiscipleRank) {
          showToast(msg('Phẩm cấp Đệ Tử chưa đủ!', 'Disciple Rank too low!', 'Schülerrang zu niedrig!'));
          return prev;
        }
      }
      const nextCorpTraining = {
        ...(synced.corporiaTraining || DEFAULT_CORPORIA_TRAINING),
        resistances: { ...(synced.corporiaTraining?.resistances || DEFAULT_CORPORIA_TRAINING.resistances) },
        activeEnvId: envId
      };
      showToast(
        envId
          ? msg('Đã tiến nhập vùng tôi luyện Thể Tu!', 'Entered extreme tempering zone!', 'Abhärtungszone betreten!')
          : msg('Đã rời vùng tôi luyện.', 'Exited tempering zone.', 'Zone verlassen.')
      );
      return { ...synced, corporiaTraining: nextCorpTraining };
    });
  };

  const handleTakeMedicinalBath = () => {
    if (!cultivator) return;
    const now = Date.now();
    if ((cultivator.corporiaTraining?.bathCooldownUntil || 0) > now) {
      showToast(msg('Dược Dục đang hồi phục, vui lòng chờ thêm!', 'Medicinal Bath is on cooldown.', 'Heilbad lädt noch auf.'));
      return;
    }
    const herbIdx = (cultivator.inventory || []).findIndex(
      i => i && (i.category === 'HERB' || i.category === 'MATERIAL') && i.count > 0
    );
    if (herbIdx < 0) {
      showToast(
        msg(
          'Cần ít nhất 1 Linh Thảo hoặc Dược Liệu trong túi để ngâm Dược Đỉnh!',
          'Requires at least 1 Herb or Material in inventory to soak!',
          'Benötigt mind. 1 Kraut oder Material im Beutel!'
        )
      );
      return;
    }
    if (cultivator.spiritStones < 120) {
      showToast(msg('Cần 120 Linh Thạch để pha Dược Dục!', 'Requires 120 Spirit Stones!', 'Benötigt 120 Geiststeine!'));
      return;
    }
    const usedItem = cultivator.inventory[herbIdx];
    const usedName = getLocalizedItemName(usedItem, appLanguage);
    sounds.playHarvest();
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const nextCorporia = { ...synced.corporia };
      nextCorporia.currentExp = nextCorporia.currentExp + 450;
      const nextInv = [...(synced.inventory || [])];
      const idx = nextInv.findIndex(i => i.id === usedItem.id && i.count > 0);
      if (idx >= 0) {
        if (nextInv[idx].count <= 1) nextInv.splice(idx, 1);
        else nextInv[idx] = { ...nextInv[idx], count: nextInv[idx].count - 1 };
      }
      const curCorp = synced.corporiaTraining || DEFAULT_CORPORIA_TRAINING;
      const traits = curCorp.passiveTraits.includes('Herbal Body Tempered')
        ? curCorp.passiveTraits
        : [...curCorp.passiveTraits, 'Herbal Body Tempered'];
      return syncCultivatorWithCores({
        ...synced,
        spiritStones: prev.spiritStones - 120,
        inventory: nextInv,
        corporia: nextCorporia,
        corporiaTraining: {
          ...curCorp,
          temperingPoints: curCorp.temperingPoints + 20,
          passiveTraits: traits,
          bathCooldownUntil: now + 60000
        },
        hasCirculatedQi: true
      });
    });
    showToast(
      msg(
        `Tắm Dược Dục thành công (dùng 1 ${usedName})! +450 Thể Tu & +20 Điểm Rèn Thể.`,
        `Medicinal Bath complete (used 1 ${usedName})! +450 Body EXP & +20 Tempering Pts.`,
        `Heilbad abgeschlossen (1 ${usedName})! +450 Körper-EXP.`
      )
    );
  };

  const handleEatBeastMeat = (item: InventoryItem) => {
    if (!cultivator || item.count <= 0) return;
    sounds.playHarvest();
    const expGain = item.effect?.expCorporia || 250;
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const nextInv = (prev.inventory || [])
        .map(i => (i.id === item.id ? { ...i, count: i.count - 1 } : i))
        .filter(i => i.count > 0);
      const nextCorporia = { ...synced.corporia };
      nextCorporia.currentExp = nextCorporia.currentExp + expGain;
      const curCorp = synced.corporiaTraining || DEFAULT_CORPORIA_TRAINING;
      return syncCultivatorWithCores({
        ...synced,
        inventory: nextInv,
        corporia: nextCorporia,
        corporiaTraining: {
          ...curCorp,
          temperingPoints: curCorp.temperingPoints + 12,
          resistances: {
            ...curCorp.resistances,
            lava: Math.min(85, curCorp.resistances.lava + 1)
          }
        },
        hasCirculatedQi: true
      });
    });
    showToast(msg(`Dùng [${getLocalizedItemName(item, appLanguage)}] · +${expGain} Thể Tu!`, `Consumed [${getLocalizedItemName(item, appLanguage)}] · +${expGain} Body EXP!`, `+${expGain} Körper-EXP!`));
  };

  const handleUnlockDipperNode = (starIndex: number, countToUnlock: number = 1) => {
    const star = BIG_DIPPER_STARS[starIndex];
    if (!star || !cultivator) return;
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const curCorp = synced.corporiaTraining || DEFAULT_CORPORIA_TRAINING;
      const counts = getBigDipperUnlockedCounts(curCorp);
      const mastered = getBigDipperMasteredStars(curCorp);

      if (starIndex > 0 && !mastered.includes(starIndex - 1)) {
        showToast(
          msg(
            'Cần đột phá ngôi sao trước đó trong Thất Tinh Bắc Đẩu!',
            'Break through the previous Big Dipper star first!',
            'Durchbreche zuerst den vorherigen Stern!'
          )
        );
        return prev;
      }

      const bodyMajor = Math.max(0, synced.corporia?.majorIndex ?? 0);
      if (bodyMajor < star.minRealmMajor) {
        const reqRealm = CORPORIA_REALMS[Math.min(CORPORIA_REALMS.length - 1, star.minRealmMajor)];
        showToast(
          msg(
            `Cần Thể Tu đạt cảnh giới [${reqRealm?.vietnameseName || ''}]!`,
            `Requires Body Realm [${reqRealm?.name || ''}]!`,
            `Erfordert Körperreich [${reqRealm?.germanName || reqRealm?.name || ''}]!`
          )
        );
        return prev;
      }

      const currentUnlocked = counts[starIndex] || 0;
      const remaining = star.nodeCount - currentUnlocked;
      if (remaining <= 0) return prev;

      const maxWant = Math.max(1, Math.min(remaining, Math.floor(countToUnlock)));
      let availableExp = Math.max(0, synced.corporia.currentExp || 0);
      let unlockedNow = 0;
      let totalSpent = 0;

      for (let i = 0; i < maxWant; i++) {
        const nodeIdx = currentUnlocked + i;
        const cost = getDipperNodeExpCost(starIndex, nodeIdx);
        if (availableExp < cost) break;
        availableExp -= cost;
        totalSpent += cost;
        unlockedNow += 1;
      }

      if (unlockedNow === 0) {
        const nextCost = getDipperNodeExpCost(starIndex, currentUnlocked);
        showToast(
          msg(
            `Chưa đủ Thể Tu EXP (cần ${nextCost.toLocaleString()} EXP)!`,
            `Insufficient Body EXP (needs ${nextCost.toLocaleString()} EXP)!`,
            `Nicht genug Körper-EXP (${nextCost.toLocaleString()} benötigt)!`
          )
        );
        return prev;
      }

      sounds.playBreakthrough();
      const nextCounts = [...counts];
      nextCounts[starIndex] = currentUnlocked + unlockedNow;
      const nextCorporia = {
        ...synced.corporia,
        currentExp: Math.max(0, (synced.corporia.currentExp || 0) - totalSpent)
      };

      showToast(
        msg(
          `Khai thông ${unlockedNow} kinh mạch tại [${star.nameVi}] (${nextCounts[starIndex]}/${star.nodeCount}) · -${totalSpent.toLocaleString()} Thể Tu EXP`,
          `Opened ${unlockedNow} meridian node(s) in [${star.nameEn}] (${nextCounts[starIndex]}/${star.nodeCount}) · -${totalSpent.toLocaleString()} Body EXP`,
          `${unlockedNow} Meridian-Knoten in [${star.nameDe}] geöffnet (${nextCounts[starIndex]}/${star.nodeCount})`
        )
      );

      return syncCultivatorWithCores({
        ...synced,
        corporia: nextCorporia,
        corporiaTraining: {
          ...curCorp,
          dipperUnlockedCounts: nextCounts,
          dipperMasteredStars: mastered
        },
        hasCirculatedQi: true
      });
    });
  };

  const handleBreakthroughDipperStar = (starIndex: number) => {
    const star = BIG_DIPPER_STARS[starIndex];
    if (!star || !cultivator) return;
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const curCorp = synced.corporiaTraining || DEFAULT_CORPORIA_TRAINING;
      const counts = getBigDipperUnlockedCounts(curCorp);
      const mastered = getBigDipperMasteredStars(curCorp);

      if (mastered.includes(starIndex)) return prev;
      if ((counts[starIndex] || 0) < star.nodeCount) {
        showToast(
          msg(
            'Cần khai thông toàn bộ kinh mạch của ngôi sao này trước!',
            'Unlock all meridian nodes of this star first!',
            'Schalte zuerst alle Knoten dieses Sterns frei!'
          )
        );
        return prev;
      }
      const bodyMajor = Math.max(0, synced.corporia?.majorIndex ?? 0);
      if (bodyMajor < star.minRealmMajor) {
        showToast(
          msg('Chưa đạt cảnh giới Thể Tu yêu cầu!', 'Body Realm requirement not met!', 'Körperreich zu niedrig!')
        );
        return prev;
      }
      const availExp = Math.max(0, synced.corporia.currentExp || 0);
      if (availExp < star.breakthroughExpCost) {
        showToast(
          msg(
            `Cần ${star.breakthroughExpCost.toLocaleString()} Thể Tu EXP để đột phá tinh tú!`,
            `Requires ${star.breakthroughExpCost.toLocaleString()} Body EXP to break through!`,
            `Benötigt ${star.breakthroughExpCost.toLocaleString()} Körper-EXP!`
          )
        );
        return prev;
      }

      sounds.playBreakthrough();
      const nextMastered = [...mastered, starIndex].sort((a, b) => a - b);
      const nextCorporia = {
        ...synced.corporia,
        currentExp: Math.max(0, availExp - star.breakthroughExpCost)
      };
      const nextStar = BIG_DIPPER_STARS[starIndex + 1];

      showToast(
        msg(
          nextStar
            ? `Đột phá [${star.nameVi}] thành công! Mở khóa [${nextStar.nameVi}] (${nextStar.nodeCount} kinh mạch)!`
            : `Đại viên mãn Thất Tinh Bắc Đẩu Trận ([${star.nameVi}])!`,
          nextStar
            ? `Broke through [${star.nameEn}]! Unlocked [${nextStar.nameEn}] (${nextStar.nodeCount} nodes)!`
            : `Mastered the Seven Stars of the Big Dipper Formation!`,
          nextStar
            ? `[${star.nameDe}] durchbrochen! [${nextStar.nameDe}] freigeschaltet!`
            : `Großer Wagen Formation gemeistert!`
        )
      );

      return syncCultivatorWithCores({
        ...synced,
        corporia: nextCorporia,
        corporiaTraining: {
          ...curCorp,
          dipperUnlockedCounts: counts,
          dipperMasteredStars: nextMastered
        },
        hasCirculatedQi: true
      });
    });
  };

  const handleUpdateAutoRestoreConfig = (config: AutoRestoreConfig) => {
    setCultivator(prev => (prev ? { ...prev, autoRestoreConfig: config } : prev));
  };

  const handleFeedNatalSword = (source: 'ORE' | 'WEAPON' | 'DAILY', itemId?: string) => {
    if (!cultivator) return;
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const curSword = { ...(synced.swordState || DEFAULT_SWORD_STATE) };
      const nextCores = { ...synced.cores.cores };
      let nextInv = [...(prev.inventory || [])];
      let nextQi = typeof prev.currentQi === 'number' ? prev.currentQi : 50;
      let swordExpAdd = 0;
      let coreExpAdd = 0;

      if (source === 'DAILY') {
        if (curSword.dailySpiritualFeedUsed) {
          showToast(msg('Hôm nay đã truyền linh lực cho Bổn Mệnh Kiếm rồi!', 'Daily Spiritual Feed already used!', 'Heute bereits genutzt!'));
          return prev;
        }
        const stats = calculateCultivatorStats(synced);
        const qiCost = Math.round(45 * stats.qiCostMultiplier);
        if (nextQi < qiCost) {
          showToast(msg(`Cần ${qiCost} Chân Nguyên để dưỡng kiếm!`, `Requires ${qiCost} Qi Energy!`, `Benötigt ${qiCost} Qi!`));
          return prev;
        }
        nextQi -= qiCost;
        curSword.dailySpiritualFeedUsed = true;
        swordExpAdd = 280;
        coreExpAdd = 240;
      } else if (itemId) {
        const targetItem = nextInv.find(i => i.id === itemId && i.count > 0);
        if (!targetItem) return prev;
        nextInv = nextInv
          .map(i => (i.id === itemId ? { ...i, count: i.count - 1 } : i))
          .filter(i => i.count > 0);
        swordExpAdd = source === 'ORE' ? (targetItem.effect?.swordOreExp || 200) : 340;
        coreExpAdd = source === 'ORE' ? (targetItem.effect?.expSword || 180) : 280;
      }

      curSword.natalSwordExp += swordExpAdd;
      while (curSword.natalSwordExp >= curSword.natalSwordMaxExp) {
        curSword.natalSwordExp -= curSword.natalSwordMaxExp;
        curSword.natalSwordGrade += 1;
        curSword.natalSwordMaxExp = Math.round(curSword.natalSwordMaxExp * 1.65);
        curSword.formationBlades = 1 + curSword.natalSwordGrade * 4 + (nextCores.KHI_TU.majorIndex || 0) * 8;
      }
      nextCores.KHI_TU = {
        ...nextCores.KHI_TU,
        currentExp: (nextCores.KHI_TU.currentExp || 0) + coreExpAdd
      };
      sounds.playSwordSlash();
      showToast(msg(`Bổn Mệnh Binh Khí +${swordExpAdd} EXP · Khí Tu +${coreExpAdd} Tu Vi!`, `Natal Weapon +${swordExpAdd} EXP · Artifact Core +${coreExpAdd} EXP!`, `Natalwaffe +${swordExpAdd} EXP!`));

      return syncCultivatorWithCores({
        ...synced,
        inventory: nextInv,
        currentQi: nextQi,
        swordState: curSword,
        cores: { ...synced.cores, cores: nextCores },
        hasCirculatedQi: true
      });
    });
  };

  const handleComprehendSwordStele = () => {
    if (!cultivator) return;
    if (!cultivator.sectId) {
      showToast(msg('Cần gia nhập Tông Môn để tham ngộ Bia Cổ Binh Khí!', 'Must join a Sect to meditate on the Ancient Weapon Stele!', 'Tritt einer Sekte bei, um die Waffenstele zu studieren!'));
      return;
    }
    if (!cultivator.equipment?.weapon) {
      showToast(msg('Cần trang bị Vũ Khí trước khi tham ngộ Bia Cổ Binh Khí!', 'Must equip a Weapon before meditating on the Ancient Weapon Stele!', 'Rüste zuerst eine Waffe aus!'));
      return;
    }
    if (cultivator.daoPoints < 40) {
      showToast(msg('Cần 40 Đạo Điểm để tham ngộ Bia Cổ Binh Khí!', 'Requires 40 Dao Points!', 'Benötigt 40 Dao-Punkte!'));
      return;
    }
    sounds.playBreakthrough();
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const curSword = { ...(synced.swordState || DEFAULT_SWORD_STATE) };
      const nextCores = { ...synced.cores.cores };
      curSword.swordIntent = Math.min(100, curSword.swordIntent + 35);
      curSword.stelesComprehended += 1;
      nextCores.KHI_TU = {
        ...nextCores.KHI_TU,
        currentExp: (nextCores.KHI_TU.currentExp || 0) + 320
      };
      return syncCultivatorWithCores({
        ...synced,
        daoPoints: prev.daoPoints - 40,
        swordState: curSword,
        cores: { ...synced.cores, cores: nextCores },
        hasCirculatedQi: true
      });
    });
    showToast(msg('Tham ngộ Bia Cổ Binh Khí! +35% Khí Ý & +320 Tu Vi Khí Tu.', 'Comprehended Ancient Weapon Stele! +35% Weapon Intent & +320 Artifact Core EXP.', 'Waffenstele verstanden! +35% Waffenwille.'));
  };

  const handleAbsorbSoulOrb = (item: InventoryItem) => {
    if (!cultivator || item.count <= 0) return;
    sounds.playMeditationGong();
    const senseGain = item.effect?.soulOrbValue || 25;
    const baseSoulExp = item.effect?.expSoul || 240;
    const soulAff = evaluateDestinySoulAffinity(cultivator.destiny);
    const effectiveSoulExp = Math.max(1, Math.round(baseSoulExp * soulAff.soulExpMultiplier));

    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const nextInv = (prev.inventory || [])
        .map(i => (i.id === item.id ? { ...i, count: i.count - 1 } : i))
        .filter(i => i.count > 0);
      const curSoul = { ...(synced.soulState || DEFAULT_SOUL_STATE) };
      const nextCores = { ...synced.cores.cores };
      curSoul.divineSense += senseGain;
      curSoul.soulOrbsAbsorbed += 1;
      nextCores.HON_TU = {
        ...nextCores.HON_TU,
        currentExp: (nextCores.HON_TU.currentExp || 0) + effectiveSoulExp
      };
      return syncCultivatorWithCores({
        ...synced,
        inventory: nextInv,
        soulState: curSoul,
        cores: { ...synced.cores, cores: nextCores },
        hasCirculatedQi: true
      });
    });
    showToast(
      msg(
        `Luyện hóa Hồn Châu! +${senseGain} Thần Thức & +${effectiveSoulExp} Tu Vi Hồn Tu (×${soulAff.soulExpMultiplier.toFixed(2)}).`,
        `Absorbed Soul Orb! +${senseGain} Divine Sense & +${effectiveSoulExp} Soul EXP (×${soulAff.soulExpMultiplier.toFixed(2)}).`,
        `+${senseGain} Geistessinn & +${effectiveSoulExp} Seelen-EXP (×${soulAff.soulExpMultiplier.toFixed(2)}).`
      )
    );
  };

  const handleSelectActiveSpirit = (spiritId: string | null) => {
    setCultivator(prev => {
      if (!prev) return null;
      const curSoul = prev.soulState || DEFAULT_SOUL_STATE;
      return {
        ...prev,
        soulState: {
          ...curSoul,
          activeSummonId: spiritId
        }
      };
    });
  };

  const handleUpgradeSoulBanner = () => {
    if (!cultivator) return;
    const tier = cultivator.soulState?.bannerTier || 1;
    const stoneCost = tier * 200;
    const daoCost = tier * 40;
    if (cultivator.spiritStones < stoneCost || cultivator.daoPoints < daoCost) {
      showToast(msg(`Cần ${stoneCost} Linh Thạch & ${daoCost} Đạo Điểm!`, `Requires ${stoneCost} Stones & ${daoCost} Dao Pts!`, `Benötigt ${stoneCost} Steine & ${daoCost} Dao!`));
      return;
    }
    const soulAff = evaluateDestinySoulAffinity(cultivator.destiny);
    const effectiveSoulExp = Math.max(1, Math.round(tier * 400 * soulAff.soulExpMultiplier));
    sounds.playBreakthrough();
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const curSoul = { ...(synced.soulState || DEFAULT_SOUL_STATE) };
      const nextCores = { ...synced.cores.cores };
      curSoul.bannerTier += 1;
      curSoul.divineSense += 15;
      nextCores.HON_TU = {
        ...nextCores.HON_TU,
        currentExp: (nextCores.HON_TU.currentExp || 0) + effectiveSoulExp
      };
      return syncCultivatorWithCores({
        ...synced,
        spiritStones: prev.spiritStones - stoneCost,
        daoPoints: prev.daoPoints - daoCost,
        soulState: curSoul,
        cores: { ...synced.cores, cores: nextCores },
        hasCirculatedQi: true
      });
    });
    showToast(msg(`Vạn Hồn Phiên thăng Cấp ${tier + 1}! +15 Thần Thức & +${effectiveSoulExp} Hồn EXP.`, `Soul Banner upgraded to Tier ${tier + 1}! +15 Divine Sense & +${effectiveSoulExp} Soul EXP.`, `Seelenbanner auf Stufe ${tier + 1}!`));
  };

  // Sect Blacksmith Hall: Smelt Ore into Weapon Core EXP, Natal Weapon EXP & Blacksmith Mastery
  const handleSmeltOre = (oreItemId: string) => {
    if (!cultivator || !cultivator.sectId) return;
    const oreItem = (cultivator.inventory || []).find(i => i.id === oreItemId && i.count > 0);
    if (!oreItem) return;

    const stats = calculateCultivatorStats(cultivator);
    const baseOreExp = oreItem.effect?.swordOreExp || 80;
    const weaponExpGain = Math.round(baseOreExp * 1.45 * (1 + (stats.forgeAlchemyBonusPercent || 0) / 150));
    const natalSwordGain = Math.round(baseOreExp * 1.15);
    const masteryGain = Math.max(20, Math.round(baseOreExp * 0.45));

    sounds.playSwordSlash();
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const nextInv = (prev.inventory || [])
        .map(i => (i.id === oreItemId ? { ...i, count: i.count - 1 } : i))
        .filter(i => i.count > 0);
      const nextCores = { ...synced.cores.cores };
      nextCores.KHI_TU = {
        ...nextCores.KHI_TU,
        currentExp: (nextCores.KHI_TU.currentExp || 0) + weaponExpGain
      };
      const curSword = { ...(synced.swordState || DEFAULT_SWORD_STATE) };
      curSword.natalSwordExp += natalSwordGain;
      while (curSword.natalSwordExp >= curSword.natalSwordMaxExp) {
        curSword.natalSwordExp -= curSword.natalSwordMaxExp;
        curSword.natalSwordGrade += 1;
        curSword.natalSwordMaxExp = Math.round(curSword.natalSwordMaxExp * 1.65);
        curSword.formationBlades = 1 + curSword.natalSwordGrade * 4 + (nextCores.KHI_TU.majorIndex || 0) * 8;
      }
      const curBs = prev.blacksmithState || { masteryExp: 0, forgedCount: 0, reforgedCount: 0, smeltedCount: 0 };
      return syncCultivatorWithCores({
        ...synced,
        inventory: nextInv,
        swordState: curSword,
        blacksmithState: {
          ...curBs,
          masteryExp: curBs.masteryExp + masteryGain,
          smeltedCount: curBs.smeltedCount + 1
        },
        cores: { ...synced.cores, cores: nextCores }
      });
    });

    showToast(
      msg(
        `Tinh luyện [${getLocalizedItemName(oreItem, appLanguage)}]: +${weaponExpGain} Khí Tu EXP · +${masteryGain} Thông Thạo Rèn!`,
        `Smelted [${getLocalizedItemName(oreItem, appLanguage)}]: +${weaponExpGain} Weapon EXP · +${masteryGain} Blacksmith Mastery!`,
        `[${getLocalizedItemName(oreItem, appLanguage)}] geschmolzen: +${weaponExpGain} Waffen-EXP!`
      )
    );
  };

  // Sect Blacksmith Hall: Reforge & Enhance Equipment (+0 -> +10, +15% stats per level)
  const handleReforgeEquipment = (
    source: 'EQUIPPED' | 'BAG',
    keyOrId: string,
    oreItemId?: string | null
  ) => {
    if (!cultivator || !cultivator.sectId) return;
    const sect = getSectById(cultivator.sectId);
    const sectTierBonus = getSectTierBonus(sect, cultivator.discipleRank ?? 0);
    const discount = 1 - sectTierBonus.forgeDiscountPercent / 100;

    const targetItem =
      source === 'EQUIPPED'
        ? cultivator.equipment?.[keyOrId as keyof typeof cultivator.equipment]
        : (cultivator.inventory || []).find(i => i.id === keyOrId && i.count > 0);
    if (!targetItem) return;

    const curLv = targetItem.enhanceLevel || 0;
    if (curLv >= 10) return;

    const stoneCost = Math.max(30, Math.round((80 + curLv * 65) * discount));
    const contribCost = Math.max(10, Math.round((20 + curLv * 18) * discount));
    if (cultivator.spiritStones < stoneCost || cultivator.sectContribution < contribCost) {
      showToast(
        msg(
          `Cần ${stoneCost} Linh Thạch & ${contribCost} Cống Hiến để cường hóa!`,
          `Requires ${stoneCost} Stones & ${contribCost} Contribution!`,
          `Benötigt ${stoneCost} Steine & ${contribCost} Beitrag!`
        )
      );
      return;
    }

    const catalystOre = oreItemId
      ? (cultivator.inventory || []).find(i => i.id === oreItemId && i.category === 'ORE' && i.count > 0)
      : null;
    const oreMult = catalystOre ? 2 : 1;
    const weaponExpGain = (160 + curLv * 65) * oreMult;
    const masteryGain = (45 + curLv * 20) * oreMult;
    const nextLv = curLv + 1;

    sounds.playSwordSlash();
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      let nextInv = [...(prev.inventory || [])];
      if (catalystOre) {
        nextInv = nextInv
          .map(i => (i.id === catalystOre.id ? { ...i, count: i.count - 1 } : i))
          .filter(i => i.count > 0);
      }

      let nextEquipment = { ...synced.equipment };
      if (source === 'EQUIPPED') {
        const slotKey = keyOrId as keyof typeof synced.equipment;
        const curEquipped = synced.equipment[slotKey];
        if (curEquipped) {
          nextEquipment = {
            ...nextEquipment,
            [slotKey]: { ...curEquipped, enhanceLevel: nextLv }
          };
        }
      } else {
        const bagIdx = nextInv.findIndex(i => i.id === keyOrId && i.count > 0);
        if (bagIdx >= 0) {
          const bagItem = nextInv[bagIdx];
          if (bagItem.count > 1) {
            nextInv[bagIdx] = { ...bagItem, count: bagItem.count - 1 };
            nextInv.push({
              ...bagItem,
              id: `${bagItem.id}_enh_${nextLv}_${Date.now()}`,
              count: 1,
              enhanceLevel: nextLv
            });
          } else {
            nextInv[bagIdx] = { ...bagItem, enhanceLevel: nextLv };
          }
        }
      }

      const nextCores = { ...synced.cores.cores };
      nextCores.KHI_TU = {
        ...nextCores.KHI_TU,
        currentExp: (nextCores.KHI_TU.currentExp || 0) + weaponExpGain
      };
      const curBs = prev.blacksmithState || { masteryExp: 0, forgedCount: 0, reforgedCount: 0, smeltedCount: 0 };

      return syncCultivatorWithCores({
        ...synced,
        spiritStones: prev.spiritStones - stoneCost,
        sectContribution: prev.sectContribution - contribCost,
        inventory: nextInv,
        equipment: nextEquipment,
        blacksmithState: {
          ...curBs,
          masteryExp: curBs.masteryExp + masteryGain,
          reforgedCount: curBs.reforgedCount + 1
        },
        cores: { ...synced.cores, cores: nextCores }
      });
    });

    showToast(
      msg(
        `Cường hóa [${getLocalizedItemName(targetItem, appLanguage)}] lên +${nextLv}! +${weaponExpGain} Khí Tu EXP · +${masteryGain} Rèn Khí.`,
        `Reforged [${getLocalizedItemName(targetItem, appLanguage)}] to +${nextLv}! +${weaponExpGain} Weapon EXP · +${masteryGain} Mastery.`,
        `[${getLocalizedItemName(targetItem, appLanguage)}] auf +${nextLv} verstärkt! +${weaponExpGain} Waffen-EXP.`
      )
    );
  };

  const handleJoinSect = (sectId: string) => {
    const sect = getSectById(sectId);
    if (!sect || !cultivator) return;
    const aptitude = calculateCultivatorAptitude(cultivator);
    if (aptitude < sect.minAptitude) {
      showToast(msg(`Tư chất chưa đủ (${aptitude}/${sect.minAptitude})!`, `Insufficient Aptitude (${aptitude}/${sect.minAptitude})!`, `Begabung zu niedrig!`));
      return;
    }

    const joinInstanceId = `${sect.id}_${Date.now()}`;
    setCultivator(prev => {
      if (!prev) return null;
      const prevWorld = prev.sectWorldState || getDefaultSectWorldState();
      const nextActive = [sect.id, ...(prevWorld.activeSectIds || []).filter(id => id !== sect.id)];
      const isNewJoin = prev.sectId !== sect.id || !prevWorld.sectJoinInstanceId;
      return {
        ...prev,
        sectId: sect.id,
        sectAlignment: sect.alignment,
        discipleRank: prev.sectId === sect.id ? (prev.discipleRank ?? 0) : 0,
        sectMissions: generateRankedMissions(prevWorld.missionRefreshCount || 0),
        sectWorldState: {
          ...prevWorld,
          activeSectIds: nextActive,
          sectJoinInstanceId: isNewJoin ? joinInstanceId : prevWorld.sectJoinInstanceId
        }
      };
    });
    const sName = appLanguage === 'vi' ? sect.vietnameseName : appLanguage === 'de' ? sect.germanName : sect.name;
    showToast(
      msg(
        `Đã bái nhập [${sName}]! Hãy vào Tàng Kinh Các chọn 1 công pháp hấp thụ khí huyết miễn phí.`,
        `Joined [${sName}]! Visit the Scripture Pavilion to claim 1 free elemental breathing art.`,
        `[${sName}] beigetreten! Wähle im Schriftenpavillon 1 kostenlose Atemkunst.`
      )
    );
  };

  const handleClaimBreathArt = (tech: Technique) => {
    if (!cultivator || !cultivator.sectId) return;
    const sectId = cultivator.sectId;
    const normalized = normalizeTechnique(tech);
    setCultivator(prev => {
      if (!prev || !prev.sectId) return prev;
      const prevWorld = prev.sectWorldState || getDefaultSectWorldState();
      const joinId = prevWorld.sectJoinInstanceId || `legacy_${sectId}`;
      const claimedJoinIds = prevWorld.claimedBreathArtJoinIds || [];
      if (claimedJoinIds.includes(joinId)) return prev;

      const existing = prev.techniques || [];
      const nextTechs = existing.some(t => t.id === normalized.id)
        ? existing
        : [...existing, normalized];

      return {
        ...prev,
        techniques: nextTechs,
        sectWorldState: {
          ...prevWorld,
          sectJoinInstanceId: joinId,
          claimedBreathArtJoinIds: [...claimedJoinIds, joinId]
        }
      };
    });
    const tName =
      appLanguage === 'en'
        ? normalized.name
        : appLanguage === 'de'
        ? normalized.germanName || normalized.name
        : normalized.vietnameseName;
    showToast(
      msg(
        `Đã lĩnh ngộ [${tName}]! Khí huyết hô hấp đã kích hoạt.`,
        `Claimed [${tName}]! Passive Qi absorption activated.`,
        `[${tName}] erhalten! Qi-Aufnahme aktiviert.`
      )
    );
  };

  const handleClaimLibraryTechnique = (entry: ScriptureLibraryEntry) => {
    if (!cultivator || !cultivator.sectId) return;
    const sectId = cultivator.sectId;
    const world = cultivator.sectWorldState || getDefaultSectWorldState();
    const alreadyClaimed = (world.claimedLibraryTechIdsBySect?.[sectId] || []).includes(entry.id);
    if (alreadyClaimed || (cultivator.techniques || []).some(t => t.id === entry.technique.id)) {
      sounds.playError();
      return;
    }
    if ((cultivator.discipleRank ?? 0) < entry.minDiscipleRank) {
      sounds.playError();
      showToast(msg('Thân phận đệ tử chưa đủ để nhận công pháp này.', 'Disciple rank too low.', 'Schülerrang zu niedrig.'));
      return;
    }
    if (cultivator.sectContribution < entry.contribCost) {
      sounds.playError();
      showToast(msg('Điểm cống hiến chưa đủ.', 'Insufficient Contribution Points.', 'Zu wenig Beitrag.'));
      return;
    }
    const slotStatus = getCoreTechniqueSlotsStatus(
      cultivator.cores?.cores,
      cultivator.techniques,
      entry.coreType
    );
    if (slotStatus.isFull) {
      sounds.playError();
      showToast(
        msg(
          `Đã đầy ô công pháp ${getCoreLabel(entry.coreType, appLanguage)} (${slotStatus.used}/${slotStatus.capacity}). Hãy bỏ hoặc cống hiến công pháp cũ trước.`,
          `${getCoreLabel(entry.coreType, appLanguage)} technique slots full (${slotStatus.used}/${slotStatus.capacity}). Forget or donate one first.`,
          `Technikplätze voll (${slotStatus.used}/${slotStatus.capacity}).`
        )
      );
      return;
    }

    const normalized = normalizeTechnique(entry.technique);
    setCultivator(prev => {
      if (!prev || !prev.sectId) return prev;
      if (prev.sectContribution < entry.contribCost) return prev;
      const prevWorld = prev.sectWorldState || getDefaultSectWorldState();
      const prevClaimed = prevWorld.claimedLibraryTechIdsBySect?.[sectId] || [];
      if (prevClaimed.includes(entry.id)) return prev;
      return {
        ...prev,
        sectContribution: prev.sectContribution - entry.contribCost,
        techniques: [...(prev.techniques || []), normalized],
        sectWorldState: {
          ...prevWorld,
          claimedLibraryTechIdsBySect: {
            ...(prevWorld.claimedLibraryTechIdsBySect || {}),
            [sectId]: [...prevClaimed, entry.id]
          }
        }
      };
    });
    const tName =
      appLanguage === 'en'
        ? normalized.name
        : appLanguage === 'de'
        ? normalized.germanName || normalized.name
        : normalized.vietnameseName;
    showToast(
      msg(
        `Đã nhận [${tName}] từ Tàng Kinh Các (-${entry.contribCost.toLocaleString()} Cống hiến)!`,
        `Claimed [${tName}] from the Scripture Pavilion (-${entry.contribCost.toLocaleString()} Contrib)!`,
        `[${tName}] erhalten (-${entry.contribCost.toLocaleString()} Beitrag)!`
      )
    );
  };

  const handleDonateTechnique = (tech: Technique, _targetFloor: number) => {
    if (!cultivator || !cultivator.sectId) return;
    const sect = getSectById(cultivator.sectId);
    if (!sect) return;
    const reward = calculateTechniqueDonationReward(tech);
    const maxFloor = getScriptureFloorCount(sect);
    const record = buildDonatedLibraryRecord(tech, reward, maxFloor);

    setCultivator(prev => {
      if (!prev || !prev.sectId) return prev;
      const remaining = (prev.techniques || []).filter(t => t.id !== tech.id);
      if (remaining.length === (prev.techniques || []).length) return prev;
      const prevWorld = prev.sectWorldState || getDefaultSectWorldState();
      const prevDonated = prevWorld.donatedLibraryTechsBySect?.[prev.sectId] || [];
      return {
        ...prev,
        sectContribution: (prev.sectContribution || 0) + reward.contribution,
        spiritStones: (prev.spiritStones || 0) + reward.spiritStones,
        techniques: remaining,
        sectWorldState: {
          ...prevWorld,
          sectReputation: (prevWorld.sectReputation || 0) + reward.reputation,
          donatedLibraryTechsBySect: {
            ...(prevWorld.donatedLibraryTechsBySect || {}),
            [prev.sectId]: [record, ...prevDonated]
          }
        }
      };
    });

    const tName =
      appLanguage === 'en'
        ? tech.name
        : appLanguage === 'de'
        ? tech.germanName || tech.name
        : tech.vietnameseName;
    const qInfo = resolveTechniqueQualityInfo(tech, appLanguage);
    showToast(
      msg(
        `Đã cống hiến [${tName}] (${qInfo.label}) vào Tầng ${record.floor}: +${reward.contribution.toLocaleString()} CH, +${reward.spiritStones.toLocaleString()} Linh thạch, +${reward.reputation.toLocaleString()} Uy vọng.`,
        `Donated [${tName}] (${qInfo.label}) to Floor ${record.floor}: +${reward.contribution.toLocaleString()} Contrib, +${reward.spiritStones.toLocaleString()} Stones, +${reward.reputation.toLocaleString()} Rep.`,
        `[${tName}] an Etage ${record.floor} gespendet: +${reward.contribution} Beitr., +${reward.spiritStones} Steine, +${reward.reputation} Ansehen.`
      )
    );
  };

  const handleLeaveSect = () => {
    setCultivator(prev => {
      if (!prev) return null;
      return {
        ...prev,
        sectId: null,
        sectAlignment: null,
        discipleRank: 0
      };
    });
    showToast(msg('Đã rời khỏi Tông Môn, trở lại làm Tán Tu.', 'Left your Sect and returned to wandering.', 'Sekte verlassen.'));
  };

  const handleEnterSectHall = () => {
    setCultivator(prev => {
      if (!prev) return null;
      const nextWorld = rotateSectHallState(prev, Date.now());
      const hasRankedMissions = Array.isArray(prev.sectMissions) && prev.sectMissions.some(m => Boolean(m.rank));
      return {
        ...prev,
        sectWorldState: nextWorld,
        sectMissions: hasRankedMissions ? prev.sectMissions : generateRankedMissions(nextWorld.missionRefreshCount || 0)
      };
    });
  };

  const handleRefreshMissions = () => {
    setCultivator(prev => {
      if (!prev) return null;
      const prevWorld = prev.sectWorldState || getDefaultSectWorldState();
      const nextCount = (prevWorld.missionRefreshCount || 0) + 1;
      return {
        ...prev,
        sectMissions: generateRankedMissions(nextCount),
        sectWorldState: {
          ...prevWorld,
          missionRefreshCount: nextCount
        }
      };
    });
    showToast(msg('Đã làm mới bảng Nhiệm Vụ Điện!', 'Mission Hall contracts refreshed!', 'Missionshalle aktualisiert!'));
  };

  const handleSectConquered = (
    defeatedSectId: string,
    reward: { stones: number; daoPoints: number; contribution: number; lootTreasure?: InventoryItem | null }
  ) => {
    const defeatedSect = getSectById(defeatedSectId);
    setCultivator(prev => {
      if (!prev) return null;
      const { nextState, replacementSect } = replaceConqueredSect(
        prev.sectWorldState,
        defeatedSectId,
        prev.sectId
      );
      const nextInv = [...(prev.inventory || [])];
      if (reward.lootTreasure) nextInv.push(reward.lootTreasure);
      if (replacementSect && defeatedSect) {
        const oldName = appLanguage === 'vi' ? defeatedSect.vietnameseName : defeatedSect.name;
        const newName = appLanguage === 'vi' ? replacementSect.vietnameseName : replacementSect.name;
        showToast(
          msg(
            `Diệt trừ [${oldName}]! Hệ thống đã thay thế bằng [${newName}].`,
            `Conquered [${oldName}]! Replaced by [${newName}].`,
            `[${oldName}] besiegt! Ersetzt durch [${newName}].`
          )
        );
      }
      return {
        ...prev,
        spiritStones: prev.spiritStones + reward.stones,
        daoPoints: prev.daoPoints + reward.daoPoints,
        sectContribution: prev.sectContribution + reward.contribution,
        inventory: nextInv,
        sectWorldState: nextState
      };
    });
  };

  const handleRaidDefeat = () => {
    setCurrentLocation('DONGFU');
    showToast(
      msg(
        'Công phá thất bại! Đã rút lui về Động Phủ hồi sức.',
        'Raid failed! Returned to Cave Abode to recover.',
        'Angriff fehlgeschlagen! Rückkehr zum Höhlenwohnsitz.'
      )
    );
  };

  const handleUpdateSectWorld = (
    updater: (prev: NonNullable<CultivatorState['sectWorldState']>) => NonNullable<CultivatorState['sectWorldState']>,
    reward?: {
      stones?: number;
      dao?: number;
      contrib?: number;
      soulExp?: number;
      weaponExp?: number;
      blacksmithMasteryExp?: number;
      natalSwordExp?: number;
      item?: InventoryItem | null;
      unlockRecipeId?: string;
      unlockBlueprintId?: string;
      toast?: string;
    }
  ) => {
    setCultivator(prev => {
      if (!prev) return null;
      const synced = syncCultivatorWithCores(prev);
      const curWorld = prev.sectWorldState || getDefaultSectWorldState();
      const updatedWorld = updater(curWorld);
      const nextBlueprints =
        reward?.unlockBlueprintId && !(updatedWorld.ownedBlueprintIds || []).includes(reward.unlockBlueprintId)
          ? [...(updatedWorld.ownedBlueprintIds || []), reward.unlockBlueprintId]
          : updatedWorld.ownedBlueprintIds;
      const nextWorld = nextBlueprints ? { ...updatedWorld, ownedBlueprintIds: nextBlueprints } : updatedWorld;
      const nextInv = [...(prev.inventory || [])];
      if (reward?.item) {
        const existingIdx = nextInv.findIndex(i => i.id === reward.item!.id && ['SEED', 'PILL', 'HERB', 'MATERIAL', 'SOUL_ORB', 'MEAT'].includes(i.category));
        if (existingIdx >= 0) {
          nextInv[existingIdx] = { ...nextInv[existingIdx], count: nextInv[existingIdx].count + (reward.item.count || 1) };
        } else {
          nextInv.push(reward.item);
        }
      }
      const nextRecipes =
        reward?.unlockRecipeId && !(prev.unlockedRecipes || []).includes(reward.unlockRecipeId)
          ? [...(prev.unlockedRecipes || []), reward.unlockRecipeId]
          : prev.unlockedRecipes;

      const nextCores = { ...synced.cores.cores };
      let nextSoulState = prev.soulState;
      if (reward?.soulExp && reward.soulExp > 0) {
        const soulAff = evaluateDestinySoulAffinity(prev.destiny);
        const effSoulExp = Math.max(1, Math.round(reward.soulExp * soulAff.soulExpMultiplier));
        nextSoulState = {
          ...(prev.soulState || DEFAULT_SOUL_STATE),
          divineSense: (prev.soulState?.divineSense || 40) + Math.max(3, Math.round(effSoulExp / 250))
        };
        nextCores.HON_TU = {
          ...nextCores.HON_TU,
          currentExp: (nextCores.HON_TU.currentExp ?? 0) + effSoulExp
        };
      }

      if (reward?.weaponExp && reward.weaponExp > 0) {
        nextCores.KHI_TU = {
          ...nextCores.KHI_TU,
          currentExp: (nextCores.KHI_TU.currentExp ?? 0) + reward.weaponExp
        };
      }

      const nextSwordState = { ...(prev.swordState || DEFAULT_SWORD_STATE) };
      if (reward?.natalSwordExp && reward.natalSwordExp > 0) {
        nextSwordState.natalSwordExp += reward.natalSwordExp;
        while (nextSwordState.natalSwordExp >= nextSwordState.natalSwordMaxExp) {
          nextSwordState.natalSwordExp -= nextSwordState.natalSwordMaxExp;
          nextSwordState.natalSwordGrade += 1;
          nextSwordState.natalSwordMaxExp = Math.round(nextSwordState.natalSwordMaxExp * 1.65);
          nextSwordState.formationBlades =
            1 + nextSwordState.natalSwordGrade * 4 + (nextCores.KHI_TU.majorIndex || 0) * 8;
        }
      }

      const curBs = prev.blacksmithState || { masteryExp: 0, forgedCount: 0, reforgedCount: 0, smeltedCount: 0 };
      const nextBlacksmith =
        reward?.blacksmithMasteryExp && reward.blacksmithMasteryExp > 0
          ? {
              ...curBs,
              masteryExp: curBs.masteryExp + reward.blacksmithMasteryExp,
              forgedCount: curBs.forgedCount + 1
            }
          : curBs;

      return syncCultivatorWithCores({
        ...synced,
        spiritStones: Math.max(0, prev.spiritStones + (reward?.stones || 0)),
        daoPoints: Math.max(0, prev.daoPoints + (reward?.dao || 0)),
        sectContribution: Math.max(0, prev.sectContribution + (reward?.contrib || 0)),
        inventory: nextInv,
        unlockedRecipes: nextRecipes,
        soulState: nextSoulState,
        swordState: nextSwordState,
        blacksmithState: nextBlacksmith,
        cores: { ...synced.cores, cores: nextCores },
        sectWorldState: nextWorld
      });
    });
    if (reward?.toast) showToast(reward.toast);
  };

  const handlePromoteDiscipleRank = () => {
    if (!cultivator || !cultivator.sectId) return;
    const sect = getSectById(cultivator.sectId);
    const curRank = cultivator.discipleRank ?? 0;
    const nextRank = DISCIPLE_RANKS[curRank + 1];
    if (!nextRank || !sect) return;

    const pStats = calculateCultivatorStats(cultivator);
    const aptitude = calculateCultivatorAptitude(cultivator);
    const sectTotalPower = getDisplayedSectPower(
      sect,
      cultivator.sectWorldState?.sectGrowthStep || 0,
      true,
      pStats.effectiveCombatPower
    );
    const req = getRankRequirements(nextRank.rank, sect, sectTotalPower);
    const playerMaxRealm = Math.max(cultivator.magicka?.majorIndex ?? 0, cultivator.corporia?.majorIndex ?? 0);

    if (cultivator.sectContribution < req.contributionCost) {
      showToast(msg(`Chưa đủ Cống Hiến (${cultivator.sectContribution.toLocaleString()}/${req.contributionCost.toLocaleString()})!`, 'Insufficient Sect Contribution!', 'Nicht genug Sektenbeitrag!'));
      return;
    }
    if (pStats.effectiveCombatPower < req.minPower) {
      showToast(msg(`Chưa đủ Lực Chiến (${pStats.effectiveCombatPower.toLocaleString()}/${req.minPower.toLocaleString()})!`, 'Insufficient Combat Power!', 'Nicht genug Kampfkraft!'));
      return;
    }
    if (aptitude < req.minAptitude) {
      showToast(msg(`Chưa đủ Tư Chất (${aptitude}/${req.minAptitude}+)!`, 'Insufficient Aptitude!', 'Begabung zu niedrig!'));
      return;
    }
    if (playerMaxRealm < req.minRealm) {
      showToast(msg('Cảnh Giới chưa đủ để thăng cấp thân phận này!', 'Insufficient Realm for this disciple rank!', 'Reich zu niedrig!'));
      return;
    }

    setCultivator(prev => prev ? ({
      ...prev,
      sectContribution: prev.sectContribution - req.contributionCost,
      discipleRank: curRank + 1
    }) : null);
    const rName = appLanguage === 'vi' ? nextRank.vietnameseName : appLanguage === 'de' ? nextRank.germanName : nextRank.name;
    showToast(msg(`Thăng cấp thành [${rName}]! Đã mở khóa vùng tôi luyện cao cấp hơn.`, `Promoted to [${rName}]! Higher Sect tempering zones unlocked.`, `Befördert zu [${rName}]!`));
  };

  // Toggle Physique Domain (Unlocks at Soul Core Realm 4; drains Qi Energy; Soul-scaled 30m->3m cooldown even on retract)
  const handleToggleDomain = () => {
    if (!cultivator) return;
    const phyDef = PHYSIQUE_REGISTRY[cultivator.specialPhysique?.id || 'physique_mortal_none'];
    const soulMajor = Math.max(0, cultivator.cores?.cores?.HON_TU?.majorIndex ?? 0);
    const magickaMajor = Math.max(0, cultivator.cores?.cores?.PHAP_TU?.majorIndex ?? 0);
    const domainReqs = getDomainRequirements(phyDef, soulMajor, magickaMajor);
    const now = Date.now();
    const currentActive = Boolean(cultivator.physiqueState?.isDomainActive);

    if (!currentActive) {
      if (soulMajor < DOMAIN_REQUIRED_SOUL_REALM_INDEX) {
        showToast(
          msg(
            'Hồn Tu chưa đạt cảnh giới thứ 4 (Hư Thần)! Không thể khai mở Lĩnh Vực.',
            'Requires Soul Core Realm 4 (Void Spirit) to activate Physique Domain!',
            'Benötigt Seelenkern Reich 4 (Leerengeist)!'
          )
        );
        return;
      }
      const cooldownUntil = cultivator.physiqueState?.domainCooldownUntil || 0;
      if (cooldownUntil > now) {
        const rem = Math.ceil((cooldownUntil - now) / 1000);
        showToast(
          msg(
            `Lĩnh Vực đang hồi chiêu (${Math.floor(rem / 60)}p ${rem % 60}s)!`,
            `Domain on cooldown (${Math.floor(rem / 60)}m ${rem % 60}s remaining)!`,
            `Domäne lädt auf (${Math.floor(rem / 60)}m ${rem % 60}s)!`
          )
        );
        return;
      }
      const curQi = typeof cultivator.currentQi === 'number' ? cultivator.currentQi : cultivator.baseQi;
      if (curQi < domainReqs.activationQiCost) {
        showToast(
          msg(
            `Chân Nguyên không đủ (${Math.round(curQi)}/${domainReqs.activationQiCost})!`,
            `Insufficient Qi Energy (${Math.round(curQi)}/${domainReqs.activationQiCost})!`,
            `Nicht genug Qi (${Math.round(curQi)}/${domainReqs.activationQiCost})!`
          )
        );
        return;
      }
    }

    setCultivator(prev => {
      if (!prev) return null;
      const nextActive = !Boolean(prev.physiqueState?.isDomainActive);
      const dName =
        appLanguage === 'en'
          ? phyDef?.domainEffect?.englishName || phyDef?.englishName
          : appLanguage === 'de'
          ? phyDef?.germanName || phyDef?.domainEffect?.englishName || phyDef?.englishName
          : phyDef?.domainEffect?.vietnameseName || phyDef?.vietnameseName;

      if (nextActive) {
        sounds.playBreakthrough();
        const curQi = typeof prev.currentQi === 'number' ? prev.currentQi : prev.baseQi;
        showToast(
          msg(
            `Khai mở Lĩnh Vực [${dName}] (-${domainReqs.activationQiCost} Chân Nguyên, tiêu hao ${domainReqs.upkeepQiPerSec}/s)!`,
            `Activated Domain [${dName}] (-${domainReqs.activationQiCost} Qi, ${domainReqs.upkeepQiPerSec}/s upkeep)!`,
            `Domäne [${dName}] aktiviert!`
          )
        );
        return {
          ...prev,
          currentQi: Math.max(0, curQi - domainReqs.activationQiCost),
          physiqueState: {
            ...prev.physiqueState,
            isDomainActive: true
          }
        };
      } else {
        const mins = Math.round(domainReqs.cooldownSeconds / 60);
        showToast(
          msg(
            `Thu hồi Lĩnh Vực. Hồi chiêu ${mins} phút theo cảnh giới Hồn Tu.`,
            `Retracted Domain. Cooldown: ${mins}m (scaled by Soul Core realm).`,
            `Domäne zurückgezogen. Abklingzeit: ${mins}m.`
          )
        );
        return {
          ...prev,
          physiqueState: {
            ...prev.physiqueState,
            isDomainActive: false,
            domainCooldownUntil: now + domainReqs.cooldownSeconds * 1000
          }
        };
      }
    });
  };

  // Sect & Market Actions
  const handleClaimMission = (missionId: string) => {
    setCultivator(prev => {
      if (!prev) return null;
      const curMissions = Array.isArray(prev.sectMissions) ? prev.sectMissions : DEFAULT_MISSIONS;
      const mission = curMissions.find(m => m.id === missionId);
      if (!mission || !mission.completed || mission.claimed) return prev;

      const nextMissions = curMissions.map(m =>
        m.id === missionId ? { ...m, claimed: true } : m
      );

      showToast(
        msg(
          `Nhận thưởng nhiệm vụ: +${mission.rewardStones} Linh Thạch, +${mission.rewardContribution} Cống Hiến!`,
          `Mission claimed: +${mission.rewardStones} Spirit Stones, +${mission.rewardContribution} Contribution!`,
          `Mission beansprucht: +${mission.rewardStones} Geiststeine, +${mission.rewardContribution} Beitrag!`
        )
      );

      return {
        ...prev,
        spiritStones: prev.spiritStones + mission.rewardStones,
        sectContribution: prev.sectContribution + mission.rewardContribution,
        daoPoints: prev.daoPoints + mission.rewardDaoPoints,
        sectMissions: nextMissions
      };
    });
  };

  const handleBuyItem = (item: InventoryItem, price: number, currency: 'STONES' | 'CONTRIBUTION') => {
    if (!cultivator) return;
    if (currency === 'STONES' && cultivator.spiritStones < price) return;
    if (currency === 'CONTRIBUTION' && cultivator.sectContribution < price) return;

    handleAddItem(item);

    setCultivator(prev => prev ? ({
      ...prev,
      spiritStones: currency === 'STONES' ? prev.spiritStones - price : prev.spiritStones,
      sectContribution: currency === 'CONTRIBUTION' ? prev.sectContribution - price : prev.sectContribution
    }) : null);

    showToast(
      msg(
        `Đã mua [${getLocalizedItemName(item, appLanguage)}]!`,
        `Purchased [${getLocalizedItemName(item, appLanguage)}]!`,
        `[${getLocalizedItemName(item, appLanguage)}] gekauft!`
      )
    );
  };

  const handleSellItem = (itemId: string, count: number, pricePerUnit: number) => {
    setCultivator(prev => {
      if (!prev) return null;
      const nextInv = (Array.isArray(prev.inventory) ? prev.inventory : [])
        .map(i => (i.id === itemId ? { ...i, count: Math.max(0, i.count - count) } : i))
        .filter(i => i.count > 0);

      return {
        ...prev,
        spiritStones: prev.spiritStones + count * pricePerUnit,
        inventory: nextInv
      };
    });
    showToast(
      msg(
        `Đã bán vật phẩm, thu về +${count * pricePerUnit} Linh Thạch.`,
        `Sold item for +${count * pricePerUnit} Spirit Stones.`,
        `Gegenstand für +${count * pricePerUnit} Geiststeine verkauft.`
      )
    );
  };

  // Reincarnate / Reset Save Modal Trigger
  const handleResetSave = () => {
    setIsResetConfirmModalOpen(true);
  };

  // Confirm Reincarnation / Reset Save
  const handleConfirmResetSave = async () => {
    localStorage.removeItem(STORAGE_KEY);
    if (currentUser) {
      localStorage.removeItem(`${STORAGE_KEY}_${currentUser.uid}`);
      try {
        await deleteCultivatorFromCloud(currentUser.uid);
      } catch (err) {
        console.error('Failed to delete cloud character during reset:', err);
      }
    }
    setCultivator(null);
    setIsResetConfirmModalOpen(false);
    setIsCreatingCharacter(true);
    showToast(
      msg(
        'Đã xóa dữ liệu nhân vật và bắt đầu luân hồi tái sinh.',
        'Character data cleared. Reincarnation cycle begun.',
        'Charakterdaten gelöscht. Wiedergeburt gestartet.'
      )
    );
  };

  // Confirm Destiny from Reroll Modal
  const handleConfirmDestiny = (destiny: CharacterDestiny) => {
    setCultivator(prev => {
      if (!prev) return null;
      const existingSpecial = SPECIAL_PHYSIQUES.find(p => p.id === destiny.physiqueId);
      const targetPhysiqueDef = PHYSIQUE_REGISTRY[destiny.physiqueId];
      const mappedRarity: SpecialPhysique['rarity'] =
        targetPhysiqueDef?.rarity === 'IMMORTAL'
          ? 'IMMORTAL'
          : targetPhysiqueDef?.rarity === 'EARTH'
          ? 'EARTH'
          : targetPhysiqueDef?.rarity === 'MORTAL'
          ? 'MORTAL'
          : 'HEAVEN';
      const updatedSpecial: SpecialPhysique = existingSpecial || {
        id: destiny.physiqueId,
        name: targetPhysiqueDef?.vietnameseName || destiny.physiqueName,
        englishName: targetPhysiqueDef?.englishName || destiny.physiqueName,
        germanName: targetPhysiqueDef?.germanName || destiny.physiqueName,
        rarity: mappedRarity,
        description: targetPhysiqueDef?.description || destiny.description || '',
        modifiers: {
          vitalityBonusPercent: targetPhysiqueDef?.modifiers.vitalityBonusPercent ?? 15,
          qiRateBonus: targetPhysiqueDef?.modifiers.qiRateBonus ?? 1.5,
          dharmaAtkBonusPercent: targetPhysiqueDef?.modifiers.dharmaAtkBonusPercent ?? 15,
          physAtkBonusPercent: targetPhysiqueDef?.modifiers.physAtkBonusPercent ?? 15,
          defenseBonusPercent: targetPhysiqueDef?.modifiers.defenseBonusPercent ?? 10,
          critRateBonus: targetPhysiqueDef?.modifiers.critRateBonus ?? 0.04
        }
      };

      // Techniques stay as-is (0 at start — acquired only from Secret Realms, Market, or Sects)
      return syncCultivatorWithCores({
        ...prev,
        destiny,
        specialPhysique: updatedSpecial,
        physiqueState: {
          ...prev.physiqueState,
          primaryId: destiny.physiqueId
        }
      });
    });
    const fateLabel =
      appLanguage === 'vi'
        ? destiny.fatePattern.vietnameseName
        : destiny.fatePattern.englishName || destiny.fatePattern.name;
    const physLabel =
      appLanguage === 'en'
        ? PHYSIQUE_REGISTRY[destiny.physiqueId]?.englishName || destiny.physiqueName
        : appLanguage === 'de'
        ? PHYSIQUE_REGISTRY[destiny.physiqueId]?.germanName || destiny.physiqueName
        : destiny.physiqueName;
    showToast(
      msg(
        `Đã định đoạt thiên mệnh: ${fateLabel} · ${physLabel}!`,
        `Destiny Sealed: ${fateLabel} · ${physLabel}!`,
        `Schicksal besiegelt: ${fateLabel} · ${physLabel}!`
      )
    );
  };

  // 1. If checking auth status initially, show loading portal
  if (authLoading) {
    return (
      <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center text-amber-400 gap-3">
        <Loader2 className="h-10 w-10 animate-spin text-amber-400" />
        <span className="text-xs font-serif font-bold tracking-widest uppercase">
          {msg('Khởi Động Thiên Đạo Quy Tắc...', 'Awakening Heavenly Dao Rules...', 'Erwecke Himmlische Dao-Gesetze...')}
        </span>
      </div>
    );
  }

  // 2. If not logged in with Google, require Google Login
  if (!currentUser) {
    return (
      <GoogleAuthGateway
        onSuccessLogin={() => {}}
        language={appLanguage}
        onLanguageChange={handleChangeLanguage}
      />
    );
  }

  // 3. If logged in but user has no character or chose to create new character
  if (isCreatingCharacter || !cultivator) {
    return (
      <CharacterCreationScreen
        currentUser={currentUser}
        language={appLanguage}
        onCreateCharacter={handleFinishCharacterCreation}
        onCancel={cultivator && isCreatingCharacter ? () => setIsCreatingCharacter(false) : undefined}
      />
    );
  }

  // 4. Main Cultivation Game UI
  return (
    <div className="min-h-screen bg-[#050b11] text-slate-100 flex flex-col font-sans selection:bg-amber-500/20">
      {/* Top Bar with Language Selector and Navigation */}
      <TopBar
        currentLocation={currentLocation}
        onGoToMap={() => navigateTo('WORLD_MAP')}
        language={appLanguage}
        onChangeLanguage={handleChangeLanguage}
        soundEnabled={cultivator.soundEnabled}
        onToggleSound={() => {
          sounds.playHarvest();
          setCultivator(prev => prev ? ({ ...prev, soundEnabled: !prev.soundEnabled }) : null);
        }}
        onResetSave={handleResetSave}
        currentUser={currentUser}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onCloudSave={handleCloudSave}
        onCloudLoad={handleCloudLoad}
        isCloudSaving={isCloudSaving}
        isCloudLoading={isCloudLoading}
        availableRolls={cultivator.availableDestinyRolls || 0}
        hasWorldAccess={cultivator.hasPurchasedWorldAccess}
        hasCharacter={Boolean(cultivator?.name && !isCreatingCharacter)}
        canRerollDestiny={canRerollDestiny}
        onOpenShop={() => setIsPaymentShopOpen(true)}
        onOpenDestinyRoll={handleOpenDestinyRoll}
        onCreateNewCharacter={() => setIsCreatingCharacter(true)}
        onDeleteCharacter={handleDeleteCharacter}
        isRepentanceLocked={isRepentanceLocked}
        nextAutoSaveMs={autoSaveCountdownMs}
      />

      {isRepentanceLocked && (
        <div className="sticky top-16 z-40 w-full bg-purple-950/95 border-b border-purple-400/50 px-4 py-2.5 text-center text-xs text-purple-100 shadow-lg">
          {msg(
            `Đang diện bích Tư Quá Nhai — toàn bộ nút bấm (trừ Đăng nhập/Đăng xuất và Lưu/Tải Đám Mây) bị khóa. Còn lại: ${formatPenanceHMS(penanceRemainingMs)}`,
            `Repentance Cliff Penance active — all buttons except login/logout and Cloud Save/Load are disabled. Remaining: ${formatPenanceHMS(penanceRemainingMs)}`,
            `Reueklippe aktiv — alle Buttons außer Login/Logout und Cloud-Speichern/Laden gesperrt. Verbleibend: ${formatPenanceHMS(penanceRemainingMs)}`
          )}
        </div>
      )}

      {/* Main Content Wrapper — disabled globally during 8-hour Repentance Cliff Penance */}
      <div
        ref={el => {
          if (el) (el as unknown as { inert: boolean }).inert = isRepentanceLocked;
        }}
        className={isRepentanceLocked ? 'pointer-events-none select-none opacity-60 flex-1 flex flex-col' : 'flex-1 flex flex-col'}
      >

      {/* Main Content Area: Driven by World Map and Destinations */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* 1. Main Page: World Map */}
        {currentLocation === 'WORLD_MAP' && (
          <WorldMap
            cultivator={cultivator}
            isDestinyLocked={isDestinyLocked}
            onSelectLocation={navigateTo}
            onAttemptRestrictedLocation={handleAttemptRestrictedLocation}
            onOpenShop={() => setIsPaymentShopOpen(true)}
            onSelectTemperingEnv={handleSelectTemperingEnv}
          />
        )}

        {/* 2. Destination: Cave Abode / Động Phủ */}
        {currentLocation === 'DONGFU' && (
          <DongfuProfile
            cultivator={cultivator}
            canRerollDestiny={canRerollDestiny}
            onReturnToMap={() => navigateTo('WORLD_MAP')}
            onCirculateBreath={handleCirculateBreath}
            breathStreak={breathStreak}
            breathEfficiencyLabel={breathEfficiency.percentLabel}
            breathResetSecondsLeft={breathResetSecondsLeft}
            breathExhausted={breathEfficiency.isExhausted}
            onMinorBreakthrough={handleMinorBreakthrough}
            onTriggerStageQuiz={core => setStageQuizCore(core)}
            onTriggerMajorTribulation={handleTriggerMajorTribulation}
            onTriggerHeartDemonTrial={handleTriggerHeartDemonTrial}
            onGoToSectMarket={() => navigateTo('SECT')}
            onGoToSecretRealm={() => navigateTo('EXPEDITION')}
            onGoToJourney={() => navigateTo('JOURNEY')}
            onStopTempering={() => handleSelectTemperingEnv(null)}
            onTakeMedicinalBath={handleTakeMedicinalBath}
            onEatBeastMeat={handleEatBeastMeat}
            onUnlockDipperNode={handleUnlockDipperNode}
            onBreakthroughDipperStar={handleBreakthroughDipperStar}
            onFeedNatalSword={handleFeedNatalSword}
            onComprehendSwordStele={handleComprehendSwordStele}
            onAbsorbSoulOrb={handleAbsorbSoulOrb}
            onSelectActiveSpirit={handleSelectActiveSpirit}
            onUpgradeSoulBanner={handleUpgradeSoulBanner}
            onChangePhysique={handleChangePhysique}
            onAwakenPhysique={handleAwakenPhysique}
            onEquipSecondaryPhysique={handleEquipSecondaryPhysique}
            onTransformPhysique={handleTransformPhysique}
            onToggleDomain={handleToggleDomain}
            onUpgradeTechnique={handleUpgradeTechnique}
            onResolveTechniqueLayerQuiz={handleResolveTechniqueLayerQuiz}
            onForgetTechnique={handleForgetTechnique}
            techniqueQuizCooldowns={techniqueQuizCooldowns}
            onUpgradeSpiritArray={handleUpgradeSpiritArray}
            onPlantSeed={handlePlantSeed}
            onHarvestPlot={handleHarvestPlot}
            onSpeedUpPlot={handleSpeedUpPlot}
            onCraftPill={handleCraftPill}
            onEquipItem={handleEquipItem}
            onLearnRecipe={handleLearnRecipe}
            onLearnTechnique={handleLearnTechnique}
            onBondBeast={handleBondBeast}
            onFeedBeast={handleFeedBeast}
            onUsePill={handleUsePill}
            onOpenDestinyRoll={handleOpenDestinyRoll}
            onAwakenCore={handleAwakenCore}
          />
        )}

        {/* 3. Destination: Outer Realm */}
        {currentLocation === 'EXPEDITION' && (
          <SecretRealmCanvas
            cultivator={cultivator}
            onReturnToMap={() => navigateTo('WORLD_MAP')}
            onRewardExp={handleRewardExp}
            onConsumeQi={handleConsumeQi}
            onRestoreQi={handleRestoreCombatQi}
            onConsumeRunStamina={handleConsumeRunStamina}
            onUsePill={handleUsePill}
            onResolveBeastMeat={handleResolveBeastMeat}
            onAddSpiritStones={handleAddSpiritStones}
            onAddItem={handleAddItem}
            onIncrementMonsterSlain={handleIncrementMonsterSlain}
            onCombatEvent={handleCombatEvent}
            onOpenStageQuiz={core => setStageQuizCore(core)}
            onRetreatToDongfu={handleRetreatToDongfu}
            onPermanentDeathByBeast={(name, rank) => void handlePermanentDeathByBeast(name, rank)}
            onTechniqueUsed={handleTechniqueUsed}
            onUpdateAutoRestoreConfig={handleUpdateAutoRestoreConfig}
            onLuckyAnomalyTriggered={handleOuterRealmLuckyAnomaly}
            onZoneCleared={zoneId => {
              setCultivator(prev => {
                if (!prev) return null;
                const existing = prev.clearedOuterRealmZoneIds || [];
                if (existing.includes(zoneId)) return prev;
                return {
                  ...prev,
                  clearedOuterRealmZoneIds: [...existing, zoneId]
                };
              });
            }}
          />
        )}

        {/* 4. Destination: Sect & Market */}
        {currentLocation === 'SECT' && (
          <SectMarketplace
            cultivator={cultivator}
            onReturnToMap={() => navigateTo('WORLD_MAP')}
            onEnterSectHall={handleEnterSectHall}
            onClaimMission={handleClaimMission}
            onRefreshMissions={handleRefreshMissions}
            onBuyItem={handleBuyItem}
            onSellItem={handleSellItem}
            onJoinSect={handleJoinSect}
            onLeaveSect={handleLeaveSect}
            onPromoteDiscipleRank={handlePromoteDiscipleRank}
            onSectConquered={handleSectConquered}
            onRaidDefeat={handleRaidDefeat}
            onUpdateSectWorld={handleUpdateSectWorld}
            onCraftPill={handleCraftPill}
            onPlantSeed={handlePlantSeed}
            onHarvestPlot={handleHarvestPlot}
            onSpeedUpPlot={handleSpeedUpPlot}
            onFeedBeast={handleFeedBeast}
            onUpgradeSpiritArray={handleUpgradeSpiritArray}
            onSmeltOre={handleSmeltOre}
            onReforgeEquipment={handleReforgeEquipment}
            onAwakenWeaponCore={() => handleAwakenCore('KHI_TU')}
            onClaimBreathArt={handleClaimBreathArt}
            onClaimLibraryTechnique={handleClaimLibraryTechnique}
            onDonateTechnique={handleDonateTechnique}
          />
        )}

        {/* 5. Destination: Dedicated Secluded Idle Mode */}
        {currentLocation === 'IDLE' && (
          <SecludedIdleView
            cultivator={cultivator}
            sessionStats={idleSessionStats}
            onExitSeclusion={dest => navigateTo(dest)}
          />
        )}

        {/* 6. Destination: Cultivation Journey (Outer Space & Realm Adventure) */}
        {currentLocation === 'JOURNEY' && (
          <CultivationJourney
            cultivator={cultivator}
            onReturnToMap={() => navigateTo('WORLD_MAP')}
            onGoToExpedition={() => navigateTo('EXPEDITION')}
            onApplyJourneyResult={handleApplyJourneyResult}
          />
        )}
      </main>

      {/* Heavenly Tribulation Modal */}
      {tribulationActive.active && (
        <TribulationModal
          cultivator={cultivator}
          target={tribulationActive.target}
          unarmedMode={tribulationActive.unarmedMode}
          language={appLanguage}
          onSuccess={handleMajorTribulationSuccess}
          onFail={handleTribulationFail}
          onStrikeEndured={handleTribulationStrikePassive}
          onCancel={() => setTribulationActive({ active: false, target: 'PHAP_TU', unarmedMode: false })}
        />
      )}

      {/* Stage Breakthrough Quiz Modal (1-10 questions from 4,000-question core bank) */}
      {stageQuizCore && (() => {
        const coreObj = cultivator.cores?.cores?.[stageQuizCore];
        const curSub = coreObj?.subLevel || 3;
        const curMaj = Math.max(0, coreObj?.majorIndex ?? 0);
        const coreLabel =
          stageQuizCore === 'THE_TU'
            ? msg('Thể Tu', 'Corporia', 'Körper')
            : stageQuizCore === 'KHI_TU'
            ? getWeaponCoreLabel(detectEquippedWeaponKind(cultivator), appLanguage)
            : stageQuizCore === 'HON_TU'
            ? msg('Hồn Tu', 'Soul', 'Seele')
            : msg('Pháp Tu', 'Magicka', 'Magicka');
        const nextStage = getStageFromSubLevel(Math.min(10, curSub + 1));
        const nextStageLabel =
          nextStage === 'MID'
            ? msg('Trung Kỳ', 'Mid', 'Mittel')
            : nextStage === 'LATE'
            ? msg('Hậu Kỳ', 'Late', 'Spät')
            : msg('Viên Mãn', 'Peak', 'Spitze');
        return (
          <StageBreakthroughQuizModal
            coreType={stageQuizCore}
            coreLabel={coreLabel}
            currentMajorIndex={curMaj}
            currentSubLevel={curSub}
            targetStageLabel={nextStageLabel}
            language={appLanguage}
            onSuccess={handleStageQuizSuccess}
            onFail={handleStageQuizFail}
            onCancel={() => setStageQuizCore(null)}
          />
        );
      })()}

      {/* Soul Core Heart Demon Trial Modal */}
      {heartDemonOpen && (
        <HeartDemonModal
          cultivator={cultivator}
          language={appLanguage}
          onSuccess={handleHeartDemonSuccess}
          onCancel={() => setHeartDemonOpen(false)}
        />
      )}

      {/* Seclusion / Offline Gains Modal */}
      {offlineReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4">
          <div className="w-full max-w-md p-6 rounded-2xl bg-slate-900 border border-amber-500/40 shadow-2xl flex flex-col gap-4 text-center animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 mx-auto text-amber-400">
              <Sparkles className="h-6 w-6" />
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-slate-100">
                {msg('Xuất Quan Kết Toán Tu Vi', 'Seclusion Gains Summary', 'Rückkehr aus der Abgeschiedenheit')}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {msg(
                  `Trong thời gian đạo hữu rời đi ${Math.floor(offlineReport.offlineSec / 60)} phút ${offlineReport.offlineSec % 60} giây, đan điền vẫn không ngừng hấp thụ linh khí thiên địa.`,
                  `While you were away for ${Math.floor(offlineReport.offlineSec / 60)}m ${offlineReport.offlineSec % 60}s, your dantian continued drawing ambient Spirit Qi.`,
                  `Während deiner Abwesenheit (${Math.floor(offlineReport.offlineSec / 60)}m ${offlineReport.offlineSec % 60}s) sammelte dein Dantian weiter Qi.`
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 my-2">
              <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                <span className="text-[11px] text-slate-400 block mb-0.5">
                  {msg('Tu Vi Tụ Đắc', 'Cultivation EXP', 'Gesammelte EXP')}
                </span>
                <span className="font-mono text-cyan-300 font-bold text-sm">+{offlineReport.expGained}</span>
              </div>
              <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                <span className="text-[11px] text-slate-400 block mb-0.5">
                  {msg('Linh Thạch Thu Thập', 'Spirit Stones', 'Geiststeine')}
                </span>
                <span className="font-mono text-amber-300 font-bold text-sm">+{offlineReport.stonesGained}</span>
              </div>
            </div>

            <button
              onClick={() => {
                sounds.playHarvest();
                setOfflineReport(null);
              }}
              className="w-full py-2.5 rounded-xl bg-amber-500/20 text-amber-200 border border-amber-500/40 text-xs font-semibold hover:bg-amber-500/30 transition-colors cursor-pointer"
            >
              {msg('Thu Nhận Linh Lực & Tiếp Tục', 'Claim Gains & Continue', 'Fortschritt einsammeln')}
            </button>
          </div>
        </div>
      )}

      {/* Destiny Roll / Providence Reroll Modal */}
      <DestinyRollModal
        isOpen={isDestinyRollOpen}
        onClose={() => setIsDestinyRollOpen(false)}
        onConfirmDestiny={handleConfirmDestiny}
        initialDestiny={cultivator.destiny}
        availableRolls={cultivator.availableDestinyRolls || 0}
        onConsumeRoll={handleConsumeRoll}
        onOpenShop={() => setIsPaymentShopOpen(true)}
        onNotifyGoodRoll={showToast}
        language={appLanguage}
      />

      {/* Payment Shop Modal */}
      <PaymentShopModal
        isOpen={isPaymentShopOpen}
        onClose={() => setIsPaymentShopOpen(false)}
        onSuccessPurchase={handleSuccessPurchase}
        onClaimAptitudePill={handleClaimAptitudePill}
        isDestinyLocked={isDestinyLocked}
        aptitudeProgressPercent={cultivator.aptitudePillProgressPercent || 0}
        currentRolls={cultivator.availableDestinyRolls || 0}
        hasWorldAccess={cultivator.hasPurchasedWorldAccess}
        language={appLanguage}
        userId={currentUser.uid}
      />

      {/* World Map Access Limit Modal */}
      <WorldAccessLimitModal
        isOpen={restrictedLocationModal.isOpen}
        onClose={() => setRestrictedLocationModal({ isOpen: false, locationName: '' })}
        onOpenShop={() => {
          setRestrictedLocationModal({ isOpen: false, locationName: '' });
          setIsPaymentShopOpen(true);
        }}
        onGoToDongfu={() => {
          setRestrictedLocationModal({ isOpen: false, locationName: '' });
          setCurrentLocation('DONGFU');
        }}
        language={appLanguage}
        attemptedLocationName={restrictedLocationModal.locationName}
        dailyFreeRollsRemaining={cultivator.availableDestinyRolls || 0}
        isDestinyLocked={isDestinyLocked}
      />

      {/* Delete Character Confirmation Modal */}
      <DeleteCharacterConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDeleteCharacter}
        characterName={cultivator.name}
        realmName={
          cultivator.magicka.majorIndex >= 0
            ? `${msg('Tầng', 'Tier', 'Stufe')} ${cultivator.magicka.majorIndex + 1} · ${cultivator.magicka.stage}`
            : msg('Phàm Nhân', 'Mortal', 'Sterblicher')
        }
        physiqueName={
          appLanguage === 'en'
            ? cultivator.specialPhysique?.englishName || cultivator.specialPhysique?.name || 'Mortal Body'
            : appLanguage === 'de'
            ? cultivator.specialPhysique?.germanName || cultivator.specialPhysique?.name || 'Sterblicher Körper'
            : cultivator.specialPhysique?.name || 'Phàm Căn'
        }
        isDeleting={isDeletingCharacter}
        language={appLanguage}
      />

      {/* Reincarnate / Reset Save Confirmation Modal */}
      <ConfirmModal
        isOpen={isResetConfirmModalOpen}
        onClose={() => setIsResetConfirmModalOpen(false)}
        onConfirm={handleConfirmResetSave}
        title={appLanguage === 'vi' ? 'Bắt Đầu Chuyển Thế Luân Hồi' : appLanguage === 'de' ? 'Wiedergeburt beginnen' : 'Begin Reincarnation'}
        message={appLanguage === 'vi' 
          ? 'Đạo hữu có chắc chắn muốn luân hồi chuyển thế? Toàn bộ tiến độ tu vi và vật phẩm trên thiết bị sẽ được làm mới lại từ đầu.'
          : appLanguage === 'de'
          ? 'Möchten Sie wirklich wiedergeboren werden? Alle Fortschritte werden zurückgesetzt.'
          : 'Are you sure you want to begin reincarnation? All local progress and items will be reset.'}
        confirmLabel={appLanguage === 'vi' ? 'Luân Hồi Tái Sinh' : appLanguage === 'de' ? 'Wiedergeburt' : 'Reincarnate'}
        isDestructive={true}
        language={appLanguage}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 bg-slate-900/95 border border-amber-500/40 text-amber-200 text-xs rounded-xl shadow-xl backdrop-blur-xs animate-in fade-in slide-in-from-bottom-2">
          <Sparkles className="h-4 w-4 text-amber-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full py-4 border-t border-slate-900 text-center text-xs text-slate-500">
        {msg('Overmortal Tu Tiên · Thế Giới Tu Tiên Chân Thực', 'Overmortal Cultivation · Immortal Dao Chronicles', 'Overmortal Kultivierung · Chroniken des Dao')}
      </footer>
      </div>
    </div>
  );
}
