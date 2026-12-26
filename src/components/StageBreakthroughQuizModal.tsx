import React, { useMemo, useState } from 'react';
import { AlertTriangle, BookOpen, CheckCircle2, ShieldAlert, XCircle } from 'lucide-react';
import { AppLanguage } from '../types/cultivation';
import { CoreType } from '../features/cores/types';
import { drawStageQuiz, StageQuizQuestion } from '../features/quiz/stageQuizBank';

interface StageBreakthroughQuizModalProps {
  coreType: CoreType;
  coreLabel: string;
  currentMajorIndex: number;
  currentSubLevel: number;
  targetStageLabel: string;
  language: AppLanguage;
  onSuccess: (coreType: CoreType) => void;
  onFail: (coreType: CoreType) => void;
  onCancel: () => void;
}

export const StageBreakthroughQuizModal: React.FC<StageBreakthroughQuizModalProps> = ({
  coreType,
  coreLabel,
  currentMajorIndex,
  currentSubLevel,
  targetStageLabel,
  language,
  onSuccess,
  onFail,
  onCancel
}) => {
  const t = (vi: string, en: string, de: string) =>
    language === 'en' ? en : language === 'de' ? de : vi;

  // Draw 1 to 10 randomized ranked questions for this core on mount.
  const questions = useMemo<StageQuizQuestion[]>(
    () => drawStageQuiz(coreType, currentMajorIndex, language),
    [coreType, currentMajorIndex, language]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<'ANSWERING' | 'PASSED' | 'FAILED'>('ANSWERING');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [missedQuestion, setMissedQuestion] = useState<StageQuizQuestion | null>(null);

  const activeQuestion = questions[Math.min(currentIndex, Math.max(0, questions.length - 1))];

  const handleSelectOption = (optionIndex: number) => {
    if (phase !== 'ANSWERING' || selectedOption !== null || !activeQuestion) return;
    setSelectedOption(optionIndex);

    const isRight = optionIndex === activeQuestion.correctIndex;
    if (!isRight) {
      setMissedQuestion(activeQuestion);
      setTimeout(() => {
        setPhase('FAILED');
      }, 450);
      return;
    }

    setTimeout(() => {
      if (currentIndex + 1 >= questions.length) {
        setPhase('PASSED');
      } else {
        setCurrentIndex(prev => prev + 1);
        setSelectedOption(null);
      }
    }, 350);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-2xl bg-slate-900 border border-amber-500/45 shadow-2xl p-6 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-300 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-amber-200">
                {t('Thử Thách Đột Phá Tiểu Cảnh Giới', 'Stage Breakthrough Trial', 'Stufendurchbruch-Prüfung')}
              </h3>
              <p className="text-xs text-slate-400 font-mono tabular-nums mt-0.5">
                {coreLabel} · {t('Tầng', 'Lv.', 'St.')} {currentSubLevel} → {currentSubLevel + 1} ({targetStageLabel}) · {questions.length} {t('câu hỏi', 'questions', 'Fragen')}
              </p>
            </div>
          </div>

          {phase === 'ANSWERING' && currentIndex === 0 && selectedOption === null && (
            <button
              type="button"
              onClick={onCancel}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs cursor-pointer"
            >
              {t('Tạm hoãn', 'Later', 'Später')}
            </button>
          )}
        </div>

        {/* Strict Rule Notice */}
        {phase === 'ANSWERING' && (
          <div className="flex items-center gap-2 text-[11px] text-amber-200/90 border-y border-slate-800 py-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {t(
                'Trả lời sai dù chỉ 1 câu sẽ thất bại ngay và tụt 1 tiểu cảnh giới.',
                'One wrong answer immediately fails the trial and drops this core by 1 minor stage.',
                'Eine falsche Antwort lässt die Prüfung scheitern und senkt diesen Kern um 1 Stufe.'
              )}
            </span>
          </div>
        )}

        {/* Question Body */}
        {phase === 'ANSWERING' && activeQuestion && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-400">
              <span>
                {t('Câu', 'Question', 'Frage')} {currentIndex + 1} / {questions.length}
              </span>
              <span>
                {t('Bậc', 'Tier', 'Stufe')} {activeQuestion.minRealm + 1}
              </span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-950/85 border border-slate-800 text-sm text-slate-100 leading-relaxed font-medium">
              {activeQuestion.question}
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {activeQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === activeQuestion.correctIndex;
                let styleClass =
                  'bg-slate-950/75 border-slate-700/80 hover:border-amber-400/70 hover:bg-slate-800/80 text-slate-200 cursor-pointer';
                if (selectedOption !== null) {
                  if (isSelected && isCorrect) {
                    styleClass = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                  } else if (isSelected && !isCorrect) {
                    styleClass = 'bg-rose-500/20 border-rose-400 text-rose-100';
                  } else if (isCorrect) {
                    styleClass = 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200';
                  } else {
                    styleClass = 'bg-slate-950/50 border-slate-800 text-slate-500';
                  }
                }
                const letter = ['A', 'B', 'C', 'D'][idx];

                return (
                  <button
                    key={`${activeQuestion.id}_${idx}`}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-start gap-3 text-xs sm:text-sm ${styleClass}`}
                  >
                    <span className="font-mono font-bold text-amber-300 shrink-0 mt-0.5">{letter}.</span>
                    <span className="leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Passed State */}
        {phase === 'PASSED' && (
          <div className="flex flex-col items-center text-center gap-4 py-3">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-400/50 flex items-center justify-center text-emerald-300">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-emerald-200">
                {t('Đạo Tâm Thông Suốt!', 'Breakthrough Trial Passed!', 'Prüfung bestanden!')}
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                {t(
                  `Bạn đã trả lời đúng toàn bộ ${questions.length} câu hỏi và tiến lên ${targetStageLabel}.`,
                  `All ${questions.length} questions answered correctly. Ready to advance to ${targetStageLabel}.`,
                  `Alle ${questions.length} Fragen korrekt beantwortet. Aufstieg zu ${targetStageLabel}.`
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSuccess(coreType)}
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              {t('Hoàn Thành Đột Phá', 'Complete Stage Breakthrough', 'Durchbruch abschließen')}
            </button>
          </div>
        )}

        {/* Failed State */}
        {phase === 'FAILED' && (
          <div className="flex flex-col items-center text-center gap-4 py-2">
            <div className="w-14 h-14 rounded-full bg-rose-500/15 border border-rose-500/50 flex items-center justify-center text-rose-300">
              <XCircle className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-rose-200">
                {t('Tẩu Hỏa — Tụt 1 Tiểu Cảnh Giới!', 'Trial Failed — Dropped 1 Stage!', 'Gescheitert — 1 Stufe verloren!')}
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                {t(
                  `Một đáp án sai đã phá vỡ thế cân bằng tu luyện. ${coreLabel} bị tụt 1 tiểu cảnh giới.`,
                  `A single wrong answer shattered your focus. ${coreLabel} drops by 1 minor stage.`,
                  `Eine falsche Antwort brach deine Konzentration. ${coreLabel} fällt um 1 Stufe.`
                )}
              </p>
            </div>

            {missedQuestion && (
              <div className="w-full text-left p-3.5 rounded-xl bg-slate-950/90 border border-rose-500/30 text-xs flex flex-col gap-1.5">
                <div className="text-slate-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                  <span>{t('Đáp án chuẩn xác:', 'Correct insight:', 'Richtige Antwort:')}</span>
                </div>
                <div className="text-slate-200 font-medium">{missedQuestion.question}</div>
                <div className="text-emerald-300 font-semibold">
                  {missedQuestion.options[missedQuestion.correctIndex]}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => onFail(coreType)}
              className="w-full py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              {t('Chấp Nhận Tổn Thất & Tiếp Tục', 'Accept Penalty & Continue', 'Strafe akzeptieren & fortfahren')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
