import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Lock,
  CheckCircle2,
  Shield,
  Swords,
  Wind,
  Sparkles,
  Gift,
  AlertTriangle,
  X,
  Flame
} from 'lucide-react';
import {
  AppLanguage,
  CultivatorState,
  Technique,
  TechniqueCombatRole
} from '../types/cultivation';
import {
  COMBAT_ROLE_META,
  DonatedLibraryRecord,
  ScriptureLibraryEntry,
  TECHNIQUE_COMBAT_ROLES,
  getFloorAccessStatus,
  getScriptureFloorsForSect,
  getSectBreathAbsorptionOptions,
  getSectLibraryTechniquesForFloor,
  getTechniqueElementLabel,
  inferTechniqueCombatRole
} from '../features/sects/scripturePavilion';
import { DISCIPLE_RANKS, calculateCultivatorAptitude } from '../features/sects/sectData';
import { ExtendedSectDef } from '../features/sects/sectPool';
import {
  calculateTechniqueDonationReward,
  formatQualityLabel,
  getLocalizedTierLabel,
  resolveTechniqueQualityInfo
} from '../features/stats/qualitySystem';
import { ELEMENT_REGISTRY, getLocalizedElementName } from '../features/stats/elements';
import { getCoreLabel, getCoreTechniqueSlotsStatus } from '../features/techniques/techniqueSystem';
import { sounds } from '../utils/audio';

interface ScripturePavilionProps {
  cultivator: CultivatorState;
  sect: ExtendedSectDef;
  language: AppLanguage;
  onClaimBreathArt: (tech: Technique) => void;
  onClaimLibraryTechnique: (entry: ScriptureLibraryEntry) => void;
  onDonateTechnique: (tech: Technique, floorAfterDonate: number) => void;
}

const ROLE_ICON: Record<TechniqueCombatRole, React.ComponentType<{ className?: string }>> = {
  ATTACK: Swords,
  DEFENSE: Shield,
  MOVEMENT: Wind,
  SUPPORT: Sparkles
};

function getHighestMajorRealm(c: CultivatorState): number {
  const vals = [
    c.magicka?.majorIndex ?? 0,
    c.corporia?.majorIndex ?? 0,
    c.cores?.cores?.PHAP_TU?.majorIndex ?? -1,
    c.cores?.cores?.THE_TU?.majorIndex ?? -1,
    c.cores?.cores?.KHI_TU?.majorIndex ?? -1,
    c.cores?.cores?.HON_TU?.majorIndex ?? -1
  ];
  return Math.max(0, ...vals);
}

function summarizeBonus(tech: Technique, lang: AppLanguage): string {
  const parts: string[] = [];
  const b = tech.bonus || {};
  const m = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;
  if (b.physAtk) parts.push(`+${b.physAtk} ${m('Vật Công', 'Phys ATK', 'Phys. ANG')}`);
  if (b.dharmaAtk) parts.push(`+${b.dharmaAtk} ${m('Pháp Công', 'Dharma ATK', 'Dharma-ANG')}`);
  if (b.defense) parts.push(`+${b.defense} ${m('Thủ', 'DEF', 'VERT')}`);
  if (b.maxVitality) parts.push(`+${b.maxVitality} ${m('Khí Huyết', 'HP', 'LP')}`);
  if (b.qiRate) parts.push(`+${Math.round(b.qiRate * 100)}% ${m('Tụ Khí', 'Qi Rate', 'Qi-Rate')}`);
  if (b.critRate) parts.push(`+${Math.round(b.critRate * 100)}% ${m('Bạo Kích', 'Crit', 'Krit')}`);
  return parts.join(' · ');
}

