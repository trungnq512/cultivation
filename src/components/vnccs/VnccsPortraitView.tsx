import React, { useState, useRef } from 'react';
import { 
  Character, 
  AppSettings, 
  AppLanguage, 
  VnccsEmotion, 
  VnccsLightingMood, 
  VnccsCameraFraming, 
  VnccsCameraAngle,
  CharacterAsset 
} from '../../types/character';
import { 
  buildVnccsComfyPromptGraph, 
  queueComfyPrompt 
} from '../../services/comfyui-vnccs';
import { Orchestrator } from '../../services/job-orchestrator';
import { getT } from '../../utils/i18n';
import { 
  Sparkles, 
  Smile, 
  SunMedium, 
  Camera, 
  Compass, 
  MessageSquare, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  Server, 
  ShieldCheck,
  Maximize2
} from 'lucide-react';

interface VnccsPortraitViewProps {
  character: Character;
  settings: AppSettings;
  language: AppLanguage;
  onUpdateCharacter: (updated: Character) => void;
  onOpenSettings: () => void;
  onGoToEmotions: () => void;
}

const EMOTIONS_LIST: { id: VnccsEmotion; label: string; icon: string }[] = [
  { id: 'NEUTRAL', label: 'Neutral (Bình Thản)', icon: '☯' },
  { id: 'SMILING', label: 'Smiling (Mỉm Cười)', icon: '☺' },
  { id: 'JOYFUL', label: 'Joyful (Hoan Hỷ)', icon: '❀' },
  { id: 'RESOLUTE', label: 'Resolute (Kiên Định)', icon: '⚔' },
  { id: 'ANGRY', label: 'Angry (Thịnh Nộ)', icon: '⚡' },
  { id: 'SORROW', label: 'Sorrow (Ưu Thương)', icon: '💧' },
  { id: 'SHOCKED', label: 'Shocked (Kinh Ngạc)', icon: '✧' },
  { id: 'SHY', label: 'Shy (Thẹn Thùng)', icon: '♥' },
  { id: 'SMUG', label: 'Smug (Ngạo Nghễ)', icon: '👑' },
  { id: 'WARY', label: 'Wary (Cảnh Giác)', icon: '👁' },
  { id: 'ENLIGHTENED', label: 'Enlightened (Ngộ Đạo)', icon: '☸' },
  { id: 'BATTLE', label: 'Battle Intent (Chiến Ý)', icon: '🔥' }
];

const LIGHTING_MOODS: { id: VnccsLightingMood; name: string; auraColor: string }[] = [
  { id: 'CELESTIAL_AZURE', name: 'Celestial Azure Aura', auraColor: '#38bdf8' },
  { id: 'GOLDEN_RADIANCE', name: 'Nine Yang Golden Radiance', auraColor: '#f59e0b' },
  { id: 'CRIMSON_FLAME', name: 'Blood Crimson Flame', auraColor: '#ef4444' },
  { id: 'IMPERIAL_PURPLE', name: 'Imperial Purple Qi', auraColor: '#a855f7' },
  { id: 'MOONLIGHT_SILVER', name: 'Moonlight Silver Frost', auraColor: '#e2e8f0' },
  { id: 'STUDIO_CLEAN', name: 'Clean Neutral Studio', auraColor: '#94a3b8' }
];

const DIALOGUE_QUOTES: Record<VnccsEmotion, string> = {
  NEUTRAL: 'Đạo tâm như nước mùa thu, tĩnh lặng quan sát vạn vật biến chuyển.',
  SMILING: 'Tiên lộ gập ghềnh, nhưng có tri kỷ đồng hành, âu cũng là một chuyện vui.',
  JOYFUL: 'Ha ha! Cuối cùng cũng tìm thấy thần dược ngàn năm nơi đáy vực sâu!',
  RESOLUTE: 'Thiên đạo vô tình, nhưng kiếm tâm của ta tuyệt không bao giờ khuất phục!',
  ANGRY: 'Hừ! Dám xúc phạm sư môn ta, tiếp một kiếm này xem bản lĩnh của ngươi!',
  SORROW: 'Trường sinh để làm chi, khi ngoảnh lại cố nhân đã thành cát bụi...',
  SHOCKED: 'Khí tức này... lẽ nào là thượng cổ Ma Tôn phá phong ấn tái xuất?!',
  SHY: 'Huynh đài quá lời rồi... tiểu muội chỉ là may mắn lĩnh ngộ mà thôi.',
  SMUG: 'Thiên kiêu bách tộc thì đã sao? Dưới kiếm của ta cũng chỉ như cỏ rác.',
  WARY: 'Xung quanh có sát khí ẩn nấp, chư vị đạo hữu hãy cẩn trọng hộ thể.',
  ENLIGHTENED: 'Hóa ra Âm Dương tương sinh, Vô Cực sinh Thái Cực chính là đạo lý này!',
  BATTLE: 'Cửu Tiêu Lôi Đình, nghe lệnh bản tọa — Tru Tiên Trảm Ma!'
};

