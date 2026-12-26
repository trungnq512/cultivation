import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ScrollText,
  Store,
  Coins,
  Award,
  BookOpen,
  CheckCircle2,
  XCircle,
  ShoppingBag,
  Package,
  Landmark,
  Lock,
  Sparkles,
  TrendingUp,
  Swords,
  Mountain,
  Waves,
  TowerControl,
  FlaskConical,
  Hammer,
  Sprout,
  PawPrint,
  Crown,
  Gem,
  Scale,
  RefreshCw,
  AlertTriangle,
  LogOut,
  Clock,
  Gift,
  Flame,
  Shield,
  Unlock,
  Wrench
} from 'lucide-react';
import {
  AlchemyRecipe,
  CultivatorState,
  InventoryItem,
  SectAlignment,
  SectMission,
  SectWorldState
} from '../types/cultivation';
import { EntityStatInspectModal } from './EntityStatInspectModal';
import { EntityStatSheet } from '../features/stats/types';
import { ELEMENT_REGISTRY, getLocalizedElementName } from '../features/stats/elements';
import {
  MAGICKA_REALMS,
  getLocalizedItemName,
  getLocalizedItemDesc
} from '../utils/cultivationData';
import {
  DISCIPLE_RANKS,
  SPECIALTY_CORE_META,
  calculateCultivatorAptitude,
  getRankRequirements
} from '../features/sects/sectData';
import {
  APTITUDE_PILL_DEFINITIONS,
  APTITUDE_PILL_MAX_BONUS,
  APTITUDE_PILL_MAX_PROGRESS,
  createAptitudePillItem,
  getAptitudePillBonusInfo
} from '../features/providence/aptitudeSystem';
import {
  getUnifiedSellValue,
  resolveItemQualityInfo
} from '../features/stats/qualitySystem';
import { ScriptureLibraryEntry } from '../features/sects/scripturePavilion';
import { ScripturePavilion } from './ScripturePavilion';
import {
  ALL_SECTS,
  ARENA_TIER_META,
  ExtendedSectDef,
  SectMemberDefender,
  TowerMilestoneReward,
  buildArenaTierRoster,
  buildSectRoster,
  buildTowerMilestoneChoices,
  cloneOuterRealmBeastForFloor,
  getDefaultSectWorldState,
  getDisplayedSectPower,
  getSectById,
  getSectTierBonus,
  getTowerFloorRank,
  isTowerMilestoneFloor
} from '../features/sects/sectPool';
import {
  PAVILION_GROUPS,
  PavilionGroupId,
  getPavilionBlueprintById,
  getPavilionCounts,
  getPavilionItemById,
  getPavilionRecipeById,
  getPavilionSeedById,
  rollPavilionShelf
} from '../features/sects/pavilionCatalog';
import {
  LAW_CASES_BY_TIER,
  LAW_TIER_META,
  LawOffenseTier,
  LawVerdictOption,
  getLawCaseOptions,
  getLawWrongPenalty,
  pickRandomLawCaseForTier
} from '../features/sects/lawEnforcementCases';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { getBlacksmithMasteryInfo, getCoreAwakeningStatus } from '../features/cores/core-engine';
import { PHYSIQUE_REGISTRY, isEvilPhysique } from '../features/physique/registry';
import { ItemArtwork } from './ItemArtwork';
import { SectRaidModal } from './SectRaidModal';
import { sounds } from '../utils/audio';

type SectTabId =
  | 'SECT_HALL'
  | 'CLIFF'
  | 'POOL'
  | 'TOWER'
  | 'ALCHEMY'
  | 'REFINING'
  | 'GARDEN'
  | 'BEAST'
  | 'MAIN_HALL'
  | 'MISSIONS'
  | 'TREASURE'
  | 'ARENA'
  | 'LAW_HALL';

interface SectMarketplaceProps {
  cultivator: CultivatorState;
  onReturnToMap: () => void;
  onEnterSectHall: () => void;
  onClaimMission: (missionId: string) => void;
  onRefreshMissions: () => void;
  onBuyItem: (item: InventoryItem, price: number, currency: 'STONES' | 'CONTRIBUTION') => void;
  onSellItem: (itemId: string, count: number, pricePerUnit: number) => void;
  onJoinSect?: (sectId: string) => void;
  onLeaveSect?: () => void;
  onPromoteDiscipleRank?: () => void;
  onSectConquered?: (
    defeatedSectId: string,
    reward: { stones: number; daoPoints: number; contribution: number; lootTreasure?: InventoryItem | null }
  ) => void;
  onRaidDefeat?: () => void;
  onUpdateSectWorld?: (
    updater: (prev: SectWorldState) => SectWorldState,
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
  ) => void;
  onCraftPill?: (recipe: AlchemyRecipe, qualityBonus: number) => boolean;
  onSmeltOre?: (oreItemId: string) => void;
  onReforgeEquipment?: (source: 'EQUIPPED' | 'BAG', keyOrId: string, oreItemId?: string | null) => void;
  onAwakenWeaponCore?: () => void;
  onClaimBreathArt?: (tech: import('../types/cultivation').Technique) => void;
  onClaimLibraryTechnique?: (entry: ScriptureLibraryEntry) => void;
  onDonateTechnique?: (tech: import('../types/cultivation').Technique, targetFloor: number) => void;
  onPlantSeed?: (plotId: number, seedId: string) => void;
  onHarvestPlot?: (plotId: number) => void;
  onSpeedUpPlot?: (plotId: number) => void;
  onFeedBeast?: () => void;
  onUpgradeSpiritArray?: () => void;
}

const RISK_COLORS: Record<string, string> = {
  LOW: 'text-emerald-300 border-emerald-500/35 bg-emerald-500/10',
  MODERATE: 'text-cyan-300 border-cyan-500/35 bg-cyan-500/10',
  HIGH: 'text-amber-300 border-amber-500/35 bg-amber-500/10',
  EXTREME: 'text-orange-300 border-orange-500/35 bg-orange-500/10',
  LETHAL: 'text-rose-300 border-rose-500/45 bg-rose-500/15'
};

