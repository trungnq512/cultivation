import React, { useState, useEffect } from 'react';
import {
  Check,
  Compass,
  Dices,
  Flame,
  Shield,
  Sparkles,
  Store,
  Swords,
  X
} from 'lucide-react';
import { CharacterDestiny } from '../features/providence/types';
import {
  evaluateDestinySoulAffinity,
  getDefaultDestiny,
  rollDestinyBatch
} from '../features/providence/registry';
import { AppLanguage } from '../types/cultivation';
import { sounds } from '../utils/audio';

interface DestinyRollModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmDestiny: (destiny: CharacterDestiny) => void;
  initialDestiny?: CharacterDestiny;
  availableRolls?: number;
  rollsLeft?: number;
  onConsumeRoll?: () => boolean | void;
  onOpenShop?: () => void;
  onNotifyGoodRoll?: (message: string) => void;
  language?: AppLanguage;
}

const TIER_RANK: Record<string, number> = {
  MORTAL: 0,
  COMMON: 0,
  EARTH: 1,
  PROFOUND: 2,
  HEAVEN: 2,
  SAINT: 3,
  IMMORTAL: 4
};

const TIER_STYLE: Record<string, { border: string; activeBg: string; text: string }> = {
  IMMORTAL: {
    border: 'border-amber-400/70',
    activeBg: 'bg-amber-500/12',
    text: 'text-amber-200'
  },
  SAINT: {
    border: 'border-emerald-400/65',
    activeBg: 'bg-emerald-500/12',
    text: 'text-emerald-200'
  },
  HEAVEN: {
    border: 'border-violet-400/60',
    activeBg: 'bg-violet-500/12',
    text: 'text-violet-200'
  },
  PROFOUND: {
    border: 'border-violet-400/60',
    activeBg: 'bg-violet-500/12',
    text: 'text-violet-200'
  },
  EARTH: {
    border: 'border-cyan-400/55',
    activeBg: 'bg-cyan-500/10',
    text: 'text-cyan-200'
  },
  MORTAL: {
    border: 'border-white/15',
    activeBg: 'bg-slate-800/70',
    text: 'text-slate-300'
  }
};

