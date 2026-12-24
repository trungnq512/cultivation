import React, { useState, useEffect } from 'react';
import { 
  CultivatorState, 
  InventoryItem, 
  AlchemyRecipe, 
  SpecialPhysique,
  AppLanguage 
} from './types/cultivation';
import { 
  STAGE_EXP_TABLE,
  SUB_LEVEL_EXP_TABLE,
  MAGICKA_REALMS,
  CORPORIA_REALMS,
  DEFAULT_TECHNIQUES, 
  INITIAL_INVENTORY, 
  DEFAULT_SPIRIT_BEAST, 
  DEFAULT_MISSIONS,
  SPECIAL_PHYSIQUES,
  hasActiveTechnique,
  getStageFromSubLevel,
  getMaxExpForSubLevel
} from './utils/cultivationData';
import { PHYSIQUE_REGISTRY } from './features/physique/registry';
import { sounds } from './utils/audio';
import { getT } from './utils/i18n';
import { TopBar } from './components/TopBar';
import { WorldMap } from './components/WorldMap';
import { DongfuProfile } from './components/DongfuProfile';
import { SecretRealmCanvas } from './components/SecretRealmCanvas';
import { SectMarketplace } from './components/SectMarketplace';
import { TribulationModal } from './components/TribulationModal';
import { DestinyRollModal } from './components/DestinyRollModal';
import { GoogleAuthGateway } from './components/GoogleAuthGateway';
import { CharacterCreationScreen } from './components/CharacterCreationScreen';
import { PaymentShopModal } from './components/PaymentShopModal';
import { WorldAccessLimitModal } from './components/WorldAccessLimitModal';
import { DeleteCharacterConfirmModal } from './components/DeleteCharacterConfirmModal';
import { ConfirmModal } from './components/ConfirmModal';
import { getDefaultDestiny, getEmptyMortalDestiny } from './features/providence/registry';
import { CharacterDestiny } from './features/providence/types';
import { CoreType, CultivationCoresState } from './features/cores/types';
import { 
  getInitialCoresState, 
  calculateFocusEfficiency, 
  calculateFoundationCapacity, 
  calculateCultivationBurden, 
  calculateCoreSynchronization, 
  detectCoreSynergiesAndConflicts, 
  checkCoreActivationRequirements 
} from './features/cores/core-engine';
import { Sparkles, Map, Loader2 } from 'lucide-react';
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

  return {
    ...state,
    gender: state.gender || 'MALE',
    techniques: uniqueTechs.length > 0 ? uniqueTechs : DEFAULT_TECHNIQUES,
    inventory: Array.isArray(state.inventory) ? state.inventory : INITIAL_INVENTORY,
    sectMissions: Array.isArray(state.sectMissions) ? state.sectMissions : DEFAULT_MISSIONS,
    herbPlots: Array.isArray(state.herbPlots) && state.herbPlots.length > 0 ? state.herbPlots : DEFAULT_HERB_PLOTS,
    equipment: state.equipment || { weapon: null, robe: null, ring: null, treasure: null },
    spiritBeast: state.spiritBeast || DEFAULT_SPIRIT_BEAST,
    destiny: state.destiny || getDefaultDestiny(),
    cores: state.cores?.cores ? state.cores : getInitialCoresState('PHAP_TU'),
    physiqueState: {
      ...physiqueState,
      unlockedPassives: Array.isArray(physiqueState.unlockedPassives) ? physiqueState.unlockedPassives : [],
      unlockedActives: Array.isArray(physiqueState.unlockedActives) ? physiqueState.unlockedActives : [],
      cooldowns: physiqueState.cooldowns || {}
    },
    spiritStones: typeof state.spiritStones === 'number' ? state.spiritStones : 0,
    daoPoints: typeof state.daoPoints === 'number' ? state.daoPoints : 0,
    sectContribution: typeof state.sectContribution === 'number' ? state.sectContribution : 0,
    totalMonstersSlain: typeof state.totalMonstersSlain === 'number' ? state.totalMonstersSlain : 0,
    totalPillsCrafted: typeof state.totalPillsCrafted === 'number' ? state.totalPillsCrafted : 0,
    lastOnlineTimestamp: typeof state.lastOnlineTimestamp === 'number' ? state.lastOnlineTimestamp : Date.now(),
    spiritArrayLevel: typeof state.spiritArrayLevel === 'number' ? state.spiritArrayLevel : 1,
    soundEnabled: typeof state.soundEnabled === 'boolean' ? state.soundEnabled : true,
    availableDestinyRolls: typeof state.availableDestinyRolls === 'number' ? state.availableDestinyRolls : 5,
    hasPurchasedWorldAccess: Boolean(state.hasPurchasedWorldAccess)
  };
};

