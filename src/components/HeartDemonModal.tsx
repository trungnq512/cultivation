import React, { useMemo, useState } from 'react';
import { Ghost, Shield, Sparkles, Swords, X, Brain } from 'lucide-react';
import { AppLanguage, CultivatorState } from '../types/cultivation';
import { SOUL_REALMS } from '../utils/cultivationData';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { HEART_DEMON_RIDDLES } from '../features/sects/sectData';
import { sounds } from '../utils/audio';

interface HeartDemonModalProps {
  cultivator: CultivatorState;
  language: AppLanguage;
  onSuccess: () => void;
  onCancel: () => void;
}

export const HeartDemonModal: React.FC<HeartDemonModalProps> = ({
  cultivator,
  language,
  onSuccess,
  onCancel
}) => {
  const stats = useMemo(() => calculateCultivatorStats(cultivator), [cultivator]);
  const soulCore = cultivator.cores?.cores?.HON_TU;
  const currentMajor = Math.max(0, soulCore?.majorIndex ?? 0);
  const nextRealm = SOUL_REALMS[Math.min(SOUL_REALMS.length - 1, currentMajor + 1)];
  const divineSense = cultivator.soulState?.divineSense || stats.divineSense || 40;
  const activeSpirit = cultivator.soulState?.capturedSpirits?.find(
    s => s.id === cultivator.soulState?.activeSummonId
  );

  const shadowMaxHp = Math.round(140 + currentMajor * 180 + stats.maxVitality * 0.25);
  const playerMaxHp = Math.max(120, Math.round(stats.maxVitality * 0.55 + divineSense * 3));

  const [phase, setPhase] = useState<'CLONE_COMBAT' | 'RIDDLE' | 'SUCCESS' | 'FAILED'>('CLONE_COMBAT');
  const [shadowHp, setShadowHp] = useState(shadowMaxHp);
  const [playerHp, setPlayerHp] = useState(playerMaxHp);
  const [guardUp, setGuardUp] = useState(false);
  const [logLine, setLogLine] = useState<string>('');
  const [riddleIdx] = useState(() => Math.floor(Math.random() * HEART_DEMON_RIDDLES.length));

  const riddle = HEART_DEMON_RIDDLES[riddleIdx] || HEART_DEMON_RIDDLES[0];
  const t = (vi: string, en: string, de: string) =>
    language === 'en' ? en : language === 'de' ? de : vi;

  const nextRealmName =
    language === 'en'
      ? nextRealm.name
      : language === 'de'
      ? nextRealm.germanName
      : nextRealm.vietnameseName;

  const handleSoulStrike = (useBanner: boolean) => {
    if (phase !== 'CLONE_COMBAT') return;
    sounds.playSwordSlash();
    const spiritBoost = useBanner && activeSpirit ? activeSpirit.atkBonus * 1.4 : 0;
    const dmgToClone = Math.round(
      divineSense * 1.2 + stats.dharmaAtk * 0.45 + spiritBoost + (15 + Math.random() * 20)
    );
    const nextShadow = Math.max(0, shadowHp - dmgToClone);
    setShadowHp(nextShadow);

    if (nextShadow <= 0) {
      sounds.playMeditationGong();
      setLogLine(
        t(
          'Ảnh Ma đã tan biến! Tâm Ma hiện thân hỏi Đạo Tâm của ngươi.',
          'Shadow Clone shattered! The Heart Demon poses a Dao Heart trial.',
          'Schattenklon besiegt! Der Herzdämon prüft nun dein Dao-Herz.'
        )
      );
      setPhase('RIDDLE');
      return;
    }

    const rawCloneAtk = Math.round((24 + currentMajor * 22) * (guardUp ? 0.35 : 1));
    setGuardUp(false);
    const nextPlayer = Math.max(0, playerHp - rawCloneAtk);
    setPlayerHp(nextPlayer);
    setLogLine(
      t(
        `Thần thức công kích gây ${dmgToClone} ST · Tâm Ma phản kích -${rawCloneAtk} Tinh Thần.`,
        `Soul Strike dealt ${dmgToClone} DMG · Shadow Clone countered for -${rawCloneAtk} Spirit.`,
        `Seelenangriff verursachte ${dmgToClone} Schaden · Konter -${rawCloneAtk} Geist.`
      )
    );

    if (nextPlayer <= 0) {
      sounds.playError();
      setPhase('FAILED');
    }
  };

  const handleSoulGuard = () => {
    if (phase !== 'CLONE_COMBAT') return;
    sounds.playMeditationGong();
    setGuardUp(true);
    const heal = Math.round(playerMaxHp * 0.14);
    setPlayerHp(prev => Math.min(playerMaxHp, prev + heal));
    setLogLine(
      t(
        `Ngưng tụ Thức Hải Hộ Thuẫn (+${heal} Tinh Thần, giảm 65% ST lượt tới).`,
        `Manifested Mind Barrier (+${heal} Spirit, -65% next hit).`,
        `Geistesschild erschaffen (+${heal} Geist, -65% nächster Treffer).`
      )
    );
  };

  const handleAnswerRiddle = (correct: boolean) => {
    if (phase !== 'RIDDLE') return;
    if (correct) {
      sounds.playSuccess();
      setPhase('SUCCESS');
    } else {
      sounds.playError();
      setPhase('FAILED');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 animate-modal-backdrop">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-purple-500/50 shadow-2xl p-6 flex flex-col gap-4 animate-modal-pop">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
              <Ghost className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-purple-200">
                {t('Tâm Ma Kiếp — Thức Hải Thí Luyện', 'Heart Demon Tribulation', 'Herzdämon-Tribulation')}
              </h3>
              <p className="text-xs text-slate-400">
                {t('Hồn Tu Đột Phá', 'Soul Core Breakthrough', 'Seelenkern-Durchbruch')} → {nextRealmName}
              </p>
            </div>
          </div>
          {phase !== 'SUCCESS' && (
            <button
              type="button"
              onClick={onCancel}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Combat or Riddle Arena */}
        {phase === 'CLONE_COMBAT' && (
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-rose-300 font-semibold">
                {t('Tâm Ma Huyễn Ảnh', 'Shadow Clone Mirage', 'Schattenklon')}
              </span>
              <span className="font-mono text-rose-200 tabular-nums">
                {shadowHp} / {shadowMaxHp}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-purple-500 transition-all"
                style={{ width: `${Math.round((shadowHp / shadowMaxHp) * 100)}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs pt-2">
              <span className="text-cyan-300 font-semibold">
                {t('Thức Hải Bản Thể', 'Astral Spirit Guard', 'Geisterkraft')} ({t('Thần Thức', 'Sense', 'Sinn')}: {divineSense})
              </span>
              <span className="font-mono text-cyan-200 tabular-nums">
                {playerHp} / {playerMaxHp}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all"
                style={{ width: `${Math.round((playerHp / playerMaxHp) * 100)}%` }}
              />
            </div>

            {logLine && <p className="text-[11px] text-slate-300 pt-1">{logLine}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleSoulStrike(false)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold cursor-pointer"
              >
                <Swords className="w-3.5 h-3.5" />
                <span>{t('Thần Thức Trảm', 'Soul Strike', 'Seelenschlag')}</span>
              </button>
              <button
                type="button"
                disabled={!activeSpirit}
                onClick={() => handleSoulStrike(true)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold ${
                  activeSpirit
                    ? 'bg-amber-600 hover:bg-amber-500 text-slate-950 cursor-pointer'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Ghost className="w-3.5 h-3.5" />
                <span>{activeSpirit ? activeSpirit.vietnameseName : t('Chưa Hộ Hồn', 'No Banner Spirit', 'Kein Geist')}</span>
              </button>
              <button
                type="button"
                onClick={handleSoulGuard}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-200 text-xs font-semibold cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>{t('Tịnh Tâm Hộ Hải', 'Mind Guard', 'Geistesschild')}</span>
              </button>
            </div>
          </div>
        )}

        {phase === 'RIDDLE' && (
          <div className="p-4 rounded-xl bg-slate-950/80 border border-purple-500/40 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-300">
              <Brain className="w-4 h-4" />
              <span>{t('Vấn Đạo Tâm Ma', 'Dao Heart Riddle', 'Dao-Herz-Rätsel')}</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              {language === 'en' ? riddle.promptEn : language === 'de' ? riddle.promptDe : riddle.promptVi}
            </p>
            <div className="flex flex-col gap-2 pt-1">
              {riddle.choices.map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAnswerRiddle(c.correct)}
                  className="text-left px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-purple-950/60 border border-slate-700 hover:border-purple-400 text-xs text-slate-200 cursor-pointer transition-colors"
                >
                  {language === 'en' ? c.labelEn : language === 'de' ? c.labelDe : c.labelVi}
                </button>
              ))}
            </div>
          </div>
        )}

        {phase === 'SUCCESS' && (
          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 flex flex-col gap-3">
            <p className="text-xs text-emerald-200">
              {t(
                `Đạo Tâm kiên định, Tâm Ma tan rã! Hồn Tu chính thức bước vào [${nextRealmName}] (+25 Thần Thức).`,
                `Dao Heart unshaken, the Heart Demon dissolves! Soul Core ascends to [${nextRealmName}] (+25 Divine Sense).`,
                `Dao-Herz standhaft! Seelenkern erreicht [${nextRealmName}] (+25 Geistessinn).`
              )}
            </p>
            <button
              type="button"
              onClick={onSuccess}
              className="w-full flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t(`Đột Phá ${nextRealmName}`, `Ascend to ${nextRealmName}`, `Aufsteigen zu ${nextRealmName}`)}</span>
            </button>
          </div>
        )}

        {phase === 'FAILED' && (
          <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/40 flex flex-col gap-3">
            <p className="text-xs text-rose-200">
              {t(
                'Thức Hải dao động trước Tâm Ma! Hãy hấp thụ thêm Hồn Châu hoặc triệu hồi Hồn Phiên trước khi thử lại.',
                'Your Soul Sea wavered! Absorb more Soul Orbs or summon a Banner spirit before retrying.',
                'Dein Seelenmeer wankte! Absorbiere mehr Seelenperlen vor dem nächsten Versuch.'
              )}
            </p>
            <button
              type="button"
              onClick={onCancel}
              className="w-full px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold cursor-pointer"
            >
              {t('Rút Lui Tĩnh Dưỡng', 'Retreat & Recover', 'Zurückziehen')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
