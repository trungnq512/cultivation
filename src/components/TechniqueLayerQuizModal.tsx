import React, { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, X, XCircle } from 'lucide-react';
import { AppLanguage } from '../types/cultivation';
import { TechniqueQuizQuestion } from '../features/techniques/techniqueQuizBank';
import { ELEMENT_REGISTRY, getLocalizedElementName } from '../features/stats/elements';
import { getArtKindLabel, getCoreLabel } from '../features/techniques/techniqueSystem';

interface TechniqueLayerQuizModalProps {
  question: TechniqueQuizQuestion;
  daoCost: number;
  penaltyDao: number;
  lang: AppLanguage;
  onResolve: (isCorrect: boolean) => void;
  onClose: () => void;
}

export const TechniqueLayerQuizModal: React.FC<TechniqueLayerQuizModalProps> = ({
  question,
  daoCost,
  penaltyDao,
  lang,
  onResolve,
  onClose
}) => {
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const elDef = ELEMENT_REGISTRY[question.element];
  const isCorrect = submitted && selectedIdx === question.correctIndex;

  const handleConfirm = () => {
    if (selectedIdx === null || submitted) return;
    setSubmitted(true);
    onResolve(selectedIdx === question.correctIndex);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-slate-900 border border-slate-700/90 shadow-2xl p-6 flex flex-col gap-5"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex flex-col gap-1 min-w-0">
            <h3 className="font-serif font-bold text-lg text-slate-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400 shrink-0" />
              <span className="truncate">
                {msg(
                  `Tham Ngộ Tầng ${question.targetLayer}: ${question.techName}`,
                  `Layer ${question.targetLayer} Trial: ${question.techName}`,
                  `Ebene ${question.targetLayer}: ${question.techName}`
                )}
              </span>
            </h3>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400 tabular-nums">
              <span className={elDef.textColorClass}>{getLocalizedElementName(question.element, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{getCoreLabel(question.coreType, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{getArtKindLabel(question.artKind, lang)}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-amber-300">
                {msg(`Phí: ${daoCost} Đạo`, `Cost: ${daoCost} Dao`, `Kosten: ${daoCost} Dao`)}
              </span>
            </div>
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

        {/* Question Prompt */}
        <p className="text-sm text-slate-100 leading-relaxed">{question.prompt}</p>

        {/* Options */}
        <div className="flex flex-col gap-2.5">
          {question.options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            const isRightOption = idx === question.correctIndex;
            let tone = 'bg-slate-950/75 border-slate-800 text-slate-200 hover:border-slate-600';
            if (submitted) {
              if (isRightOption) {
                tone = 'bg-emerald-950/45 border-emerald-500/60 text-emerald-100';
              } else if (isSelected && !isRightOption) {
                tone = 'bg-rose-950/45 border-rose-500/60 text-rose-100';
              } else {
                tone = 'bg-slate-950/40 border-slate-800/70 text-slate-500';
              }
            } else if (isSelected) {
              tone = 'bg-amber-500/15 border-amber-400/70 text-amber-100';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={submitted}
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm leading-snug transition-colors ${
                  submitted ? 'cursor-default' : 'cursor-pointer'
                } ${tone}`}
              >
                <span className="font-mono text-slate-400 mr-2">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {/* Result Explanation or Penalty Hint */}
        {submitted ? (
          <div
            className={`p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
              isCorrect
                ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-100'
                : 'bg-rose-950/35 border-rose-500/40 text-rose-100'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            )}
            <div className="flex flex-col gap-1">
              <span className="font-semibold">
                {isCorrect
                  ? msg(
                      `Đốn ngộ thành công! Đã tiến lên Tầng ${question.targetLayer} (tinh thông bắt đầu lại từ Nhập Môn).`,
                      `Enlightened! Advanced to Layer ${question.targetLayer} (mastery starts fresh at Beginner).`,
                      `Erleuchtet! Ebene ${question.targetLayer} erreicht (Meisterschaft beginnt neu).`
                    )
                  : msg(
                      `Lạc nhịp tâm pháp: mất ${penaltyDao} Đạo Điểm (25%) và cần chờ 10 giây trước khi thử lại.`,
                      `Misaligned insight: lost ${penaltyDao} Dao Points (25%) and 10s cooldown applies.`,
                      `Fehltritt: ${penaltyDao} Dao-Punkte (25%) verloren und 10s Abklingzeit.`
                    )}
              </span>
              <span className="text-slate-300">{question.explanation}</span>
            </div>
          </div>
        ) : (
          <p className="text-[11px] text-slate-400 tabular-nums">
            {msg(
              `Lưu ý: Trả lời sai sẽ mất ${penaltyDao} Đạo Điểm (25%) và chờ 10 giây trước khi thử lại.`,
              `Note: A wrong answer costs ${penaltyDao} Dao Points (25%) and triggers a 10s cooldown.`,
              `Hinweis: Eine falsche Antwort kostet ${penaltyDao} Dao-Punkte (25%) und 10s Pause.`
            )}
          </p>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-800">
          {submitted ? (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              {msg('Đóng', 'Done', 'Fertig')}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
              >
                {msg('Hủy', 'Cancel', 'Abbrechen')}
              </button>
              <button
                type="button"
                disabled={selectedIdx === null}
                onClick={handleConfirm}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  selectedIdx !== null
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer'
                    : 'bg-slate-950 border border-slate-800 text-slate-600 cursor-not-allowed'
                }`}
              >
                {msg('Xác Nhận Đáp Án', 'Submit Answer', 'Antwort bestätigen')}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