export default function App() {
  const [currentLocation, setCurrentLocation] = useState<'WORLD_MAP' | 'DONGFU' | 'EXPEDITION' | 'SECT'>('WORLD_MAP');
  const [tribulationActive, setTribulationActive] = useState<{ active: boolean; path: 'MAGICKA' | 'CORPORIA' }>({
    active: false,
    path: 'MAGICKA'
  });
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

  const t = getT(appLanguage);

  const showToast = (msg: string) => {
    setToastMessage(msg);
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
      const techBonus = cultivator.techniques.reduce((acc, te) => acc + (te.bonus.qiRate || 0) * te.currentLayer, 0);
      const qiRate = hasTech ? (2.0 + cultivator.spiritArrayLevel * 1.5 + techBonus + cultivator.spiritBeast.bonusQiRate + (cultivator.specialPhysique?.modifiers?.qiRateBonus || 0)) : 0;
      const totalExp = Math.floor(cappedSec * qiRate * 0.8);
      const stonesGained = Math.floor(cappedSec * 0.25);

      setCultivator(prev => {
        if (!prev) return null;
        const nextMagicka = { ...prev.magicka };
        const nextCorporia = { ...prev.corporia };

        if (hasTech) {
          if (prev.primaryPath === 'MAGICKA') {
            if (nextMagicka.majorIndex >= 0) {
              nextMagicka.currentExp = Math.min(nextMagicka.maxExp, nextMagicka.currentExp + totalExp);
            }
          } else if (prev.primaryPath === 'CORPORIA') {
            if (nextCorporia.majorIndex >= 0) {
              nextCorporia.currentExp = Math.min(nextCorporia.maxExp, nextCorporia.currentExp + totalExp);
            }
          } else {
            const half = Math.floor(totalExp / 2);
            if (nextMagicka.majorIndex >= 0) {
              nextMagicka.currentExp = Math.min(nextMagicka.maxExp, nextMagicka.currentExp + half);
            }
            if (nextCorporia.majorIndex >= 0) {
              nextCorporia.currentExp = Math.min(nextCorporia.maxExp, nextCorporia.currentExp + half);
            }
          }
        }

        return {
          ...prev,
          magicka: nextMagicka,
          corporia: nextCorporia,
          spiritStones: prev.spiritStones + stonesGained,
          lastOnlineTimestamp: now
        };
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
            
            // Check daily 5 free rolls
            if (updated.lastDailyFreeRollDate !== today) {
              updated.availableDestinyRolls = (updated.availableDestinyRolls || 0) + 5;
              updated.lastDailyFreeRollDate = today;
              saveCultivatorToCloud(user.uid, user.uid, updated).catch(console.error);
              showToast('Đã nhận 5 lượt quay Thiên Mệnh miễn phí của ngày hôm nay!');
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
      showToast(`Đăng nhập thành công: ${user.displayName || user.email}`);
    } catch (e) {
      console.error(e);
      showToast('Đăng nhập thất bại. Vui lòng thử lại.');
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      setCurrentUser(null);
      showToast('Đã đăng xuất tài khoản.');
    } catch (e) {
      console.error(e);
    }
  };

  const handleCloudSave = async () => {
    if (!currentUser) {
      showToast('Cần đăng nhập Google để lưu dữ liệu lên đám mây.');
      return;
    }
    if (!cultivator) {
      showToast('Chưa có nhân vật để lưu lên đám mây.');
      return;
    }
    setIsCloudSaving(true);
    try {
      await saveCultivatorToCloud(currentUser.uid, currentUser.uid, cultivator);
      sounds.playMeditationGong();
      showToast('Đã lưu hồ sơ tu vi lên đám mây thành công!');
    } catch (e) {
      console.error(e);
      showToast('Lỗi khi lưu lên đám mây.');
    } finally {
      setIsCloudSaving(false);
    }
  };

  const handleCloudLoad = async () => {
    if (!currentUser) {
      showToast('Cần đăng nhập Google để tải dữ liệu từ đám mây.');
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
        showToast('Đã khôi phục hồ sơ tu vi từ đám mây!');
      } else {
        showToast('Chưa tìm thấy bản lưu nào trên đám mây.');
      }
    } catch (e) {
      console.error(e);
      showToast('Lỗi khi tải từ đám mây.');
    } finally {
      setIsCloudLoading(false);
    }
  };

  // Character Creation Finisher
  const handleFinishCharacterCreation = async (newCultivator: CultivatorState) => {
    const updated = { ...newCultivator, language: appLanguage };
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
    showToast(`Khởi tạo nhân vật [${updated.name}] thành công! Nhận 5 lượt quay Thiên Mệnh.`);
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

  // Success Purchase from Payment Shop
  const handleSuccessPurchase = async (rollsAdded: number, unlockWorld: boolean) => {
    setCultivator(prev => {
      if (!prev) return null;
      const updated = {
        ...prev,
        availableDestinyRolls: (prev.availableDestinyRolls || 0) + rollsAdded,
        hasPurchasedWorldAccess: prev.hasPurchasedWorldAccess || unlockWorld
      };
      if (currentUser) {
        saveCultivatorToCloud(currentUser.uid, currentUser.uid, updated).catch(console.error);
      }
      return updated;
    });
    showToast(`Nạp thành công +${rollsAdded} lượt quay Thiên Mệnh!`);
  };

  // Handle attempt to access restricted world locations
  const handleAttemptRestrictedLocation = (locationName: string) => {
    setRestrictedLocationModal({
      isOpen: true,
      locationName
    });
  };

  // Main 1-Second Idle Game Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setCultivator(prev => {
        if (!prev) return null;
        const hasTech = hasActiveTechnique(prev.techniques);
        if (!hasTech) {
          return {
            ...prev,
            lastOnlineTimestamp: Date.now()
          };
        }

        const techBonus = prev.techniques.reduce((acc, te) => acc + (te.bonus.qiRate || 0) * te.currentLayer, 0);
        const qiPerSec = 2.0 + prev.spiritArrayLevel * 1.5 + techBonus + prev.spiritBeast.bonusQiRate + (prev.specialPhysique?.modifiers?.qiRateBonus || 0);

        const nextMagicka = { ...prev.magicka };
        const nextCorporia = { ...prev.corporia };

        if (prev.primaryPath === 'MAGICKA') {
          if (nextMagicka.majorIndex >= 0) {
            nextMagicka.currentExp = Math.min(nextMagicka.maxExp, nextMagicka.currentExp + qiPerSec);
          }
        } else if (prev.primaryPath === 'CORPORIA') {
          if (nextCorporia.majorIndex >= 0) {
            nextCorporia.currentExp = Math.min(nextCorporia.maxExp, nextCorporia.currentExp + qiPerSec);
          }
        } else {
          // DUAL (Song Tu): Both gain, but maxExp is doubled (x2 Linh Khí required)
          const split = qiPerSec / 2;
          if (nextMagicka.majorIndex >= 0) {
            nextMagicka.currentExp = Math.min(nextMagicka.maxExp, nextMagicka.currentExp + split);
          }
          if (nextCorporia.majorIndex >= 0) {
            nextCorporia.currentExp = Math.min(nextCorporia.maxExp, nextCorporia.currentExp + split);
          }
        }

        return {
          ...prev,
          magicka: nextMagicka,
          corporia: nextCorporia,
          lastOnlineTimestamp: Date.now()
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Circulate Breath of Dao (Thổ Nạp Tụ Khí) - Requires active martial technique / gongfa
  const handleCirculateBreath = () => {
    if (!cultivator) return;
    if (!hasActiveTechnique(cultivator.techniques)) {
      sounds.playHarvest();
      showToast('Chưa có Tuyệt Kĩ Võ Học hoặc Công Pháp! Không thể Thổ Nạp Tụ Khí.');
      return;
    }

    const gainExp = Math.floor(35 + Math.random() * 25);
    const gotEpiphany = Math.random() < 0.2;
    const stoneBonus = gotEpiphany ? Math.floor(15 + Math.random() * 20) : 0;
    const daoBonus = gotEpiphany ? 10 : 0;

    setCultivator(prev => {
      if (!prev) return null;
      const nextMagicka = { ...prev.magicka };
      const nextCorporia = { ...prev.corporia };

      if (prev.primaryPath === 'MAGICKA' || prev.primaryPath === 'DUAL') {
        if (nextMagicka.majorIndex >= 0) {
          nextMagicka.currentExp = Math.min(nextMagicka.maxExp, nextMagicka.currentExp + gainExp);
        }
      }
      if (prev.primaryPath === 'CORPORIA' || prev.primaryPath === 'DUAL') {
        if (nextCorporia.majorIndex >= 0) {
          nextCorporia.currentExp = Math.min(nextCorporia.maxExp, nextCorporia.currentExp + gainExp);
        }
      }

      const nextMissions = (Array.isArray(prev.sectMissions) ? prev.sectMissions : DEFAULT_MISSIONS).map(m => {
        if (m.type === 'MEDITATE' && !m.completed) {
          const nextProg = m.progress + 1;
          return { ...m, progress: nextProg, completed: nextProg >= m.target };
        }
        return m;
      });

      return {
        ...prev,
        magicka: nextMagicka,
        corporia: nextCorporia,
        spiritStones: prev.spiritStones + stoneBonus,
        daoPoints: prev.daoPoints + daoBonus,
        sectMissions: nextMissions
      };
    });

    if (gotEpiphany) {
      sounds.playBreakthrough();
      showToast(`Đột ngột ngộ đạo! Nhận +${gainExp} Tu Vi, +${stoneBonus} Linh Thạch, +10 Điểm Ngộ Đạo.`);
    }
  };

  // Initiate Immortal Path (Phàm Nhân Khai Mở Tiên Lộ)
  const handleInitiateImmortalPath = (path: 'MAGICKA' | 'CORPORIA' | 'DUAL') => {
    if (!cultivator) return;
    if (!hasActiveTechnique(cultivator.techniques)) {
      showToast('Chưa có Tuyệt Kĩ Võ Học hoặc Công Pháp! Hãy lĩnh ngộ công pháp trước khi khai mở tiên lộ.');
      return;
    }

    sounds.playBreakthrough();
    const isDual = cultivator.primaryPath === 'DUAL' || path === 'DUAL';

    setCultivator(prev => {
      if (!prev) return null;
      const nextMagicka = { ...prev.magicka };
      const nextCorporia = { ...prev.corporia };

      if (path === 'MAGICKA' || path === 'DUAL') {
        if (nextMagicka.majorIndex < 0) {
          nextMagicka.majorIndex = 0; // Luyện Khí Kỳ
          nextMagicka.subLevel = 1;   // Bậc 1
          nextMagicka.stage = 'EARLY';
          nextMagicka.currentExp = 0;
          nextMagicka.maxExp = getMaxExpForSubLevel(0, 1, isDual);
        }
      }

      if (path === 'CORPORIA' || path === 'DUAL') {
        if (nextCorporia.majorIndex < 0) {
          nextCorporia.majorIndex = 0; // Thông Mạch Kỳ
          nextCorporia.subLevel = 1;   // Bậc 1
          nextCorporia.stage = 'EARLY';
          nextCorporia.currentExp = 0;
          nextCorporia.maxExp = getMaxExpForSubLevel(0, 1, isDual);
        }
      }

      return {
        ...prev,
        magicka: nextMagicka,
        corporia: nextCorporia,
        title: prev.gender === 'MALE' ? 'Tiên Đạo Sơ Tâm' : 'Ngọc Nữ Vấn Đạo',
        baseVitality: prev.baseVitality + 100,
        baseQi: prev.baseQi + 60,
        baseDharmaAtk: prev.baseDharmaAtk + 15,
        basePhysAtk: prev.basePhysAtk + 15
      };
    });

    showToast(path === 'MAGICKA'
      ? 'Dẫn khí nhập thể thành công! Thoát thai hoán cốt, chính thức bước vào Luyện Khí Kỳ Tầng 1!'
      : path === 'CORPORIA'
      ? 'Khai thông kinh mạch thành công! Khí huyết bùng nổ, chính thức bước vào Thông Mạch Kỳ Tầng 1!'
      : 'Khai mở Pháp Thể Tiên Lộ thành công!'
    );
  };

  // Switch Cultivation Path (Pháp Tu / Thể Tu / Đồng Tu - Linh khí x2)
  const handleSetPrimaryPath = (path: 'MAGICKA' | 'CORPORIA' | 'DUAL') => {
    const isDual = path === 'DUAL';
    setCultivator(prev => {
      if (!prev) return null;
      const nextMagicka = {
        ...prev.magicka,
        maxExp: getMaxExpForSubLevel(prev.magicka.majorIndex, prev.magicka.subLevel || 1, isDual)
      };
      const nextCorporia = {
        ...prev.corporia,
        maxExp: getMaxExpForSubLevel(prev.corporia.majorIndex, prev.corporia.subLevel || 1, isDual)
      };
      return {
        ...prev,
        primaryPath: path,
        magicka: nextMagicka,
        corporia: nextCorporia
      };
    });

    showToast(isDual 
      ? 'Đã chọn Pháp Thể Đồng Tu (Tiêu hao Linh Khí x2 để tu luyện song song cả Pháp & Thể).'
      : path === 'MAGICKA'
      ? 'Đã chuyển định hướng: Chuyên Tâm Pháp Tu.'
      : 'Đã chuyển định hướng: Chuyên Tâm Thể Tu.'
    );
  };

  // Sub-Level Minor Breakthrough (10 Bậc mỗi Đại Cảnh Giới: 3 Sơ Kỳ, 3 Trung Kỳ, 3 Hậu Kỳ, 1 Viên Mãn)
  const handleMinorBreakthrough = (path: 'MAGICKA' | 'CORPORIA') => {
    if (!cultivator) return;
    sounds.playBreakthrough();
    const isDual = cultivator.primaryPath === 'DUAL';

    setCultivator(prev => {
      if (!prev) return null;
      const targetRealm = path === 'MAGICKA' ? { ...prev.magicka } : { ...prev.corporia };
      if (targetRealm.majorIndex < 0) return prev;

      const curSubLevel = targetRealm.subLevel || 1;
      if (curSubLevel < 10) {
        const nextSubLevel = curSubLevel + 1;
        const nextStage = getStageFromSubLevel(nextSubLevel);
        const prevStage = targetRealm.stage;

        targetRealm.subLevel = nextSubLevel;
        targetRealm.stage = nextStage;
        targetRealm.currentExp = 0;
        targetRealm.maxExp = getMaxExpForSubLevel(targetRealm.majorIndex, nextSubLevel, isDual);

        if (nextStage !== prevStage) {
          const stageNames = { EARLY: 'Sơ Kỳ', MID: 'Trung Kỳ', LATE: 'Hậu Kỳ', PEAK: 'Viên Mãn Đỉnh Phong' };
          showToast(`🔥 Đột phá bình cảnh giai đoạn! Tiến nhập [${stageNames[nextStage]}] Bậc ${nextSubLevel}/10!`);
        } else {
          showToast(`⚡ Tiểu đột phá thành công! Tiến cảnh tới Bậc ${nextSubLevel}/10.`);
        }

        return {
          ...prev,
          [path === 'MAGICKA' ? 'magicka' : 'corporia']: targetRealm,
          baseVitality: prev.baseVitality + 50,
          baseQi: prev.baseQi + 30,
          baseDharmaAtk: prev.baseDharmaAtk + (path === 'MAGICKA' ? 12 : 5),
          basePhysAtk: prev.basePhysAtk + (path === 'CORPORIA' ? 12 : 5),
          baseDharmaDef: prev.baseDharmaDef + 5,
          basePhysDef: prev.basePhysDef + 5
        };
      }
      return prev;
    });
  };

  // Trigger Major Tribulation Modal
  const handleTriggerMajorTribulation = (path: 'MAGICKA' | 'CORPORIA') => {
    setTribulationActive({ active: true, path });
  };

  // Major Realm Breakthrough Success
  const handleMajorTribulationSuccess = () => {
    const path = tribulationActive.path;
    setTribulationActive({ active: false, path });
    const isDual = cultivator?.primaryPath === 'DUAL';

    setCultivator(prev => {
      if (!prev) return null;
      const targetRealm = path === 'MAGICKA' ? { ...prev.magicka } : { ...prev.corporia };
      targetRealm.majorIndex += 1;
      targetRealm.subLevel = 1;
      targetRealm.stage = 'EARLY';
      targetRealm.currentExp = 0;
      targetRealm.maxExp = getMaxExpForSubLevel(targetRealm.majorIndex, 1, isDual);

      const realms = path === 'MAGICKA' ? MAGICKA_REALMS : CORPORIA_REALMS;
      const newRealmName = realms[targetRealm.majorIndex]?.vietnameseName || 'Đại Cảnh Giới Mới';

      showToast(`🎉 Thiên kiếp vượt qua mỹ mãn! Bước vào đại cảnh giới [${newRealmName}] Bậc 1/10!`);

      return {
        ...prev,
        [path === 'MAGICKA' ? 'magicka' : 'corporia']: targetRealm,
        baseVitality: Math.floor(prev.baseVitality * 1.6),
        baseQi: Math.floor(prev.baseQi * 1.6),
        baseDharmaAtk: Math.floor(prev.baseDharmaAtk * 1.5),
        basePhysAtk: Math.floor(prev.basePhysAtk * 1.5),
        baseDharmaDef: Math.floor(prev.baseDharmaDef * 1.4),
        basePhysDef: Math.floor(prev.basePhysDef * 1.4),
        daoPoints: prev.daoPoints + 200,
        spiritStones: prev.spiritStones + 500
      };
    });
  };

  // Secret Realm Rewards
  const handleRewardExp = (amount: number, path: 'MAGICKA' | 'CORPORIA') => {
    setCultivator(prev => {
      if (!prev) return null;
      const nextMagicka = { ...prev.magicka };
      const nextCorporia = { ...prev.corporia };

      if (path === 'MAGICKA') {
        nextMagicka.currentExp = Math.min(nextMagicka.maxExp, nextMagicka.currentExp + amount);
      } else {
        nextCorporia.currentExp = Math.min(nextCorporia.maxExp, nextCorporia.currentExp + amount);
      }

      return {
        ...prev,
        magicka: nextMagicka,
        corporia: nextCorporia
      };
    });
  };

  const handleAddSpiritStones = (amount: number) => {
    setCultivator(prev => prev ? { ...prev, spiritStones: prev.spiritStones + amount } : null);
  };

  const handleAddItem = (newItem: InventoryItem) => {
    setCultivator(prev => {
      if (!prev) return null;
      const curInv = Array.isArray(prev.inventory) ? prev.inventory : [];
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

  // Dongfu Herb Garden Actions
  const handlePlantSeed = (plotId: number, seedId: string) => {
    setCultivator(prev => {
      if (!prev) return null;
      const plots = Array.isArray(prev.herbPlots) && prev.herbPlots.length > 0 ? prev.herbPlots : DEFAULT_HERB_PLOTS;
      return {
        ...prev,
        herbPlots: plots.map(p =>
          p.id === plotId
            ? { ...p, seedId, plantedAt: Date.now(), duration: 20 }
            : p
        )
      };
    });
    showToast(`Đã gieo trồng hạt giống vào ô đất #${plotId}.`);
  };

  const handleHarvestPlot = (plotId: number) => {
    if (!cultivator) return;
    const plots = Array.isArray(cultivator.herbPlots) ? cultivator.herbPlots : [];
    const plot = plots.find(p => p.id === plotId);
    if (!plot || !plot.seedId) return;

    sounds.playHarvest();
    handleAddItem({
      id: 'herb_spirit_grass',
      name: 'Spirit Gathering Grass',
      vietnameseName: 'Tụ Linh Thảo',
      category: 'HERB',
      quality: 'COMMON',
      count: 2,
      description: 'Hái từ dược viên động phủ.'
    });

    setCultivator(prev => prev ? ({
      ...prev,
      herbPlots: (Array.isArray(prev.herbPlots) ? prev.herbPlots : DEFAULT_HERB_PLOTS).map(p =>
        p.id === plotId ? { ...p, seedId: null, plantedAt: null, duration: 0 } : p
      )
    }) : null);
    showToast(`Thu hoạch thành công +2 Tụ Linh Thảo!`);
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
    showToast(`Tụ Linh Trận thăng cấp lên Bậc ${cultivator.spiritArrayLevel + 1}!`);
  };

  // Alchemy Crafting
  const handleCraftPill = (recipe: AlchemyRecipe, qualityBonus: number): boolean => {
    const success = Math.random() < (recipe.baseSuccessRate + qualityBonus);

    setCultivator(prev => {
      if (!prev) return null;
      const nextInv = [...prev.inventory];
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
            category: 'PILL',
            quality: 'RARE',
            count: 1,
            description: recipe.description
          });
        }
      }

      return {
        ...prev,
        inventory: nextInv,
        totalPillsCrafted: prev.totalPillsCrafted + (success ? 1 : 0)
      };
    });

    return success;
  };

  // Equip Item
  const handleEquipItem = (item: InventoryItem) => {
    if (!item.equipSlot) return;
    sounds.playSwordSlash();

    setCultivator(prev => {
      if (!prev) return null;
      const slot = item.equipSlot!.toLowerCase() as keyof typeof prev.equipment;
      return {
        ...prev,
        equipment: {
          ...prev.equipment,
          [slot]: item
        }
      };
    });
    showToast(`Đã trang bị [${item.vietnameseName}]!`);
  };

  // Consume Pill
  const handleUsePill = (item: InventoryItem) => {
    sounds.playPillCraft();
    setCultivator(prev => {
      if (!prev) return null;
      const nextInv = (Array.isArray(prev.inventory) ? prev.inventory : []).map(i =>
        i.id === item.id ? { ...i, count: Math.max(0, i.count - 1) } : i
      );

      const nextMagicka = { ...prev.magicka };
      const nextCorporia = { ...prev.corporia };

      if (item.effect?.expMagicka || item.effect?.expCorporia) {
        if (item.effect.expMagicka) {
          nextMagicka.currentExp = Math.min(nextMagicka.maxExp, nextMagicka.currentExp + item.effect.expMagicka);
        }
        if (item.effect.expCorporia) {
          nextCorporia.currentExp = Math.min(nextCorporia.maxExp, nextCorporia.currentExp + item.effect.expCorporia);
        }
        showToast(`Đã dùng [${item.vietnameseName}]! Tăng tu vi đan điền.`);
      } else if (item.id === 'pill_qi_condensing') {
        nextMagicka.currentExp = Math.min(nextMagicka.maxExp, nextMagicka.currentExp + 250);
        showToast('Uống Tụ Khí Đan! +250 Tu Vi Pháp Tu.');
      } else if (item.id === 'pill_bone_tempering') {
        nextCorporia.currentExp = Math.min(nextCorporia.maxExp, nextCorporia.currentExp + 300);
        showToast('Uống Thối Cốt Đan! +300 Tu Vi Thể Tu.');
      }

      return {
        ...prev,
        magicka: nextMagicka,
        corporia: nextCorporia,
        inventory: nextInv
      };
    });
  };

  // Feed Spirit Beast
  const handleFeedBeast = () => {
    if (!cultivator || cultivator.spiritStones < 100) return;
    sounds.playHarvest();

    setCultivator(prev => prev ? ({
      ...prev,
      spiritStones: prev.spiritStones - 100,
      spiritBeast: {
        ...prev.spiritBeast,
        level: Math.min(prev.spiritBeast.maxLevel, prev.spiritBeast.level + 1),
        bonusQiRate: prev.spiritBeast.bonusQiRate + 0.5,
        bonusAtk: prev.spiritBeast.bonusAtk + 5,
        affinity: Math.min(100, prev.spiritBeast.affinity + 2)
      }
    }) : null);
    showToast(`Linh thú đã thăng lên Cấp ${cultivator.spiritBeast.level + 1}!`);
  };

  // Upgrade Technique
  const handleUpgradeTechnique = (techId: string) => {
    setCultivator(prev => {
      if (!prev) return null;
      const curTechs = Array.isArray(prev.techniques) ? prev.techniques : [];
      const tech = curTechs.find(te => te.id === techId);
      if (!tech) return prev;

      const cost = tech.costDaoPoints * (tech.currentLayer + 1);
      if (prev.daoPoints < cost || tech.currentLayer >= tech.maxLayer) return prev;

      const nextTechs = curTechs.map(te =>
        te.id === techId ? { ...te, currentLayer: te.currentLayer + 1 } : te
      );

      showToast(`Đã tham ngộ [${tech.vietnameseName}] Tầng ${tech.currentLayer + 1}!`);

      return {
        ...prev,
        daoPoints: prev.daoPoints - cost,
        techniques: nextTechs
      };
    });
  };

  // Change Special Physique (Thể chất đặc thù)
  const handleChangePhysique = (physiqueId: string) => {
    const def = PHYSIQUE_REGISTRY[physiqueId];
    if (!def) return;

    setCultivator(prev => prev ? ({
      ...prev,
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
    showToast(`Đã thức tỉnh thể chất: ${def.vietnameseName}!`);
  };

  // Awaken Physique to next stage
  const handleAwakenPhysique = () => {
    if (!cultivator) return;
    const currentPrimary = PHYSIQUE_REGISTRY[cultivator.specialPhysique?.id] || PHYSIQUE_REGISTRY['physique_nine_yang'];
    const curStage = cultivator.physiqueState?.awakeningStage || 1;
    const nextStage = currentPrimary.awakeningStages.find(s => s.stage === curStage + 1);

    if (!nextStage) {
      showToast('Thể chất đã đạt tới đại viên mãn tối cao!');
      return;
    }

    if (cultivator.daoPoints < nextStage.requiredDaoPoints) {
      showToast(`Không đủ điểm Ngộ Đạo! Cần ${nextStage.requiredDaoPoints} Ngộ Đạo.`);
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
    showToast(`Thức tỉnh thành công ${nextStage.vietnameseName}! Uy lực thể chất tăng mạnh!`);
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
      showToast(`Đã dung hợp phụ thể: [${def?.vietnameseName || physiqueId}]!`);
    } else {
      showToast('Đã tháo gỡ phụ thể khỏi đan điền.');
    }
  };

  // Transform / Evolve Physique
  const handleTransformPhysique = (targetPhysiqueId: string) => {
    const targetDef = PHYSIQUE_REGISTRY[targetPhysiqueId];
    if (!targetDef) return;

    sounds.playBreakthrough();
    handleChangePhysique(targetPhysiqueId);
    showToast(`Tiến hóa huyết mạch thành công! Đã lột xác thành ${targetDef.vietnameseName}!`);
  };

  // Toggle Gender (Nam / Nữ)
  const handleToggleGender = () => {
    setCultivator(prev => {
      if (!prev) return null;
      const nextGender: 'MALE' | 'FEMALE' = prev.gender === 'MALE' ? 'FEMALE' : 'MALE';
      sounds.playBreakthrough();
      showToast(`Chuyển đổi hình tướng tu sĩ: ${nextGender === 'MALE' ? 'Nam Tu (Dương Cương)' : 'Nữ Tu (Huyền Âm)'}`);
      return {
        ...prev,
        gender: nextGender
      };
    });
  };

  // Four-Core System Handlers
  const handleActivateCore = (type: CoreType) => {
    sounds.playBreakthrough();
    setCultivator(prev => {
      if (!prev) return null;
      const currentCores = prev.cores || getInitialCoresState();
      const reqs = checkCoreActivationRequirements(prev, type);

      if (prev.spiritStones < reqs.spiritStoneCost || prev.daoPoints < reqs.daoPointCost) {
        showToast('Không đủ Linh Thạch hoặc Ngộ Đạo để khai mở tu lộ này!');
        return prev;
      }

      const updatedCores = { ...currentCores.cores };
      updatedCores[type] = {
        ...updatedCores[type],
        state: 'ACTIVE',
        majorIndex: Math.max(0, updatedCores[type].majorIndex),
        subLevel: Math.max(1, updatedCores[type].subLevel),
        masteryPercent: Math.max(25, updatedCores[type].masteryPercent)
      };

      const activeCount = Object.values(updatedCores).filter(c => c.state === 'ACTIVE').length;
      const efficiency = calculateFocusEfficiency(activeCount, prev.specialPhysique?.modifiers?.vitalityBonusPercent || 0);

      const nextCoresState: CultivationCoresState = {
        ...currentCores,
        cores: updatedCores,
        overallEfficiencyPercent: efficiency
      };

      const { synergies, conflicts } = detectCoreSynergiesAndConflicts(nextCoresState);
      nextCoresState.activeSynergies = synergies;
      nextCoresState.activeConflicts = conflicts;

      const capacity = calculateFoundationCapacity(prev);
      const burden = calculateCultivationBurden(nextCoresState);
      nextCoresState.foundationCapacity = capacity;
      nextCoresState.currentBurden = burden;
      nextCoresState.foundationPressurePercent = Math.round((burden / capacity) * 100);
      nextCoresState.coreSynchronizationPercent = calculateCoreSynchronization(nextCoresState);

      showToast(`⚡ Khai mở đạo cơ [${updatedCores[type].vietnameseName}] thành công! Hiệu suất tụ khí: ${efficiency}%.`);

      return {
        ...prev,
        spiritStones: prev.spiritStones - reqs.spiritStoneCost,
        daoPoints: prev.daoPoints - reqs.daoPointCost,
        cores: nextCoresState
      };
    });
  };

  const handleSetPrimaryCore = (type: CoreType) => {
    sounds.playHarvest();
    setCultivator(prev => {
      if (!prev) return null;
      const currentCores = prev.cores || getInitialCoresState();
      const updatedCores = { ...currentCores.cores };

      Object.keys(updatedCores).forEach(k => {
        const ct = k as CoreType;
        if (ct === type) {
          updatedCores[ct] = { ...updatedCores[ct], role: 'PRIMARY', state: 'ACTIVE' };
        } else if (updatedCores[ct].role === 'PRIMARY') {
          updatedCores[ct] = { ...updatedCores[ct], role: 'SECONDARY' };
        }
      });

      const nextCoresState: CultivationCoresState = {
        ...currentCores,
        primaryCoreType: type,
        cores: updatedCores
      };

      showToast(`Đã chuyển định hướng Chủ Tu sang: [${updatedCores[type].vietnameseName}]!`);

      return {
        ...prev,
        cores: nextCoresState
      };
    });
  };

  const handleToggleCoreDormant = (type: CoreType) => {
    sounds.playHarvest();
    setCultivator(prev => {
      if (!prev) return null;
      const currentCores = prev.cores || getInitialCoresState();
      const updatedCores = { ...currentCores.cores };
      const target = updatedCores[type];

      if (target.role === 'PRIMARY') {
        showToast('Không thể nén Core Chủ Tu! Hãy chuyển Chủ Tu sang Core khác trước.');
        return prev;
      }

      const nextState = target.state === 'ACTIVE' ? 'DORMANT' : 'ACTIVE';
      updatedCores[type] = { ...target, state: nextState };

      const activeCount = Object.values(updatedCores).filter(c => c.state === 'ACTIVE').length;
      const efficiency = calculateFocusEfficiency(activeCount);

      const nextCoresState: CultivationCoresState = {
        ...currentCores,
        cores: updatedCores,
        overallEfficiencyPercent: efficiency
      };

      const capacity = calculateFoundationCapacity(prev);
      const burden = calculateCultivationBurden(nextCoresState);
      nextCoresState.foundationCapacity = capacity;
      nextCoresState.currentBurden = burden;
      nextCoresState.foundationPressurePercent = Math.round((burden / capacity) * 100);

      showToast(nextState === 'DORMANT' 
        ? `Đã tạm thời nén [${target.vietnameseName}]. Giảm gánh nặng áp lực đạo cơ.` 
        : `Đã tái kích hoạt [${target.vietnameseName}].`
      );

      return {
        ...prev,
        cores: nextCoresState
      };
    });
  };

  const handleUpdateCoreInvestment = (type: CoreType, investmentPercent: number) => {
    setCultivator(prev => {
      if (!prev) return null;
      const currentCores = prev.cores || getInitialCoresState();
      const updatedCores = { ...currentCores.cores };
      updatedCores[type] = { ...updatedCores[type], investmentPercent };

      return {
        ...prev,
        cores: {
          ...currentCores,
          cores: updatedCores
        }
      };
    });
  };

  // Toggle Physique Domain
  const handleToggleDomain = () => {
    setCultivator(prev => {
      if (!prev) return null;
      const currentActive = Boolean(prev.physiqueState?.isDomainActive);
      const nextActive = !currentActive;
      const def = PHYSIQUE_REGISTRY[prev.specialPhysique?.id];
      if (nextActive) {
        sounds.playBreakthrough();
        showToast(`Khai mở Lĩnh Vực Thể Chất: [${def?.domainEffect?.vietnameseName || def?.vietnameseName}]!`);
      } else {
        showToast('Thu hồi Lĩnh Vực Thể Chất.');
      }
      return {
        ...prev,
        physiqueState: {
          ...prev.physiqueState,
          isDomainActive: nextActive
        }
      };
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

      showToast(`Nhận thưởng nhiệm vụ: +${mission.rewardStones} Linh Thạch, +${mission.rewardContribution} Cống Hiến!`);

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

    showToast(`Đã mua [${item.vietnameseName}]!`);
  };

  const handleSellItem = (itemId: string, count: number, pricePerUnit: number) => {
    setCultivator(prev => {
      if (!prev) return null;
      const nextInv = (Array.isArray(prev.inventory) ? prev.inventory : []).map(i =>
        i.id === itemId ? { ...i, count: Math.max(0, i.count - count) } : i
      );

      return {
        ...prev,
        spiritStones: prev.spiritStones + count * pricePerUnit,
        inventory: nextInv
      };
    });
    showToast(`Đã bán vật phẩm, thu về +${count * pricePerUnit} Linh Thạch.`);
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
    showToast('Đã xóa dữ liệu nhân vật và bắt đầu luân hồi tái sinh.');
  };

  // Confirm Destiny from Reroll Modal
  const handleConfirmDestiny = (destiny: CharacterDestiny) => {
    setCultivator(prev => {
      if (!prev) return null;
      const existingSpecial = SPECIAL_PHYSIQUES.find(p => p.id === destiny.physiqueId);
      const targetPhysiqueDef = PHYSIQUE_REGISTRY[destiny.physiqueId];
      const updatedSpecial: SpecialPhysique = existingSpecial || {
        id: destiny.physiqueId,
        name: destiny.physiqueName,
        englishName: targetPhysiqueDef?.englishName || destiny.physiqueName,
        germanName: targetPhysiqueDef?.germanName || destiny.physiqueName,
        rarity: 'HEAVEN',
        description: targetPhysiqueDef?.description || '',
        modifiers: {
          vitalityBonusPercent: 0.25,
          qiRateBonus: 2.5,
          dharmaAtkBonusPercent: 0.2,
          physAtkBonusPercent: 0.2,
          defenseBonusPercent: 0.15,
          critRateBonus: 0.05
        }
      };

      // Convert rolled starting arts to learned techniques if present
      const currentTechs = [...prev.techniques];
      if (destiny.startingCultivationArt && !currentTechs.some(t => t.id === destiny.startingCultivationArt?.id)) {
        const art = destiny.startingCultivationArt;
        currentTechs.push({
          id: art.id,
          name: art.englishName,
          vietnameseName: art.vietnameseName,
          category: 'MENTAL',
          tier: art.rarity === 'IMMORTAL' ? 'IMMORTAL' : art.rarity === 'SAINT' ? 'HEAVEN' : 'MORTAL',
          currentLayer: 1,
          maxLayer: 9,
          costDaoPoints: 40,
          description: art.description,
          bonus: {
            qiRate: art.initialBonus.qiRate || 1.5,
            dharmaAtk: art.initialBonus.dharmaAtk || 10,
            maxVitality: art.initialBonus.vitality || 50
          }
        });
      }
      if (destiny.startingCombatArt && !currentTechs.some(t => t.id === destiny.startingCombatArt?.id)) {
        const art = destiny.startingCombatArt;
        currentTechs.push({
          id: art.id,
          name: art.englishName,
          vietnameseName: art.vietnameseName,
          category: 'BODY',
          tier: art.rarity === 'IMMORTAL' ? 'IMMORTAL' : art.rarity === 'SAINT' ? 'HEAVEN' : 'MORTAL',
          currentLayer: 1,
          maxLayer: 9,
          costDaoPoints: 40,
          description: art.description,
          bonus: {
            physAtk: art.initialBonus.physAtk || 15,
            maxVitality: art.initialBonus.vitality || 80
          }
        });
      }

      return {
        ...prev,
        destiny,
        specialPhysique: updatedSpecial,
        physiqueState: {
          ...prev.physiqueState,
          primaryId: destiny.physiqueId
        },
        techniques: currentTechs
      };
    });
    showToast(`Đã định đoạt thiên mệnh: ${destiny.fatePattern.vietnameseName} · ${destiny.physiqueName}!`);
  };

  // 1. If checking auth status initially, show loading portal
  if (authLoading) {
    return (
      <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center text-amber-400 gap-3">
        <Loader2 className="h-10 w-10 animate-spin text-amber-400" />
        <span className="text-xs font-serif font-bold tracking-widest uppercase">
          Khởi Động Thiên Đạo Quy Tắc...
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
      {/* Top Bar with Language Selector and Navigation (No Tabs!) */}
      <TopBar
        currentLocation={currentLocation}
        onGoToMap={() => setCurrentLocation('WORLD_MAP')}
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
        onOpenShop={() => setIsPaymentShopOpen(true)}
        onOpenDestinyRoll={() => setIsDestinyRollOpen(true)}
        onCreateNewCharacter={() => setIsCreatingCharacter(true)}
        onDeleteCharacter={handleDeleteCharacter}
      />

      {/* Main Content Area: Driven by World Map and Destinations (No persistent tabs) */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* 1. Main Page: World Map */}
        {currentLocation === 'WORLD_MAP' && (
          <WorldMap
            cultivator={cultivator}
            onSelectLocation={loc => setCurrentLocation(loc)}
            onAttemptRestrictedLocation={handleAttemptRestrictedLocation}
            onOpenShop={() => setIsPaymentShopOpen(true)}
          />
        )}

        {/* 2. Destination: Động Phủ (Full Personal Profile: 6 stats, techniques, status, physique, exp) */}
        {currentLocation === 'DONGFU' && (
          <DongfuProfile
            cultivator={cultivator}
            onReturnToMap={() => setCurrentLocation('WORLD_MAP')}
            onCirculateBreath={handleCirculateBreath}
            onMinorBreakthrough={handleMinorBreakthrough}
            onTriggerMajorTribulation={handleTriggerMajorTribulation}
            onSetPrimaryPath={handleSetPrimaryPath}
            onInitiateImmortalPath={handleInitiateImmortalPath}
            onChangePhysique={handleChangePhysique}
            onAwakenPhysique={handleAwakenPhysique}
            onEquipSecondaryPhysique={handleEquipSecondaryPhysique}
            onTransformPhysique={handleTransformPhysique}
            onToggleGender={handleToggleGender}
            onToggleDomain={handleToggleDomain}
            onUpgradeTechnique={handleUpgradeTechnique}
            onUpgradeSpiritArray={handleUpgradeSpiritArray}
            onPlantSeed={handlePlantSeed}
            onHarvestPlot={handleHarvestPlot}
            onSpeedUpPlot={handleSpeedUpPlot}
            onCraftPill={handleCraftPill}
            onEquipItem={handleEquipItem}
            onFeedBeast={handleFeedBeast}
            onUsePill={handleUsePill}
            onOpenDestinyRoll={() => setIsDestinyRollOpen(true)}
            onActivateCore={handleActivateCore}
            onSetPrimaryCore={handleSetPrimaryCore}
            onToggleCoreDormant={handleToggleCoreDormant}
            onUpdateCoreInvestment={handleUpdateCoreInvestment}
          />
        )}

        {/* 3. Destination: Bí Cảnh Thám Hiểm (2D Pixel Art Exploration Canvas) */}
        {currentLocation === 'EXPEDITION' && (
          <SecretRealmCanvas
            cultivator={cultivator}
            onReturnToMap={() => setCurrentLocation('WORLD_MAP')}
            onRewardExp={handleRewardExp}
            onAddSpiritStones={handleAddSpiritStones}
            onAddItem={handleAddItem}
            onIncrementMonsterSlain={handleIncrementMonsterSlain}
          />
        )}

        {/* 4. Destination: Tông Môn & Phường Thị */}
        {currentLocation === 'SECT' && (
          <SectMarketplace
            cultivator={cultivator}
            onReturnToMap={() => setCurrentLocation('WORLD_MAP')}
            onClaimMission={handleClaimMission}
            onBuyItem={handleBuyItem}
            onSellItem={handleSellItem}
          />
        )}
      </main>

      {/* Heavenly Tribulation Modal */}
      {tribulationActive.active && (
        <TribulationModal
          cultivator={cultivator}
          path={tribulationActive.path}
          onSuccess={handleMajorTribulationSuccess}
          onCancel={() => setTribulationActive({ active: false, path: 'MAGICKA' })}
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
                Xuất Quan Kết Toán Tu Vi
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Trong thời gian đạo hữu rời đi {Math.floor(offlineReport.offlineSec / 60)} phút {offlineReport.offlineSec % 60} giây, đan điền vẫn không ngừng hấp thụ linh khí thiên địa.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 my-2">
              <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                <span className="text-[11px] text-slate-400 block mb-0.5">Tu Vi Tụ Đắc</span>
                <span className="font-mono text-cyan-300 font-bold text-sm">+{offlineReport.expGained}</span>
              </div>
              <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800">
                <span className="text-[11px] text-slate-400 block mb-0.5">Linh Thạch Thu Thập</span>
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
              Thu Nhận Linh Lực & Tiếp Tục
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
      />

      {/* Payment Shop Modal (PayPal, MasterCard, Bank Transfer, QR for 5, 10, 50, 100 rolls) */}
      <PaymentShopModal
        isOpen={isPaymentShopOpen}
        onClose={() => setIsPaymentShopOpen(false)}
        onSuccessPurchase={handleSuccessPurchase}
        currentRolls={cultivator.availableDestinyRolls || 0}
        hasWorldAccess={cultivator.hasPurchasedWorldAccess}
        language={appLanguage}
        userId={currentUser.uid}
      />

      {/* World Map Access Limit Modal (For Free / Temporary Tier) */}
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
      />

      {/* Delete Character Confirmation Modal (1 Character per Account) */}
      <DeleteCharacterConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDeleteCharacter}
        characterName={cultivator.name}
        realmName={`${cultivator.magicka.majorIndex >= 0 ? 'Pháp Tu Tầng ' + (cultivator.magicka.majorIndex + 1) : 'Phàm Nhân'} · ${cultivator.magicka.stage}`}
        physiqueName={cultivator.specialPhysique?.name || 'Phàm Căn'}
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
        Overmortal Tu Tiên · Thế Giới Tu Tiên Chân Thực
      </footer>
    </div>
  );
}