const COPY: Record<AppLanguage, {
  title: string;
  rollsRemaining: string;
  rollBatchBtn: string;
  getMoreRolls: string;
  close: string;
  confirm: string;
  promptRoll: string;
  inspectorLabel: string;
  selectedLabel: string;
  metrics: {
    score: string;
    luck: string;
    karma: string;
    attention: string;
    opportunity: string;
    calamity: string;
  };
  aptitudes: {
    root: string;
    bloodline: string;
    bone: string;
    soul: string;
    purity: string;
    absorption: string;
    awakening: string;
    pressure: string;
    innateTech: string;
    comprehension: string;
    senseRange: string;
    illusionRes: string;
  };
  artifactTitle: string;
  unsealCondition: string;
  opportunityTitle: string;
  locationHint: string;
  danger: string;
  startingArts: string;
  cultArt: string;
  combatArt: string;
}> = {
  vi: {
    title: 'Xoay Thiên Mệnh',
    rollsRemaining: 'Số lượt còn lại',
    rollBatchBtn: 'Quay 3 Mệnh Cách (-1)',
    getMoreRolls: 'Nhận Thêm Lượt',
    close: 'Đóng',
    confirm: 'Xác Nhận Mệnh Cách',
    promptRoll: 'Nhấn "Quay 3 Mệnh Cách (-1)" để rút 3 vận mệnh ngẫu nhiên và chọn 1 mệnh cách tốt nhất.',
    inspectorLabel: 'Chi tiết mệnh cách đang chọn',
    selectedLabel: 'Đang chọn',
    metrics: {
      score: 'Khí Vận',
      luck: 'Phúc Duyên',
      karma: 'Nhân Quả',
      attention: 'Thiên Đạo Chú Ý',
      opportunity: 'Cơ Duyên',
      calamity: 'Kiếp Nạn'
    },
    aptitudes: {
      root: 'Linh Căn',
      bloodline: 'Huyết Mạch',
      bone: 'Đạo Cốt',
      soul: 'Thần Hồn',
      purity: 'Tinh khiết',
      absorption: 'Hấp thu',
      awakening: 'Thức tỉnh',
      pressure: 'Huyết áp',
      innateTech: 'Tuyệt kỹ',
      comprehension: 'Ngộ tính',
      senseRange: 'Thần thức',
      illusionRes: 'Kháng huyễn'
    },
    artifactTitle: 'Bản Mệnh Pháp Bảo Phong Ấn',
    unsealCondition: 'Giải phong',
    opportunityTitle: 'Tiên Duyên Khởi Điểm',
    locationHint: 'Vị trí',
    danger: 'Nguy hiểm',
    startingArts: 'Công Pháp Khởi Đầu',
    cultArt: 'Tâm pháp',
    combatArt: 'Chiến kỹ'
  },
  en: {
    title: 'Destiny Roll',
    rollsRemaining: 'Rolls remaining',
    rollBatchBtn: 'Roll 3 Destinies (-1)',
    getMoreRolls: 'Get More Rolls',
    close: 'Close',
    confirm: 'Confirm Destiny',
    promptRoll: 'Click "Roll 3 Destinies (-1)" to draw 3 distinct fates and choose 1 to keep.',
    inspectorLabel: 'Selected destiny details',
    selectedLabel: 'Selected',
    metrics: {
      score: 'Providence',
      luck: 'Luck',
      karma: 'Karma',
      attention: 'Heaven Attention',
      opportunity: 'Opportunity',
      calamity: 'Calamity'
    },
    aptitudes: {
      root: 'Spiritual Root',
      bloodline: 'Bloodline',
      bone: 'Dao Bone',
      soul: 'Soul Aptitude',
      purity: 'Purity',
      absorption: 'Absorption',
      awakening: 'Awakening',
      pressure: 'Pressure',
      innateTech: 'Innate Art',
      comprehension: 'Comprehension',
      senseRange: 'Sense Range',
      illusionRes: 'Illusion Res'
    },
    artifactTitle: 'Sealed Natal Artifact',
    unsealCondition: 'Unseal condition',
    opportunityTitle: 'Starting Opportunity',
    locationHint: 'Location',
    danger: 'Danger',
    startingArts: 'Starting Arts',
    cultArt: 'Cultivation',
    combatArt: 'Combat'
  },
  de: {
    title: 'Schicksalswurf',
    rollsRemaining: 'Verbleibende Würfe',
    rollBatchBtn: '3 Schicksale würfeln (-1)',
    getMoreRolls: 'Mehr Würfe',
    close: 'Schließen',
    confirm: 'Schicksal bestätigen',
    promptRoll: 'Klicke auf "3 Schicksale würfeln (-1)", um 3 Schicksale zu ziehen und 1 zu wählen.',
    inspectorLabel: 'Details des gewählten Schicksals',
    selectedLabel: 'Gewählt',
    metrics: {
      score: 'Vorsehung',
      luck: 'Glück',
      karma: 'Karma',
      attention: 'Himmelsblick',
      opportunity: 'Gelegenheit',
      calamity: 'Katastrophe'
    },
    aptitudes: {
      root: 'Geisteswurzel',
      bloodline: 'Blutlinie',
      bone: 'Dao-Knochen',
      soul: 'Seelenkraft',
      purity: 'Reinheit',
      absorption: 'Aufnahme',
      awakening: 'Erwachen',
      pressure: 'Druck',
      innateTech: 'Kunst',
      comprehension: 'Verständnis',
      senseRange: 'Geistsinn',
      illusionRes: 'Illusionsschutz'
    },
    artifactTitle: 'Versiegeltes Artefakt',
    unsealCondition: 'Entsiegelung',
    opportunityTitle: 'Erste Gelegenheit',
    locationHint: 'Ort',
    danger: 'Gefahr',
    startingArts: 'Startkünste',
    cultArt: 'Kultivierung',
    combatArt: 'Kampf'
  }
};