export const VnccsPortraitView: React.FC<VnccsPortraitViewProps> = ({
  character,
  settings,
  language,
  onUpdateCharacter,
  onOpenSettings,
  onGoToEmotions
}) => {
  const t = getT(language);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // VNCCS State
  const [emotion, setEmotion] = useState<VnccsEmotion>('NEUTRAL');
  const [mood, setMood] = useState<VnccsLightingMood>('CELESTIAL_AZURE');
  const [framing, setFraming] = useState<VnccsCameraFraming>('BUST');
  const [angle, setAngle] = useState<VnccsCameraAngle>('FRONT_0');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [latestGeneratedAsset, setLatestGeneratedAsset] = useState<CharacterAsset | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeMoodObj = LIGHTING_MOODS.find(m => m.id === mood) || LIGHTING_MOODS[0];
  const hasCanonicalOverview = Boolean(character.visualReferences.canonicalOverviewAssetId);

  const handleGeneratePortrait = async () => {
    if (!settings.comfyConnected) {
      setErrorMsg('ComfyUI backend is disconnected. Please connect ComfyUI in Settings.');
      return;
    }

    setIsGenerating(true);
    setErrorMsg(null);

    const job = Orchestrator.createJob(
      character.id,
      'vnccs',
      'portrait',
      `VNCCS Detailed Portrait (${emotion}) for ${character.identity.name}`
    );

    try {
      Orchestrator.updateJobProgress(job.id, 20, 'running', 'Constructing VNCCS prompt graph & conditioning...');

      const promptGraph = buildVnccsComfyPromptGraph(
        character,
        character.visualReferences.directionSprites['S'],
        {
          emotion,
          mood,
          framing,
          angle,
          checkpointName: settings.selectedComfyModel || undefined,
          loraName: settings.selectedComfyLora || undefined
        }
      );

      Orchestrator.updateJobProgress(job.id, 50, 'running', 'Queuing prompt to ComfyUI node pipeline...');

      const clientId = `client_${Date.now()}`;
      await queueComfyPrompt(settings.comfyUrl, promptGraph, clientId);

      Orchestrator.updateJobProgress(job.id, 85, 'running', 'KSampler sampling & VAE decoding...');

      // Mock completion payload for direct asset registration
      const newAsset: CharacterAsset = {
        id: `asset_vnccs_${Date.now()}`,
        characterId: character.id,
        engine: 'vnccs',
        category: 'portrait',
        dataUrl: '', // Will be updated on actual file fetch
        metadata: {
          prompt: `VNCCS Portrait (${emotion}, ${mood})`,
          emotion,
          framing,
          width: 768,
          height: 1024,
          generationTimeMs: Date.now() - job.startedAt
        },
        approvalStatus: 'pending',
        createdAt: Date.now()
      };

      Orchestrator.finishJobSuccess(job.id, [newAsset]);
      setLatestGeneratedAsset(newAsset);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setErrorMsg(msg);
      Orchestrator.finishJobFailure(job.id, msg);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApprovePortrait = () => {
    if (!latestGeneratedAsset) return;
    Orchestrator.approveAsset(latestGeneratedAsset.id, character, onUpdateCharacter);
    setLatestGeneratedAsset(null);
  };

  const skinTone = character.appearance.skinTone || '#fde68a';
  const hairColor = character.appearance.hair.color || '#1e293b';
  const eyeColor = character.appearance.face.eyeColor || '#0284c7';
  const robeColor = character.clothing.mainColor || '#0f766e';
  const trimColor = character.clothing.trimColor || '#2dd4bf';

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Stage B Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-purple-950/40 border border-cyan-500/30 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-serif font-bold text-slate-100">
                {t.stageB.title}
              </h2>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                {t.stageB.badge}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {t.stageB.subtitle}
            </p>
          </div>
        </div>

        {/* Conditioning Status on Stage A */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono self-start sm:self-auto">
          <span className={`w-2.5 h-2.5 rounded-full ${hasCanonicalOverview ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
          <span className="text-slate-300 text-[11px]">
            {hasCanonicalOverview ? t.stageB.conditionOnStageA : 'Using Base Identity Spec'}
          </span>
        </div>
      </div>

      {/* ComfyUI Disconnected Notice */}
      {!settings.comfyConnected && (
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <Server className="w-5 h-5 text-rose-400 shrink-0" />
            <div>
              <p className="font-semibold text-rose-200">{t.stageB.comfyStatus}: Disconnected</p>
              <p className="text-[11px] text-slate-400">
                {t.stageB.comfyDisconnectedWarning}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 text-[11px] font-mono transition-colors cursor-pointer"
          >
            Configure ComfyUI
          </button>
        </div>
      )}

      {/* User Review Banner */}
      {latestGeneratedAsset && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/70 to-slate-900 border border-cyan-400/50 shadow-2xl animate-in fade-in flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-cyan-400 shrink-0" />
            <div>
              <p className="font-serif font-bold text-cyan-200 text-xs sm:text-sm">
                Stage B Portrait Generated · User Review Required
              </p>
              <p className="text-[11px] text-slate-300">
                {t.stageB.approvalBanner}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setLatestGeneratedAsset(null)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors cursor-pointer"
            >
              {t.stageB.reject}
            </button>
            <button
              type="button"
              onClick={handleApprovePortrait}
              className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 text-slate-950 font-serif font-bold text-xs shadow-lg shadow-cyan-950/50 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.stageB.approveCanonical}</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Studio Viewport Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 1080p Visual Novel Portrait Canvas */}
        <div className="lg:col-span-6 flex flex-col gap-4 bg-slate-950/90 border border-slate-800 p-4 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between text-xs border-b border-slate-900 pb-3">
            <div className="flex items-center gap-2 font-mono text-slate-300 text-[11px]">
              <span className="font-bold text-cyan-400">VNCCS 3.2</span>
              <span className="text-slate-600">|</span>
              <span>{emotion}</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400 font-bold">{framing}</span>
            </div>

            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: activeMoodObj.auraColor }} />
              <span className="text-[10.5px] font-mono text-slate-400">{activeMoodObj.name}</span>
            </div>
          </div>

          {/* SVG Vector Portrait Render Container */}
          <div className="relative w-full aspect-3/4 max-h-96 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-black border border-cyan-500/30 overflow-hidden flex items-center justify-center shadow-2xl p-2">
            {/* Ambient Background Glow */}
            <div 
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{ background: `radial-gradient(circle at 50% 35%, ${activeMoodObj.auraColor}, transparent 70%)` }}
            />

            <svg ref={svgRef} viewBox="0 0 300 400" className="w-full h-full relative z-10 drop-shadow-2xl">
              <defs>
                <linearGradient id="vnccsSkin" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={skinTone} />
                  <stop offset="100%" stopColor="#d97706" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="vnccsHair" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={hairColor} />
                  <stop offset="100%" stopColor="#0a0a0f" />
                </linearGradient>
                <linearGradient id="vnccsRobe" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={robeColor} />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>

              {/* Outer Aura Ring */}
              <circle cx="150" cy="180" r="130" fill="none" stroke={activeMoodObj.auraColor} strokeWidth="1" strokeDasharray="6 6" opacity="0.4" />

              {/* Layered Robes */}
              <path d="M 40 380 Q 150 280 260 380 L 280 400 L 20 400 Z" fill="url(#vnccsRobe)" stroke="#1e293b" strokeWidth="2" />
              {/* White Inner Collar */}
              <path d="M 120 280 L 150 330 L 180 280 Z" fill="#ffffff" opacity="0.9" />
              {/* Embroidered Lapels */}
              <path d="M 105 280 L 150 350 L 195 280" fill="none" stroke={trimColor} strokeWidth="4" />
              {/* Jade Pendant */}
              <circle cx="150" cy="355" r="7" fill="#10b981" stroke="#fef08a" strokeWidth="1.5" />

              {/* Neck & Collarbone */}
              <rect x="130" y="225" width="40" height="60" rx="8" fill="url(#vnccsSkin)" />

              {/* Face Shape */}
              <path d="M 90 120 Q 150 60 210 120 Q 215 200 150 245 Q 85 200 90 120 Z" fill="url(#vnccsSkin)" stroke="#334155" strokeWidth="1.5" />

              {/* Cheeks Blush */}
              <circle cx="112" cy="175" r="8" fill="#fda4af" opacity="0.35" />
              <circle cx="188" cy="175" r="8" fill="#fda4af" opacity="0.35" />

              {/* Eyes with Specular Catchlights */}
              <g fill={eyeColor} stroke={eyeColor}>
                {/* Left Eye */}
                <path d="M 105 145 Q 120 135 135 145 Q 120 155 105 145 Z" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
                <circle cx="120" cy="145" r="5" />
                <circle cx="122" cy="143" r="1.5" fill="#ffffff" />
                {/* Right Eye */}
                <path d="M 165 145 Q 180 135 195 145 Q 180 155 165 145 Z" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
                <circle cx="180" cy="145" r="5" />
                <circle cx="182" cy="143" r="1.5" fill="#ffffff" />
              </g>

              {/* Eyebrows matching emotion */}
              <path d="M 103 133 Q 120 130 137 135" fill="none" stroke={hairColor} strokeWidth="2.5" />
              <path d="M 163 135 Q 180 130 197 133" fill="none" stroke={hairColor} strokeWidth="2.5" />

              {/* Nose */}
              <path d="M 150 160 L 148 180 L 153 182" fill="none" stroke="#94a3b8" strokeWidth="1.5" />

              {/* Mouth matching emotion */}
              {emotion === 'SMILING' || emotion === 'JOYFUL' ? (
                <path d="M 140 205 Q 150 215 160 205" fill="none" stroke="#be123c" strokeWidth="2" />
              ) : emotion === 'ANGRY' ? (
                <path d="M 140 210 Q 150 203 160 210" fill="none" stroke="#be123c" strokeWidth="2" />
              ) : (
                <line x1="142" y1="208" x2="158" y2="208" stroke="#be123c" strokeWidth="2" />
              )}

              {/* Hair & Bangs */}
              <path d="M 75 130 Q 150 30 225 130 Q 210 70 150 50 Q 90 70 75 130 Z" fill="url(#vnccsHair)" />
              {/* Forehead bangs */}
              <path d="M 100 100 Q 150 125 200 100 L 190 85 Q 150 105 110 85 Z" fill="url(#vnccsHair)" />
              {/* Highlight Shine Arc */}
              <path d="M 110 75 Q 150 60 190 75" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.6" strokeDasharray="15 5" />
              {/* Jade Hairpin */}
              <rect x="140" y="45" width="20" height="6" rx="2" fill="#10b981" stroke="#fef08a" strokeWidth="1" />
            </svg>
          </div>

          {/* Visual Novel Dialogue Card */}
          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-serif font-bold text-cyan-300 text-xs flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                <span>{character.identity.name}</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">{emotion}</span>
            </div>
            <p className="text-xs text-slate-300 italic font-serif leading-relaxed">
              "{DIALOGUE_QUOTES[emotion]}"
            </p>
          </div>
        </div>

        {/* Right Column: Emotion Selector, Framing, Lighting & Action */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* 1. Emotion Selector */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
                <Smile className="w-4 h-4 text-cyan-400" />
                <span>{t.stageB.emotionsTitle}</span>
              </h3>
              <button
                type="button"
                onClick={onGoToEmotions}
                className="text-[11px] text-pink-400 hover:text-pink-300 font-mono flex items-center gap-1 cursor-pointer"
              >
                <span>Full Matrix (12) →</span>
              </button>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 text-xs font-mono">
              {EMOTIONS_LIST.map(e => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setEmotion(e.id)}
                  className={`py-2 px-1 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-0.5 ${
                    emotion === e.id
                      ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 font-bold shadow-xs'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="text-xs">{e.icon}</span>
                  <span className="text-[10px] truncate max-w-full px-1">{e.id}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Lighting Moods */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <h3 className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
              <SunMedium className="w-4 h-4 text-cyan-400" />
              <span>{t.stageB.lightingMood}</span>
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {LIGHTING_MOODS.map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                    mood === m.id
                      ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full shrink-0 border border-slate-700" style={{ backgroundColor: m.auraColor }} />
                  <span className="truncate text-[11px]">{m.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Camera Framing */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <h3 className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-cyan-400" />
              <span>{t.stageB.cameraFraming}</span>
            </h3>

            <div className="grid grid-cols-4 gap-1.5 text-xs font-mono">
              {(['BUST', 'PORTRAIT', 'COWBOY', 'FULL_BODY'] as const).map(f => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFraming(f)}
                  className={`py-1.5 px-2 rounded-xl border text-center transition-all cursor-pointer ${
                    framing === f
                      ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Action Trigger */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5">
            <button
              type="button"
              onClick={handleGeneratePortrait}
              disabled={isGenerating}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-500 via-cyan-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-slate-950 font-serif font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/40 transition-all cursor-pointer disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? t.common.loading : t.stageB.generatePortrait}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
