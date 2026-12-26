import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Compass, Flame, Shield, Sparkles, Trash2 } from 'lucide-react';
import {
  CultivatorState,
  InventoryItem,
  Technique,
  TechniqueArtKind,
  TechniqueGrade
} from '../types/cultivation';
import { CoreType } from '../features/cores/types';
import { getLocalizedItemName } from '../utils/cultivationData';
import {
  GRADE_META,
  MASTERY_META,
  SUB_RANK_META,
  TECHNIQUE_GRADES,
  getArtKindLabel,
  getCoreLabel,
  getCoreTechniqueSlotsStatus,
  getNextMasteryStage,
  getTechniqueLayerQuizCost,
  getTechniqueLayerQuizPenalty,
  normalizeTechnique
} from '../features/techniques/techniqueSystem';
import {
  TechniqueQuizQuestion,
  generateTechniqueLayerQuestion
} from '../features/techniques/techniqueQuizBank';
import { ItemArtwork } from './ItemArtwork';
import { TechniqueLayerQuizModal } from './TechniqueLayerQuizModal';
import { TechniqueForgetModal } from './TechniqueForgetModal';

interface TechniquesPanelProps {
  cultivator: CultivatorState;
  onUpgradeTechnique: (techId: string) => void;
  onResolveTechniqueLayerQuiz: (techId: string, isCorrect: boolean) => void;
  onForgetTechnique: (techId: string) => void;
  techniqueQuizCooldowns?: Record<string, number>;
  onLearnTechnique: (item: InventoryItem, replaceTechId?: string) => void;
  onGoToSectMarket: () => void;
  onGoToSecretRealm: () => void;
}

const CORE_ORDER: CoreType[] = ['PHAP_TU', 'THE_TU', 'KHI_TU', 'HON_TU'];

