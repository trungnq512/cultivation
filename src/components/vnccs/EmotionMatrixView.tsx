import React, { useState } from 'react';
import { Character, VnccsEmotion, AppLanguage } from '../../types/character';
import { getT } from '../../utils/i18n';
import { 
  Smile, 
  Download, 
  Sparkles, 
  Layers, 
  Grid,
  Check
} from 'lucide-react';

interface EmotionMatrixViewProps {
  character: Character;
  language: AppLanguage;
}

const ALL_12_EMOTIONS: { id: VnccsEmotion; label: string; hanzi: string; desc: string }[] = [
  { id: 'NEUTRAL', label: 'Neutral (Bình Thản)', hanzi: '平', desc: 'Serene, calm, unruffled dao heart' },
  { id: 'SMILING', label: 'Smiling (Mỉm Cười)', hanzi: '笑', desc: 'Gentle, refined immortal smile' },
  { id: 'JOYFUL', label: 'Joyful (Hoan Hỷ)', hanzi: '喜', desc: 'Beaming, victorious enlightenment' },
  { id: 'RESOLUTE', label: 'Resolute (Kiên Định)', hanzi: '毅', desc: 'Sharp sword gaze facing tribulation' },
  { id: 'ANGRY', label: 'Angry (Thịnh Nộ)', hanzi: '怒', desc: 'Furled brows, lightning qi outburst' },
  { id: 'SORROW', label: 'Sorrow (Ưu Thương)', hanzi: '伤', desc: 'Melancholic, sorrow for fallen companions' },
  { id: 'SHOCKED', label: 'Shocked (Kinh Ngạc)', hanzi: '惊', desc: 'Widened eyes, witnessing ancient relic' },
  { id: 'SHY', label: 'Shy (Thẹn Thùng)', hanzi: '羞', desc: 'Soft blush, lowered gentle eyelids' },
  { id: 'SMUG', label: 'Smug (Ngạo Nghễ)', hanzi: '傲', desc: 'Confident smirk, looking down on rivals' },
  { id: 'WARY', label: 'Wary (Cảnh Giác)', hanzi: '戒', desc: 'Narrowed vigilant pupils, guarding perimeter' },
  { id: 'ENLIGHTENED', label: 'Enlightened (Ngộ Đạo)', hanzi: '悟', desc: 'Ethereal insight, spiritual third eye radiance' },
  { id: 'BATTLE', label: 'Battle Intent (Chiến Ý)', hanzi: '战', desc: 'Fierce aura, ready to unleash lethal strike' }
];

export const EmotionMatrixView: React.FC<EmotionMatrixViewProps> = ({
  character,
  language
}) => {
  const t = getT(language);
  const [selectedEmotion, setSelectedEmotion] = useState<VnccsEmotion>('NEUTRAL');

  const skinTone = character.appearance.skinTone || '#fde68a';
  const hairColor = character.appearance.hair.color || '#1e293b';
  const eyeColor = character.appearance.face.eyeColor || '#0284c7';

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-pink-950/40 via-slate-900 to-purple-950/40 border border-pink-500/30 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-pink-500/20 text-pink-300 border border-pink-500/40">
            <Smile className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-slate-100">
              VNCCS 12-State Emotion Matrix
            </h2>
            <p className="text-xs text-slate-400">
              Comprehensive micro-expression matrix maintaining locked Character DNA across all emotional variants.
            </p>
          </div>
        </div>
      </div>

      {/* 4x3 Grid of 12 Emotions */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {ALL_12_EMOTIONS.map(e => {
          const isSelected = selectedEmotion === e.id;
          return (
            <div
              key={e.id}
              onClick={() => setSelectedEmotion(e.id)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-2.5 ${
                isSelected
                  ? 'bg-pink-950/30 border-pink-500/60 shadow-lg shadow-pink-950/40'
                  : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Emotion Icon & Hanzi Tag */}
              <div className="flex items-center justify-between">
                <span className="font-serif font-bold text-xs text-slate-200">{e.id}</span>
                <span className="w-6 h-6 rounded-lg bg-pink-500/20 text-pink-300 font-serif font-bold text-xs flex items-center justify-center border border-pink-500/30">
                  {e.hanzi}
                </span>
              </div>

              {/* Mini SVG Face Preview */}
              <div className="w-full aspect-square bg-slate-900/90 rounded-xl border border-slate-800 flex items-center justify-center p-2 relative overflow-hidden">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                  {/* Face */}
                  <path d="M 30 40 Q 50 20 70 40 Q 72 70 50 85 Q 28 70 30 40 Z" fill={skinTone} stroke="#334155" strokeWidth="1" />
                  
                  {/* Eyes */}
                  <g fill={eyeColor} stroke={eyeColor}>
                    {e.id === 'SHOCKED' ? (
                      <>
                        <circle cx="40" cy="48" r="4" fill="#ffffff" stroke="#334155" />
                        <circle cx="40" cy="48" r="2" />
                        <circle cx="60" cy="48" r="4" fill="#ffffff" stroke="#334155" />
                        <circle cx="60" cy="48" r="2" />
                      </>
                    ) : (
                      <>
                        <circle cx="40" cy="48" r="2.5" />
                        <circle cx="41" cy="47" r="0.8" fill="#ffffff" />
                        <circle cx="60" cy="48" r="2.5" />
                        <circle cx="61" cy="47" r="0.8" fill="#ffffff" />
                      </>
                    )}
                  </g>

                  {/* Eyebrows */}
                  {e.id === 'ANGRY' || e.id === 'BATTLE' ? (
                    <>
                      <line x1="34" y1="42" x2="46" y2="45" stroke={hairColor} strokeWidth="1.5" />
                      <line x1="66" y1="42" x2="54" y2="45" stroke={hairColor} strokeWidth="1.5" />
                    </>
                  ) : e.id === 'SORROW' ? (
                    <>
                      <line x1="34" y1="44" x2="46" y2="41" stroke={hairColor} strokeWidth="1.5" />
                      <line x1="66" y1="44" x2="54" y2="41" stroke={hairColor} strokeWidth="1.5" />
                    </>
                  ) : (
                    <>
                      <line x1="34" y1="42" x2="46" y2="42" stroke={hairColor} strokeWidth="1.5" />
                      <line x1="66" y1="42" x2="54" y2="42" stroke={hairColor} strokeWidth="1.5" />
                    </>
                  )}

                  {/* Mouth */}
                  {e.id === 'SMILING' || e.id === 'JOYFUL' ? (
                    <path d="M 45 68 Q 50 74 55 68" fill="none" stroke="#be123c" strokeWidth="1.5" />
                  ) : e.id === 'ANGRY' ? (
                    <path d="M 45 72 Q 50 67 55 72" fill="none" stroke="#be123c" strokeWidth="1.5" />
                  ) : (
                    <line x1="46" y1="70" x2="54" y2="70" stroke="#be123c" strokeWidth="1.5" />
                  )}

                  {/* Hair cap */}
                  <path d="M 26 42 Q 50 15 74 42 Q 68 25 50 20 Q 32 25 26 42 Z" fill={hairColor} />
                </svg>

                {/* Blush on shy */}
                {e.id === 'SHY' && (
                  <div className="absolute inset-0 bg-rose-500/15 pointer-events-none rounded-xl" />
                )}
              </div>

              <p className="text-[10.5px] text-slate-400 line-clamp-2 leading-tight">
                {e.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
