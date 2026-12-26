import React, { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { AppLanguage, InventoryItem, Technique } from '../types/cultivation';
import { CoreType } from '../features/cores/types';
import {
  GRADE_META,
  MASTERY_META,
  SUB_RANK_META,
  getCoreLabel,
  normalizeTechnique
} from '../features/techniques/techniqueSystem';
import { getLocalizedItemName } from '../utils/cultivationData';

interface TechniqueForgetModalProps {
  mode: 'FORGET' | 'REPLACE';
  lang: AppLanguage;
  coreType: CoreType;
  candidates: Technique[];
  pendingScroll?: InventoryItem | null;
  initialSelectedId?: string | null;
  used: number;
  capacity: number;
  onConfirm: (forgetTechId: string) => void;
  onClose: () => void;
}

export const TechniqueForgetModal: React.FC<TechniqueForgetModalProps> = ({
  mode,
  lang,
  coreType,
  candidates,
  pendingScroll,
  initialSelectedId = null,
  used,
  capacity,
  onConfirm,
  onClose
}) => {
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const [selectedId, setSelectedId] = useState<string | null>(
    initialSelectedId || (candidates.length === 1 ? candidates[0].id : null)
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const scrollName = pendingScroll ? getLocalizedItemName(pendingScroll, lang) : '';
  const selectedTech = candidates.find(t => t.id === selectedId) || null;
  const getTechTitle = (t: Technique) =>
    lang === 'en' ? t.name : lang === 'de' ? t.germanName || t.name : t.vietnameseName;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-700/90 shadow-2xl p-6 flex flex-col gap-4"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3.5">
          <div>
            <h3 className="font-serif font-bold text-lg text-slate-100 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>
                {mode === 'REPLACE'
                  ? msg('Đầy Ô Công Pháp — Chọn Mục Phế Bỏ', 'Core Slots Full — Replace Manual', 'Plätze voll — Technik ersetzen')
                  : msg('Xác Nhận Phế Bỏ Công Pháp', 'Confirm Forget Technique', 'Technik vergessen')}
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-1 tabular-nums">
              {getCoreLabel(coreType, lang)} · {used}/{capacity}{' '}
              {msg('ô đã dùng', 'slots used', 'Plätze belegt')}
              {mode === 'REPLACE' && scrollName ? ` · ${msg('Học mới', 'Learn', 'Neu')}: ${scrollName}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={msg('Đóng', 'Close', 'Schließen')}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Warning */}
        <p className="text-xs text-rose-200 leading-relaxed bg-rose-950/35 border border-rose-500/35 rounded-xl px-3.5 py-2.5">
          {msg(
            'Công pháp bị phế bỏ sẽ bị xóa vĩnh viễn và KHÔNG hoàn lại Đạo Điểm hay Linh Thạch.',
            'The abandoned technique will be permanently deleted with NO refund of Dao Points or Spirit Stones.',
            'Die aufgegebene Technik wird dauerhaft ohne Rückerstattung gelöscht.'
          )}
        </p>

        {/* Candidate List */}
        <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1">
          {candidates.map(raw => {
            const tech = normalizeTechnique(raw);
            const gMeta = GRADE_META[tech.grade || 'MORTAL'];
            const sMeta = SUB_RANK_META[tech.subRank || 'LOW'];
            const mMeta = MASTERY_META[tech.masteryStage || 'BEGINNER'];
            const active = selectedId === tech.id;
            return (
              <button
                key={tech.id}
                type="button"
                onClick={() => setSelectedId(tech.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  active
                    ? 'bg-rose-500/15 border-rose-400/70 text-slate-100'
                    : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-slate-600'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-serif font-bold truncate">{getTechTitle(tech)}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                    {lang === 'vi' ? gMeta.vi : lang === 'de' ? gMeta.de : gMeta.en}{' '}
                    {lang === 'vi' ? sMeta.vi : lang === 'de' ? sMeta.de : sMeta.en}
                    {' · '}
                    {msg('Tầng', 'Lv.', 'St.')} {tech.currentLayer}/{tech.maxLayer}
                    {' · '}
                    {lang === 'vi' ? mMeta.vi : lang === 'de' ? mMeta.de : mMeta.en}
                  </div>
                </div>
                <span className="text-[11px] font-medium shrink-0 text-rose-300">
                  {active ? msg('Đã chọn', 'Selected', 'Gewählt') : msg('Chọn', 'Select', 'Wählen')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
          >
            {msg('Hủy', 'Cancel', 'Abbrechen')}
          </button>
          <button
            type="button"
            disabled={!selectedTech}
            onClick={() => {
              if (selectedTech) onConfirm(selectedTech.id);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
              selectedTech
                ? 'bg-rose-600 hover:bg-rose-500 text-white cursor-pointer'
                : 'bg-slate-950 border border-slate-800 text-slate-600 cursor-not-allowed'
            }`}
          >
            {mode === 'REPLACE'
              ? msg('Xóa Vĩnh Viễn & Học Mới', 'Delete & Learn New', 'Löschen & Neu lernen')
              : msg('Xác Nhận Phế Bỏ', 'Confirm Delete', 'Löschen bestätigen')}
          </button>
        </div>
      </div>
    </div>
  );
};
