import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Zap,
  Shield,
  Sparkles,
  X,
  CloudLightning,
  ShieldCheck,
  AlertTriangle,
  Check,
  Pill,
  Minus,
  Plus,
  Flame
} from 'lucide-react';
import { AppLanguage, CultivatorState } from '../types/cultivation';
import { CoreType } from '../features/cores/types';
import {
  MAGICKA_REALMS,
  CORPORIA_REALMS,
  SWORD_QI_REALMS,
  SOUL_REALMS
} from '../utils/cultivationData';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import {
  PHYSIQUE_REGISTRY,
  getEvilPhysiqueKarmaMultiplier,
  isEvilPhysique
} from '../features/physique/registry';
import {
  MAX_BREAKTHROUGH_PILLS,
  RealmBreakthroughSpec,
  calculateBreakthroughRewards,
  countMatchingMaterialInInventory,
  getBreakthroughPillDef,
  getBreakthroughPillPotencyLabel,
  getBreakthroughSpecForTargetMajor,
  getOwnedBreakthroughPillsForRealm
} from '../features/tribulation/realmBreakthroughData';
import { BASE_BREAKTHROUGH_CHANCE_PERCENT } from '../features/tribulation/realmBreakthroughData';
import { sounds } from '../utils/audio';
import tribulationStormBg from '../assets/images/tribulation_storm_bg_1798254075467.jpg';

export interface TribulationFailurePenalty {
  kind: 'SUB_LEVELS' | 'REALMS';
  subLevelsLost: number;
  realmsLost: number;
  isPermadeath: boolean;
}

export interface TribulationOfferings {
  selectedPillCounts: Record<string, number>;
  spec: RealmBreakthroughSpec;
}

interface TribulationModalProps {
  cultivator: CultivatorState;
  target: CoreType | 'MAGICKA' | 'CORPORIA';
  language: AppLanguage;
  unarmedMode?: boolean;
  onSuccess: (
    target: CoreType | 'MAGICKA' | 'CORPORIA',
    strikesEndured: number,
    unarmedBonus?: boolean,
    offerings?: TribulationOfferings
  ) => void;
  onFail?: (
    target: CoreType | 'MAGICKA' | 'CORPORIA',
    penalty: TribulationFailurePenalty,
    offerings?: TribulationOfferings
  ) => void;
  onStrikeEndured?: (strikesThisTick: number, unarmedMode: boolean) => void;
  onCancel: () => void;
}

function normalizeCore(target: CoreType | 'MAGICKA' | 'CORPORIA'): CoreType {
  if (target === 'MAGICKA') return 'PHAP_TU';
  if (target === 'CORPORIA') return 'THE_TU';
  return target;
}

function getCoreRealms(core: CoreType) {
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
}

