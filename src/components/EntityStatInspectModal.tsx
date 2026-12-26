import React, { useEffect, useState } from 'react';
import { X, Shield, Swords, Zap, Compass, Sparkles } from 'lucide-react';
import { AppLanguage } from '../types/cultivation';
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
import { EntityStatSheet, PRIMARY_SIX_META } from '../features/stats/types';

interface EntityStatInspectModalProps {
  sheet: EntityStatSheet | null;
  lang?: AppLanguage;
  onClose: () => void;
}

export const EntityStatInspectModal: React.FC<EntityStatInspectModalProps> = ({
  sheet,
  lang = 'vi',
  onClose
}) => {
  const [elementFilter, setElementFilter] = useState<'ACTIVE' | 'BASE' | 'FUSION' | 'ALL'>('ACTIVE');

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheet, onClose]);

  if (!sheet) return null;

  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const primaryEl = sheet.elements.primaryElement;
  const secondaryEl = sheet.elements.secondaryElement;
  const primaryElDef = ELEMENT_REGISTRY[primaryEl];
  const counterTargets = getElementCounterTargets(primaryEl);

  const visibleElements: ElementId[] = (() => {
    if (elementFilter === 'BASE') return BASE_ELEMENT_IDS;
    if (elementFilter === 'FUSION') return FUSION_ELEMENT_IDS;
    if (elementFilter === 'ALL') return ALL_ELEMENT_IDS;
    const active = ALL_ELEMENT_IDS.filter(
      id =>
        id === primaryEl ||
        id === secondaryEl ||
        (sheet.elements.amplification[id] || 0) !== 0 ||
        (sheet.elements.resistance[id] || 0) !== 0
    );
    return active.length > 0 ? active : [primaryEl];
  })();

  const fateName =
    lang === 'en'
      ? sheet.providence.fateNameEn
      : lang === 'de'
      ? sheet.providence.fateNameDe
      : sheet.providence.fateNameVi;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={sheet.name}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0b1220] border border-slate-700/80 shadow-2xl p-6 flex flex-col gap-5 text-slate-100 animate-modal-pop"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-1">
              {sheet.sourceLabel && <span>{sheet.sourceLabel}</span>}
              {sheet.sourceLabel && sheet.tierLabel && <span aria-hidden="true">·</span>}
              {sheet.tierLabel && <span className="font-mono text-amber-300">{sheet.tierLabel}</span>}
              {sheet.subtitle && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-300">{sheet.subtitle}</span>
                </>
              )}
            </div>
            <h3 className="text-xl font-xianxia font-bold text-slate-50 truncate">{sheet.name}</h3>
            <div className="flex flex-wrap items-center gap-2 text-xs mt-1.5">
              <span className="text-slate-400">{msg('Nguyên tố chủ đạo:', 'Primary Element:', 'Hauptelement:')}</span>
              <span className={`font-semibold ${primaryElDef.textColorClass}`}>
                {getLocalizedElementName(primaryEl, lang)}
              </span>
              {secondaryEl && (
                <>
                  <span aria-hidden="true" className="text-slate-600">/</span>
                  <span className={`font-medium ${ELEMENT_REGISTRY[secondaryEl].textColorClass}`}>
                    {getLocalizedElementName(secondaryEl, lang)}
                  </span>
                </>
              )}
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-400">
                {msg('Lực Chiến:', 'Combat Power:', 'Kampfkraft:')}{' '}
                <strong className="font-mono text-emerald-400 tabular-nums">
                  {sheet.effectiveCombatPower.toLocaleString()}
                </strong>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={msg('Đóng', 'Close', 'Schließen')}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 1. Six Primary Attributes */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-amber-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              <span>{msg('Lục Đại Thuộc Tính (6 Chỉ Số Chính)', 'Six Primary Attributes', 'Sechs Hauptattribute')}</span>
            </h4>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 tabular-nums">
            {PRIMARY_SIX_META.map(meta => (
              <div
                key={meta.key}
                className={`p-3 rounded-xl bg-slate-900/70 border ${meta.borderColorClass} flex flex-col justify-between`}
              >
                <span className="text-[11px] text-slate-400">
                  {lang === 'en' ? meta.nameEn : lang === 'de' ? meta.nameDe : meta.nameVi}
                </span>
                <span className={`font-mono text-lg font-bold mt-1 ${meta.textColorClass}`}>
                  {sheet.primary[meta.key].toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 mt-1 leading-snug">
                  {lang === 'en' ? meta.descEn : lang === 'de' ? meta.descDe : meta.descVi}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Secondary Derived Stats (4 clean clusters) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 tabular-nums text-xs">
          {/* Offensive */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col gap-2">
            <h5 className="text-xs font-semibold text-rose-300 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Swords className="h-3.5 w-3.5" />
              <span>{msg('Tấn Công & Xuyên Phá', 'Offense & Penetration', 'Angriff & Durchdringung')}</span>
            </h5>
            <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
              <div className="flex justify-between"><span className="text-slate-400">{msg('Công Vật Lý', 'Phys ATK', 'Phys-ANG')}</span><span className="font-mono text-slate-100">{sheet.secondary.physAtk.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Xuyên Giáp', 'Armor Pen', 'Rüst.-Durchdr.')}</span><span className="font-mono text-slate-100">{sheet.secondary.armorPenetrationPercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Công Pháp Lực', 'Dharma ATK', 'Dharma-ANG')}</span><span className="font-mono text-slate-100">{sheet.secondary.dharmaAtk.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Xuyên Pháp', 'Dharma Pen', 'Dharma-Durchdr.')}</span><span className="font-mono text-slate-100">{sheet.secondary.dharmaPenetrationPercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Công Tinh Thần', 'Mental ATK', 'Geistes-ANG')}</span><span className="font-mono text-purple-200">{sheet.secondary.mentalAtk.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Xuyên Hồn', 'Mental Pen', 'Seelen-Durchdr.')}</span><span className="font-mono text-purple-200">{sheet.secondary.mentalPenetrationPercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Bạo Kích', 'Crit Rate', 'Krit-Rate')}</span><span className="font-mono text-amber-300">{(sheet.secondary.critRate * 100).toFixed(1)}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Sát Thương Bạo', 'Crit DMG', 'Krit-SCH')}</span><span className="font-mono text-amber-300">{sheet.secondary.critDamagePercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Chính Xác', 'Accuracy', 'Genauigkeit')}</span><span className="font-mono text-slate-100">{sheet.secondary.accuracyPercent}%</span></div>
            </div>
          </div>

          {/* Defensive */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col gap-2">
            <h5 className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Shield className="h-3.5 w-3.5" />
              <span>{msg('Phòng Thủ & Sinh Tồn', 'Defense & Survival', 'Verteidigung & Überleben')}</span>
            </h5>
            <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
              <div className="flex justify-between"><span className="text-slate-400">{msg('Sinh Lực Tối Đa', 'Max HP', 'Max. LP')}</span><span className="font-mono text-rose-200">{sheet.secondary.maxVitality.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Hồi Sinh Lực', 'HP Regen', 'LP-Reg.')}</span><span className="font-mono text-emerald-300">+{sheet.secondary.hpRegen.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Chân Nguyên', 'Max Qi', 'Max. Qi')}</span><span className="font-mono text-cyan-200">{sheet.secondary.maxQi.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Hồi Chân Nguyên', 'Qi Regen', 'Qi-Reg.')}</span><span className="font-mono text-cyan-300">+{sheet.secondary.qiRegen.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Thủ Vật Lý', 'Phys DEF', 'Phys-VER')}</span><span className="font-mono text-slate-100">{sheet.secondary.physDef.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Thủ Pháp Lực', 'Dharma DEF', 'Dharma-VER')}</span><span className="font-mono text-slate-100">{sheet.secondary.dharmaDef.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Thủ Tinh Thần', 'Mental DEF', 'Geistes-VER')}</span><span className="font-mono text-purple-200">{sheet.secondary.mentalDef.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Hồn Thuẫn', 'Soul Shield', 'Seelenschild')}</span><span className="font-mono text-purple-200">{sheet.secondary.soulShield.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Kháng Bạo Kích', 'Crit Resist', 'Krit-Res.')}</span><span className="font-mono text-slate-100">{sheet.secondary.critResistancePercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Kháng Thiên Kiếp', 'Tribulation Res.', 'Trübsal-Schutz')}</span><span className="font-mono text-emerald-300">{sheet.secondary.tribulationMitigationPercent}%</span></div>
            </div>
          </div>

          {/* Tempo & Utility */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col gap-2">
            <h5 className="text-xs font-semibold text-sky-300 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Zap className="h-3.5 w-3.5" />
              <span>{msg('Nhịp Điệu & Tu Luyện', 'Tempo & Mastery', 'Tempo & Meisterschaft')}</span>
            </h5>
            <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
              <div className="flex justify-between"><span className="text-slate-400">{msg('Tốc Độ', 'Speed', 'Tempo')}</span><span className="font-mono text-sky-200">{sheet.secondary.speed.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Tỉ Lệ Né Tránh', 'Evasion', 'Ausweichen')}</span><span className="font-mono text-sky-200">{sheet.secondary.evasionPercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Tỉ Lệ Phản Đòn', 'Counter Rate', 'Konterrate')}</span><span className="font-mono text-teal-200">{sheet.secondary.counterRatePercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Phản Đòn / Xạ', 'Reflection', 'Reflexion')}</span><span className="font-mono text-teal-200">{sheet.secondary.reflection.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Hiệu Suất Tu', 'Cultivation', 'Kultivierung')}</span><span className="font-mono text-emerald-200">{sheet.secondary.cultivationEfficiencyPercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Tốc Độ Ngộ Đạo', 'Comprehension', 'Verständnis')}</span><span className="font-mono text-emerald-200">{sheet.secondary.comprehensionRatePercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Tỉ Lệ Rơi Đồ', 'Drop Fortune', 'Beuteglück')}</span><span className="font-mono text-amber-200">+{sheet.secondary.fortuneDropPercent}%</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Đan / Khí / Thú', 'Craft / Beast', 'Handw. / Tier')}</span><span className="font-mono text-orange-200">+{sheet.secondary.forgeAlchemyBonusPercent}% / +{sheet.secondary.beastAffinityBonusPercent}%</span></div>
            </div>
          </div>

          {/* Providence & Destiny */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col gap-2">
            <h5 className="text-xs font-semibold text-amber-300 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Compass className="h-3.5 w-3.5" />
              <span>{msg('Thiên Mệnh & Khí Vận', 'Destiny & Providence', 'Schicksal & Glück')}</span>
            </h5>
            <div className="flex items-center justify-between text-xs pb-1">
              <span className="font-semibold text-slate-100">{fateName}</span>
              <span className="font-mono text-amber-300">{sheet.providence.rarity}</span>
            </div>
            <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
              <div className="flex justify-between"><span className="text-slate-400">{msg('May Mắn', 'Luck', 'Glück')}</span><span className="font-mono text-amber-200">{sheet.providence.luck}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Phúc Duyên', 'Fortune', 'Wohlwollen')}</span><span className="font-mono text-amber-200">{sheet.providence.fortune}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Ngộ Tính', 'Comprehension', 'Auffassung')}</span><span className="font-mono text-cyan-200">{sheet.providence.comprehension}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Ý Chí', 'Willpower', 'Willenskraft')}</span><span className="font-mono text-purple-200">{sheet.providence.willpower}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Nhân Quả', 'Karma', 'Karma')}</span><span className="font-mono text-slate-200">{sheet.providence.karma}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">{msg('Cơ Duyên', 'Opportunity', 'Gelegenheit')}</span><span className="font-mono text-emerald-200">×{sheet.providence.opportunityAffinity.toFixed(2)}</span></div>
            </div>
            {sheet.skillSummary && (
              <div className="pt-2 mt-1 border-t border-slate-800/80 text-[11px] text-slate-300">
                <strong className="text-slate-100">{sheet.skillSummary.name}:</strong>{' '}
                <span className="text-slate-400">{sheet.skillSummary.description}</span>
              </div>
            )}
          </div>
        </section>

        {/* 3. Elemental Amplification & Resistance (18 Xianxia Elements) */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-semibold text-cyan-300">
                {msg('Tăng Cường & Kháng Nguyên Tố (18 Hệ Tu Tiên)', 'Elemental Amplification & Resistance (18 Elements)', 'Elementarverstärkung & -Resistenz (18 Elemente)')}
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {msg('Khắc chế:', 'Counters:', 'Konter:')}{' '}
                <span className="text-emerald-300">
                  +25% {msg('trước', 'vs', 'gegen')}{' '}
                  {counterTargets.strongAgainst.slice(0, 4).map(id => getLocalizedElementName(id, lang)).join(', ') || msg('Không có', 'None', 'Keine')}
                </span>
                {' · '}
                <span className="text-rose-300">
                  −20% {msg('bởi', 'by', 'durch')}{' '}
                  {counterTargets.weakAgainst.slice(0, 4).map(id => getLocalizedElementName(id, lang)).join(', ') || msg('Không có', 'None', 'Keine')}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
              {([
                { id: 'ACTIVE', label: msg('Nổi bật', 'Active', 'Aktiv') },
                { id: 'BASE', label: msg('7 Cơ bản', '7 Base', '7 Basis') },
                { id: 'FUSION', label: msg('11 Hợp thành', '11 Fusion', '11 Fusion') },
                { id: 'ALL', label: msg('Tất cả', 'All 18', 'Alle 18') }
              ] as const).map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setElementFilter(tab.id)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    elementFilter === tab.id
                      ? 'bg-slate-800 text-cyan-200'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 tabular-nums text-xs">
            {visibleElements.map(id => {
              const def = ELEMENT_REGISTRY[id];
              const amp = Math.round(sheet.elements.amplification[id] || 0);
              const res = Math.round(sheet.elements.resistance[id] || 0);
              const isPrimary = id === primaryEl;
              return (
                <div
                  key={id}
                  className={`p-2.5 rounded-xl bg-slate-900/60 border ${
                    isPrimary ? def.borderColorClass : 'border-slate-800'
                  } flex flex-col gap-1`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className={`font-semibold truncate ${def.textColorClass}`}>
                      {getLocalizedElementName(id, lang)}
                    </span>
                    {isPrimary && (
                      <span className="text-[10px] text-amber-300 shrink-0">
                        {msg('Chính', 'Main', 'Haupt')}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-500">
                    {getLocalizedElementFormula(id, lang)}
                  </span>
                  <div className="flex items-center justify-between text-[11px] pt-0.5 font-mono">
                    <span className="text-slate-400">
                      {msg('Tăng', 'Amp', 'ANG')}{' '}
                      <strong className={amp > 0 ? 'text-amber-300' : 'text-slate-500'}>
                        {amp >= 0 ? `+${amp}%` : `${amp}%`}
                      </strong>
                    </span>
                    <span className="text-slate-400">
                      {msg('Kháng', 'Res', 'RES')}{' '}
                      <strong className={res > 0 ? 'text-cyan-300' : 'text-slate-500'}>
                        {res >= 0 ? `+${res}%` : `${res}%`}
                      </strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