export const ScripturePavilion: React.FC<ScripturePavilionProps> = ({
  cultivator,
  sect,
  language,
  onClaimBreathArt,
  onClaimLibraryTechnique,
  onDonateTechnique
}) => {
  const msg = (vi: string, en: string, de: string) =>
    language === 'en' ? en : language === 'de' ? de : vi;

  const floors = useMemo(() => getScriptureFloorsForSect(sect), [sect]);
  const [selectedFloor, setSelectedFloor] = useState<number>(1);
  const [roleFilter, setRoleFilter] = useState<'ALL' | TechniqueCombatRole>('ALL');
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [confirmDonateTech, setConfirmDonateTech] = useState<Technique | null>(null);

  const safeFloorNum = Math.max(1, Math.min(floors.length, selectedFloor));
  const activeFloorDef = floors[safeFloorNum - 1] || floors[0];

  const aptitude = useMemo(() => calculateCultivatorAptitude(cultivator), [cultivator]);
  const discipleRank = cultivator.discipleRank ?? 0;
  const highestRealm = useMemo(() => getHighestMajorRealm(cultivator), [cultivator]);
  const worldState = cultivator.sectWorldState;

  const joinInstanceId = worldState?.sectJoinInstanceId || `legacy_${sect.id}`;
  const claimedBreathJoinIds = worldState?.claimedBreathArtJoinIds || [];
  const hasClaimedBreathArt = claimedBreathJoinIds.includes(joinInstanceId);

  const claimedIdsForSect = useMemo(
    () => new Set(worldState?.claimedLibraryTechIdsBySect?.[sect.id] || []),
    [worldState?.claimedLibraryTechIdsBySect, sect.id]
  );

  const ownedTechIds = useMemo(
    () => new Set((cultivator.techniques || []).map(t => t.id)),
    [cultivator.techniques]
  );

  const donatedRecords = useMemo<DonatedLibraryRecord[]>(
    () => (worldState?.donatedLibraryTechsBySect?.[sect.id] as DonatedLibraryRecord[]) || [],
    [worldState?.donatedLibraryTechsBySect, sect.id]
  );

  const breathOptions = useMemo(
    () => (hasClaimedBreathArt ? [] : getSectBreathAbsorptionOptions(sect, cultivator)),
    [hasClaimedBreathArt, sect, cultivator]
  );

  const floorEntries = useMemo<ScriptureLibraryEntry[]>(() => {
    const baseEntries = getSectLibraryTechniquesForFloor(sect, activeFloorDef.floor);
    const donatedForFloor: ScriptureLibraryEntry[] = donatedRecords
      .filter(r => r.floor === activeFloorDef.floor)
      .map(r => ({
        id: r.id,
        floor: r.floor,
        tier: r.tier,
        subRank: r.subRank,
        combatRole: r.combatRole,
        elementId: r.elementId as ScriptureLibraryEntry['elementId'],
        coreType: r.technique.coreType || sect.specialtyCore,
        contribCost: r.contribCost,
        minDiscipleRank: r.minDiscipleRank,
        isDonated: true,
        donatedAt: r.donatedAt,
        technique: r.technique
      }));
    return [...donatedForFloor, ...baseEntries];
  }, [sect, activeFloorDef.floor, donatedRecords]);

  const roleCounts = useMemo(() => {
    const counts: Record<TechniqueCombatRole, number> = {
      ATTACK: 0,
      DEFENSE: 0,
      MOVEMENT: 0,
      SUPPORT: 0
    };
    for (const e of floorEntries) {
      counts[e.combatRole] = (counts[e.combatRole] || 0) + 1;
    }
    return counts;
  }, [floorEntries]);

  const visibleEntries = useMemo(
    () => (roleFilter === 'ALL' ? floorEntries : floorEntries.filter(e => e.combatRole === roleFilter)),
    [floorEntries, roleFilter]
  );

  const activeAccess = getFloorAccessStatus(
    activeFloorDef,
    discipleRank,
    aptitude,
    highestRealm,
    language
  );

  const sectReputation = worldState?.sectReputation || 0;
  const activeRankObj = DISCIPLE_RANKS[discipleRank] || DISCIPLE_RANKS[0];
  const activeRankLabel =
    language === 'en'
      ? activeRankObj.name
      : language === 'de'
      ? activeRankObj.germanName
      : activeRankObj.vietnameseName;

  const techDisplayName = (t: Technique) =>
    language === 'en' ? t.name : language === 'de' ? t.germanName || t.name : t.vietnameseName;

  const sectTierNote =
    sect.tier === 'HEAVENLY'
      ? msg('Thiên Cấp Tông Môn · Đủ 6 tầng & đa hệ hợp thành', 'Heavenly Sect · 6 floors & fusion elements', 'Himmelssekte · 6 Etagen')
      : sect.tier === 'LOWER_HEAVENLY'
      ? msg('Hạ Thiên Tông Môn · Nguyên tố cơ bản & hợp thành chọn lọc', 'Lower Heavenly Sect · Core & select fusion elements', 'Untere Himmelssekte')
      : msg('Phàm Tông · Nguyên tố cơ bản', 'Normal Sect · Base elemental pool', 'Normale Sekte · Basiselemente');

  // If new disciple has NOT selected their free elemental Blood-Qi breathing art yet, show it prominently.
  // Once selected, hasClaimedBreathArt becomes true and this entire block hides immediately.
  return (
    <div className="space-y-6">
      {/* Header & Summary Strip (unboxed tabular metrics + Donate CTA) */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-400 shrink-0" />
            <h3 className="font-serif text-lg font-bold text-amber-200">
              {msg(
                `Tàng Kinh Các · ${floors.length} Tầng`,
                `Scripture Pavilion · ${floors.length} Floors`,
                `Schriftenpavillon · ${floors.length} Etagen`
              )}
            </h3>
          </div>
          <p className="text-xs text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
            <span>{sectTierNote}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{activeRankLabel}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>{msg('Tư chất', 'Aptitude', 'Begabung')} {aptitude}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-amber-300">
              {msg('Cống hiến', 'Contribution', 'Beitrag')} {cultivator.sectContribution.toLocaleString()}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-cyan-300">
              {msg('Uy vọng', 'Reputation', 'Ansehen')} {sectReputation.toLocaleString()}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            sounds.playClick();
            setConfirmDonateTech(null);
            setDonateModalOpen(true);
          }}
          className="shrink-0 whitespace-nowrap px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <Gift className="w-4 h-4" />
          <span>{msg('Cống hiến công pháp', 'Donate Technique', 'Technik spenden')}</span>
        </button>
      </div>

      {/* New-Disciple Free Elemental Blood-Qi Absorption Technique Picker (hides immediately once picked) */}
      {!hasClaimedBreathArt ? (
        <section className="rounded-2xl bg-slate-900/95 border border-amber-500/45 p-5 space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400 shrink-0" />
              <h4 className="font-serif text-base font-bold text-amber-200">
                {msg(
                  'Công Pháp Hấp Thụ Khí Huyết · Phúc Lợi Đệ Tử Mới (Chọn 1 lần)',
                  'Blood-Qi Absorption Art · New Disciple Gift (Pick Once)',
                  'Qi-Blut-Atemkunst · Neuschüler-Gabe (1x wählen)'
                )}
              </h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {msg(
                'Chọn 1 môn công pháp hô hấp theo nguyên tố phù hợp linh căn để kích hoạt hấp thụ linh khí. Ngay sau khi nhận, khung lựa chọn này sẽ tự động ẩn và chuyển sang kho công pháp tông môn.',
                'Choose 1 elemental breathing art to activate passive Qi absorption. This selector hides immediately after claiming and reveals the sect library.',
                'Wähle 1 elementare Atemkunst zur Aktivierung der Qi-Aufnahme. Dieses Menü verschwindet danach sofort.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {breathOptions.map(opt => {
              const elDef = ELEMENT_REGISTRY[opt.elementId];
              const qLabel = formatQualityLabel(opt.tier, opt.subRank, language);
              return (
                <div
                  key={opt.id}
                  className={`rounded-xl border p-4 flex flex-col justify-between gap-3 bg-slate-950/85 ${
                    opt.recommended ? 'border-amber-400/60' : 'border-slate-800'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="text-xs font-serif font-bold text-slate-100 leading-snug">
                      {techDisplayName(opt.technique)}
                    </div>
                    <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 tabular-nums">
                      <span className={elDef.textColorClass}>{getLocalizedElementName(opt.elementId, language)}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span>{qLabel}</span>
                      {opt.recommended && (
                        <>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className="font-semibold text-amber-300">
                            {msg('Đề xuất', 'Recommended', 'Empfohlen')}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-cyan-300 tabular-nums">
                      {summarizeBonus(opt.technique, language)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      sounds.playBreakthrough();
                      onClaimBreathArt(opt.technique);
                    }}
                    className={`w-full py-2 px-3 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      opt.recommended
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                    }`}
                  >
                    {msg('Chọn công pháp này', 'Select Breathing Art', 'Atemkunst wählen')}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        /* Sect Technique Library — shown immediately once the new-disciple breathing art is selected */
        <section className="space-y-4">
          {/* Dynamic Floor Selector (2..6 floors) */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
            {floors.map(fl => {
              const access = getFloorAccessStatus(
                fl,
                discipleRank,
                aptitude,
                highestRealm,
                language
              );
              const isActive = fl.floor === activeFloorDef.floor;
              const tierLabel = getLocalizedTierLabel(fl.tier, language);
              return (
                <button
                  key={fl.floor}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setSelectedFloor(fl.floor);
                  }}
                  className={`px-3.5 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : access.unlocked
                      ? 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-600'
                      : 'bg-slate-950/80 border-slate-800/80 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  {!access.unlocked && <Lock className="w-3.5 h-3.5 shrink-0" />}
                  <span className="tabular-nums">
                    {msg(`Tầng ${fl.floor}`, `Floor ${fl.floor}`, `Etage ${fl.floor}`)}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span>{tierLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Floor Requirement Status Line (unboxed text, never hue-only) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-400 tabular-nums">
              <span className="font-semibold text-slate-200">
                {msg(
                  `Tầng ${activeFloorDef.floor}: ${getLocalizedTierLabel(activeFloorDef.tier, language)}`,
                  `Floor ${activeFloorDef.floor}: ${getLocalizedTierLabel(activeFloorDef.tier, language)}`,
                  `Etage ${activeFloorDef.floor}: ${getLocalizedTierLabel(activeFloorDef.tier, language)}`
                )}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>
                {msg('Yêu cầu:', 'Requires:', 'Erfordert:')}{' '}
                {language === 'en'
                  ? (DISCIPLE_RANKS[activeFloorDef.minDiscipleRank] || DISCIPLE_RANKS[0]).name
                  : language === 'de'
                  ? (DISCIPLE_RANKS[activeFloorDef.minDiscipleRank] || DISCIPLE_RANKS[0]).germanName
                  : (DISCIPLE_RANKS[activeFloorDef.minDiscipleRank] || DISCIPLE_RANKS[0]).vietnameseName}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{msg('Tư chất', 'Aptitude', 'Begabung')} {activeFloorDef.minAptitude}+</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>
                {msg(
                  `Cảnh giới bậc ${activeFloorDef.minRealmMajor + 1}+`,
                  `Realm Tier ${activeFloorDef.minRealmMajor + 1}+`,
                  `Stufe ${activeFloorDef.minRealmMajor + 1}+`
                )}
              </span>
            </div>

            {activeAccess.unlocked ? (
              <span className="text-emerald-300 font-semibold flex items-center gap-1 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {msg('Đủ điều kiện vào tầng', 'Floor Unlocked', 'Etage frei')}
              </span>
            ) : (
              <span className="text-rose-300 font-medium">
                {msg('Còn thiếu:', 'Missing:', 'Fehlt:')} {activeAccess.missingReasons.join(' · ')}
              </span>
            )}
          </div>

          {/* 4-Category Role Filter Bar */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setRoleFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                roleFilter === 'ALL'
                  ? 'bg-slate-200 text-slate-950 border-slate-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {msg('Tất cả', 'All', 'Alle')} ({floorEntries.length})
            </button>
            {TECHNIQUE_COMBAT_ROLES.map(role => {
              const Icon = ROLE_ICON[role];
              const meta = COMBAT_ROLE_META[role];
              const label = language === 'en' ? meta.en : language === 'de' ? meta.de : meta.vi;
              const isActive = roleFilter === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setRoleFilter(role)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{label}</span>
                  <span className="font-mono text-[11px] opacity-75 tabular-nums">({roleCounts[role]})</span>
                </button>
              );
            })}
          </div>

          {/* Techniques List */}
          {visibleEntries.length === 0 ? (
            <div className="p-8 rounded-xl border border-dashed border-slate-800 text-center text-xs text-slate-500">
              {msg('Chưa có công pháp thuộc nhóm này ở tầng hiện tại.', 'No techniques in this category on this floor yet.', 'Keine Techniken in dieser Kategorie.')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {visibleEntries.map(entry => {
                const qLabel = formatQualityLabel(entry.tier, entry.subRank, language);
                const roleMeta = COMBAT_ROLE_META[entry.combatRole];
                const roleLabel =
                  language === 'en' ? roleMeta.en : language === 'de' ? roleMeta.de : roleMeta.vi;
                const elDef = ELEMENT_REGISTRY[entry.elementId];
                const isClaimed =
                  claimedIdsForSect.has(entry.id) || ownedTechIds.has(entry.technique.id);
                const rankOk = discipleRank >= entry.minDiscipleRank;
                const contribOk = cultivator.sectContribution >= entry.contribCost;
                const slotStatus = getCoreTechniqueSlotsStatus(
                  cultivator.cores?.cores,
                  cultivator.techniques,
                  entry.coreType
                );
                const isSlotFull = !isClaimed && slotStatus.isFull;
                const canClaim =
                  !isClaimed && activeAccess.unlocked && rankOk && contribOk && !isSlotFull;

                const reqRankObj = DISCIPLE_RANKS[entry.minDiscipleRank] || DISCIPLE_RANKS[0];
                const reqRankName =
                  language === 'en'
                    ? reqRankObj.name
                    : language === 'de'
                    ? reqRankObj.germanName
                    : reqRankObj.vietnameseName;

                let buttonLabel = msg('Nhận công pháp', 'Claim Technique', 'Übernehmen');
                if (isClaimed) buttonLabel = msg('Đã nhận', 'Claimed', 'Erhalten');
                else if (!activeAccess.unlocked || !rankOk) buttonLabel = msg('Chưa đủ điều kiện', 'Locked', 'Gesperrt');
                else if (!contribOk) buttonLabel = msg('Thiếu cống hiến', 'Need Contribution', 'Zu wenig Beitrag');
                else if (isSlotFull) {
                  buttonLabel = msg(
                    `Đầy ô ${getCoreLabel(entry.coreType, language)} (${slotStatus.used}/${slotStatus.capacity})`,
                    `${getCoreLabel(entry.coreType, language)} Full (${slotStatus.used}/${slotStatus.capacity})`,
                    `Voll (${slotStatus.used}/${slotStatus.capacity})`
                  );
                }

                return (
                  <div
                    key={entry.id}
                    className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                      isClaimed
                        ? 'bg-slate-950/60 border-slate-800/80 opacity-80'
                        : 'bg-slate-900/90 border-slate-800'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="font-serif text-sm font-bold text-slate-100 leading-snug">
                          {techDisplayName(entry.technique)}
                        </h5>
                        {isClaimed && (
                          <span className="text-[11px] font-semibold text-emerald-300 shrink-0 whitespace-nowrap flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {msg('Đã nhận', 'Claimed', 'Erhalten')}
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                        <span className={roleMeta.colorClass}>{roleLabel}</span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span>{qLabel}</span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className={elDef?.textColorClass || 'text-cyan-300'}>
                          {elDef ? getLocalizedElementName(entry.elementId, language) : entry.elementId}
                        </span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span>{getCoreLabel(entry.coreType, language)}</span>
                        {entry.isDonated && (
                          <>
                            <span aria-hidden="true" className="text-slate-600">·</span>
                            <span className="text-amber-300 font-semibold">
                              {msg('Đã cống hiến', 'Donated', 'Gespendet')}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="font-mono text-[11px] text-cyan-300 tabular-nums">
                        {summarizeBonus(entry.technique, language)}
                      </div>

                      <div className="text-[11px] text-slate-400 tabular-nums pt-0.5">
                        {msg('Cống hiến:', 'Cost:', 'Kosten:')}{' '}
                        <span className={contribOk ? 'text-amber-300 font-semibold' : 'text-rose-300 font-semibold'}>
                          {entry.contribCost.toLocaleString()}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span>
                        {msg('Thân phận:', 'Rank:', 'Rang:')}{' '}
                        <span className={rankOk ? 'text-slate-200' : 'text-rose-300'}>{reqRankName}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!canClaim}
                      onClick={() => {
                        if (!canClaim) return;
                        sounds.playSuccess();
                        onClaimLibraryTechnique(entry);
                      }}
                      className={`w-full py-2 px-3 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                        canClaim
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                          : isClaimed
                          ? 'bg-slate-800/80 text-emerald-300 border border-slate-700 cursor-not-allowed'
                          : 'bg-slate-950 text-slate-500 border border-slate-800 cursor-not-allowed'
                      }`}
                    >
                      {buttonLabel}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Donate Personal Technique Modal */}
      {donateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-slate-900 border border-amber-500/40 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-bold text-amber-200">
                  {msg('Cống Hiến Công Pháp Vào Tàng Kinh Các', 'Donate Technique to Scripture Pavilion', 'Technik dem Pavillon spenden')}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {msg(
                    'Công pháp sau khi cống hiến sẽ mất khỏi danh sách của bản thân, xuất hiện trong Tàng Kinh Các tông môn và trao thưởng Cống Hiến, Linh Thạch, Uy Vọng.',
                    'Donated techniques are permanently removed from your list, placed inside this sect library, and grant Contribution, Spirit Stones, and Reputation.',
                    'Gespendete Techniken werden entfernt, im Pavillon abgelegt und belohnt.'
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDonateModalOpen(false);
                  setConfirmDonateTech(null);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmDonateTech ? (
              (() => {
                const reward = calculateTechniqueDonationReward(confirmDonateTech);
                const qInfo = resolveTechniqueQualityInfo(confirmDonateTech, language);
                const targetFloor = Math.max(1, Math.min(floors.length, qInfo.meta.order));
                return (
                  <div className="rounded-xl bg-slate-950/90 border border-rose-500/40 p-5 space-y-4">
                    <div className="flex items-start gap-2.5 text-rose-200 text-xs leading-relaxed">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                      <span>
                        {msg(
                          `Xác nhận cống hiến [${techDisplayName(confirmDonateTech)}] (${qInfo.label})? Công pháp này sẽ bị xóa vĩnh viễn khỏi bản thân và lưu tại Tầng ${targetFloor} của Tàng Kinh Các.`,
                          `Confirm donating [${techDisplayName(confirmDonateTech)}] (${qInfo.label})? It will be permanently removed from you and archived on Floor ${targetFloor}.`,
                          `Spende von [${techDisplayName(confirmDonateTech)}] bestätigen? Sie wird dauerhaft entfernt.`
                        )}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums text-amber-300">
                      <span>+{reward.contribution.toLocaleString()} {msg('Cống hiến', 'Contribution', 'Beitrag')}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span>+{reward.spiritStones.toLocaleString()} {msg('Linh thạch', 'Stones', 'Steine')}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-cyan-300">+{reward.reputation.toLocaleString()} {msg('Uy vọng', 'Reputation', 'Ansehen')}</span>
                    </div>

                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDonateTech(null)}
                        className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
                      >
                        {msg('Quay lại', 'Back', 'Zurück')}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playBreakthrough();
                          onDonateTechnique(confirmDonateTech, targetFloor);
                          setSelectedFloor(targetFloor);
                          setConfirmDonateTech(null);
                          setDonateModalOpen(false);
                        }}
                        className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                      >
                        {msg('Xác nhận cống hiến', 'Confirm Donation', 'Spende bestätigen')}
                      </button>
                    </div>
                  </div>
                );
              })()
            ) : (cultivator.techniques || []).length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                {msg('Bạn chưa có công pháp nào để cống hiến.', 'You have no learned techniques to donate.', 'Keine erlernten Techniken vorhanden.')}
              </div>
            ) : (
              <div className="space-y-2.5">
                {(cultivator.techniques || []).map(tech => {
                  const qInfo = resolveTechniqueQualityInfo(tech, language);
                  const role = inferTechniqueCombatRole(tech);
                  const roleMeta = COMBAT_ROLE_META[role];
                  const reward = calculateTechniqueDonationReward(tech);
                  return (
                    <div
                      key={tech.id}
                      className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="font-serif text-sm font-bold text-slate-100 truncate">
                          {techDisplayName(tech)}
                        </div>
                        <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 tabular-nums">
                          <span>{qInfo.label}</span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className={roleMeta.colorClass}>
                            {language === 'en' ? roleMeta.en : language === 'de' ? roleMeta.de : roleMeta.vi}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span>{getTechniqueElementLabel(tech, language)}</span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span>{msg(`Tầng ${tech.currentLayer}/${tech.maxLayer}`, `Layer ${tech.currentLayer}/${tech.maxLayer}`, `Stufe ${tech.currentLayer}/${tech.maxLayer}`)}</span>
                        </div>
                        <div className="text-[11px] font-mono tabular-nums text-amber-300">
                          +{reward.contribution.toLocaleString()} {msg('CH', 'Contrib', 'Beitr.')} · +{reward.spiritStones.toLocaleString()} {msg('Đá', 'St.', 'St.')} · +{reward.reputation.toLocaleString()} {msg('UV', 'Rep.', 'Ans.')}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setConfirmDonateTech(tech)}
                        className="shrink-0 whitespace-nowrap px-4 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-200 text-xs font-bold cursor-pointer"
                      >
                        {msg('Chọn cống hiến', 'Donate', 'Spenden')}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