function formatDurationHMS(msRemaining: number): string {
  const totalSec = Math.max(0, Math.ceil(msRemaining / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) return `${h}g ${String(m).padStart(2, '0')}p ${String(s).padStart(2, '0')}s`;
  if (m > 0) return `${m}p ${String(s).padStart(2, '0')}s`;
  return `${s}s`;
}

export const SectMarketplace: React.FC<SectMarketplaceProps> = ({
  cultivator,
  onReturnToMap,
  onEnterSectHall,
  onClaimMission,
  onRefreshMissions,
  onBuyItem,
  onSellItem,
  onJoinSect,
  onLeaveSect,
  onPromoteDiscipleRank,
  onSectConquered,
  onRaidDefeat,
  onUpdateSectWorld,
  onCraftPill,
  onSmeltOre,
  onReforgeEquipment,
  onAwakenWeaponCore,
  onPlantSeed,
  onHarvestPlot,
  onSpeedUpPlot,
  onFeedBeast,
  onUpgradeSpiritArray,
  onClaimBreathArt,
  onClaimLibraryTechnique,
  onDonateTechnique
}) => {
  const [activeTab, setActiveTab] = useState<SectTabId>('SECT_HALL');
  const [sectAlignFilter, setSectAlignFilter] = useState<SectAlignment>('ORTHODOX');
  const [pavilionSection, setPavilionSection] = useState<'GOODS' | 'SCRIPTURE'>('SCRIPTURE');
  const [treasureMode, setTreasureMode] = useState<'BUY' | 'SELL'>('BUY');
  const [pavilionGroup, setPavilionGroup] = useState<PavilionGroupId>('MANUAL');
  const [refiningSubTab, setRefiningSubTab] = useState<'FORGE' | 'SMELT' | 'REFORGE'>('FORGE');
  const [selectedReforgeOreId, setSelectedReforgeOreId] = useState<string>('');
  const [arenaTierIdx, setArenaTierIdx] = useState(0);
  const [lawTier, setLawTier] = useState<LawOffenseTier>('MINOR');
  const [selectedSeedByPlot, setSelectedSeedByPlot] = useState<Record<number, string>>({});
  const [raidModal, setRaidModal] = useState<{
    mode: 'SECT_RAID' | 'TRIAL_TOWER' | 'ARENA';
    title: string;
    subtitle?: string;
    targetSect?: ExtendedSectDef | null;
    roster: SectMemberDefender[];
  } | null>(null);
  const [nowTick, setNowTick] = useState(() => Date.now());

  const lang = cultivator.language || 'vi';
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  useEffect(() => {
    onEnterSectHall();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const stats = useMemo(() => calculateCultivatorStats(cultivator), [cultivator]);
  const aptitude = useMemo(() => calculateCultivatorAptitude(cultivator), [cultivator]);
  const phyDef = PHYSIQUE_REGISTRY[cultivator.specialPhysique?.id || 'physique_mortal_none'];
  const evilPhy = isEvilPhysique(phyDef);

  const worldState = cultivator.sectWorldState || getDefaultSectWorldState();
  const growthStep = worldState.sectGrowthStep || 0;
  const currentSect = getSectById(cultivator.sectId);
  const currentRank = cultivator.discipleRank ?? 0;
  const currentRankInfo = DISCIPLE_RANKS[currentRank] || DISCIPLE_RANKS[0];
  const nextRankInfo = DISCIPLE_RANKS[currentRank + 1] || null;
  const sectBonus = useMemo(() => getSectTierBonus(currentSect, currentRank), [currentSect, currentRank]);
  const sectKey = currentSect?.id || 'wandering';

  const joinedSectBasePower = currentSect ? getDisplayedSectPower(currentSect, growthStep, false, 0) : 0;
  const joinedSectTotalPower = currentSect
    ? getDisplayedSectPower(currentSect, growthStep, true, stats.effectiveCombatPower)
    : 0;

  const sectName = (s: ExtendedSectDef) =>
    lang === 'vi' ? s.vietnameseName : lang === 'de' ? s.germanName : s.name;

  const sectTierLabel = (tier: ExtendedSectDef['tier']) => {
    if (tier === 'HEAVENLY') return msg('Thiên Tông', 'Heavenly', 'Himmlisch');
    if (tier === 'LOWER_HEAVENLY') return msg('Hạ Thiên Tông', 'Lower Heavenly', 'Nieder-Himmlisch');
    return msg('Thường Môn', 'Normal', 'Normal');
  };

  const alignLabel = (align: SectAlignment) =>
    align === 'ORTHODOX'
      ? msg('Chính Đạo', 'Orthodox', 'Orthodox')
      : msg('Ma Đạo', 'Demonic', 'Dämonisch');

  const riskLabel = (risk?: string) => {
    switch (risk) {
      case 'LOW': return msg('Thấp', 'Low', 'Niedrig');
      case 'MODERATE': return msg('Trung Bình', 'Moderate', 'Mittel');
      case 'HIGH': return msg('Cao', 'High', 'Hoch');
      case 'EXTREME': return msg('Cực Nguy', 'Extreme', 'Extrem');
      case 'LETHAL': return msg('Tử Địa', 'Lethal', 'Tödlich');
      default: return msg('Thấp', 'Low', 'Niedrig');
    }
  };

  const realmLabel = (idx: number) => {
    const r = MAGICKA_REALMS[Math.max(0, Math.min(MAGICKA_REALMS.length - 1, idx))];
    if (!r) return msg('Luyện Khí', 'Qi Refining', 'Qi-Verfeinerung');
    return lang === 'vi' ? r.vietnameseName : lang === 'de' ? r.germanName : r.name;
  };

  // Rival active sects (EXCLUDING joined sect so joined sect appears strictly on its separate top banner)
  const activeSects = useMemo(() => {
    const ids = worldState.activeSectIds || [];
    const mapped = ids
      .map(id => getSectById(id))
      .filter((s): s is ExtendedSectDef => Boolean(s));
    const base = mapped.length > 0 ? mapped : ALL_SECTS.slice(0, 28);
    return base.filter(s => s.id !== currentSect?.id);
  }, [worldState.activeSectIds, currentSect?.id]);

  const displayedRivalSects = useMemo(
    () => activeSects.filter(s => s.alignment === sectAlignFilter),
    [activeSects, sectAlignFilter]
  );

  // Cooldowns
  const refreshRem = Math.max(0, (worldState.sectRefreshCooldownUntil || 0) - nowTick);
  const cliffRem = Math.max(0, (worldState.cliffCooldownUntil || 0) - nowTick);
  const poolRem = Math.max(0, (worldState.poolBuffUntil || 0) - nowTick);
  const ceremonyRem = Math.max(0, (worldState.ceremonyCooldownUntil || 0) - nowTick);
  const towerRem = Math.max(0, (worldState.towerCooldownUntil || 0) - nowTick);
  const penanceRem = Math.max(0, (worldState.penanceCooldownUntil || 0) - nowTick);

  // Trial Tower Clone Preview & Milestone
  const towerFloor = Math.max(1, worldState.towerFloor || 1);
  const towerRank = getTowerFloorRank(towerFloor);
  const towerClone = useMemo(() => cloneOuterRealmBeastForFloor(towerFloor), [towerFloor]);
  const pendingMilestoneFloor = worldState.pendingTowerMilestone || null;
  const milestoneChoices = useMemo(
    () => (pendingMilestoneFloor ? buildTowerMilestoneChoices(pendingMilestoneFloor) : []),
    [pendingMilestoneFloor]
  );
  const [inspectNpcSheet, setInspectNpcSheet] = useState<EntityStatSheet | null>(null);

  // Owned Pavilion IDs, Recipes, Blueprints, Seeds
  const boughtSet = useMemo(
    () => new Set(worldState.purchasedPavilionItemsBySect?.[sectKey] || []),
    [worldState.purchasedPavilionItemsBySect, sectKey]
  );
  const pavilionCounts = useMemo(() => getPavilionCounts(), []);
  const currentShelfMap = useMemo(() => {
    const saved = worldState.pavilionShelfBySect?.[sectKey];
    if (saved && saved[pavilionGroup] && saved[pavilionGroup].length >= 3) {
      return saved;
    }
    return rollPavilionShelf(cultivator, sectKey, worldState.visitCount || 0);
  }, [worldState.pavilionShelfBySect, worldState.visitCount, sectKey, pavilionGroup, cultivator]);

  const currentShelfItems = useMemo(() => {
    const ids = currentShelfMap[pavilionGroup] || [];
    return ids.map(id => getPavilionItemById(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [currentShelfMap, pavilionGroup]);

  const currentPavilionGroupDef = useMemo(
    () => PAVILION_GROUPS.find(g => g.id === pavilionGroup) || PAVILION_GROUPS[0],
    [pavilionGroup]
  );

  const groupedShelfItems = useMemo(() => {
    const layerOrder = currentPavilionGroupDef.layers;
    const map = new Map<string, typeof currentShelfItems>();
    for (const entry of currentShelfItems) {
      const key = entry.layer || 'OTHER';
      const arr = map.get(key) || [];
      arr.push(entry);
      map.set(key, arr);
    }
    const result: {
      layerId: string;
      label: string;
      items: typeof currentShelfItems;
    }[] = [];
    for (const layer of layerOrder) {
      const items = map.get(layer.id);
      if (items && items.length > 0) {
        result.push({
          layerId: layer.id,
          label: lang === 'en' ? layer.labelEn : lang === 'de' ? layer.labelDe : layer.labelVi,
          items
        });
        map.delete(layer.id);
      }
    }
    for (const [layerId, items] of map.entries()) {
      result.push({ layerId, label: layerId, items });
    }
    return result;
  }, [currentShelfItems, currentPavilionGroupDef, lang]);

  const unlockedRecipes = useMemo(() => {
    const ids = cultivator.unlockedRecipes || [];
    return ids
      .map(id => getPavilionRecipeById(id))
      .filter((r): r is AlchemyRecipe => Boolean(r));
  }, [cultivator.unlockedRecipes]);

  const ownedBlueprints = useMemo(() => {
    const ids = worldState.ownedBlueprintIds || [];
    return ids
      .map(id => getPavilionBlueprintById(id))
      .filter((b): b is NonNullable<typeof b> => Boolean(b));
  }, [worldState.ownedBlueprintIds]);

  const ownedSeeds = useMemo(
    () => (cultivator.inventory || []).filter(i => i.category === 'SEED' && i.count > 0),
    [cultivator.inventory]
  );

  const arenaRoster = useMemo(
    () => (currentSect ? buildArenaTierRoster(currentSect, arenaTierIdx) : []),
    [currentSect, arenaTierIdx]
  );

  // Law Enforcement active case (1 random case per tier from 50-case pool, 8h real-time cooldown)
  const tierCases = LAW_CASES_BY_TIER[lawTier];
  const activeLawCaseId = worldState.activeLawCaseByTier?.[lawTier];
  const lawCooldownUntil = worldState.lawCooldownByTier?.[lawTier] || 0;
  const lawCooldownRem = Math.max(0, lawCooldownUntil - nowTick);
  const lastLawResult = worldState.lastLawResultByTier?.[lawTier];

  useEffect(() => {
    if (activeTab !== 'LAW_HALL' || !onUpdateSectWorld) return;
    if (lawCooldownRem > 0) return;
    const exists = activeLawCaseId && tierCases.some(c => c.id === activeLawCaseId);
    const alreadyResolved = lastLawResult && lastLawResult.caseId === activeLawCaseId;
    if (!exists || alreadyResolved) {
      const picked = pickRandomLawCaseForTier(lawTier, activeLawCaseId);
      onUpdateSectWorld(prev => ({
        ...prev,
        activeLawCaseByTier: {
          ...(prev.activeLawCaseByTier || {}),
          [lawTier]: picked.id
        }
      }));
    }
  }, [activeTab, lawTier, activeLawCaseId, lawCooldownRem, lastLawResult, tierCases, onUpdateSectWorld]);

  const activeLawCase = useMemo(() => {
    const found = tierCases.find(c => c.id === activeLawCaseId);
    if (found) return found;
    // Deterministic fallback before effect persists random case
    return tierCases[Math.abs(worldState.visitCount || 0) % tierCases.length];
  }, [tierCases, activeLawCaseId, worldState.visitCount]);

  const lawCaseOptions = useMemo(
    () => getLawCaseOptions(activeLawCase),
    [activeLawCase]
  );

  // Rank 4-criteria check for Main Hall
  const nextRankReq = useMemo(
    () => (nextRankInfo ? getRankRequirements(nextRankInfo.rank, currentSect, joinedSectTotalPower) : null),
    [nextRankInfo, currentSect, joinedSectTotalPower]
  );
  const playerMaxRealm = Math.max(
    cultivator.magicka?.majorIndex ?? 0,
    cultivator.corporia?.majorIndex ?? 0
  );
  const canPromoteAll4 = Boolean(
    nextRankReq &&
      cultivator.sectContribution >= nextRankReq.contributionCost &&
      stats.effectiveCombatPower >= nextRankReq.minPower &&
      aptitude >= nextRankReq.minAptitude &&
      playerMaxRealm >= nextRankReq.minRealm
  );

  const sellableItems = useMemo(
    () =>
      (cultivator.inventory || []).filter(
        i => i.count > 0 && ['HERB', 'PILL', 'MATERIAL', 'EQUIPMENT', 'ORE', 'MEAT', 'SOUL_ORB'].includes(i.category)
      ),
    [cultivator.inventory]
  );

  const handleRefreshSects = () => {
    if (refreshRem > 0 || !onUpdateSectWorld) return;
    sounds.playClick();
    onEnterSectHall();
    onUpdateSectWorld(
      prev => ({
        ...prev,
        sectGrowthStep: (prev.sectGrowthStep || 0) + 1,
        sectRefreshCooldownUntil: Date.now() + 60_000
      }),
      {
        toast: msg(
          'Đã làm mới danh sách Tông Môn! Các tông môn cũng vừa tăng thêm thực lực.',
          'Sect Hall refreshed! Sects have grown slightly stronger.',
          'Sektenhalle aktualisiert!'
        )
      }
    );
  };

  const handleRefreshPavilionShelf = () => {
    if (!onUpdateSectWorld) return;
    sounds.playClick();
    const nextShelf = rollPavilionShelf(cultivator, sectKey, Date.now() % 100000);
    onUpdateSectWorld(
      prev => ({
        ...prev,
        pavilionShelfBySect: {
          ...(prev.pavilionShelfBySect || {}),
          [sectKey]: nextShelf
        }
      }),
      {
        toast: msg(
          'Đã thay đổi lô hàng mới tại Tàng Bảo Các (phụ thuộc Khí Vận, Nghiệp Lực, Thiên Đạo)!',
          'Treasure Pavilion shelf refreshed (weighted by Providence)!',
          'Schatzpavillon-Regal aktualisiert!'
        )
      }
    );
  };

  const handleBuyPavilionEntry = (entryId: string, currency: 'STONES' | 'CONTRIBUTION') => {
    const entry = getPavilionItemById(entryId);
    if (!entry) return;
    if (entry.unique && boughtSet.has(entry.id)) {
      sounds.playError();
      return;
    }
    const price = currency === 'STONES' ? entry.priceStones : entry.priceContrib;
    if (currency === 'STONES' && cultivator.spiritStones < price) {
      sounds.playError();
      return;
    }
    if (currency === 'CONTRIBUTION' && cultivator.sectContribution < price) {
      sounds.playError();
      return;
    }

    sounds.playSuccess();
    onBuyItem(entry.item, price, currency);

    if (onUpdateSectWorld) {
      onUpdateSectWorld(
        prev => {
          const prevBought = prev.purchasedPavilionItemsBySect?.[sectKey] || [];
          const nextBought = entry.unique && !prevBought.includes(entry.id) ? [...prevBought, entry.id] : prevBought;
          const prevBp = prev.ownedBlueprintIds || [];
          const nextBp =
            entry.blueprintDef && !prevBp.includes(entry.blueprintDef.id)
              ? [...prevBp, entry.blueprintDef.id]
              : prevBp;
          return {
            ...prev,
            purchasedPavilionItemsBySect: {
              ...(prev.purchasedPavilionItemsBySect || {}),
              [sectKey]: nextBought
            },
            ownedBlueprintIds: nextBp
          };
        },
        {
          unlockRecipeId: entry.recipeDef?.id,
          unlockBlueprintId: entry.blueprintDef?.id
        }
      );
    }
  };

  const handlePickTowerMilestone = (reward: TowerMilestoneReward) => {
    if (!onUpdateSectWorld) return;
    sounds.playBreakthrough();
    const catItem = reward.catalogItemId ? getPavilionItemById(reward.catalogItemId) : null;
    onUpdateSectWorld(
      prev => {
        const nextBp =
          catItem?.blueprintDef && !(prev.ownedBlueprintIds || []).includes(catItem.blueprintDef.id)
            ? [...(prev.ownedBlueprintIds || []), catItem.blueprintDef.id]
            : prev.ownedBlueprintIds || [];
        return {
          ...prev,
          pendingTowerMilestone: null,
          ownedBlueprintIds: nextBp
        };
      },
      {
        stones: reward.stones || 0,
        dao: reward.dao || 0,
        contrib: reward.contrib || 0,
        item: catItem?.item || null,
        unlockRecipeId: catItem?.recipeDef?.id,
        toast: msg(
          `Đã nhận phần thưởng cột mốc: [${reward.labelVi}]!`,
          `Claimed milestone reward: [${reward.labelEn}]!`,
          `Belohnung erhalten: [${reward.labelDe}]!`
        )
      }
    );
  };

  const handlePickLawOption = (option: LawVerdictOption) => {
    if (!onUpdateSectWorld || !activeLawCase || lawCooldownRem > 0) return;
    const eightHoursMs = 8 * 3_600_000;
    const cooldownTarget = Date.now() + eightHoursMs;

    if (option.isCorrect) {
      sounds.playSuccess();
      const deltaVi = `+${activeLawCase.meritContribDelta} Cống Hiến · +${activeLawCase.meritDaoDelta} Đạo Điểm · +${activeLawCase.meritStonesDelta} Linh Thạch · +${activeLawCase.karmaMeritDelta} Công Đức`;
      const deltaEn = `+${activeLawCase.meritContribDelta} Contrib · +${activeLawCase.meritDaoDelta} Dao · +${activeLawCase.meritStonesDelta} Stones · +${activeLawCase.karmaMeritDelta} Merit`;
      const deltaDe = `+${activeLawCase.meritContribDelta} Beitrag · +${activeLawCase.meritDaoDelta} Dao · +${activeLawCase.meritStonesDelta} Steine · +${activeLawCase.karmaMeritDelta} Verdienst`;

      onUpdateSectWorld(
        prev => ({
          ...prev,
          karmaScore: (prev.karmaScore || 0) + activeLawCase.karmaMeritDelta,
          lawCooldownByTier: {
            ...(prev.lawCooldownByTier || {}),
            [lawTier]: cooldownTarget
          },
          lastLawResultByTier: {
            ...(prev.lastLawResultByTier || {}),
            [lawTier]: {
              caseId: activeLawCase.id,
              correct: true,
              chosenVi: option.labelVi,
              chosenEn: option.labelEn,
              chosenDe: option.labelDe,
              correctVi: activeLawCase.punishmentVi,
              correctEn: activeLawCase.punishmentEn,
              correctDe: activeLawCase.punishmentDe,
              deltaVi,
              deltaEn,
              deltaDe,
              at: Date.now()
            }
          }
        }),
        {
          contrib: activeLawCase.meritContribDelta,
          dao: activeLawCase.meritDaoDelta,
          stones: activeLawCase.meritStonesDelta,
          toast: msg(
            `Phán quyết chuẩn xác ${activeLawCase.titleVi}! ${deltaVi}.`,
            `Correct ruling on ${activeLawCase.titleEn}! ${deltaEn}.`,
            `Richtiges Urteil: ${activeLawCase.titleDe}!`
          )
        }
      );
    } else {
      sounds.playError();
      const { contribPenalty, karmaPenalty } = getLawWrongPenalty(activeLawCase);
      const deltaVi = `-${contribPenalty} Cống Hiến · -${karmaPenalty} Công Đức`;
      const deltaEn = `-${contribPenalty} Contrib · -${karmaPenalty} Merit`;
      const deltaDe = `-${contribPenalty} Beitrag · -${karmaPenalty} Verdienst`;

      onUpdateSectWorld(
        prev => ({
          ...prev,
          karmaScore: (prev.karmaScore || 0) - karmaPenalty,
          lawCooldownByTier: {
            ...(prev.lawCooldownByTier || {}),
            [lawTier]: cooldownTarget
          },
          lastLawResultByTier: {
            ...(prev.lastLawResultByTier || {}),
            [lawTier]: {
              caseId: activeLawCase.id,
              correct: false,
              chosenVi: option.labelVi,
              chosenEn: option.labelEn,
              chosenDe: option.labelDe,
              correctVi: activeLawCase.punishmentVi,
              correctEn: activeLawCase.punishmentEn,
              correctDe: activeLawCase.punishmentDe,
              deltaVi,
              deltaEn,
              deltaDe,
              at: Date.now()
            }
          }
        }),
        {
          contrib: -contribPenalty,
          toast: msg(
            `Phán quyết sai lệch ${activeLawCase.titleVi}! ${deltaVi} (hồi 8 giờ).`,
            `Wrong ruling on ${activeLawCase.titleEn}! ${deltaEn} (8h cooldown).`,
            `Falsches Urteil: ${activeLawCase.titleDe}! ${deltaDe} (8 Std. Abklingzeit).`
          )
        }
      );
    }
  };

  const handleStartRepentanceCliff = () => {
    if (!onUpdateSectWorld || penanceRem > 0) return;
    sounds.playMeditationGong();
    const tierFactor = !currentSect ? 1 : currentSect.tier === 'HEAVENLY' ? 3 : currentSect.tier === 'LOWER_HEAVENLY' ? 2 : 1;
    const daoReward = 450 + tierFactor * 220 + currentRank * 140;
    const soulExpReward = 1800 + tierFactor * 1200 + currentRank * 650;
    const eightHoursMs = 8 * 3_600_000;
    onUpdateSectWorld(
      prev => ({
        ...prev,
        karmaScore: Math.max(0, (prev.karmaScore || 0) + 15),
        penanceCooldownUntil: Date.now() + eightHoursMs
      }),
      {
        dao: daoReward,
        soulExp: soulExpReward,
        toast: msg(
          `Bắt đầu diện bích Tư Quá Nhai (8 giờ thực tế)! Nhận trước +${daoReward.toLocaleString()} Đạo Điểm và +${soulExpReward.toLocaleString()} Thần Hồn.`,
          `Entered 8-hour Repentance Cliff Penance! Granted +${daoReward.toLocaleString()} Dao & +${soulExpReward.toLocaleString()} Soul EXP.`,
          `8 Stunden Reueklippe gestartet!`
        )
      }
    );
  };

  const handleForgeOwnedBlueprint = (bpId: string) => {
    const bp = getPavilionBlueprintById(bpId);
    if (!bp) return;
    const discount = 1 - sectBonus.forgeDiscountPercent / 100;
    const stonesNeed = Math.max(20, Math.round(bp.stonesCost * discount));
    const contribNeed = Math.max(10, Math.round(bp.contribCost * discount));
    if (cultivator.spiritStones < stonesNeed || cultivator.sectContribution < contribNeed) {
      sounds.playError();
      return;
    }
    sounds.playSuccess();
    const forgeQualityMult = 1 + (stats.forgeAlchemyBonusPercent || 0) / 100;
    const bonusEnhance = Math.random() < Math.min(0.45, (stats.forgeAlchemyBonusPercent || 0) / 100) ? 1 : 0;
    const forgedItem: InventoryItem = {
      id: `forged_${bp.id}_${Date.now()}`,
      name: bp.nameEn,
      vietnameseName: bp.nameVi,
      germanName: bp.nameDe,
      category: 'EQUIPMENT',
      quality: bp.quality,
      count: 1,
      equipSlot: bp.slot,
      weaponKind: bp.weaponKind,
      enhanceLevel: bonusEnhance,
      stats: {
        physAtk: Math.round(bp.atk * forgeQualityMult),
        dharmaAtk: Math.round(bp.atk * 0.7 * forgeQualityMult),
        defense: Math.round(bp.def * forgeQualityMult),
        vitality: Math.round(bp.vit * forgeQualityMult)
      },
      description: `Pháp bảo rèn từ bản vẽ ${bp.nameVi} tại Lò Rèn Tông Môn (+${stats.forgeAlchemyBonusPercent}% tinh luyện).`,
      englishDescription: `Forged from blueprint ${bp.nameEn} in Sect Blacksmith (+${stats.forgeAlchemyBonusPercent}% mastery).`,
      germanDescription: `Aus Bauplan ${bp.nameDe} geschmiedet (+${stats.forgeAlchemyBonusPercent}%).`
    };
    const weaponExpGain = 140 + Math.round(bp.stonesCost * 0.35);
    const masteryGain = 55 + Math.round(bp.contribCost * 0.3);
    const natalExpGain = 90;

    onUpdateSectWorld?.(
      prev => prev,
      {
        stones: -stonesNeed,
        contrib: -contribNeed,
        weaponExp: weaponExpGain,
        blacksmithMasteryExp: masteryGain,
        natalSwordExp: natalExpGain,
        item: forgedItem,
        toast: msg(
          `Rèn thành công [${bp.nameVi}]${bonusEnhance > 0 ? ' (+1 Cường Hóa)' : ''}! +${weaponExpGain} Khí Tu EXP & +${masteryGain} Rèn Khí.`,
          `Forged [${bp.nameEn}]${bonusEnhance > 0 ? ' (+1 Enhanced)' : ''}! +${weaponExpGain} Weapon EXP & +${masteryGain} Blacksmith.`,
          `[${bp.nameDe}] geschmiedet! +${weaponExpGain} Waffen-EXP.`
        )
      }
    );
  };

  const handleStartTowerChallenge = () => {
    if (towerRem > 0) return;
    sounds.playClick();
    setRaidModal({
      mode: 'TRIAL_TOWER',
      title: msg(
        `Tháp Thí Luyện · Tầng ${towerFloor} (Bậc ${towerRank})`,
        `Trial Tower · Floor ${towerFloor} (Rank ${towerRank})`,
        `Prüfungsturm · Etage ${towerFloor}`
      ),
      subtitle: msg(
        `Huyễn ảnh yêu thú từ ${towerClone.beastCloneSourceZone || 'Ngoại Vực'} — thua KHÔNG chết vĩnh viễn, chỉ nghỉ 1 giờ.`,
        `Clone of Outer Realm beast — defeat never causes permadeath (1-hour cooldown).`,
        `Klon-Gegner — kein permanenter Tod (1 Std. Abklingzeit).`
      ),
      roster: [towerClone]
    });
  };

  const tabs: { id: SectTabId; labelVi: string; labelEn: string; labelDe: string; icon: React.ComponentType<{ className?: string }>; locked?: boolean }[] = [
    { id: 'SECT_HALL', labelVi: 'Tông Môn Điện', labelEn: 'Sect Hall', labelDe: 'Sektenhalle', icon: Landmark },
    { id: 'MAIN_HALL', labelVi: 'Chính Điện', labelEn: 'Main Hall', labelDe: 'Haupthalle', icon: Crown, locked: !currentSect },
    { id: 'MISSIONS', labelVi: 'Nhiệm Vụ Điện', labelEn: 'Missions', labelDe: 'Missionen', icon: ScrollText, locked: !currentSect },
    { id: 'TREASURE', labelVi: 'Tàng Bảo Các', labelEn: 'Treasure Pavilion', labelDe: 'Schatzpavillon', icon: Store, locked: !currentSect },
    { id: 'TOWER', labelVi: 'Tháp Thí Luyện', labelEn: 'Trial Tower', labelDe: 'Prüfungsturm', icon: TowerControl, locked: !currentSect },
    { id: 'ARENA', labelVi: 'Diễn Võ Trường', labelEn: 'Martial Arena', labelDe: 'Kampfarena', icon: Swords, locked: !currentSect },
    { id: 'ALCHEMY', labelVi: 'Luyện Đan Thất', labelEn: 'Alchemy Room', labelDe: 'Alchemie', icon: FlaskConical, locked: !currentSect },
    { id: 'REFINING', labelVi: 'Luyện Khí Thất', labelEn: 'Refining Room', labelDe: 'Schmiede', icon: Hammer, locked: !currentSect },
    { id: 'GARDEN', labelVi: 'Dược Viên', labelEn: 'Herb Garden', labelDe: 'Kräutergarten', icon: Sprout, locked: !currentSect },
    { id: 'BEAST', labelVi: 'Ngự Thú Viên', labelEn: 'Spirit Beast', labelDe: 'Geisterbestie', icon: PawPrint, locked: !currentSect },
    { id: 'CLIFF', labelVi: 'Đạo Nghi Vách Đá', labelEn: 'Dao Cliff', labelDe: 'Dao-Klippe', icon: Mountain, locked: !currentSect },
    { id: 'POOL', labelVi: 'Linh Tuyền Trì', labelEn: 'Spirit Pool', labelDe: 'Geisterquelle', icon: Waves, locked: !currentSect },
    { id: 'LAW_HALL', labelVi: 'Chấp Pháp Đường', labelEn: 'Law Enforcement', labelDe: 'Disziplinarhalle', icon: Scale, locked: !currentSect }
  ];

  const missions: SectMission[] = cultivator.sectMissions || [];

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-4 space-y-4">
      {/* Header Summary Bar */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/95 to-amber-950/20 border border-amber-500/30 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onReturnToMap}
            className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 cursor-pointer mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{msg('Quay lại Bản Đồ', 'Return to Map', 'Zur Karte')}</span>
          </button>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-amber-200 flex items-center gap-2">
            <Landmark className="w-6 h-6 text-amber-400" />
            <span>{currentSect ? sectName(currentSect) : msg('Tông Môn & Phường Thị', 'Sect & Market', 'Sekte & Markt')}</span>
          </h1>
          <p className="text-xs text-slate-400">
            {currentSect
              ? msg(
                  `${alignLabel(currentSect.alignment)} · ${sectTierLabel(currentSect.tier)} · Thân phận: ${currentRankInfo.vietnameseName}`,
                  `${alignLabel(currentSect.alignment)} · ${sectTierLabel(currentSect.tier)} · Rank: ${currentRankInfo.name}`,
                  `${sectTierLabel(currentSect.tier)} · ${currentRankInfo.germanName}`
                )
              : msg(
                  'Tán tu chưa gia nhập tông môn — chọn một tông môn để mở khóa toàn bộ 12 điện.',
                  'Wandering cultivator — join a sect to unlock all 12 facility halls.',
                  'Tritt einer Sekte bei, um alle 12 Hallen freizuschalten.'
                )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-lg bg-slate-950/80 border border-amber-500/30 flex items-center gap-1.5">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-400">{msg('Linh Thạch', 'Spirit Stones', 'Steine')}:</span>
            <span className="font-mono font-bold text-amber-200">{cultivator.spiritStones.toLocaleString()}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-950/80 border border-cyan-500/30 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">{msg('Cống Hiến', 'Contribution', 'Beitrag')}:</span>
            <span className="font-mono font-bold text-cyan-200">{cultivator.sectContribution.toLocaleString()}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-950/80 border border-purple-500/30 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-slate-400">{msg('Tư Chất', 'Aptitude', 'Begabung')}:</span>
            <span className="font-mono font-bold text-purple-200">{aptitude}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-950/80 border border-rose-500/30 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-rose-400" />
            <span className="text-slate-400">{msg('Lực Chiến', 'Power', 'Kraft')}:</span>
            <span className="font-mono font-bold text-rose-200">{stats.effectiveCombatPower.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-1.5">
        {tabs.map(t => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              disabled={t.locked}
              onClick={() => {
                sounds.playClick();
                setActiveTab(t.id);
              }}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                t.locked
                  ? 'bg-slate-950/50 border-slate-800 text-slate-600 cursor-not-allowed'
                  : active
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200 cursor-pointer'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600 cursor-pointer'
              }`}
            >
              {t.locked ? <Lock className="w-3 h-3" /> : <Icon className="w-3.5 h-3.5" />}
              <span>{lang === 'en' ? t.labelEn : lang === 'de' ? t.labelDe : t.labelVi}</span>
            </button>
          );
        })}
      </div>

      {/* 1. SECT HALL */}
      {activeTab === 'SECT_HALL' && (
        <div className="space-y-4">
          {/* Separate Top Banner for Joined Sect */}
          {currentSect && (
            <div className="rounded-2xl bg-gradient-to-r from-amber-950/50 via-slate-900 to-cyan-950/40 border-2 border-amber-400/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Crown className="w-5 h-5 text-amber-300" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    {msg('Tông Môn Đang Gia Nhập', 'Joined Sect', 'Beigetretene Sekte')}
                  </span>
                </div>
                <h2 className="font-serif text-lg font-bold text-slate-100">{sectName(currentSect)}</h2>
                <p className="text-xs text-slate-300">
                  {msg(
                    `${alignLabel(currentSect.alignment)} · ${sectTierLabel(currentSect.tier)} · Thân phận: ${currentRankInfo.vietnameseName}`,
                    `${alignLabel(currentSect.alignment)} · ${sectTierLabel(currentSect.tier)} · Rank: ${currentRankInfo.name}`,
                    `${sectTierLabel(currentSect.tier)} · ${currentRankInfo.germanName}`
                  )}
                </p>
                {(() => {
                  const meta = SPECIALTY_CORE_META[currentSect.specialtyCore];
                  return (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className={`px-2 py-0.5 rounded border text-[10px] font-bold ${meta.badgeClass}`}>
                        {msg(
                          `Chuyên ${meta.labelVi} · +${sectBonus.specialtyExpBonusPercent}% tu vi`,
                          `Best for ${meta.labelEn} · +${sectBonus.specialtyExpBonusPercent}% EXP`,
                          `Fokus: ${meta.labelDe} · +${sectBonus.specialtyExpBonusPercent}% EXP`
                        )}
                      </span>
                    </div>
                  );
                })()}
              </div>
              <div className="flex flex-col sm:items-end gap-1.5">
                <div className="text-right">
                  <div className="text-[11px] text-slate-400">
                    {msg('Tổng Lực Chiến Tông Môn (Nội lực tông + Đạo hữu)', 'Total Sect Power (Base + You)', 'Gesamtkraft (Basis + Du)')}
                  </div>
                  <div className="font-mono text-base font-extrabold text-amber-200">
                    {joinedSectTotalPower.toLocaleString()}
                  </div>
                  <div className="text-[10px] font-mono text-cyan-300">
                    ({joinedSectBasePower.toLocaleString()} + {stats.effectiveCombatPower.toLocaleString()})
                  </div>
                </div>
                {onLeaveSect && (
                  <button
                    type="button"
                    onClick={onLeaveSect}
                    className="px-3 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/40 text-rose-200 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>{msg('Rời Tông Môn', 'Leave Sect', 'Sekte verlassen')}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Controls: Alignment filter + 60s Refresh */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              {(['ORTHODOX', 'DEMONIC'] as SectAlignment[]).map(align => (
                <button
                  key={align}
                  type="button"
                  onClick={() => setSectAlignFilter(align)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                    sectAlignFilter === align
                      ? align === 'ORTHODOX'
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {alignLabel(align)}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={refreshRem > 0}
              onClick={handleRefreshSects}
              className="px-3.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 disabled:opacity-45 border border-amber-500/40 text-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>
                {refreshRem > 0
                  ? msg(`Chờ làm mới (${Math.ceil(refreshRem / 1000)}s)`, `Refresh (${Math.ceil(refreshRem / 1000)}s)`, `Warten (${Math.ceil(refreshRem / 1000)}s)`)
                  : msg('Làm Mới Tông Môn', 'Refresh Sects', 'Sekten aktualisieren')}
              </span>
            </button>
          </div>

          {/* Rotating Rival Sects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {displayedRivalSects.map(sect => {
              const sectPowerNow = getDisplayedSectPower(sect, growthStep, false, 0);
              const canJoin = aptitude >= sect.minAptitude;
              return (
                <div key={sect.id} className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-sm text-slate-100 leading-tight">{sectName(sect)}</h3>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold border shrink-0 ${
                        sect.tier === 'HEAVENLY'
                          ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                          : sect.tier === 'LOWER_HEAVENLY'
                          ? 'border-purple-400/40 bg-purple-500/10 text-purple-300'
                          : 'border-slate-600 bg-slate-800 text-slate-300'
                      }`}>
                        {sectTierLabel(sect.tier)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                      {(() => {
                        const meta = SPECIALTY_CORE_META[sect.specialtyCore];
                        const basePct = sect.tier === 'HEAVENLY' ? 40 : sect.tier === 'LOWER_HEAVENLY' ? 25 : 15;
                        return (
                          <span className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${meta.badgeClass}`}>
                            {msg(
                              `Chuyên ${meta.labelVi} (+${basePct}%)`,
                              `Best: ${meta.labelEn} (+${basePct}%)`,
                              `Fokus: ${meta.labelDe} (+${basePct}%)`
                            )}
                          </span>
                        );
                      })()}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {msg(
                        `Lực chiến: ${sectPowerNow.toLocaleString()} · Tư chất yêu cầu: ${sect.minAptitude}+`,
                        `Power: ${sectPowerNow.toLocaleString()} · Min Aptitude: ${sect.minAptitude}+`,
                        `Kraft: ${sectPowerNow.toLocaleString()} · Begabung: ${sect.minAptitude}+`
                      )}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={!canJoin || !onJoinSect}
                      onClick={() => onJoinSect?.(sect.id)}
                      className="flex-1 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 disabled:opacity-40 border border-cyan-500/40 text-cyan-200 text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
                    >
                      {msg('Bái Nhập', 'Join Sect', 'Beitreten')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setRaidModal({
                          mode: 'SECT_RAID',
                          title: msg(`Công Phá ${sectName(sect)}`, `Raid ${sectName(sect)}`, `Angriff auf ${sectName(sect)}`),
                          targetSect: sect,
                          roster: buildSectRoster({ ...sect, power: sectPowerNow })
                        });
                      }}
                      className="flex-1 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-200 text-xs font-bold cursor-pointer"
                    >
                      {msg('Công Phá', 'Raid', 'Angreifen')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. MAIN HALL — 6-Tier Ladder & 4 Simultaneous Criteria */}
      {activeTab === 'MAIN_HALL' && currentSect && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-3">
            <h2 className="font-serif text-lg font-bold text-amber-200 flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400" />
              <span>{msg('Thăng Cấp Đệ Tử (4 Điều Kiện Đồng Thời)', 'Disciple Rank Promotion (4 Criteria)', 'Rangbeförderung')}</span>
            </h2>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1">
              <div className="text-slate-400">{msg('Thân phận hiện tại', 'Current Rank', 'Aktueller Rang')}:</div>
              <div className="font-bold text-base text-amber-200">
                {msg(`Bậc ${currentRank}: ${currentRankInfo.vietnameseName}`, `Rank ${currentRank}: ${currentRankInfo.name}`, `Rang ${currentRank}: ${currentRankInfo.germanName}`)}
              </div>
              <div className="text-[11px] text-cyan-300">
                {msg(
                  `Lực chiến tông môn hiện tại: ${joinedSectTotalPower.toLocaleString()} (đã bao gồm lực chiến của bạn)`,
                  `Current Sect Power: ${joinedSectTotalPower.toLocaleString()}`,
                  `Sektenkraft: ${joinedSectTotalPower.toLocaleString()}`
                )}
              </div>
              {(() => {
                const meta = SPECIALTY_CORE_META[currentSect.specialtyCore];
                return (
                  <div className="pt-1">
                    <span className={`px-2 py-0.5 rounded border text-[10px] font-bold ${meta.badgeClass}`}>
                      {msg(
                        `Đạo mạch Tông Môn: Chuyên ${meta.labelVi} (+${sectBonus.specialtyExpBonusPercent}% tu vi)`,
                        `Sect Specialty: ${meta.labelEn} (+${sectBonus.specialtyExpBonusPercent}% EXP)`,
                        `Sektenfokus: ${meta.labelDe} (+${sectBonus.specialtyExpBonusPercent}% EXP)`
                      )}
                    </span>
                  </div>
                );
              })()}
            </div>

            {nextRankInfo && nextRankReq ? (
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-slate-300">
                  {msg(
                    `Điều kiện thăng lên Bậc ${nextRankInfo.rank} (${nextRankInfo.vietnameseName}):`,
                    `Requirements for Rank ${nextRankInfo.rank} (${nextRankInfo.name}):`,
                    `Anforderungen für Rang ${nextRankInfo.rank}:`
                  )}
                </div>
                {[
                  {
                    ok: cultivator.sectContribution >= nextRankReq.contributionCost,
                    label: msg('Điểm Cống Hiến', 'Contribution', 'Beitrag'),
                    have: cultivator.sectContribution.toLocaleString(),
                    need: nextRankReq.contributionCost.toLocaleString()
                  },
                  {
                    ok: stats.effectiveCombatPower >= nextRankReq.minPower,
                    label: msg('Lực Chiến (theo Tông Môn)', 'Combat Power', 'Kampfkraft'),
                    have: stats.effectiveCombatPower.toLocaleString(),
                    need: nextRankReq.minPower.toLocaleString()
                  },
                  {
                    ok: aptitude >= nextRankReq.minAptitude,
                    label: msg('Tư Chất', 'Aptitude', 'Begabung'),
                    have: String(aptitude),
                    need: `${nextRankReq.minAptitude}+`
                  },
                  {
                    ok: playerMaxRealm >= nextRankReq.minRealm,
                    label: msg('Cảnh Giới', 'Realm', 'Reich'),
                    have: realmLabel(playerMaxRealm),
                    need: realmLabel(nextRankReq.minRealm)
                  }
                ].map((c, idx) => (
                  <div key={idx} className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs ${
                    c.ok ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                  }`}>
                    <span className="flex items-center gap-1.5 font-semibold">
                      {c.ok ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      {c.label}
                    </span>
                    <span className="font-mono">{c.have} / {c.need}</span>
                  </div>
                ))}

                <button
                  type="button"
                  disabled={!canPromoteAll4}
                  onClick={onPromoteDiscipleRank}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-extrabold text-xs cursor-pointer disabled:cursor-not-allowed"
                >
                  {msg(`Thăng Cấp Thành ${nextRankInfo.vietnameseName}`, `Promote to ${nextRankInfo.name}`, `Befördern zu ${nextRankInfo.germanName}`)}
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/40 text-center text-xs text-amber-200 font-bold">
                {msg('Bạn đã đạt đỉnh cao thân phận Thái Thượng Trưởng Lão!', 'You have reached the supreme Grand Elder rank!', 'Höchster Rang erreicht!')}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-2">
            <h3 className="font-serif text-base font-bold text-slate-200">{msg('Hệ Thống 6 Bậc Đệ Tử', '6-Tier Disciple Ladder', '6-Stufen-Leiter')}</h3>
            {DISCIPLE_RANKS.map(r => {
              const req = getRankRequirements(r.rank, currentSect, joinedSectTotalPower);
              const isCurrent = r.rank === currentRank;
              return (
                <div key={r.rank} className={`p-2.5 rounded-lg border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                  isCurrent ? 'bg-amber-500/15 border-amber-400 text-amber-100' : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}>
                  <span className="font-bold">
                    {msg(`Bậc ${r.rank}: ${r.vietnameseName}`, `Rank ${r.rank}: ${r.name}`, `Rang ${r.rank}: ${r.germanName}`)}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {r.rank === 0
                      ? msg('Tự do nhập môn', 'Open to join', 'Freier Beitritt')
                      : `${req.contributionCost.toLocaleString()} CH · ${req.minPower.toLocaleString()} LC · TC ${req.minAptitude}+ · ${realmLabel(req.minRealm)}`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. MISSIONS */}
      {activeTab === 'MISSIONS' && currentSect && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-bold text-amber-200">{msg('Nhiệm Vụ Điện', 'Mission Hall', 'Missionshalle')}</h2>
            <button
              type="button"
              onClick={onRefreshMissions}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{msg('Làm Mới Bảng', 'Refresh Contracts', 'Aktualisieren')}</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {missions.map(m => (
              <div key={m.id} className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 flex flex-col justify-between gap-2.5">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-100">
                      {lang === 'vi' ? m.vietnameseTitle : lang === 'de' ? m.germanTitle || m.title : m.title}
                    </span>
                    <span className={`px-2 py-0.5 rounded border text-[10px] font-bold ${RISK_COLORS[m.riskLevel || 'LOW']}`}>
                      {msg(`Cấp ${m.rank || 'F'} · ${riskLabel(m.riskLevel)}`, `Rank ${m.rank || 'F'} · ${riskLabel(m.riskLevel)}`, `${m.rank || 'F'}`)}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {msg('Tiến độ', 'Progress', 'Fortschritt')}: {m.progress}/{m.target} · +{m.rewardStones.toLocaleString()} {msg('Linh Thạch', 'Stones', 'Steine')} · +{m.rewardContribution.toLocaleString()} {msg('Cống Hiến', 'Contribution', 'Beitrag')} · +{m.rewardDaoPoints.toLocaleString()} {msg('Đạo Điểm', 'Dao', 'Dao')}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!m.completed || m.claimed}
                  onClick={() => onClaimMission(m.id)}
                  className="py-1.5 rounded-lg bg-emerald-600/25 hover:bg-emerald-600/35 disabled:opacity-40 border border-emerald-500/40 text-emerald-200 text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
                >
                  {m.claimed ? msg('Đã Nhận', 'Claimed', 'Erhalten') : m.completed ? msg('Nhận Thưởng', 'Claim Reward', 'Abholen') : msg('Chưa Hoàn Thành', 'In Progress', 'Läuft')}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. TREASURE PAVILION — 2 Sections: Tàng Bảo Các (Goods) & Tàng Kinh Các (Scripture Pavilion) */}
      {activeTab === 'TREASURE' && currentSect && (
        <div className="space-y-4">
          {/* Primary 2-Section Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-950/90 border border-slate-800">
              <button
                type="button"
                onClick={() => setPavilionSection('SCRIPTURE')}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  pavilionSection === 'SCRIPTURE'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>{msg('Tàng Kinh Các', 'Scripture Pavilion', 'Schriftenpavillon')}</span>
              </button>
              <button
                type="button"
                onClick={() => setPavilionSection('GOODS')}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  pavilionSection === 'GOODS'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Store className="w-3.5 h-3.5 shrink-0" />
                <span>{msg('Tàng Bảo Các (Vật Phẩm)', 'Treasure Goods', 'Schatzkammer')}</span>
              </button>
            </div>

            {pavilionSection === 'GOODS' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTreasureMode('BUY')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    treasureMode === 'BUY' ? 'bg-amber-500/20 border-amber-400 text-amber-200' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{msg('Mua', 'Buy', 'Kaufen')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTreasureMode('SELL')}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    treasureMode === 'SELL' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>{msg('Bán', 'Sell', 'Verkaufen')}</span>
                </button>
                {treasureMode === 'BUY' && (
                  <button
                    type="button"
                    onClick={handleRefreshPavilionShelf}
                    className="px-3 py-1.5 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/40 text-purple-200 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{msg('Đổi Lô Hàng', 'Refresh Shelf', 'Regal wechseln')}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {pavilionSection === 'SCRIPTURE' ? (
            <ScripturePavilion
              cultivator={cultivator}
              sect={currentSect}
              language={lang}
              onClaimBreathArt={t => onClaimBreathArt?.(t)}
              onClaimLibraryTechnique={e => onClaimLibraryTechnique?.(e)}
              onDonateTechnique={(t, fl) => onDonateTechnique?.(t, fl)}
            />
          ) : (
          <div className="space-y-4">

          {treasureMode === 'BUY' ? (
            <div className="space-y-3">
              {/* 5-Tier Aptitude Pills (Spirit Stones) */}
              {(() => {
                const aptInfo = getAptitudePillBonusInfo(cultivator.aptitudePillProgressPercent);
                return (
                  <div className="rounded-xl bg-slate-950/75 border border-cyan-500/25 p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-serif text-xs font-bold text-cyan-200 flex items-center gap-1.5">
                        <FlaskConical className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{msg('Đan Tư Chất (5 Bậc · Đổi bằng Linh Thạch)', 'Aptitude Pills (5 Tiers · Spirit Stones)', 'Begabungspillen (5 Stufen)')}</span>
                      </h4>
                      <span className="font-mono text-[11px] text-amber-300 tabular-nums">
                        +{aptInfo.bonusPoints}/{APTITUDE_PILL_MAX_BONUS} · {aptInfo.progressPercent}/{APTITUDE_PILL_MAX_PROGRESS}%
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                      {APTITUDE_PILL_DEFINITIONS.map(def => {
                        const pName = lang === 'en' ? def.nameEn : lang === 'de' ? def.nameDe : def.nameVi;
                        const canBuy = cultivator.spiritStones >= def.priceStones;
                        return (
                          <div
                            key={def.id}
                            className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex flex-col justify-between gap-2"
                          >
                            <div>
                              <div className="text-[11px] font-bold text-slate-100 leading-tight">{pName}</div>
                              <div className="font-mono text-[11px] font-semibold text-cyan-300 tabular-nums mt-0.5">
                                +{def.tierPercent}% {msg('Tư Chất', 'Aptitude', 'Begabung')}
                              </div>
                            </div>
                            <button
                              type="button"
                              disabled={!canBuy}
                              onClick={() => {
                                sounds.playSuccess();
                                onBuyItem(createAptitudePillItem(def.tierPercent, 1), def.priceStones, 'STONES');
                              }}
                              className="w-full py-1 px-2 rounded-md bg-amber-500/20 hover:bg-amber-500/30 disabled:opacity-40 border border-amber-500/40 text-amber-200 font-mono text-[11px] font-bold tabular-nums cursor-pointer disabled:cursor-not-allowed"
                            >
                              {def.priceStones.toLocaleString()} {msg('Đá', 'St.', 'St.')}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* 8 Group Tabs */}
              <div className="flex flex-wrap gap-1.5">
                {PAVILION_GROUPS.map(g => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setPavilionGroup(g.id)}
                    className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer flex items-center gap-1.5 ${
                      pavilionGroup === g.id
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>{lang === 'en' ? g.labelEn : lang === 'de' ? g.labelDe : g.labelVi}</span>
                    <span className="text-[10px] font-mono text-slate-500">({pavilionCounts[g.id].total})</span>
                  </button>
                ))}
              </div>

              <div className="text-[11px] text-slate-400">
                {msg(
                  `Đang trưng bày ngẫu nhiên ${currentShelfItems.length} vật phẩm (phụ thuộc Khí Vận, Nghiệp Lực, Thiên Đạo, Cơ Duyên & Kiếp Nạn). Vật phẩm độc nhất đã mua sẽ hiển thị "Hết Hàng" khi quay lại.`,
                  `Showing ${currentShelfItems.length} randomly stocked items (weighted by Providence). Previously bought unique items display as Out of Stock.`,
                  `${currentShelfItems.length} zufällig ausgewählte Gegenstände.`
                )}
              </div>

              <div className="space-y-4">
                {groupedShelfItems.map(group => (
                  <div key={group.layerId} className="space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-1">
                      <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-amber-300">
                        {group.label}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-500 tabular-nums">
                        {group.items.length}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {group.items.map(entry => {
                        const isOutOfStock = entry.unique && boughtSet.has(entry.id);
                        return (
                          <div
                            key={entry.id}
                            className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 ${
                              isOutOfStock
                                ? 'bg-slate-950/60 border-slate-800 opacity-60'
                                : 'bg-slate-900 border-slate-700'
                            }`}
                          >
                            <div className="flex items-start gap-2.5">
                              {(() => {
                                const qInfo = resolveItemQualityInfo(entry.item, lang);
                                return (
                                  <>
                                    <ItemArtwork
                                      imageUrl={entry.item.imageUrl}
                                      category={entry.item.category}
                                      equipSlot={entry.item.equipSlot}
                                      quality={entry.quality}
                                      qualityTier={qInfo.tier}
                                      alt={entry.item.vietnameseName}
                                      size="sm"
                                    />
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                      <div className="text-xs font-bold text-slate-100 leading-tight truncate">
                                        {getLocalizedItemName(entry.item, lang)}
                                      </div>
                                      <div className={`text-[10px] font-semibold ${qInfo.meta.textClass}`}>
                                        {qInfo.label} {entry.rank ? `· ${msg(`Bậc ${entry.rank}`, `Rank ${entry.rank}`, `Rang ${entry.rank}`)}` : ''}
                                      </div>
                                      <p className="text-[10px] text-slate-400 line-clamp-2">
                                        {getLocalizedItemDesc(entry.item, lang)}
                                      </p>
                                    </div>
                                  </>
                                );
                              })()}
                            </div>

                            {isOutOfStock ? (
                              <div className="py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-center text-xs font-bold text-rose-300">
                                {msg('Hết Hàng', 'Out of Stock', 'Ausverkauft')}
                              </div>
                            ) : (
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  disabled={cultivator.spiritStones < entry.priceStones}
                                  onClick={() => handleBuyPavilionEntry(entry.id, 'STONES')}
                                  className="flex-1 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 disabled:opacity-40 border border-amber-500/40 text-amber-200 text-[11px] font-bold cursor-pointer disabled:cursor-not-allowed"
                                >
                                  {entry.priceStones.toLocaleString()} {msg('Linh Thạch', 'Stones', 'Steine')}
                                </button>
                                <button
                                  type="button"
                                  disabled={cultivator.sectContribution < entry.priceContrib}
                                  onClick={() => handleBuyPavilionEntry(entry.id, 'CONTRIBUTION')}
                                  className="flex-1 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 disabled:opacity-40 border border-cyan-500/40 text-cyan-200 text-[11px] font-bold cursor-pointer disabled:cursor-not-allowed"
                                >
                                  {entry.priceContrib.toLocaleString()} {msg('Cống Hiến', 'Contrib', 'Beitrag')}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {sellableItems.length === 0 ? (
                <div className="col-span-full p-6 rounded-xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
                  {msg('Không có vật phẩm nào để bán.', 'No sellable items in inventory.', 'Keine verkaufbaren Gegenstände.')}
                </div>
              ) : (
                sellableItems.map(item => {
                  const unitPrice = getUnifiedSellValue(item);
                  const qInfo = resolveItemQualityInfo(item, lang);
                  return (
                    <div key={item.id} className="rounded-xl bg-slate-900 border border-slate-800 p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-100 truncate">{getLocalizedItemName(item, lang)}</div>
                        <div className="text-[10px] text-slate-400 tabular-nums">
                          <span className={qInfo.meta.textClass}>{qInfo.label}</span>
                          <span aria-hidden="true" className="mx-1 text-slate-600">·</span>
                          x{item.count}
                          <span aria-hidden="true" className="mx-1 text-slate-600">·</span>
                          +{unitPrice} {msg('Linh Thạch/món', 'Stones/ea', 'Steine/Stk')}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSellItem(item.id, 1, unitPrice)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600/25 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-200 text-xs font-bold cursor-pointer shrink-0"
                      >
                        {msg('Bán 1', 'Sell 1', 'Verk. 1')}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}
          </div>
          )}
        </div>
      )}

      {/* 5. TRIAL TOWER — Outer Realm Beast Clones, Step-Size Formula, 1h Defeat Cooldown, 5-Choice Milestones */}
      {activeTab === 'TOWER' && currentSect && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-bold text-amber-200 flex items-center gap-2">
                <TowerControl className="w-6 h-6 text-amber-400" />
                <span>{msg(`Tháp Thí Luyện · Tầng ${towerFloor}`, `Trial Tower · Floor ${towerFloor}`, `Prüfungsturm · Etage ${towerFloor}`)}</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {msg(
                  'Quy tắc tăng bậc: Tầng 1–499 (+1 bậc mỗi 100 tầng) · Tầng 500–2499 (+1 bậc mỗi 500 tầng) · Từ tầng 2500 (+1 bậc mỗi 1000 tầng).',
                  'Rank scaling: Floors 1–499 (+1/100) · 500–2499 (+1/500) · 2500+ (+1/1000).',
                  'Rang-Skalierung: 1–499 (+1/100) · 500–2499 (+1/500) · 2500+ (+1/1000).'
                )}
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 text-xs font-bold">
              {msg(`Huyễn Ảnh Bậc ${towerRank}`, `Clone Rank ${towerRank}`, `Klon-Rang ${towerRank}`)}
            </span>
          </div>

          <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-sm font-bold text-rose-200">{towerClone.name}</div>
              <div className="text-xs text-slate-400">
                {msg(
                  `Nguồn gốc: ${towerClone.beastCloneSourceZone || 'Ngoại Vực'} · Lực chiến: ${towerClone.power.toLocaleString()} · HP: ${towerClone.maxHp.toLocaleString()}`,
                  `Origin: ${towerClone.beastCloneSourceZone || 'Outer Realm'} · Power: ${towerClone.power.toLocaleString()}`,
                  `Kraft: ${towerClone.power.toLocaleString()}`
                )}
              </div>
              <div className="text-[11px] text-emerald-300">
                {msg(
                  'Thất bại trong Tháp KHÔNG chết vĩnh viễn — chỉ cần hồi phục 1 giờ thực tế.',
                  'Defeat here never causes permadeath — only a 1-hour real-time cooldown.',
                  'Kein permanenter Tod — nur 1 Stunde Abklingzeit.'
                )}
              </div>
            </div>
            <button
              type="button"
              disabled={towerRem > 0 || Boolean(pendingMilestoneFloor)}
              onClick={handleStartTowerChallenge}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 disabled:opacity-45 text-slate-950 font-extrabold text-xs cursor-pointer disabled:cursor-not-allowed shrink-0"
            >
              {towerRem > 0
                ? msg(`Đang hồi phục (${formatDurationHMS(towerRem)})`, `Recovering (${formatDurationHMS(towerRem)})`, formatDurationHMS(towerRem))
                : msg('Khiêu Chiến Tầng Này', 'Challenge Floor', 'Etage herausfordern')}
            </button>
          </div>
        </div>
      )}

      {/* 6. MARTIAL ARENA — 5 Rank Tiers × 6 Opponents (30 total) */}
      {activeTab === 'ARENA' && currentSect && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {ARENA_TIER_META.map(t => (
              <button
                key={t.tierIdx}
                type="button"
                onClick={() => setArenaTierIdx(t.tierIdx)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                  arenaTierIdx === t.tierIdx
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {lang === 'en' ? t.labelEn : lang === 'de' ? t.labelDe : t.labelVi} (6)
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {arenaRoster.map(opp => (
              <div key={opp.id} className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-sm text-slate-100">{opp.name}</div>
                  <div className="text-[11px] text-amber-300">
                    {lang === 'en' ? opp.rankTitleEn : lang === 'de' ? opp.rankTitleDe : opp.rankTitleVi}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    {msg('Lực chiến', 'Power', 'Kraft')}: {opp.power.toLocaleString()} · {msg('Tốc', 'SPD', 'TMP')}: {opp.speed}
                    {opp.statSheet && (
                      <>
                        {' · '}
                        <span className={ELEMENT_REGISTRY[opp.statSheet.elements.primaryElement].textColorClass}>
                          {getLocalizedElementName(opp.statSheet.elements.primaryElement, lang)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {opp.statSheet && (
                    <button
                      type="button"
                      onClick={() => setInspectNpcSheet(opp.statSheet || null)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-200 text-xs font-medium cursor-pointer whitespace-nowrap"
                    >
                      {msg('Chi tiết', 'Inspect', 'Details')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setRaidModal({
                        mode: 'ARENA',
                        title: msg(`Tỷ Thí: ${opp.name}`, `Sparring: ${opp.name}`, `Duell: ${opp.name}`),
                        targetSect: currentSect,
                        roster: [opp]
                      });
                    }}
                    className="flex-1 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-200 text-xs font-bold cursor-pointer"
                  >
                    {msg('Thách Đấu', 'Challenge', 'Herausfordern')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. ALCHEMY ROOM — Strictly gated by unlockedRecipes */}
      {activeTab === 'ALCHEMY' && currentSect && (
        <div className="space-y-3">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 text-xs text-slate-300">
            {msg(
              `Chỉ luyện được Đan Phương đã mua và học (như Động Phủ). Tỷ lệ cộng thêm từ Tông Môn: +${sectBonus.alchemyRateBonus}%.`,
              `Only learned Alchemy Recipes purchased from Treasure Pavilion can be crafted (+${sectBonus.alchemyRateBonus}% Sect bonus).`,
              `Nur erlernte Rezepte können hergestellt werden (+${sectBonus.alchemyRateBonus}%).`
            )}
          </div>
          {unlockedRecipes.length === 0 ? (
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-6 text-center space-y-2">
              <FlaskConical className="w-8 h-8 text-slate-500 mx-auto" />
              <p className="text-xs text-slate-400">
                {msg('Bạn chưa học đan phương nào. Hãy đến Tàng Bảo Các để mua Đan Phương.', 'No recipes learned yet. Buy Alchemy Recipes in the Treasure Pavilion.', 'Keine Rezepte erlernt.')}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {unlockedRecipes.map(recipe => (
                <div key={recipe.id} className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 flex flex-col justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-amber-200">
                      {lang === 'en' ? recipe.name : lang === 'de' ? recipe.germanName || recipe.name : recipe.vietnameseName}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{recipe.description}</p>
                    <div className="text-[11px] text-cyan-300 mt-1">
                      {msg('Nguyên liệu', 'Ingredients', 'Zutaten')}: {recipe.requiredHerbs.map(h => `${h.count}x ${h.vietnameseName}`).join(', ')}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCraftPill?.(recipe, sectBonus.alchemyRateBonus)}
                    className="py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold cursor-pointer"
                  >
                    {msg('Khởi Lò Luyện Đan', 'Craft Pill', 'Pille brauen')}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 8. SECT BLACKSMITH HALL (REFINING ROOM) — Forge, Smelt Ores, Reforge & Weapon Awakening */}
      {activeTab === 'REFINING' && currentSect && (() => {
        const bsState = cultivator.blacksmithState || { masteryExp: 0, forgedCount: 0, reforgedCount: 0, smeltedCount: 0 };
        const bsInfo = getBlacksmithMasteryInfo(bsState.masteryExp);
        const khiAwaken = getCoreAwakeningStatus(cultivator, 'KHI_TU');
        const khiCore = cultivator.cores?.cores?.KHI_TU;
        const ores = (cultivator.inventory || []).filter(it => it.category === 'ORE' && it.count > 0);
        const equippedEntries = (['weapon', 'robe', 'ring', 'treasure'] as const)
          .map(slotKey => ({ slotKey, item: cultivator.equipment?.[slotKey] }))
          .filter((entry): entry is { slotKey: 'weapon' | 'robe' | 'ring' | 'treasure'; item: InventoryItem } => Boolean(entry.item));
        const baggedGear = (cultivator.inventory || []).filter(it => it.category === 'EQUIPMENT' && it.count > 0);
        const chosenOreId = ores.some(o => o.id === selectedReforgeOreId) ? selectedReforgeOreId : (ores[0]?.id || '');

        return (
          <div className="space-y-4">
            {/* Blacksmith Mastery Overview Header */}
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Hammer className="w-5 h-5 text-rose-400" />
                    <h3 className="text-base font-bold text-rose-200">
                      {msg('Lò Rèn Tông Môn · Luyện Khí Đường', 'Sect Blacksmith Hall', 'Sektenschmiede-Halle')}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {msg(
                      `${bsInfo.titleVi} (Lv.${bsInfo.level}) · Hiệu suất Rèn +${stats.forgeAlchemyBonusPercent}% · Giảm chi phí ${sectBonus.forgeDiscountPercent}%`,
                      `${bsInfo.titleEn} (Lv.${bsInfo.level}) · Forge Mastery +${stats.forgeAlchemyBonusPercent}% · Sect Discount -${sectBonus.forgeDiscountPercent}%`,
                      `${bsInfo.titleDe} (St.${bsInfo.level}) · Schmiedemeisterschaft +${stats.forgeAlchemyBonusPercent}%`
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-mono tabular-nums">
                  <span>
                    {msg('Thông Thạo', 'Mastery', 'Meisterschaft')}: <strong className="text-amber-300">{bsState.masteryExp}/{bsInfo.nextLevelExp}</strong>
                  </span>
                  <span>
                    {msg('Khí Tu', 'Weapon Core', 'Waffen-Kern')}:{' '}
                    <strong className={khiAwaken.isActive ? 'text-emerald-300' : 'text-rose-300'}>
                      {khiAwaken.isActive
                        ? msg(`Đã Mở (Tầng ${khiCore?.subLevel || 1})`, `Active (Sub ${khiCore?.subLevel || 1})`, 'Aktiv')
                        : msg(`Chưa Thức Tỉnh (${Math.floor(khiCore?.currentExp || 0)}/${khiCore?.maxExp || 1000} EXP)`, `Locked (${Math.floor(khiCore?.currentExp || 0)}/${khiCore?.maxExp || 1000} EXP)`, 'Gesperrt')}
                    </strong>
                  </span>
                  <span>
                    {msg(`Đã Rèn ${bsState.forgedCount} · Luyện Quặng ${bsState.smeltedCount} · Cường Hóa ${bsState.reforgedCount}`, `Forged ${bsState.forgedCount} · Smelted ${bsState.smeltedCount} · Reforged ${bsState.reforgedCount}`, `${bsState.forgedCount} / ${bsState.smeltedCount} / ${bsState.reforgedCount}`)}
                  </span>
                </div>
              </div>

              {/* Weapon Core Awakening Panel inside Sect Blacksmith when LOCKED */}
              {!khiAwaken.isActive && (
                <div className="rounded-xl bg-slate-950/90 border border-rose-500/35 p-3.5 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-rose-200">
                      <Lock className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{msg('Bệ Thức Tỉnh Khí Tu Đạo Cơ', 'Weapon Core Awakening Bench', 'Waffen-Kern Erweckungsbank')}</span>
                    </div>
                    <button
                      type="button"
                      disabled={!khiAwaken.canAwaken}
                      onClick={() => onAwakenWeaponCore?.()}
                      className="px-4 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-xs font-bold whitespace-nowrap cursor-pointer disabled:cursor-not-allowed flex items-center gap-1.5"
                    >
                      <Unlock className="w-3.5 h-3.5" />
                      {msg('Thức Tỉnh Khí Tu', 'Awaken Weapon Core', 'Waffen-Kern erwecken')}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-[11px]">
                    {khiAwaken.requirements.map(req => (
                      <div
                        key={req.id}
                        className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border ${
                          req.met
                            ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${req.met ? 'text-emerald-400' : 'text-slate-600'}`} />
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

              {/* Sub-navigation inside Sect Blacksmith Hall */}
              <div className="flex flex-wrap gap-2 pt-1">
                {(
                  [
                    { id: 'FORGE', vi: 'Đúc Bản Vẽ', en: 'Blueprint Forge', de: 'Bauplan-Schmiede', icon: Hammer },
                    { id: 'SMELT', vi: `Luyện Quặng (${ores.length})`, en: `Smelt Ores (${ores.length})`, de: `Erz schmelzen (${ores.length})`, icon: Flame },
                    { id: 'REFORGE', vi: 'Cường Hóa Trang Bị', en: 'Reforge & Enhance', de: 'Verstärken', icon: Wrench }
                  ] as const
                ).map(sub => {
                  const Icon = sub.icon;
                  const active = refiningSubTab === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setRefiningSubTab(sub.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer border transition-colors ${
                        active
                          ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {msg(sub.vi, sub.en, sub.de)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SUB-TAB 1: BLUEPRINT FORGING */}
            {refiningSubTab === 'FORGE' && (
              ownedBlueprints.length === 0 ? (
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-6 text-center space-y-2">
                  <Hammer className="w-8 h-8 text-slate-500 mx-auto" />
                  <p className="text-xs text-slate-400">
                    {msg('Bạn chưa có Bản Vẽ Luyện Khí nào. Hãy ghé Tàng Bảo Các để mua Bản Vẽ, hoặc luyện quặng / cường hóa trang bị để tích Khí Tu EXP.', 'No blueprints owned yet. Buy Blueprints in Treasure Pavilion, or smelt ores / reforge gear to gain Weapon Core EXP.', 'Keine Schmiedepläne vorhanden.')}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {ownedBlueprints.map(bp => {
                    const discount = 1 - sectBonus.forgeDiscountPercent / 100;
                    const sCost = Math.max(20, Math.round(bp.stonesCost * discount));
                    const cCost = Math.max(10, Math.round(bp.contribCost * discount));
                    const masteryMult = 1 + (stats.forgeAlchemyBonusPercent || 0) / 100;
                    return (
                      <div key={bp.id} className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 flex flex-col justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm text-cyan-200">{lang === 'en' ? bp.nameEn : lang === 'de' ? bp.nameDe : bp.nameVi}</div>
                          <div className="text-[11px] text-amber-300 font-semibold">{bp.layer} · {bp.slot}</div>
                          <div className="text-[11px] text-slate-300 mt-1 font-mono tabular-nums">
                            +{Math.round(bp.atk * masteryMult)} {msg('Công', 'ATK', 'ANG')} · +{Math.round(bp.def * masteryMult)} {msg('Thủ', 'DEF', 'VER')} · +{Math.round(bp.vit * masteryMult)} {msg('Sinh Lực', 'HP', 'LP')}
                          </div>
                          <div className="text-[11px] text-rose-300 mt-1">
                            +{140 + Math.round(bp.stonesCost * 0.35)} {msg('Khí Tu EXP', 'Weapon EXP', 'Waffen-EXP')} · +{55 + Math.round(bp.contribCost * 0.3)} {msg('Rèn Khí', 'Mastery', 'Meisterschaft')}
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={cultivator.spiritStones < sCost || cultivator.sectContribution < cCost}
                          onClick={() => handleForgeOwnedBlueprint(bp.id)}
                          className="py-1.5 px-3 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 disabled:opacity-40 border border-cyan-500/40 text-cyan-200 text-xs font-bold whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
                        >
                          {msg(`Rèn (${sCost} LT + ${cCost} CH)`, `Forge (${sCost}S + ${cCost}C)`, `Schmieden`)}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )
            )}

            {/* SUB-TAB 2: ORE SMELTING & TEMPER INFUSION */}
            {refiningSubTab === 'SMELT' && (
              <div className="space-y-3">
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-xs text-slate-300">
                  {msg(
                    'Tinh luyện khoáng thạch thu được từ Ngoại Vực để trực tiếp tăng Khí Tu EXP, Bổn Mệnh Binh Khí EXP và Thông Thạo Lò Rèn (hoạt động ngay cả khi Khí Tu chưa thức tỉnh).',
                    'Smelt ores looted from Outer Realms to directly feed Weapon Core EXP, Natal Weapon EXP, and Blacksmith Mastery (works even while Weapon Core is locked).',
                    'Schmelze Erze aus dem Äußeren Reich für Waffen-EXP und Schmiedemeisterschaft.'
                  )}
                </div>
                {ores.length === 0 ? (
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-6 text-center space-y-2">
                    <Flame className="w-8 h-8 text-slate-500 mx-auto" />
                    <p className="text-xs text-slate-400">
                      {msg('Túi đồ chưa có quặng rèn khí (ORE). Hãy săn yêu thú Ngoại Vực hoặc khám phá quặng mạch.', 'No Ores in inventory yet. Hunt Outer Realm beasts or explore ore veins.', 'Keine Erze im Inventar.')}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {ores.map(ore => {
                      const baseOreExp = ore.effect?.swordOreExp || 80;
                      const weaponExpGain = Math.round(baseOreExp * 1.45 * (1 + (stats.forgeAlchemyBonusPercent || 0) / 150));
                      const masteryGain = Math.max(20, Math.round(baseOreExp * 0.45));
                      return (
                        <div key={ore.id} className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 flex flex-col justify-between gap-2.5">
                          <div className="flex items-start gap-2.5">
                            <ItemArtwork
                              imageUrl={ore.imageUrl}
                              category={ore.category}
                              quality={ore.quality}
                              size="sm"
                              alt={getLocalizedItemName(ore, lang)}
                              className="shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-sm text-amber-200 truncate">
                                {getLocalizedItemName(ore, lang)} <span className="font-mono text-xs text-slate-400">×{ore.count}</span>
                              </div>
                              <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">{getLocalizedItemDesc(ore, lang)}</p>
                              <div className="text-[11px] text-rose-300 font-mono tabular-nums mt-1">
                                +{weaponExpGain} {msg('Khí Tu EXP', 'Weapon EXP', 'Waffen-EXP')} · +{masteryGain} {msg('Rèn', 'Mastery', 'Meisterschaft')}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSmeltOre?.(ore.id)}
                            className="py-1.5 px-3 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold whitespace-nowrap cursor-pointer"
                          >
                            {msg('Tinh Luyện 1 Viên', 'Smelt 1 Ore', '1 Erz schmelzen')}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* SUB-TAB 3: EQUIPMENT REFORGING & ENHANCEMENT */}
            {refiningSubTab === 'REFORGE' && (
              <div className="space-y-3">
                <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                  <span className="text-slate-300">
                    {msg(
                      'Mỗi bậc cường hóa (+1 -> +10) tăng +15% toàn bộ thuộc tính trang bị và cộng trực tiếp Khí Tu EXP.',
                      'Each enhancement level (+1 to +10) grants +15% to all item stats and feeds Weapon Core EXP.',
                      'Jede Verstärkungsstufe (+1 bis +10) gibt +15% auf alle Werte.'
                    )}
                  </span>
                  {ores.length > 0 && (
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-slate-400">{msg('Quặng phụ trợ:', 'Catalyst Ore:', 'Katalysator-Erz:')}</span>
                      <select
                        value={chosenOreId}
                        onChange={e => setSelectedReforgeOreId(e.target.value)}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200"
                      >
                        <option value="">{msg('Không dùng quặng', 'No Ore', 'Kein Erz')}</option>
                        {ores.map(o => (
                          <option key={o.id} value={o.id}>
                            {getLocalizedItemName(o, lang)} (×{o.count})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                {equippedEntries.length === 0 && baggedGear.length === 0 ? (
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-6 text-center space-y-2">
                    <Shield className="w-8 h-8 text-slate-500 mx-auto" />
                    <p className="text-xs text-slate-400">
                      {msg('Bạn chưa có trang bị nào để cường hóa.', 'No equipment owned or equipped to reforge.', 'Keine Ausrüstung zum Verstärken.')}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      ...equippedEntries.map(e => ({ source: 'EQUIPPED' as const, keyOrId: e.slotKey, item: e.item, equipped: true })),
                      ...baggedGear.map(item => ({ source: 'BAG' as const, keyOrId: item.id, item, equipped: false }))
                    ].map(({ source, keyOrId, item, equipped }) => {
                      const curLv = item.enhanceLevel || 0;
                      const isMax = curLv >= 10;
                      const discount = 1 - sectBonus.forgeDiscountPercent / 100;
                      const stoneCost = Math.max(30, Math.round((80 + curLv * 65) * discount));
                      const contribCost = Math.max(10, Math.round((20 + curLv * 18) * discount));
                      const canPay = !isMax && cultivator.spiritStones >= stoneCost && cultivator.sectContribution >= contribCost;
                      const curMult = 1 + curLv * 0.15;
                      const nextMult = 1 + (curLv + 1) * 0.15;

                      return (
                        <div key={`${source}_${keyOrId}`} className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 flex flex-col justify-between gap-2.5">
                          <div className="flex items-start gap-2.5">
                            <ItemArtwork
                              imageUrl={item.imageUrl}
                              category={item.category}
                              equipSlot={item.equipSlot}
                              quality={item.quality}
                              size="sm"
                              alt={getLocalizedItemName(item, lang)}
                              className="shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-bold text-sm text-cyan-200 truncate">
                                  {getLocalizedItemName(item, lang)} {curLv > 0 ? `+${curLv}` : ''}
                                </span>
                                <span className="text-[11px] font-mono text-amber-300 shrink-0">
                                  {equipped ? msg('Đang Trang Bị', 'Equipped', 'Ausgerüstet') : msg('Trong Túi', 'Bag', 'Tasche')}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-300 font-mono tabular-nums mt-1">
                                {(item.stats?.physAtk || 0) > 0 && `ATK ${Math.round((item.stats?.physAtk || 0) * curMult)} -> ${Math.round((item.stats?.physAtk || 0) * nextMult)} · `}
                                {(item.stats?.dharmaAtk || 0) > 0 && `MATK ${Math.round((item.stats?.dharmaAtk || 0) * curMult)} -> ${Math.round((item.stats?.dharmaAtk || 0) * nextMult)} · `}
                                {(item.stats?.defense || 0) > 0 && `DEF ${Math.round((item.stats?.defense || 0) * curMult)} -> ${Math.round((item.stats?.defense || 0) * nextMult)}`}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={!canPay}
                            onClick={() => onReforgeEquipment?.(source, keyOrId, chosenOreId || null)}
                            className="py-1.5 px-3 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 disabled:opacity-40 border border-rose-500/40 text-rose-200 text-xs font-bold whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
                          >
                            {isMax
                              ? msg('Đạt Đỉnh Phong (+10)', 'Max Enhanced (+10)', 'Max (+10)')
                              : msg(`Tôi Luyện -> +${curLv + 1} (${stoneCost} LT + ${contribCost} CH)`, `Reforge -> +${curLv + 1} (${stoneCost}S + ${contribCost}C)`, `Verstärken -> +${curLv + 1}`)}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })()}

      {/* 9. HERB GARDEN — Strictly Owned Seeds Selector */}
      {activeTab === 'GARDEN' && currentSect && (
        <div className="space-y-3">
          {ownedSeeds.length === 0 && (
            <div className="rounded-xl bg-amber-950/30 border border-amber-500/35 p-3 text-xs text-amber-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{msg('Túi đồ chưa có hạt giống! Hãy mua Hạt Giống Linh Thảo tại Tàng Bảo Các để gieo trồng.', 'No seeds in inventory! Buy seeds in the Treasure Pavilion.', 'Keine Samen im Inventar!')}</span>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(cultivator.herbPlots || []).map(plot => {
              const seedDef = plot.seedId ? getPavilionSeedById(plot.seedId) : null;
              const elapsed = plot.plantedAt ? (nowTick - plot.plantedAt) / 1000 : 0;
              const effDur = Math.max(5, Math.round((plot.duration || 30) / sectBonus.herbSpeedMultiplier));
              const ready = Boolean(plot.seedId && elapsed >= effDur);
              const chosenSeedId = selectedSeedByPlot[plot.id] || ownedSeeds[0]?.id || '';
              return (
                <div key={plot.id} className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-emerald-300 flex items-center gap-1.5">
                      <Sprout className="w-4 h-4" />
                      {msg(`Ô Đất Linh Thảo #${plot.id}`, `Herb Plot #${plot.id}`, `Kräuterfeld #${plot.id}`)}
                    </span>
                    {plot.seedId && (
                      <span className="font-mono text-amber-300">
                        {ready ? msg('Chín Rồi', 'Ready', 'Bereit') : `${Math.max(0, Math.ceil(effDur - elapsed))}s`}
                      </span>
                    )}
                  </div>
                  {plot.seedId ? (
                    <div className="space-y-2">
                      <div className="text-xs text-slate-300">
                        {seedDef ? seedDef.vietnameseName : plot.seedId}
                      </div>
                      <div className="flex gap-2">
                        {ready ? (
                          <button
                            type="button"
                            onClick={() => onHarvestPlot?.(plot.id)}
                            className="flex-1 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
                          >
                            {msg('Thu Hoạch', 'Harvest', 'Ernten')}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onSpeedUpPlot?.(plot.id)}
                            className="flex-1 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-xs font-bold cursor-pointer"
                          >
                            {msg('Thúc Chín Nhanh', 'Speed Up', 'Beschleunigen')}
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <select
                        value={chosenSeedId}
                        onChange={e => setSelectedSeedByPlot(p => ({ ...p, [plot.id]: e.target.value }))}
                        disabled={ownedSeeds.length === 0}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 disabled:opacity-45"
                      >
                        {ownedSeeds.length === 0 ? (
                          <option value="">{msg('Chưa có hạt giống sở hữu', 'No owned seeds', 'Keine Samen')}</option>
                        ) : (
                          ownedSeeds.map(s => (
                            <option key={s.id} value={s.id}>
                              {getLocalizedItemName(s, lang)} (x{s.count})
                            </option>
                          ))
                        )}
                      </select>
                      <button
                        type="button"
                        disabled={!chosenSeedId}
                        onClick={() => chosenSeedId && onPlantSeed?.(plot.id, chosenSeedId)}
                        className="w-full py-1.5 rounded-lg bg-emerald-600/25 hover:bg-emerald-600/35 disabled:opacity-40 border border-emerald-500/40 text-emerald-200 text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
                      >
                        {msg('Gieo Hạt Đã Chọn', 'Plant Selected Seed', 'Samen pflanzen')}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 10. BEAST / 11. CLIFF / 12. POOL */}
      {activeTab === 'BEAST' && currentSect && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-serif text-lg font-bold text-amber-200 flex items-center gap-2">
              <PawPrint className="w-5 h-5 text-amber-400" />
              <span>{msg('Ngự Thú Viên & Linh Trận', 'Beast Garden & Array', 'Bestienhof')}</span>
            </h2>
            <p className="text-xs text-slate-400">
              {msg(
                `Tăng tốc Linh Thú x${sectBonus.beastExpMultiplier.toFixed(2)} · Tụ Linh Trận cấp ${cultivator.spiritArrayLevel || 1}`,
                `Beast EXP x${sectBonus.beastExpMultiplier.toFixed(2)} · Array Lv.${cultivator.spiritArrayLevel || 1}`,
                `Bestien-EXP x${sectBonus.beastExpMultiplier.toFixed(2)}`
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={onFeedBeast} className="px-4 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 text-xs font-bold cursor-pointer">
              {msg('Cho Linh Thú Ăn', 'Feed Beast', 'Füttern')}
            </button>
            <button type="button" onClick={onUpgradeSpiritArray} className="px-4 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-xs font-bold cursor-pointer">
              {msg('Nâng Cấp Tụ Linh Trận', 'Upgrade Array', 'Formation verbessern')}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'CLIFF' && currentSect && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-serif text-lg font-bold text-purple-200">{msg('Đạo Nghi Vách Đá', 'Dao Insight Cliff', 'Dao-Klippe')}</h2>
            <p className="text-xs text-slate-400">
              {msg(
                `Ngộ đạo nhận ngay +${sectBonus.cliffDaoReward} Đạo Điểm${evilPhy ? ' (Tà thể hấp thu nhanh)' : ''}.`,
                `Meditate for +${sectBonus.cliffDaoReward} Dao Points.`,
                `Meditiere für +${sectBonus.cliffDaoReward} Dao.`
              )}
            </p>
          </div>
          <button
            type="button"
            disabled={cliffRem > 0}
            onClick={() => {
              sounds.playMeditationGong();
              onUpdateSectWorld?.(
                prev => ({ ...prev, cliffCooldownUntil: Date.now() + 60_000 }),
                { dao: sectBonus.cliffDaoReward, toast: msg(`Ngộ đạo thành công! +${sectBonus.cliffDaoReward} Đạo Điểm.`, `+${sectBonus.cliffDaoReward} Dao!`, `+${sectBonus.cliffDaoReward} Dao!`) }
              );
            }}
            className="px-5 py-2.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 disabled:opacity-45 border border-purple-400/40 text-purple-200 text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
          >
            {cliffRem > 0 ? formatDurationHMS(cliffRem) : msg('Ngộ Đạo Ngay', 'Meditate', 'Meditieren')}
          </button>
        </div>
      )}

      {activeTab === 'POOL' && currentSect && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-serif text-lg font-bold text-cyan-200">{msg('Linh Tuyền Trì & Đại Điển', 'Spirit Pool & Ceremony', 'Geisterquelle')}</h2>
            <p className="text-xs text-slate-400">
              {msg('Tắm linh tuyền tăng 15% chiến lực trong Tháp và Diễn Võ Trường (15 phút).', 'Soak for +15% combat power in Tower & Arena (15m).', '+15% Kampfkraft (15m).')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={poolRem > 0}
              onClick={() => {
                sounds.playSuccess();
                onUpdateSectWorld?.(
                  prev => ({ ...prev, poolBuffUntil: Date.now() + 900_000 }),
                  { toast: msg('Đã nhận chúc phúc Linh Tuyền (+15% chiến lực)!', 'Pool Buff active (+15%)!', 'Quell-Buff aktiv!') }
                );
              }}
              className="px-4 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 disabled:opacity-45 border border-cyan-500/40 text-cyan-200 text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
            >
              {poolRem > 0 ? formatDurationHMS(poolRem) : msg('Tắm Linh Tuyền', 'Soak Pool', 'Baden')}
            </button>
            <button
              type="button"
              disabled={ceremonyRem > 0}
              onClick={() => {
                sounds.playBreakthrough();
                onUpdateSectWorld?.(
                  prev => ({ ...prev, ceremonyCooldownUntil: Date.now() + 180_000 }),
                  { contrib: 150, dao: 80, toast: msg('Tham dự đại điển: +150 Cống Hiến · +80 Đạo Điểm!', 'Ceremony bonus granted!', 'Zeremonie-Bonus!') }
                );
              }}
              className="px-4 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 disabled:opacity-45 border border-amber-500/40 text-amber-200 text-xs font-bold cursor-pointer disabled:cursor-not-allowed"
            >
              {ceremonyRem > 0 ? formatDurationHMS(ceremonyRem) : msg('Dự Đại Điển', 'Join Ceremony', 'Zeremonie')}
            </button>
          </div>
        </div>
      )}

      {/* 13. LAW ENFORCEMENT HALL — 4 Tiers × 50 Cases (200 total) + 8h Global Repentance Cliff Penance */}
      {activeTab === 'LAW_HALL' && currentSect && (
        <div className="space-y-4">
          {/* 4 Offense Tier Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {(['MINOR', 'MODERATE', 'SEVERE', 'CAPITAL'] as LawOffenseTier[]).map(t => {
              const meta = LAW_TIER_META[t];
              const tRem = Math.max(0, (worldState.lawCooldownByTier?.[t] || 0) - nowTick);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setLawTier(t)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    lawTier === t ? meta.colorClass : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold">{lang === 'en' ? meta.labelEn : lang === 'de' ? meta.labelDe : meta.labelVi}</div>
                  <div className="text-[10px] opacity-80 font-mono tabular-nums">
                    {tRem > 0 ? formatDurationHMS(tRem) : msg('1 vụ ngẫu nhiên', '1 random case', '1 Zufallsfall')}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Case Judgement Card */}
            <div className="lg:col-span-2 rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-base font-bold text-amber-200 flex items-center gap-2">
                    <Scale className="w-5 h-5 text-amber-400" />
                    <span>{lang === 'en' ? activeLawCase.titleEn : lang === 'de' ? activeLawCase.titleDe : activeLawCase.titleVi}</span>
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {msg(
                      'Mỗi cấp tội chỉ mở ngẫu nhiên 1 vụ án · hồi 8 giờ thực tế sau khi xử.',
                      'One random case appears per tier · 8h real-time cooldown after ruling.',
                      'Ein Zufallsfall pro Stufe · 8 Std. Echtzeit-Abklingzeit nach dem Urteil.'
                    )}
                  </p>
                </div>
                <span className="text-[11px] font-mono font-bold text-amber-300 tabular-nums shrink-0">
                  #{activeLawCase.caseNumber}/50
                </span>
              </div>

              <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-xs text-slate-200 leading-relaxed">
                {lang === 'en' ? activeLawCase.promptEn : lang === 'de' ? activeLawCase.promptDe : activeLawCase.promptVi}
              </div>

              <div className="text-[11px] text-emerald-300/90 font-mono tabular-nums">
                {msg('Thưởng khi xử đúng:', 'Reward on correct ruling:', 'Belohnung:')}{' '}
                +{activeLawCase.meritContribDelta} {msg('Cống Hiến', 'Contrib', 'Beitrag')} · +{activeLawCase.meritDaoDelta} {msg('Đạo Điểm', 'Dao', 'Dao')} · +{activeLawCase.meritStonesDelta} {msg('Linh Thạch', 'Stones', 'Steine')} · +{activeLawCase.karmaMeritDelta} {msg('Công Đức', 'Merit', 'Verdienst')}
              </div>

              {lawCooldownRem > 0 && lastLawResult ? (
                <div
                  className={`rounded-xl border p-3.5 text-xs space-y-1.5 ${
                    lastLawResult.correct
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-100'
                      : 'bg-rose-950/30 border-rose-500/40 text-rose-100'
                  }`}
                >
                  <div className="font-bold flex items-center justify-between gap-2">
                    <span>
                      {lastLawResult.correct
                        ? msg('Phán quyết chính xác!', 'Correct Ruling!', 'Richtiges Urteil!')
                        : msg('Phán quyết chưa chuẩn xác!', 'Incorrect Ruling!', 'Falsches Urteil!')}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums">
                      {msg('Vụ tiếp theo sau', 'Next case in', 'Nächster Fall in')} {formatDurationHMS(lawCooldownRem)}
                    </span>
                  </div>
                  <div className="text-[11px] opacity-90">
                    {msg('Bạn chọn:', 'You picked:', 'Gewählt:')}{' '}
                    {lang === 'en' ? lastLawResult.chosenEn : lang === 'de' ? lastLawResult.chosenDe : lastLawResult.chosenVi}
                  </div>
                  {!lastLawResult.correct && (
                    <div className="text-[11px] text-amber-200">
                      {msg('Án phạt đúng:', 'Correct punishment:', 'Richtige Strafe:')}{' '}
                      {lang === 'en' ? lastLawResult.correctEn : lang === 'de' ? lastLawResult.correctDe : lastLawResult.correctVi}
                    </div>
                  )}
                  <div className="text-[11px] font-mono tabular-nums font-semibold">
                    {lang === 'en' ? lastLawResult.deltaEn : lang === 'de' ? lastLawResult.deltaDe : lastLawResult.deltaVi}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {lawCaseOptions.map((opt, idx) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={lawCooldownRem > 0}
                      onClick={() => handlePickLawOption(opt)}
                      className="p-3 rounded-xl bg-slate-950 hover:bg-amber-500/15 border border-slate-700 hover:border-amber-400/70 text-left text-xs text-slate-200 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed flex items-start gap-2.5"
                    >
                      <span className="font-mono font-bold text-amber-300 shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="leading-snug">
                        {lang === 'en' ? opt.labelEn : lang === 'de' ? opt.labelDe : opt.labelVi}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 8-Hour Global Repentance Cliff Card */}
            <div className="rounded-2xl bg-gradient-to-b from-purple-950/35 to-slate-900 border border-purple-500/40 p-4 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <h3 className="font-serif text-base font-bold text-purple-200 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-400" />
                  <span>{msg('Tư Quá Nhai Diện Bích', 'Repentance Cliff Penance', 'Reueklippe')}</span>
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {msg(
                    'Diện bích suy ngẫm trong 8 GIỜ THỰC TẾ. Mọi nút bấm trên màn hình (trừ Đăng nhập/Đăng xuất và Lưu/Tải Đám Mây) sẽ bị khóa trong suốt thời gian này. Đổi lại nhận lượng lớn Đạo Điểm và Thần Hồn!',
                    'Locks all buttons on screen (except login/logout and Cloud Save/Load) for 8 REAL HOURS in exchange for massive Dao Points and Soul EXP.',
                    'Sperrt alle Buttons außer Login/Logout und Cloud-Speichern/Laden für 8 Echtzeit-Stunden für hohe Dao- & Seelenbelohnung.'
                  )}
                </p>
              </div>
              <button
                type="button"
                disabled={penanceRem > 0}
                onClick={handleStartRepentanceCliff}
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-45 text-white text-xs font-extrabold cursor-pointer disabled:cursor-not-allowed"
              >
                {penanceRem > 0
                  ? msg(`Đang diện bích (${formatDurationHMS(penanceRem)})`, `Penance (${formatDurationHMS(penanceRem)})`, formatDurationHMS(penanceRem))
                  : msg('Tự Phạt Diện Bích (8 Giờ)', 'Enter 8-Hour Penance', '8 Std. Buße starten')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Raid / Trial Tower / Arena Modal */}
      {raidModal && (
        <SectRaidModal
          cultivator={cultivator}
          mode={raidModal.mode}
          title={raidModal.title}
          subtitle={raidModal.subtitle}
          targetSect={raidModal.targetSect}
          roster={raidModal.roster}
          onClose={() => setRaidModal(null)}
          onVictory={reward => {
            if (raidModal.mode === 'SECT_RAID' && raidModal.targetSect) {
              onSectConquered?.(raidModal.targetSect.id, reward);
            } else if (raidModal.mode === 'TRIAL_TOWER') {
              const clearedFloor = towerFloor;
              const hitMilestone = isTowerMilestoneFloor(clearedFloor);
              onUpdateSectWorld?.(
                prev => ({
                  ...prev,
                  towerFloor: clearedFloor + 1,
                  pendingTowerMilestone: hitMilestone ? clearedFloor : prev.pendingTowerMilestone
                }),
                {
                  stones: reward.stones,
                  dao: reward.daoPoints,
                  contrib: reward.contribution,
                  item: reward.lootTreasure || null,
                  toast: hitMilestone
                    ? msg(`Vượt mốc Tầng ${clearedFloor}! Hãy chọn 1 trong 5 bảo vật!`, `Milestone Floor ${clearedFloor} cleared! Pick 1 of 5 rewards!`, `Meilenstein ${clearedFloor}!`)
                    : msg(`Vượt Tầng ${clearedFloor} Tháp Thí Luyện!`, `Cleared Trial Tower Floor ${clearedFloor}!`, `Etage ${clearedFloor} geschafft!`)
                }
              );
            } else {
              onUpdateSectWorld?.(
                prev => ({ ...prev, arenaWins: (prev.arenaWins || 0) + 1 }),
                {
                  stones: reward.stones,
                  dao: reward.daoPoints,
                  contrib: reward.contribution,
                  toast: msg('Tỷ thí toàn thắng trên Diễn Võ Trường!', 'Arena victory!', 'Arenasieg!')
                }
              );
            }
          }}
          onDefeat={() => {
            if (raidModal.mode === 'TRIAL_TOWER') {
              // NO permadeath! Apply 1-hour real-time cooldown
              onUpdateSectWorld?.(
                prev => ({ ...prev, towerCooldownUntil: Date.now() + 3_600_000 }),
                {
                  toast: msg(
                    'Thất bại trong Tháp Thí Luyện (chỉ là huyễn ảnh — không tử vong). Cần nghỉ 1 giờ thực tế.',
                    'Trial Tower defeat (no permadeath). 1-hour cooldown applied.',
                    'Niederlage im Turm (kein Tod). 1 Std. Abklingzeit.'
                  )
                }
              );
            } else if (raidModal.mode === 'SECT_RAID') {
              onRaidDefeat?.();
            }
          }}
        />
      )}

      {/* Trial Tower Step-Size Milestone 5-Choice Reward Modal */}
      {pendingMilestoneFloor && milestoneChoices.length === 5 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-slate-900 border-2 border-amber-400/60 p-5 space-y-4">
            <div className="text-center space-y-1">
              <Gift className="w-9 h-9 text-amber-300 mx-auto" />
              <h2 className="font-serif text-xl font-bold text-amber-200">
                {msg(
                  `Phần Thưởng Cột Mốc Tháp Tầng ${pendingMilestoneFloor}`,
                  `Trial Tower Floor ${pendingMilestoneFloor} Milestone Reward`,
                  `Turm-Meilenstein Etage ${pendingMilestoneFloor}`
                )}
              </h2>
              <p className="text-xs text-slate-400">
                {msg('Chọn 1 trong 5 phần thưởng trân quý dưới đây:', 'Select 1 of 5 rewards below:', 'Wähle 1 von 5 Belohnungen:')}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {milestoneChoices.map(choice => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handlePickTowerMilestone(choice)}
                  className="text-left p-3 rounded-xl bg-slate-950 hover:bg-amber-500/15 border border-slate-700 hover:border-amber-400 transition-all cursor-pointer space-y-1"
                >
                  <div className="text-xs font-bold text-amber-200">
                    {lang === 'en' ? choice.labelEn : lang === 'de' ? choice.labelDe : choice.labelVi}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {lang === 'en' ? choice.descEn : lang === 'de' ? choice.descDe : choice.descVi}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {inspectNpcSheet && (
        <EntityStatInspectModal
          sheet={inspectNpcSheet}
          lang={lang}
          onClose={() => setInspectNpcSheet(null)}
        />
      )}
    </div>
  );
};