export const TribulationModal: React.FC<TribulationModalProps> = ({
  cultivator,
  target,
  language,
  unarmedMode = false,
  onSuccess,
  onFail,
  onStrikeEndured,
  onCancel
}) => {
  const coreType = normalizeCore(target);
  const stats = useMemo(() => calculateCultivatorStats(cultivator), [cultivator]);
  const physiqueDef = PHYSIQUE_REGISTRY[cultivator.specialPhysique?.id];
  const tribulationRes = physiqueDef?.cultivationPathAffinity?.tribulationResistance || 0;
  const evilPhysique = isEvilPhysique(physiqueDef);

  const destinyProv = cultivator.destiny?.providence;
  const luck = destinyProv?.luck ?? 45;
  const heavenlyAttention = destinyProv?.heavenlyAttention ?? 35;
  const karma = destinyProv?.karma ?? 10;
  const calamityAffinity = destinyProv?.calamityAffinity ?? 20;

  const coreObj = cultivator.cores?.cores?.[coreType];
  const currentMajor = Math.max(0, coreObj?.majorIndex ?? 0);
  const targetMajor = Math.min(7, currentMajor + 1);
  const realms = getCoreRealms(coreType);
  const nextRealm = realms[Math.min(realms.length - 1, targetMajor)];

  const spec = useMemo(() => getBreakthroughSpecForTargetMajor(targetMajor), [targetMajor]);
  const pillDef = useMemo(() => getBreakthroughPillDef(targetMajor), [targetMajor]);
  const ownedPills = useMemo(
    () => getOwnedBreakthroughPillsForRealm(cultivator.inventory || [], targetMajor),
    [cultivator.inventory, targetMajor]
  );

  // Selected Breakthrough Pills (stackable up to MAX_BREAKTHROUGH_PILLS = 5)
  const [selectedPillCounts, setSelectedPillCounts] = useState<Record<string, number>>({});

  const totalPillsSelected = useMemo(
    () => Object.values(selectedPillCounts).reduce((sum, q) => sum + q, 0),
    [selectedPillCounts]
  );
  const pillBonusPercent = useMemo(() => {
    let total = 0;
    for (const pill of ownedPills) {
      const qty = selectedPillCounts[pill.id] || 0;
      total += qty * pill.bonusPercent;
    }
    return total;
  }, [ownedPills, selectedPillCounts]);

  const totalBreakthroughChance = BASE_BREAKTHROUGH_CHANCE_PERCENT + pillBonusPercent;

  // Material & Soul Cleanse Requirement Check
  const hasEnoughDao = (cultivator.daoPoints ?? 0) >= spec.daoCost;
  const hasEnoughStones = (cultivator.spiritStones ?? 0) >= spec.stoneCost;
  const materialStatuses = useMemo(
    () =>
      spec.materials.map(req => {
        const have = countMatchingMaterialInInventory(cultivator.inventory || [], req);
        return { req, have, met: have >= req.count };
      }),
    [spec.materials, cultivator.inventory]
  );
  const allRequirementsMet = hasEnoughDao && hasEnoughStones && materialStatuses.every(m => m.met);

  // Roll 0 to 999 strikes once when modal mounts based on luck, heavenlyAttention, and karma
  const strikeRoll = useMemo(() => {
    const auspiciousChance = Math.max(0, Math.min(0.22, (luck - heavenlyAttention + karma * 0.5) * 0.003));
    if (Math.random() < auspiciousChance) {
      return 0;
    }

    const pressure = Math.max(
      0,
      heavenlyAttention * 1.1 + calamityAffinity * 0.85 - luck * 0.75 - karma * 0.5
    );
    const tierRoll = Math.random();
    let maxCap = 12;
    let minFloor = 1;

    if (pressure > 85 || tierRoll > 0.92) {
      minFloor = 99;
      maxCap = 999;
    } else if (pressure > 45 || tierRoll > 0.7) {
      minFloor = 18;
      maxCap = 180;
    } else {
      minFloor = 1;
      maxCap = Math.max(3, Math.round(9 + pressure * 0.45));
    }

    const rolled = minFloor + Math.floor(Math.pow(Math.random(), 1.35) * (maxCap - minFloor + 1));
    return Math.max(0, Math.min(999, rolled));
  }, []);

  // Body & unified stat-based mitigation ratio (includes tribulationMitigationPercent & soulShield)
  const bodyMitigationRatio = useMemo(() => {
    const bodyRealmBonus = Math.max(0, cultivator.corporia?.majorIndex ?? 0) * 0.1;
    const rawDefense = unarmedMode
      ? (cultivator.basePhysDef + cultivator.baseDharmaDef) * 0.5
      : stats.physDef + stats.dharmaDef;
    const defenseScore = rawDefense * 0.42 + stats.maxVitality * 0.035 + (stats.soulShield || 0) * 0.08;
    const unifiedMitRatio = (stats.tribulationMitigationPercent || 0) * 0.0045;
    const rawRatio =
      0.16 +
      bodyRealmBonus +
      Math.min(0.42, defenseScore / 280) +
      tribulationRes * 0.5 +
      unifiedMitRatio;
    return Math.max(0.1, Math.min(0.88, rawRatio));
  }, [
    unarmedMode,
    cultivator.corporia?.majorIndex,
    cultivator.basePhysDef,
    cultivator.baseDharmaDef,
    stats.physDef,
    stats.dharmaDef,
    stats.maxVitality,
    stats.soulShield,
    stats.tribulationMitigationPercent,
    tribulationRes
  ]);

  const [phase, setPhase] = useState<'CHECKLIST' | 'PREPARING' | 'ACTIVE' | 'SUCCESS' | 'FAILED'>('CHECKLIST');
  const [strikesEndured, setStrikesEndured] = useState(0);
  const [shieldPercent, setShieldPercent] = useState(100);
  const [guardState, setGuardState] = useState<'READY' | 'ARMED' | 'USED'>('READY');
  const [flashKey, setFlashKey] = useState(0);
  const [lastDmg, setLastDmg] = useState<number | null>(null);
  const [guardMitigatedLast, setGuardMitigatedLast] = useState(false);
  const [guardSavedFatal, setGuardSavedFatal] = useState(false);
  const [failurePenalty, setFailurePenalty] = useState<TribulationFailurePenalty | null>(null);
  const [failReason, setFailReason] = useState<'SHIELD' | 'LETHAL_STRIKE' | null>(null);

  const guardRef = useRef(guardState);
  guardRef.current = guardState;
  const totalChanceRef = useRef(totalBreakthroughChance);
  totalChanceRef.current = totalBreakthroughChance;
  const preRolledSuccessRef = useRef<boolean>(false);
  const guardSurvivalChanceRef = useRef<number>(0.06);
  const effectiveStrikeCountRef = useRef<number>(Math.max(3, strikeRoll));
  const prevReportedStrikesRef = useRef<number>(0);

  // Passively feed Corporia Body EXP on every Tribulation strike endured (outside state updaters)
  useEffect(() => {
    if (strikesEndured === 0) {
      prevReportedStrikesRef.current = 0;
      return;
    }
    const delta = strikesEndured - prevReportedStrikesRef.current;
    if (delta > 0) {
      prevReportedStrikesRef.current = strikesEndured;
      onStrikeEndured?.(delta, Boolean(unarmedMode));
    }
  }, [strikesEndured, unarmedMode, onStrikeEndured]);

  // Stage-scaled fixed damage + Providence bonus damage + Evil Physique x1.2..x5.0 Karma multiplier
  const evilKarmaMultiplier = useMemo(
    () => getEvilPhysiqueKarmaMultiplier(physiqueDef, karma),
    [physiqueDef, karma]
  );
  const stageFixedDamage = useMemo(
    () => Math.round(14 * Math.pow(1.48, currentMajor)),
    [currentMajor]
  );
  const providenceExtraDamage = useMemo(
    () =>
      Math.max(
        2,
        Math.round(
          heavenlyAttention * 0.14 +
            calamityAffinity * 0.12 +
            Math.max(0, -karma) * 0.2 +
            Math.max(0, 60 - luck) * 0.08
        )
      ),
    [heavenlyAttention, calamityAffinity, karma, luck]
  );
  const rawStrikePower = useMemo(
    () => Math.round((stageFixedDamage + providenceExtraDamage) * evilKarmaMultiplier),
    [stageFixedDamage, providenceExtraDamage, evilKarmaMultiplier]
  );

  // Enormous 10x–50x reward preview across ALL 9 main stats (including Speed, Reaction, Reflection)
  const rewardPreview = useMemo(
    () => calculateBreakthroughRewards(targetMajor, strikeRoll, unarmedMode),
    [targetMajor, strikeRoll, unarmedMode]
  );

  const coreLabel =
    language === 'en'
      ? coreObj?.englishName || 'Cultivation Core'
      : language === 'de'
      ? coreObj?.germanName || coreObj?.englishName || 'Kern'
      : coreObj?.vietnameseName || 'Đạo Cơ';

  const nextRealmName =
    language === 'en'
      ? nextRealm.name
      : language === 'de'
      ? nextRealm.germanName
      : nextRealm.vietnameseName;

  const pillDefName =
    language === 'en'
      ? pillDef.name
      : language === 'de'
      ? pillDef.germanName
      : pillDef.vietnameseName;

  const soulCleanseLabel =
    language === 'en'
      ? spec.soulCleanseEn
      : language === 'de'
      ? spec.soulCleanseDe
      : spec.soulCleanseVi;

  const t = (vi: string, en: string, de: string) =>
    language === 'en' ? en : language === 'de' ? de : vi;

  const adjustPill = (pillId: string, maxOwned: number, delta: number) => {
    setSelectedPillCounts(prev => {
      const current = prev[pillId] || 0;
      const otherTotal = Object.entries(prev).reduce(
        (sum, [k, v]) => (k === pillId ? sum : sum + v),
        0
      );
      const maxAllowedForThis = Math.min(maxOwned, MAX_BREAKTHROUGH_PILLS - otherTotal);
      const next = Math.max(0, Math.min(maxAllowedForThis, current + delta));
      if (next === 0) {
        const copy = { ...prev };
        delete copy[pillId];
        return copy;
      }
      return { ...prev, [pillId]: next };
    });
  };

  const handleStartTribulation = () => {
    if (!allRequirementsMet) return;
    sounds.playMeditationGong();
    // Pre-roll hidden breakthrough outcome BEFORE the storm starts
    const chance = totalChanceRef.current;
    const preRolledPass = Math.random() * 100 < chance;
    preRolledSuccessRef.current = preRolledPass;
    // Small chance for activating Guard to survive a fatal tribulation strike (5%–14%)
    guardSurvivalChanceRef.current = Math.min(
      0.18,
      Math.max(0.05, 0.04 + bodyMitigationRatio * 0.09 + pillBonusPercent * 0.002 + Math.min(0.04, stats.reaction / 2500))
    );
    effectiveStrikeCountRef.current = strikeRoll === 0 && !preRolledPass ? 3 : strikeRoll;

    setStrikesEndured(0);
    setShieldPercent(100);
    setGuardState('READY');
    guardRef.current = 'READY';
    setLastDmg(null);
    setGuardMitigatedLast(false);
    setGuardSavedFatal(false);
    setFailReason(null);
    setFailurePenalty(null);
    setPhase('PREPARING');
  };

  // Automatic Preparing -> Active / Instant 0-Strike auspicious clear (only if pre-roll succeeded)
  useEffect(() => {
    if (phase !== 'PREPARING') return;
    const timer = setTimeout(() => {
      if (effectiveStrikeCountRef.current === 0 && preRolledSuccessRef.current) {
        sounds.playSuccess();
        setPhase('SUCCESS');
      } else {
        setPhase('ACTIVE');
      }
    }, 900);
    return () => clearTimeout(timer);
  }, [phase]);

  // Automatic Storm Interval
  useEffect(() => {
    if (phase !== 'ACTIVE') return;

    const totalStrikes = Math.max(1, effectiveStrikeCountRef.current);
    const batchSize =
      totalStrikes > 250
        ? Math.ceil(totalStrikes / 95)
        : totalStrikes > 60
        ? 3
        : 1;
    const intervalMs =
      totalStrikes <= 8 ? 780 : totalStrikes <= 40 ? 280 : totalStrikes <= 200 ? 120 : 95;

    const interval = setInterval(() => {
      setStrikesEndured(prevEndured => {
        if (prevEndured >= totalStrikes) return prevEndured;

        const nextEndured = Math.min(totalStrikes, prevEndured + batchSize);
        const hitsInTick = nextEndured - prevEndured;
        const isFinalBolt = nextEndured >= totalStrikes;
        const preRolledWin = preRolledSuccessRef.current;

        const basePerStrike =
          totalStrikes <= 5
            ? 18 + Math.random() * 9
            : totalStrikes <= 30
            ? 10 + Math.random() * 7
            : Math.max(0.15, 82 / Math.pow(totalStrikes, 0.72));

        const stageScalingFactor = Math.min(2.4, rawStrikePower / Math.max(18, 22 + currentMajor * 8));
        const unarmedPenalty = unarmedMode ? 1.15 : 1;

        let rawTickDmg =
          basePerStrike *
          hitsInTick *
          stageScalingFactor *
          unarmedPenalty *
          (1.1 - bodyMitigationRatio * 0.85);

        // If the hidden pre-roll failed, heavenly strikes surge to overwhelmingly lethal force
        if (!preRolledWin) {
          const progressRatio = nextEndured / totalStrikes;
          if (progressRatio >= 0.65 || isFinalBolt) {
            rawTickDmg = Math.max(rawTickDmg * 4.5, 110);
          } else {
            rawTickDmg = Math.max(rawTickDmg * 2.1, 24 + Math.random() * 14);
          }
        }

        let usedGuardThisTick = false;
        let guardClutchWin = false;

        if (guardRef.current === 'ARMED') {
          usedGuardThisTick = true;
          guardRef.current = 'USED';
          setGuardState('USED');
          if (!preRolledWin && rawTickDmg >= 50) {
            // Fatal blow vs Guard: small rare chance to survive and break through
            if (Math.random() < guardSurvivalChanceRef.current) {
              guardClutchWin = true;
              preRolledSuccessRef.current = true;
              setGuardSavedFatal(true);
            } else {
              rawTickDmg = Math.max(rawTickDmg * 0.85, 105);
            }
          } else {
            const guardBlockFactor = 0.42 + bodyMitigationRatio * 0.48;
            rawTickDmg = rawTickDmg * (1 - guardBlockFactor);
          }
        }

        const clampedDmg = guardClutchWin
          ? 0
          : preRolledWin
          ? Math.max(1, Math.min(38, Math.round(rawTickDmg)))
          : Math.max(12, Math.min(999, Math.round(rawTickDmg)));

        setLastDmg(clampedDmg);
        setGuardMitigatedLast(usedGuardThisTick);
        setFlashKey(k => k + 1);
        sounds.playBreakthrough();

        setShieldPercent(prevShield => {
          if (guardClutchWin) {
            sounds.playSuccess();
            setPhase('SUCCESS');
            return Math.max(1, Math.min(prevShield, 5));
          }

          // When pre-roll succeeded, ensure shield holds at >= 1% on dramatic final bolt
          const rawNext = Math.max(0, prevShield - clampedDmg);
          const nextShield = preRolledWin ? Math.max(1, rawNext) : rawNext;

          if (nextShield <= 0) {
            sounds.playError();
            setFailReason(!preRolledWin ? 'LETHAL_STRIKE' : 'SHIELD');
            setFailurePenalty({
              kind: 'SUB_LEVELS',
              subLevelsLost: 1,
              realmsLost: 0,
              isPermadeath: false
            });
            setPhase('FAILED');
          } else if (isFinalBolt) {
            if (preRolledSuccessRef.current) {
              sounds.playSuccess();
              setPhase('SUCCESS');
            } else {
              sounds.playError();
              setFailReason('LETHAL_STRIKE');
              setFailurePenalty({
                kind: 'SUB_LEVELS',
                subLevelsLost: 1,
                realmsLost: 0,
                isPermadeath: false
              });
              setPhase('FAILED');
              return 0;
            }
          }
          return nextShield;
        });

        return nextEndured;
      });
    }, intervalMs);

    return () => clearInterval(interval);
  }, [phase, bodyMitigationRatio, rawStrikePower, currentMajor, unarmedMode]);

  const handleActivateGuard = () => {
    if (phase !== 'ACTIVE' || guardState !== 'READY') return;
    sounds.playMeditationGong();
    guardRef.current = 'ARMED';
    setGuardState('ARMED');
  };

  const displayTotalStrikes = Math.max(0, effectiveStrikeCountRef.current);
  const progressPct = displayTotalStrikes === 0 ? 100 : Math.min(100, Math.round((strikesEndured / displayTotalStrikes) * 100));

  const rewardItems = [
    { label: t('Sinh Lực', 'Vitality', 'Vitalität'), value: rewardPreview.vitality, cls: 'text-emerald-300' },
    { label: t('Chân Nguyên', 'True Qi', 'Wahres Qi'), value: rewardPreview.qi, cls: 'text-cyan-300' },
    { label: t('Pháp Công', 'Dharma ATK', 'Dharma-ANG'), value: rewardPreview.dharmaAtk, cls: 'text-sky-300' },
    { label: t('Thể Công', 'Phys ATK', 'Phys-ANG'), value: rewardPreview.physAtk, cls: 'text-orange-300' },
    { label: t('Pháp Phòng', 'Dharma DEF', 'Dharma-VER'), value: rewardPreview.dharmaDef, cls: 'text-indigo-300' },
    { label: t('Thể Phòng', 'Phys DEF', 'Phys-VER'), value: rewardPreview.physDef, cls: 'text-amber-300' },
    { label: t('Tốc Độ', 'Speed', 'Tempo'), value: rewardPreview.speed, cls: 'text-lime-300' },
    { label: t('Phản Ứng', 'Reaction', 'Reaktion'), value: rewardPreview.reaction, cls: 'text-teal-300' },
    { label: t('Phản Xạ', 'Reflection', 'Reflex'), value: rewardPreview.reflection, cls: 'text-purple-300' }
  ];

  const offeringsPayload: TribulationOfferings = { selectedPillCounts, spec };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 animate-modal-backdrop overflow-y-auto">
      <div
        key={phase === 'ACTIVE' ? flashKey : phase}
        className={`w-full max-w-xl my-auto rounded-2xl bg-slate-900 border shadow-2xl p-5 flex flex-col gap-4 relative overflow-hidden animate-modal-pop max-h-[92vh] overflow-y-auto ${
          phase === 'ACTIVE' && flashKey > 0 ? 'animate-tribulation-shake border-amber-400/70' : 'border-amber-500/50'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-amber-200">
                {unarmedMode
                  ? t('Lôi Kiếp Tay Không (Thể Tu)', 'Unarmed Lightning Tribulation', 'Unbewaffnete Blitz-Tribulation')
                  : t('Thiên Kiếp Đột Phá', 'Heavenly Tribulation', 'Himmlische Tribulation')}
              </h3>
              <p className="text-xs text-slate-400 tabular-nums">
                {coreLabel} → {nextRealmName} · {t('Thưởng chỉ số', 'Stat Surge', 'Wertebonus')}:{' '}
                <strong className="text-amber-300">{rewardPreview.multiplier}×</strong>
                {unarmedMode ? ' (+50%)' : ''}
                {evilPhysique ? ` · x${evilKarmaMultiplier} ${t('Nghiệp Lực', 'Evil Karma', 'Böses Karma')}` : ''}
              </p>
            </div>
          </div>
          {phase !== 'SUCCESS' && phase !== 'FAILED' && (
            <button
              type="button"
              onClick={onCancel}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Omen Banner (no numeric breakthrough percentages displayed) */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-950/90 border border-amber-500/35 text-xs tabular-nums">
          <div className="flex items-center gap-2 text-amber-200">
            <Flame className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {t(
                'Thiên đạo khó lường — thành bại chỉ phân định dưới Lôi Kiếp.',
                'The heavens are inscrutable — fate is decided beneath the lightning.',
                'Der Himmel ist unergründlich — das Schicksal entscheidet im Sturm.'
              )}
            </span>
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            {pillDefName}: {totalPillsSelected}/{MAX_BREAKTHROUGH_PILLS}
          </span>
        </div>

        {/* Phase 1: CHECKLIST */}
        {phase === 'CHECKLIST' && (
          <div className="flex flex-col gap-3.5">
            {/* Special Breakthrough Pills Selector (up to 5) */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-200 flex items-center gap-1.5">
                  <Pill className="w-3.5 h-3.5 text-amber-400" />
                  <span>
                    {pillDefName} ({totalPillsSelected}/{MAX_BREAKTHROUGH_PILLS})
                  </span>
                </span>
                <span className="text-[11px] text-slate-400">
                  {t('Trợ duyên đột phá · Tối đa 5 viên', 'Improves fortune · Max 5 pills', 'Stärkt Glück · Max 5')}
                </span>
              </div>

              {ownedPills.length === 0 ? (
                <div className="text-[11px] text-slate-400 italic py-1">
                  {t(
                    `Chưa có [${pillDefName}] trong túi. Vẫn có thể mạo hiểm dẫn lôi đột phá. (Săn Tinh Anh/Thủ Lĩnh tại Ngoại Vực để rơi đan.)`,
                    `No [${pillDefName}] in bag. You may still dare the tribulation without pills. (Hunt promoted Elites/Bosses in Outer Realm.)`,
                    `Keine [${pillDefName}] im Beutel. Versuch auch ohne Pillen möglich.`
                  )}
                </div>
              ) : (
                <div className="flex flex-col gap-1.5">
                  {ownedPills.map(pill => {
                    const qty = selectedPillCounts[pill.id] || 0;
                    const canAdd = qty < pill.count && totalPillsSelected < MAX_BREAKTHROUGH_PILLS;
                    const potency = getBreakthroughPillPotencyLabel(pill.quality, language);
                    return (
                      <div
                        key={pill.id}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-semibold text-slate-100">
                            {language === 'en' ? pill.name : language === 'de' ? pill.germanName || pill.name : pill.vietnameseName}
                          </span>
                          <span className="ml-1.5 text-[11px] text-emerald-300 font-semibold">
                            {potency}
                          </span>
                          <span className="ml-1.5 text-[11px] text-slate-400 tabular-nums">
                            ({pill.quality} · x{pill.count})
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            disabled={qty <= 0}
                            onClick={() => adjustPill(pill.id, pill.count, -1)}
                            className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                            aria-label="Remove pill"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center font-mono font-bold text-amber-200 tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            disabled={!canAdd}
                            onClick={() => adjustPill(pill.id, pill.count, 1)}
                            className="w-6 h-6 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 disabled:opacity-30 flex items-center justify-center cursor-pointer"
                            aria-label="Add pill"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Per-Realm Requirements Checklist */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-2">
              <div className="text-xs font-semibold text-cyan-200">
                {t('Điều Kiện Độ Kiếp Cảnh Giới', 'Realm Breakthrough Requirements', 'Aufstiegsbedingungen')}: {soulCleanseLabel}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] tabular-nums">
                <div className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border ${hasEnoughDao ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-200' : 'border-rose-500/40 bg-rose-950/20 text-rose-200'}`}>
                  <span className="flex items-center gap-1.5 truncate">
                    {hasEnoughDao ? <Check className="w-3 h-3 shrink-0" /> : <X className="w-3 h-3 shrink-0" />}
                    {t('Đạo Tâm (Tẩy Hồn)', 'Dao (Soul Cleanse)', 'Dao (Läuterung)')}
                  </span>
                  <span className="font-mono shrink-0 ml-2">
                    {(cultivator.daoPoints ?? 0).toLocaleString()}/{spec.daoCost.toLocaleString()}
                  </span>
                </div>

                <div className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border ${hasEnoughStones ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-200' : 'border-rose-500/40 bg-rose-950/20 text-rose-200'}`}>
                  <span className="flex items-center gap-1.5 truncate">
                    {hasEnoughStones ? <Check className="w-3 h-3 shrink-0" /> : <X className="w-3 h-3 shrink-0" />}
                    {t('Linh Thạch', 'Spirit Stones', 'Geiststeine')}
                  </span>
                  <span className="font-mono shrink-0 ml-2">
                    {(cultivator.spiritStones ?? 0).toLocaleString()}/{spec.stoneCost.toLocaleString()}
                  </span>
                </div>

                {materialStatuses.map(({ req, have, met }) => {
                  const lbl = language === 'en' ? req.labelEn : language === 'de' ? req.labelDe : req.labelVi;
                  return (
                    <div
                      key={req.itemId}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border ${met ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-200' : 'border-rose-500/40 bg-rose-950/20 text-rose-200'}`}
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        {met ? <Check className="w-3 h-3 shrink-0" /> : <X className="w-3 h-3 shrink-0" />}
                        <span className="truncate">{lbl}</span>
                      </span>
                      <span className="font-mono shrink-0 ml-2">
                        {have}/{req.count}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="text-[11px] text-rose-300/90 pt-1">
                {t(
                  'Thất bại: Mất hết tu vi tầng hiện tại và tụt 1 tiểu cảnh giới. Nguyên liệu và đan dược đã dùng sẽ tiêu hao.',
                  'On failure: Lose current core EXP and drop 1 sub-level. Offerings & selected pills are consumed.',
                  'Bei Fehlschlag: Aktuelle EXP verloren und -1 Unterstufe. Opfergaben werden verbraucht.'
                )}
              </div>
            </div>

            {/* 9-Stat Enormous Reward Preview */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-200">
                  {t('Dự Kiến Đại Tăng 9 Chỉ Số Chính', '9 Main Stats Breakthrough Surge', '9 Hauptwerte Aufstiegsbonus')}
                </span>
                <span className="font-mono text-amber-300 text-[11px]">
                  {rewardPreview.multiplier}× {t('thưởng', 'surge', 'Bonus')}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[11px] tabular-nums">
                {rewardItems.map(item => (
                  <div key={item.label} className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800/80">
                    <span className="text-slate-400 block truncate">{item.label}</span>
                    <span className={`font-mono font-bold ${item.cls}`}>+{item.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Phase 2-4: Storm Visual & Status */}
        {phase !== 'CHECKLIST' && (
          <>
            <div className="relative h-36 rounded-xl bg-gradient-to-b from-slate-950 via-[#0d1424] to-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center">
              <img
                src={tribulationStormBg}
                alt=""
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/60" />
              <div className="absolute -top-3 inset-x-0 flex justify-around opacity-55 animate-storm-sway pointer-events-none">
                <CloudLightning className="w-12 h-12 text-slate-400/60" />
                <CloudLightning className="w-14 h-14 text-amber-400/45" />
                <CloudLightning className="w-12 h-12 text-slate-400/60" />
              </div>

              {phase === 'ACTIVE' && flashKey > 0 && (
                <svg
                  key={`bolt-${flashKey}`}
                  viewBox="0 0 120 120"
                  className="absolute inset-0 mx-auto h-full w-28 text-amber-300 drop-shadow-[0_0_16px_rgba(251,191,36,0.9)] animate-lightning-strike pointer-events-none"
                  fill="none"
                >
                  <path
                    d="M64 4 L44 52 L60 52 L40 112 L80 48 L62 48 Z"
                    fill="currentColor"
                  />
                </svg>
              )}

              <div
                className={`relative z-10 mt-8 w-16 h-16 rounded-full flex items-center justify-center border transition-all ${
                  guardState === 'ARMED'
                    ? 'bg-cyan-500/25 border-cyan-300 text-cyan-200 animate-guard-barrier'
                    : phase === 'SUCCESS'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : phase === 'FAILED'
                    ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                    : 'bg-amber-500/15 border-amber-400/50 text-amber-200'
                }`}
              >
                {guardState === 'ARMED' ? (
                  <ShieldCheck className="w-7 h-7" />
                ) : phase === 'FAILED' ? (
                  <AlertTriangle className="w-7 h-7" />
                ) : (
                  <Shield className="w-7 h-7" />
                )}
              </div>

              <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono z-10">
                <span className="text-slate-300">
                  {t('Thiên Lôi', 'Strikes', 'Blitze')}:{' '}
                  <strong className="text-amber-300">{strikesEndured}</strong> / {displayTotalStrikes}
                </span>
                {lastDmg !== null && (
                  <span className={guardSavedFatal ? 'text-emerald-300 font-bold' : guardMitigatedLast ? 'text-cyan-300 font-bold' : lastDmg >= 100 ? 'text-rose-400 font-extrabold' : 'text-rose-300 font-bold'}>
                    {guardSavedFatal
                      ? t('Hộ Thuẫn Nghịch Thiên!', 'Guard Survived Fatal Strike!', 'Schutz überlebte!')
                      : lastDmg >= 100
                      ? `${t('Chí Mạng', 'LETHAL', 'TÖDLICH')} -${lastDmg}%`
                      : `${guardMitigatedLast ? `${t('Hộ Thuẫn Đỡ', 'Guarded', 'Abgewehrt')} ` : ''}-${lastDmg}%`}
                  </span>
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-cyan-400" />
                  {t('Hộ Thể Linh Quang', 'Protective Aura Shield', 'Schutzaura')}
                </span>
                <span className="font-mono font-bold text-cyan-200">{shieldPercent}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-150 ${
                    shieldPercent > 45
                      ? 'bg-gradient-to-r from-cyan-500 to-emerald-400'
                      : 'bg-gradient-to-r from-rose-500 to-amber-400'
                  }`}
                  style={{ width: `${shieldPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono tabular-nums pt-0.5">
                <span>
                  {t('Kháng Lôi Toàn Hệ', 'Tribulation Mitigation', 'Blitz-Schutz')}: <strong className="text-amber-300">{Math.round(bodyMitigationRatio * 100)}%</strong>
                </span>
                <span>
                  {t('Tôi Luyện Thể Tu', 'Passive Body EXP', 'Passive Körper-EXP')}: <strong className="text-emerald-300">+{(strikesEndured * (unarmedMode ? 65 : 42)).toLocaleString()}</strong>
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <span>{t('Tiến độ kiếp vân', 'Storm Progress', 'Sturmfortschritt')}</span>
                <span className="font-mono text-amber-300">{progressPct}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="text-xs text-amber-200/90 leading-relaxed pt-1">
                {phase === 'PREPARING' &&
                  t(
                    `Kiếp vân cuộn trào — ${displayTotalStrikes} đạo Thiên Lôi đang ngưng tụ trên đỉnh đầu!`,
                    `Storm clouds converge — ${displayTotalStrikes} Heavenly Lightning Strikes descend!`,
                    `Sturmwolken ziehen auf — ${displayTotalStrikes} Himmelsblitze sammeln sich!`
                  )}
                {phase === 'ACTIVE' &&
                  t(
                    'Thiên lôi giáng xuống liên hồi! Kích hoạt Hộ Thuẫn đúng lúc có thể giữ lại một tia sinh cơ trước đòn chí mạng.',
                    'Heavenly lightning strikes relentlessly! Activating Guard grants a slim chance to survive a fatal strike.',
                    'Blitze schlagen erbarmungslos ein! Der Schutz bietet eine geringe Chance, tödliche Schläge zu überleben.'
                  )}
                {phase === 'SUCCESS' &&
                  (guardSavedFatal
                    ? t(
                        `Nghịch thiên cải mệnh! Hộ Thuẫn gượng đỡ được Thiên Lôi chí mạng — Chính thức bước vào [${nextRealmName}]!`,
                        `Defied the heavens! Your Guard barely withstood the fatal strike — Entered [${nextRealmName}]!`,
                        `Dem Himmel getrotzt! Schutz hielt dem tödlichen Schlag stand — [${nextRealmName}] erreicht!`
                      )
                    : t(
                        `Đại cát! Vượt qua Thiên Kiếp — Chính thức bước vào [${nextRealmName}]!`,
                        `Ascension succeeded! Endured the Heavenly Tribulation — Entered [${nextRealmName}]!`,
                        `Aufstieg geglückt! [${nextRealmName}] erreicht!`
                      ))}
                {phase === 'FAILED' && failurePenalty && (
                  <span className="text-rose-300 font-semibold">
                    {failReason === 'LETHAL_STRIKE'
                      ? t(
                          'Thiên Lôi quá hung bạo, đánh tan hộ thể linh quang trong nháy mắt! Bạn không thể đột phá vì sát thương Thiên Kiếp quá lớn — Mất hết tu vi tầng này và tụt 1 tiểu cảnh giới.',
                          'A devastating Heavenly Tribulation strike shattered your aura instantly! Unable to break through under lethal tribulation damage — Lost current EXP and dropped 1 sub-level.',
                          'Ein tödlicher Himmelsblitz zerschmetterte deine Aura sofort! Durchbruch fehlgeschlagen — EXP verloren und -1 Unterstufe.'
                        )
                      : t(
                          'Hộ thể linh quang tan vỡ! Mất toàn bộ tu vi hiện tại và tụt 1 tiểu cảnh giới.',
                          'Protective aura shattered! Lost current EXP and dropped 1 sub-level.',
                          'Schutzaura zerbrochen! EXP verloren und -1 Unterstufe.'
                        )}
                  </span>
                )}
              </div>

              {phase === 'SUCCESS' && (
                <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-800 text-[11px] tabular-nums">
                  {rewardItems.map(item => (
                    <div key={item.label} className="p-2 rounded-lg bg-slate-900 border border-emerald-500/25">
                      <span className="text-slate-400 block truncate">{item.label}</span>
                      <span className={`font-mono font-bold ${item.cls}`}>+{item.value.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-1">
          {phase === 'CHECKLIST' && (
            <>
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-semibold cursor-pointer"
              >
                {t('Đóng', 'Cancel', 'Abbrechen')}
              </button>
              <button
                type="button"
                disabled={!allRequirementsMet}
                onClick={handleStartTribulation}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  allRequirementsMet
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 cursor-pointer shadow-lg shadow-amber-900/30'
                    : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>
                  {allRequirementsMet
                    ? t('Dẫn Lôi Độ Kiếp', 'Begin Tribulation', 'Tribulation starten')
                    : t('Chưa Đủ Điều Kiện', 'Missing Requirements', 'Bedingungen fehlen')}
                </span>
              </button>
            </>
          )}

          {(phase === 'PREPARING' || phase === 'ACTIVE') && (
            <>
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-semibold cursor-pointer"
              >
                {t('Rút Lui', 'Retreat', 'Rückzug')}
              </button>
              <button
                type="button"
                disabled={phase !== 'ACTIVE' || guardState !== 'READY'}
                onClick={handleActivateGuard}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                  guardState === 'ARMED'
                    ? 'bg-cyan-500/30 border border-cyan-300 text-cyan-100 cursor-default'
                    : guardState === 'USED' || phase !== 'ACTIVE'
                    ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 cursor-pointer shadow-lg shadow-cyan-900/30'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>
                  {guardState === 'ARMED'
                    ? t('Hộ Thuẫn Đang Kích Hoạt', 'Guard Armed', 'Schutz aktiv')
                    : guardState === 'USED'
                    ? t('Đã Dùng Hộ Thuẫn (0/1)', 'Guard Expended (0/1)', 'Schutz verbraucht (0/1)')
                    : t('Kích Hoạt Hộ Thuẫn (1 Lần)', 'Activate Guard (1x)', 'Schutz aktivieren (1x)')}
                </span>
              </button>
            </>
          )}

          {phase === 'SUCCESS' && (
            <button
              type="button"
              onClick={() => onSuccess(target, Math.max(strikeRoll, displayTotalStrikes), unarmedMode, offeringsPayload)}
              className="w-full flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {t(`Bước Vào ${nextRealmName}`, `Ascend to ${nextRealmName}`, `Aufsteigen zu ${nextRealmName}`)}
                {unarmedMode ? ` (+${t('Thể Chất Lôi Điện', 'Lightning Physique', 'Blitz-Körper')})` : ''}
              </span>
            </button>
          )}

          {phase === 'FAILED' && (
            <button
              type="button"
              onClick={() => {
                if (onFail && failurePenalty) {
                  onFail(target, failurePenalty, offeringsPayload);
                } else {
                  onCancel();
                }
              }}
              className="w-full px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold cursor-pointer"
            >
              {t('Chấp Nhận Tổn Thất & Rút Lui', 'Accept Penalty & Retreat', 'Strafe akzeptieren & zurück')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