export const TechniquesPanel: React.FC<TechniquesPanelProps> = ({
  cultivator,
  onUpgradeTechnique,
  onResolveTechniqueLayerQuiz,
  onForgetTechnique,
  techniqueQuizCooldowns = {},
  onLearnTechnique,
  onGoToSectMarket,
  onGoToSecretRealm
}) => {
  const lang = cultivator.language || 'vi';
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const [coreFilter, setCoreFilter] = useState<'ALL' | CoreType>('ALL');
  const [kindFilter, setKindFilter] = useState<'ALL' | TechniqueArtKind>('ALL');
  const [gradeFilter, setGradeFilter] = useState<'ALL' | TechniqueGrade>('ALL');

  const [quizState, setQuizState] = useState<{
    question: TechniqueQuizQuestion;
    daoCost: number;
    penaltyDao: number;
  } | null>(null);

  const [forgetState, setForgetState] = useState<{
    mode: 'FORGET' | 'REPLACE';
    coreType: CoreType;
    candidates: Technique[];
    pendingScroll?: InventoryItem | null;
    initialSelectedId?: string | null;
    used: number;
    capacity: number;
  } | null>(null);

  const [nowMs, setNowMs] = useState(() => Date.now());
  const hasActiveCooldown = useMemo(
    () => Object.values(techniqueQuizCooldowns).some(ts => ts > nowMs),
    [techniqueQuizCooldowns, nowMs]
  );

  useEffect(() => {
    if (!hasActiveCooldown) return;
    const timer = window.setInterval(() => setNowMs(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [hasActiveCooldown]);

  const inventory = Array.isArray(cultivator.inventory) ? cultivator.inventory : [];
  const manualScrolls = inventory.filter(
    i => i && i.category === 'TECHNIQUE' && i.count > 0 && i.techniqueTemplate
  );
  const learnedTechs = useMemo(
    () =>
      (cultivator.techniques || [])
        .filter((tech, idx, arr) => idx === arr.findIndex(item => item.id === tech.id))
        .map(normalizeTechnique),
    [cultivator.techniques]
  );

  const coreCapacities = useMemo(
    () =>
      CORE_ORDER.map(core =>
        getCoreTechniqueSlotsStatus(cultivator.cores?.cores, learnedTechs, core)
      ),
    [cultivator.cores?.cores, learnedTechs]
  );

  const filteredTechs = useMemo(
    () =>
      learnedTechs.filter(tech => {
        if (coreFilter !== 'ALL' && tech.coreType !== coreFilter) return false;
        if (kindFilter !== 'ALL' && tech.artKind !== kindFilter) return false;
        if (gradeFilter !== 'ALL' && tech.grade !== gradeFilter) return false;
        return true;
      }),
    [learnedTechs, coreFilter, kindFilter, gradeFilter]
  );

  const handleClickLearnScroll = (scroll: InventoryItem) => {
    if (!scroll.techniqueTemplate) return;
    const tpl = normalizeTechnique(scroll.techniqueTemplate);
    if (learnedTechs.some(t => t.id === tpl.id)) {
      onLearnTechnique(scroll);
      return;
    }
    const coreType = tpl.coreType || 'PHAP_TU';
    const slot = getCoreTechniqueSlotsStatus(cultivator.cores?.cores, learnedTechs, coreType);
    if (!slot.isActive) {
      onLearnTechnique(scroll);
      return;
    }
    if (slot.isFull) {
      const sameCoreTechs = learnedTechs.filter(t => (t.coreType || 'PHAP_TU') === coreType);
      setForgetState({
        mode: 'REPLACE',
        coreType,
        candidates: sameCoreTechs,
        pendingScroll: scroll,
        used: slot.used,
        capacity: slot.capacity
      });
      return;
    }
    onLearnTechnique(scroll);
  };

  const handleOpenLayerQuiz = (tech: Technique) => {
    const targetLayer = tech.currentLayer + 1;
    const daoCost = getTechniqueLayerQuizCost(tech);
    const penaltyDao = getTechniqueLayerQuizPenalty(tech);
    const question = generateTechniqueLayerQuestion(tech, targetLayer, lang, Date.now());
    setQuizState({ question, daoCost, penaltyDao });
  };

  const handleOpenStandaloneForget = (tech: Technique) => {
    const coreType = tech.coreType || 'PHAP_TU';
    const slot = getCoreTechniqueSlotsStatus(cultivator.cores?.cores, learnedTechs, coreType);
    setForgetState({
      mode: 'FORGET',
      coreType,
      candidates: [tech],
      initialSelectedId: tech.id,
      used: slot.used,
      capacity: slot.capacity
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header + Per-Core Capacity Strip */}
      <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif font-bold text-base text-slate-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <span>{msg('Cổ Tịch · Công Pháp & Võ Kỹ', 'Ancient Manuals & Techniques', 'Alte Handbücher & Techniken')}</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              {msg(
                'Mỗi tầng lĩnh ngộ riêng biệt từ Nhập Môn đến Xuất Thần Nhập Hóa; lên tầng mới phải vượt câu hỏi tham ngộ (sai mất 25% Đạo Điểm lượt đó & chờ 10s). Giới hạn ô tăng theo đại cảnh giới từng Lõi.',
                'Each layer is mastered separately; advancing to a new layer requires passing a comprehension trial (wrong answer: -25% Dao & 10s wait). Slot limits scale per core realm.',
                'Jede Ebene wird einzeln gemeistert; Aufstieg erfordert eine Prüfung (Fehler: -25% Dao & 10s Pause). Plätze skalieren je Kern.'
              )}
            </p>
          </div>
          <div className="text-xs font-mono text-amber-300 tabular-nums whitespace-nowrap shrink-0">
            {msg('Đạo Điểm', 'Dao Points', 'Dao-Punkte')}: {cultivator.daoPoints.toLocaleString()}
          </div>
        </div>

        {/* Clean Unboxed Per-Core Slot Readout */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-3 border-t border-slate-800/80 text-xs tabular-nums">
          {coreCapacities.map((cap, idx) => (
            <React.Fragment key={cap.core}>
              {idx > 0 && <span aria-hidden="true" className="text-slate-700 hidden sm:inline">·</span>}
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-slate-400">{getCoreLabel(cap.core, lang)}:</span>
                <span
                  className={`font-mono font-semibold ${
                    !cap.isActive
                      ? 'text-slate-500'
                      : cap.isFull
                      ? 'text-rose-300'
                      : 'text-emerald-300'
                  }`}
                >
                  {cap.used}/{cap.capacity}
                </span>
                {!cap.isActive && (
                  <span className="text-[11px] text-slate-500">
                    ({msg('Khóa', 'Locked', 'Gesperrt')})
                  </span>
                )}
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Manuals waiting in Bag */}
      {manualScrolls.length > 0 && (
        <div className="p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/35 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-cyan-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>{msg('Cổ Tịch Chưa Lĩnh Ngộ Trong Túi', 'Unlearned Ancient Scrolls in Bag', 'Ungelernte Schriftrollen im Beutel')}</span>
            </span>
            <span className="text-xs font-mono text-cyan-300 tabular-nums">{manualScrolls.length}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {manualScrolls.map(scroll => {
              const title = getLocalizedItemName(scroll, lang);
              const tpl = normalizeTechnique(scroll.techniqueTemplate!);
              const gMeta = GRADE_META[tpl.grade || 'MORTAL'];
              const sMeta = SUB_RANK_META[tpl.subRank || 'LOW'];
              const coreType = tpl.coreType || 'PHAP_TU';
              const slot = getCoreTechniqueSlotsStatus(cultivator.cores?.cores, learnedTechs, coreType);
              const alreadyLearned = learnedTechs.some(t => t.id === tpl.id);

              return (
                <div
                  key={scroll.id}
                  className="p-3 rounded-xl bg-slate-950/85 border border-slate-800 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ItemArtwork category="TECHNIQUE" quality={scroll.quality} size="sm" alt={title} />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-100 truncate">{title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5 tabular-nums truncate">
                        {lang === 'vi' ? gMeta.vi : lang === 'de' ? gMeta.de : gMeta.en}{' '}
                        {lang === 'vi' ? sMeta.vi : lang === 'de' ? sMeta.de : sMeta.en}
                        {' · '}
                        {getCoreLabel(coreType, lang)} ({slot.used}/{slot.capacity})
                        {' · '}
                        {getArtKindLabel(tpl.artKind || 'MARTIAL_SKILL', lang)}
                      </div>
                      {!alreadyLearned && !slot.isActive && (
                        <div className="text-[10px] text-amber-300 mt-0.5">
                          {msg('Cần thức tỉnh lõi trước khi học', 'Awaken core first', 'Kern zuerst erwecken')}
                        </div>
                      )}
                      {!alreadyLearned && slot.isActive && slot.isFull && (
                        <div className="text-[10px] text-rose-300 mt-0.5">
                          {msg('Đã đầy ô — cần chọn phế bỏ 1 công pháp cũ', 'Slots full — replace an old manual', 'Voll — altes Handbuch ersetzen')}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleClickLearnScroll(scroll)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap ${
                      !alreadyLearned && slot.isActive && slot.isFull
                        ? 'bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/45 text-rose-200'
                        : !alreadyLearned && !slot.isActive
                        ? 'bg-slate-900 border border-slate-700 text-slate-400'
                        : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                    }`}
                  >
                    {alreadyLearned
                      ? msg('Đã Học', 'Learned', 'Bekannt')
                      : !slot.isActive
                      ? msg('Lõi Khóa', 'Locked', 'Gesperrt')
                      : slot.isFull
                      ? msg('Thay Thế', 'Replace', 'Ersetzen')
                      : msg('Lĩnh Ngộ', 'Learn', 'Erlernen')}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Filter Bar for Learned Techniques */}
      {learnedTechs.length > 0 && (
        <div className="p-3.5 rounded-2xl bg-slate-900/75 border border-slate-800 flex flex-wrap items-center gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
            {(
              [
                ['ALL', msg('Tất Cả Hệ', 'All Cores', 'Alle')],
                ['PHAP_TU', msg('Qi / Pháp', 'Qi / Magicka', 'Qi')],
                ['THE_TU', msg('Thể', 'Corporia', 'Körper')],
                ['KHI_TU', msg('Binh Khí', 'Weapon', 'Waffe')],
                ['HON_TU', msg('Hồn', 'Soul', 'Seele')]
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCoreFilter(key)}
                className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors whitespace-nowrap ${
                  coreFilter === key ? 'bg-cyan-500/20 text-cyan-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
            {(
              [
                ['ALL', msg('Mọi Loại', 'All Types', 'Alle Typen')],
                ['INNER_ART', msg('Tâm Pháp', 'Inner Art', 'Innere Kunst')],
                ['MARTIAL_SKILL', msg('Võ Kỹ', 'Martial Skill', 'Kampfkunst')],
                ['SECRET_ART', msg('Bí Thuật', 'Secret Art', 'Verboten')]
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setKindFilter(key)}
                className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors whitespace-nowrap ${
                  kindFilter === key ? 'bg-amber-500/20 text-amber-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <select
            value={gradeFilter}
            onChange={e => setGradeFilter(e.target.value as 'ALL' | TechniqueGrade)}
            className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
          >
            <option value="ALL">{msg('Tất Cả 9 Phẩm Giai', 'All 9 Grades', 'Alle 9 Grade')}</option>
            {TECHNIQUE_GRADES.map(g => {
              const meta = GRADE_META[g];
              return (
                <option key={g} value={g}>
                  {meta.order}. {lang === 'vi' ? meta.vi : lang === 'de' ? meta.de : meta.en}
                </option>
              );
            })}
          </select>
        </div>
      )}

      {/* Learned Techniques List */}
      {learnedTechs.length === 0 ? (
        <div className="p-8 rounded-2xl bg-slate-900/75 border border-amber-500/30 flex flex-col items-center text-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center text-amber-300">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="max-w-md">
            <h4 className="font-serif font-bold text-sm text-amber-200">
              {msg('Chưa Sở Hữu Công Pháp Nào (0)', '0 Techniques Learned', '0 Techniken erlernt')}
            </h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {msg(
                'Gia nhập Tông Môn để nhận tâm pháp nhập môn miễn phí, mua bí tịch tại Tông Môn Phường Thị hoặc săn dị thú Ngoại Vực để rơi Cổ Tịch.',
                'Join a Sect to receive an initiate manual, purchase manuals at the Sect Marketplace, or hunt Outer Realm beasts for Ancient Scrolls.',
                'Tritt einer Sekte bei, kaufe Handbücher auf dem Markt oder jage Bestien im Äußeren Reich.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onGoToSectMarket}
              className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Shield className="w-4 h-4" />
              <span>{msg('Đến Tông Môn & Phường Thị', 'Visit Sect Hall & Market', 'Sektenhalle & Markt')}</span>
            </button>
            <button
              type="button"
              onClick={onGoToSecretRealm}
              className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-4 h-4" />
              <span>{msg('Thám Hiểm Ngoại Vực', 'Explore Outer Realm', 'Äußeres Reich')}</span>
            </button>
          </div>
        </div>
      ) : filteredTechs.length === 0 ? (
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 text-center text-xs text-slate-400">
          {msg(
            'Không có công pháp nào khớp với bộ lọc hiện tại.',
            'No learned techniques match the selected filters.',
            'Keine Techniken für diesen Filter.'
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTechs.map(tech => {
            const gMeta = GRADE_META[tech.grade || 'MORTAL'];
            const sMeta = SUB_RANK_META[tech.subRank || 'LOW'];
            const stage = tech.masteryStage || 'BEGINNER';
            const mMeta = MASTERY_META[stage];
            const nextStage = getNextMasteryStage(stage);
            const isTranscendent = stage === 'TRANSCENDENT';
            const isLayerMaxed = tech.currentLayer >= tech.maxLayer;
            const cost = isTranscendent
              ? getTechniqueLayerQuizCost(tech)
              : mMeta.daoCost;
            const cooldownUntil = techniqueQuizCooldowns[tech.id] || 0;
            const cooldownLeftSec = Math.max(0, Math.ceil((cooldownUntil - nowMs) / 1000));
            const onCooldown = isTranscendent && cooldownLeftSec > 0;
            const canUpgrade = isTranscendent
              ? !isLayerMaxed && !onCooldown && cultivator.daoPoints >= cost
              : cultivator.daoPoints >= cost;

            const xp = tech.masteryXp ?? 0;
            const maxXp = Math.max(1, tech.masteryMaxXp ?? mMeta.maxXp);
            const xpPct = isTranscendent ? 100 : Math.min(100, Math.round((xp / maxXp) * 100));

            const techName =
              lang === 'vi' ? tech.vietnameseName : lang === 'de' ? tech.germanName || tech.name : tech.name;
            const stageName = lang === 'vi' ? mMeta.vi : lang === 'de' ? mMeta.de : mMeta.en;
            const powerPct = Math.round(mMeta.powerMult * 100);

            return (
              <div
                key={tech.id}
                className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex flex-col justify-between gap-3"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-serif font-bold text-slate-100 leading-snug">{techName}</span>
                    <span className="text-[11px] font-mono text-slate-300 shrink-0 tabular-nums whitespace-nowrap">
                      {msg('Tầng', 'Lv.', 'St.')} {tech.currentLayer}/{tech.maxLayer}
                    </span>
                  </div>

                  {/* Clean Unboxed Metadata Line */}
                  <div className="text-[11px] text-slate-400 leading-snug">
                    <span className="text-amber-200">
                      {lang === 'vi' ? gMeta.vi : lang === 'de' ? gMeta.de : gMeta.en} {lang === 'vi' ? sMeta.vi : lang === 'de' ? sMeta.de : sMeta.en}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span className="text-cyan-200">{getCoreLabel(tech.coreType || 'PHAP_TU', lang)}</span>
                    <span aria-hidden="true"> · </span>
                    <span className={tech.artKind === 'SECRET_ART' ? 'text-rose-300' : tech.artKind === 'INNER_ART' ? 'text-emerald-300' : 'text-slate-300'}>
                      {getArtKindLabel(tech.artKind || 'MARTIAL_SKILL', lang)}
                    </span>
                  </div>

                  {/* Secret Art HP/Qi Trade-off Note */}
                  {tech.artKind === 'SECRET_ART' && tech.secretCost && (
                    <div className="flex items-center gap-1.5 text-[11px] text-rose-300 pt-0.5">
                      <Flame className="w-3.5 h-3.5 shrink-0" />
                      <span className="tabular-nums">
                        {msg('Mỗi lần xuất chiêu:', 'Per cast:', 'Pro Einsatz:')} -{tech.secretCost.hpPercent || 0}% HP / -{tech.secretCost.qiPercent || 0}% Qi
                      </span>
                    </div>
                  )}

                  <p className="text-xs text-slate-400 leading-relaxed">{tech.description}</p>

                  {/* 5-Stage Mastery Progress Bar */}
                  <div className="pt-1 flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px] tabular-nums">
                      <span className="font-semibold text-amber-200">
                        {stageName} ({powerPct}%)
                      </span>
                      <span className="font-mono text-slate-400">
                        {isTranscendent ? msg('Đỉnh Phong', 'MAX', 'MAX') : `${xp}/${maxXp} XP`}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isTranscendent
                            ? 'bg-gradient-to-r from-purple-400 via-amber-300 to-rose-400'
                            : 'bg-gradient-to-r from-cyan-500 to-amber-400'
                        }`}
                        style={{ width: `${xpPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      type="button"
                      onClick={() => handleOpenStandaloneForget(tech)}
                      title={msg('Phế bỏ vĩnh viễn (không hoàn lại)', 'Permanently forget (no refund)', 'Dauerhaft vergessen')}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-rose-300 hover:bg-rose-950/40 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] font-mono text-slate-400 tabular-nums truncate">
                      {isTranscendent && isLayerMaxed
                        ? msg('Đã cực hạn', 'Maxed', 'Max.')
                        : `${msg('Cần', 'Cost', 'Kosten')}: ${cost} Dao`}
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={!canUpgrade}
                    onClick={() => {
                      if (nextStage) {
                        onUpgradeTechnique(tech.id);
                      } else {
                        handleOpenLayerQuiz(tech);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      canUpgrade
                        ? nextStage
                          ? 'bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 cursor-pointer'
                          : 'bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 cursor-pointer'
                        : 'bg-slate-950 border border-slate-800 text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    {isTranscendent && isLayerMaxed
                      ? msg('Đã Viên Mãn', 'Completed', 'Vollendet')
                      : onCooldown
                      ? `${msg('Chờ', 'Wait', 'Warte')} ${cooldownLeftSec}s`
                      : nextStage
                      ? msg('Đột Phá Tinh Thông', 'Advance Mastery', 'Meisterschaft +')
                      : msg(`Tham Ngộ Tầng ${tech.currentLayer + 1}`, `Trial Layer ${tech.currentLayer + 1}`, `Prüfung St. ${tech.currentLayer + 1}`)}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Comprehension Quiz Modal for Advancing Layer */}
      {quizState && (
        <TechniqueLayerQuizModal
          question={quizState.question}
          daoCost={quizState.daoCost}
          penaltyDao={quizState.penaltyDao}
          lang={lang}
          onResolve={isCorrect => {
            onResolveTechniqueLayerQuiz(quizState.question.techId, isCorrect);
          }}
          onClose={() => setQuizState(null)}
        />
      )}

      {/* Forget / Replace Technique Confirmation Modal */}
      {forgetState && (
        <TechniqueForgetModal
          mode={forgetState.mode}
          lang={lang}
          coreType={forgetState.coreType}
          candidates={forgetState.candidates}
          pendingScroll={forgetState.pendingScroll}
          initialSelectedId={forgetState.initialSelectedId}
          used={forgetState.used}
          capacity={forgetState.capacity}
          onConfirm={forgetId => {
            if (forgetState.mode === 'REPLACE' && forgetState.pendingScroll) {
              onLearnTechnique(forgetState.pendingScroll, forgetId);
            } else {
              onForgetTechnique(forgetId);
            }
            setForgetState(null);
          }}
          onClose={() => setForgetState(null)}
        />
      )}
    </div>
  );
};