export const DestinyRollModal: React.FC<DestinyRollModalProps> = ({
  isOpen,
  onClose,
  onConfirmDestiny,
  initialDestiny,
  availableRolls,
  rollsLeft,
  onConsumeRoll,
  onOpenShop,
  onNotifyGoodRoll,
  language = 'vi'
}) => {
  const t = COPY[language] || COPY.vi;
  const effectiveRolls = availableRolls ?? rollsLeft ?? 0;

  const [cards, setCards] = useState<CharacterDestiny[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [fallbackDestiny, setFallbackDestiny] = useState<CharacterDestiny>(
    initialDestiny || getDefaultDestiny()
  );
  const [batchId, setBatchId] = useState(0);

  useEffect(() => {
    if (isOpen && initialDestiny) {
      setFallbackDestiny(initialDestiny);
    }
  }, [isOpen, initialDestiny]);

  if (!isOpen) return null;

  const current: CharacterDestiny = cards.length ? cards[selectedIndex] || cards[0] : fallbackDestiny;
  const currentStyle = TIER_STYLE[current.physiqueTier] || TIER_STYLE.MORTAL;

  const handleRollBatch = () => {
    if (effectiveRolls <= 0) {
      if (onOpenShop) {
        onClose();
        onOpenShop();
      }
      return;
    }

    if (onConsumeRoll) {
      const ok = onConsumeRoll();
      if (ok === false) return;
    }

    const batch = rollDestinyBatch(3);
    // Auto-select the highest-tier rolled card so players immediately inspect the best option
    let bestIdx = 0;
    let bestScore = -1;
    batch.forEach((d, idx) => {
      const score = (TIER_RANK[d.physiqueTier] ?? 0) * 100 + (d.providence.score ?? d.providence.fortune);
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });

    setCards(batch);
    setSelectedIndex(bestIdx);
    setBatchId(id => id + 1);
    sounds.playBreakthrough();

    const highlight = batch[bestIdx];
    if (
      onNotifyGoodRoll &&
      (highlight.physiqueTier === 'IMMORTAL' || highlight.physiqueTier === 'SAINT')
    ) {
      const msgText =
        language === 'en'
          ? `Defiant Fortune! Rolled [${highlight.physiqueName}]!`
          : language === 'de'
          ? `Schicksalsdurchbruch! [${highlight.physiqueName}] gewürfelt!`
          : `Cơ duyên nghịch thiên! Rút trúng [${highlight.physiqueName}]!`;
      onNotifyGoodRoll(msgText);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/82 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="w-full max-w-4xl max-h-[92vh] rounded-2xl bg-[#0a121b] border border-amber-200/20 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
            <div className="min-w-0">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-amber-100 leading-tight truncate">
                {t.title}
              </h3>
              <p className="text-xs text-slate-400 tabular-nums">
                {t.rollsRemaining}: <span className="text-amber-200 font-semibold">{effectiveRolls}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body: 3 Compact Cards + Full Detail Inspector */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-5">
          {/* 3 Compact Choice Cards */}
          {cards.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {cards.map((card, idx) => {
                const st = TIER_STYLE[card.physiqueTier] || TIER_STYLE.MORTAL;
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={`${batchId}-${card.physiqueId}`}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setSelectedIndex(idx);
                    }}
                    style={{ animationDelay: `${idx * 60}ms` }}
                    className={`animate-destiny-reveal text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex flex-col gap-1.5 ${
                      isSelected
                        ? `${st.border} ${st.activeBg} ring-1 ring-amber-300/45`
                        : 'border-white/10 bg-slate-950/60 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className={`font-semibold tracking-wide ${st.text}`}>
                        {card.physiqueTier}
                      </span>
                      <span className="text-slate-400 tabular-nums">
                        {isSelected ? t.selectedLabel : `#${idx + 1}`}
                      </span>
                    </div>
                    <div className="font-serif text-base font-bold text-slate-100 leading-snug truncate">
                      {card.physiqueName}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">
                      {card.fatePattern.vietnameseName}
                    </div>
                    <div className="pt-1.5 mt-0.5 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-300 tabular-nums">
                      <span className="truncate">{card.spiritualRoot.vietnameseName}</span>
                      <span className="text-amber-200 font-mono shrink-0 ml-2">
                        {card.providence.score ?? card.providence.fortune}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-950/55 border border-dashed border-white/15 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-300 leading-relaxed">{t.promptRoll}</p>
              <button
                type="button"
                onClick={handleRollBatch}
                disabled={effectiveRolls <= 0 && !onOpenShop}
                className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/45 text-amber-100 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40"
              >
                <Dices className="w-3.5 h-3.5" />
                <span>{effectiveRolls <= 0 && onOpenShop ? t.getMoreRolls : t.rollBatchBtn}</span>
              </button>
            </div>
          )}

          {/* Full Detail Inspector */}
          <div className={`rounded-2xl border p-4 sm:p-5 bg-slate-950/65 flex flex-col gap-4 ${currentStyle.border}`}>
            {/* Inspector Heading */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3 border-b border-white/10">
              <div className="min-w-0">
                <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-1.5">
                  <span>{t.inspectorLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{current.fatePattern.archetypeName || current.fatePattern.name}</span>
                  <span aria-hidden="true">·</span>
                  <span className={`font-semibold ${currentStyle.text}`}>{current.physiqueTier}</span>
                </div>
                <h4 className="font-serif text-xl font-bold text-slate-100 mt-1">
                  {current.physiqueName}
                </h4>
                <div className="text-xs text-amber-200/90 mt-0.5">
                  {current.fatePattern.vietnameseName}
                  {current.fatePattern.englishName && (
                    <span className="text-slate-400 ml-1.5">({current.fatePattern.englishName})</span>
                  )}
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {current.fatePattern.corePhilosophy || current.description}
              {' · '}
              <span className="text-slate-400">{current.description}</span>
            </p>

            {/* 6 Providence Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-1">
              {[
                { label: t.metrics.score, value: current.providence.score ?? current.providence.fortune, color: 'text-amber-300' },
                { label: t.metrics.luck, value: current.providence.luck ?? current.providence.fortune, color: 'text-emerald-300' },
                { label: t.metrics.karma, value: current.providence.karma, color: 'text-cyan-300' },
                { label: t.metrics.attention, value: current.providence.heavenlyAttention ?? 30, color: 'text-violet-300' },
                { label: t.metrics.opportunity, value: `${current.providence.opportunityAffinity ?? 1.2}x`, color: 'text-amber-200' },
                { label: t.metrics.calamity, value: `${current.providence.calamityAffinity ?? 1.0}x`, color: 'text-rose-300' }
              ].map((m, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-900/75 border border-white/8">
                  <div className="text-[10px] text-slate-400 truncate">{m.label}</div>
                  <div className={`text-lg font-mono font-bold tabular-nums mt-0.5 ${m.color}`}>
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* 4 Aptitudes with Full Sub-Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-semibold text-emerald-300">{t.aptitudes.root}</span>
                  <span>{current.spiritualRoot.rarity}</span>
                </div>
                <div className="text-sm font-serif font-bold text-slate-100">
                  {current.spiritualRoot.vietnameseName}
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">{current.spiritualRoot.description}</p>
                <div className="text-[11px] text-emerald-200/90 tabular-nums pt-1">
                  {t.aptitudes.purity}: {current.spiritualRoot.purity ?? 70}%
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  {t.aptitudes.absorption}: +{Math.round((current.spiritualRoot.absorptionRateBonus ?? 0.2) * 100)}%
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-semibold text-rose-300">{t.aptitudes.bloodline}</span>
                  <span>{current.bloodline.rarity}</span>
                </div>
                <div className="text-sm font-serif font-bold text-slate-100">
                  {current.bloodline.vietnameseName}
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">{current.bloodline.description}</p>
                <div className="text-[11px] text-rose-200/90 tabular-nums pt-1">
                  {t.aptitudes.awakening}: {current.bloodline.purityPercentage ?? 60}%
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  {t.aptitudes.pressure}: {current.bloodline.bloodlinePressure ?? 50}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col gap-1">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-semibold text-cyan-300">{t.aptitudes.bone}</span>
                  <span>{current.daoBone.rarity}</span>
                </div>
                <div className="text-sm font-serif font-bold text-slate-100">
                  {current.daoBone.vietnameseName}
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">{current.daoBone.description}</p>
                <div className="text-[11px] text-cyan-200/90 tabular-nums pt-1">
                  {t.aptitudes.innateTech}: {current.daoBone.innateTechniqueName || '—'}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  {t.aptitudes.comprehension}: +{Math.round((current.daoBone.comprehensionBonusPercent ?? 0.1) * 100)}%
                </div>
              </div>

              {(() => {
                const soulAff = evaluateDestinySoulAffinity(current);
                const traitTitle = language === 'en' ? soulAff.traitNameEn : language === 'de' ? soulAff.traitNameDe : soulAff.traitNameVi;
                const unlockTxt = soulAff.canAwakenSoul
                  ? (language === 'en' ? 'Soul Core Unlocked' : language === 'de' ? 'Seelenkern frei' : 'Mở Khóa Hồn Tu')
                  : (language === 'en' ? 'Soul Core Sealed' : language === 'de' ? 'Seelenkern zu' : 'Hồn Tu Phong Bế');
                return (
                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-semibold text-violet-300">{t.aptitudes.soul}</span>
                      <span>{current.soulAptitude.rarity}</span>
                    </div>
                    <div className="text-sm font-serif font-bold text-slate-100">
                      {current.soulAptitude.vietnameseName}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{current.soulAptitude.description}</p>
                    <div className="text-[11px] text-violet-200/90 tabular-nums pt-1">
                      {t.aptitudes.senseRange}: {current.soulAptitude.divineSenseRangeMeters ?? 60}m
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {t.aptitudes.illusionRes}: +{current.soulAptitude.illusionResistancePercent ?? 20}%
                    </div>
                    <div className={`text-[11px] font-semibold tabular-nums pt-0.5 ${soulAff.canAwakenSoul ? 'text-emerald-300' : 'text-amber-300/80'}`}>
                      {traitTitle}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {unlockTxt}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      EXP ×{soulAff.soulExpMultiplier.toFixed(2)}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Sealed Artifact & Starting Opportunity */}
            {(current.startingArtifact || current.startingOpportunity) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {current.startingArtifact && (
                  <div className="p-3.5 rounded-xl bg-slate-900/55 border border-amber-400/25 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-amber-300 flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" />
                        <span>{t.artifactTitle}</span>
                      </span>
                      <span className="text-slate-400">{current.startingArtifact.visibleRarity || current.startingArtifact.rarity}</span>
                    </div>
                    <div className="text-sm font-serif font-bold text-slate-100">
                      {current.startingArtifact.vietnameseName}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{current.startingArtifact.description}</p>
                    {current.startingArtifact.unsealCondition && (
                      <div className="text-[11px] text-amber-200/90 pt-1">
                        {t.unsealCondition}: {current.startingArtifact.unsealCondition}
                      </div>
                    )}
                  </div>
                )}

                {current.startingOpportunity && (
                  <div className="p-3.5 rounded-xl bg-slate-900/55 border border-teal-400/25 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-teal-300 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5" />
                        <span>{t.opportunityTitle}</span>
                      </span>
                      <span className="text-slate-400">{t.danger}: {current.startingOpportunity.dangerLevel || 'MODERATE'}</span>
                    </div>
                    <div className="text-sm font-serif font-bold text-slate-100">
                      {current.startingOpportunity.vietnameseName}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{current.startingOpportunity.description}</p>
                    {current.startingOpportunity.locationHint && (
                      <div className="text-[11px] text-teal-200/90 pt-1">
                        {t.locationHint}: {current.startingOpportunity.locationHint}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Starting Arts */}
            {(current.startingCultivationArt || current.startingCombatArt) && (
              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                <div className="text-[11px] font-semibold text-slate-300">{t.startingArts}</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {current.startingCultivationArt && (
                    <div className="p-3 rounded-xl bg-slate-900/55 border border-white/8 flex items-start gap-2.5">
                      <Flame className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-100">
                          {current.startingCultivationArt.vietnameseName}
                        </div>
                        <div className="text-[11px] text-slate-400 tabular-nums">
                          {t.cultArt} · {current.startingCultivationArt.rarity}
                        </div>
                      </div>
                    </div>
                  )}
                  {current.startingCombatArt && (
                    <div className="p-3 rounded-xl bg-slate-900/55 border border-white/8 flex items-start gap-2.5">
                      <Swords className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-100">
                          {current.startingCombatArt.vietnameseName}
                        </div>
                        <div className="text-[11px] text-slate-400 tabular-nums">
                          {t.combatArt} · {current.startingCombatArt.rarity}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="px-5 py-4 border-t border-white/10 bg-[#080f17] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          {effectiveRolls <= 0 && onOpenShop ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenShop();
              }}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/45 text-amber-100 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              <Store className="w-4 h-4" />
              <span>{t.getMoreRolls}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleRollBatch}
              disabled={effectiveRolls <= 0}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-300/35 disabled:opacity-40 text-amber-100 text-xs font-semibold whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
            >
              <Dices className="w-4 h-4" />
              <span>{t.rollBatchBtn}</span>
            </button>
          )}

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/12 text-xs font-medium text-slate-200 whitespace-nowrap cursor-pointer"
            >
              {t.close}
            </button>
            <button
              type="button"
              onClick={() => {
                sounds.playSuccess();
                onConfirmDestiny(current);
                onClose();
              }}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{t.confirm}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
