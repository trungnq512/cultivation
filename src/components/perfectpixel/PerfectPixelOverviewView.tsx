import React, { useState, useEffect, useRef } from 'react';
import { 
  Character, 
  SpriteDirection, 
  SpriteAction, 
  AppSettings, 
  AppLanguage,
  CharacterAsset 
} from '../../types/character';
import { 
  renderPixelSpriteFrame, 
  generateSpriteSheetDataUrl, 
  generateSingleSpriteDataUrl,
  generateCharacterOverviewWithGemini 
} from '../../services/gemini-perfectpixel';
import { Orchestrator } from '../../services/job-orchestrator';
import { getT } from '../../utils/i18n';
import { 
  Compass, 
  Play, 
  Pause, 
  RotateCw, 
  Grid3X3, 
  Download, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  RefreshCw,
  Eye,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Lock
} from 'lucide-react';

interface PerfectPixelOverviewViewProps {
  character: Character;
  settings: AppSettings;
  language: AppLanguage;
  onUpdateCharacter: (updated: Character) => void;
  onOpenSettings: () => void;
}

const DIRECTIONS: SpriteDirection[] = ['S', 'SW', 'W', 'NW', 'N', 'NE', 'E', 'SE'];

const DIRECTION_LABELS: Record<SpriteDirection, { vi: string; en: string; angle: number }> = {
  S: { vi: 'Chính Diện (S)', en: 'South / Front (S)', angle: 0 },
  SW: { vi: 'Tây Nam (SW)', en: 'South-West (SW)', angle: 45 },
  W: { vi: 'Tây / Trái (W)', en: 'West / Side (W)', angle: 90 },
  NW: { vi: 'Tây Bắc (NW)', en: 'North-West (NW)', angle: 135 },
  N: { vi: 'Hậu Diện (N)', en: 'North / Back (N)', angle: 180 },
  NE: { vi: 'Đông Bắc (NE)', en: 'North-East (NE)', angle: 225 },
  E: { vi: 'Đông / Phải (E)', en: 'East / Side (E)', angle: 270 },
  SE: { vi: 'Đông Nam (SE)', en: 'South-East (SE)', angle: 315 }
};

const ACTIONS: { id: SpriteAction; label: string }[] = [
  { id: 'IDLE', label: 'Idle (Tĩnh Lập)' },
  { id: 'WALK', label: 'Walk (Hành Tẩu)' },
  { id: 'RUN', label: 'Run (Tật Hành)' },
  { id: 'ATTACK', label: 'Attack (Xuất Chiêu)' },
  { id: 'SPELL', label: 'Spell (Ngự Khí)' },
  { id: 'MEDITATE', label: 'Meditate (Tọa Thiền)' },
  { id: 'HURT', label: 'Hurt (Phòng Ngự)' }
];

export const PerfectPixelOverviewView: React.FC<PerfectPixelOverviewViewProps> = ({
  character,
  settings,
  language,
  onUpdateCharacter,
  onOpenSettings
}) => {
  const t = getT(language);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Studio Controls
  const [direction, setDirection] = useState<SpriteDirection>('S');
  const [action, setAction] = useState<SpriteAction>('IDLE');
  const [frame, setFrame] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [fps, setFps] = useState<4 | 8 | 12 | 16>(8);
  const [zoom, setZoom] = useState<2 | 3 | 4 | 6 | 8>(6);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showCheckerboard, setShowCheckerboard] = useState<boolean>(true);
  const [isAutoRotate, setIsAutoRotate] = useState<boolean>(false);

  // Generation & Review State
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [latestGeneratedAsset, setLatestGeneratedAsset] = useState<CharacterAsset | null>(null);
  const [showSpriteSheetModal, setShowSpriteSheetModal] = useState<boolean>(false);
  const [spriteSheetDataUrl, setSpriteSheetDataUrl] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const maxFrames = action === 'HURT' ? 2 : 4;

  // Animation Loop
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setFrame(prev => (prev + 1) % maxFrames);
    }, 1000 / fps);
    return () => clearInterval(interval);
  }, [isPlaying, fps, maxFrames]);

  // 360° Turntable Loop
  useEffect(() => {
    if (!isAutoRotate) return;
    const interval = setInterval(() => {
      setDirection(prev => {
        const idx = DIRECTIONS.indexOf(prev);
        return DIRECTIONS[(idx + 1) % DIRECTIONS.length];
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [isAutoRotate]);

  // Draw Frame to Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    renderPixelSpriteFrame(ctx, character, direction, action, frame, zoom);
  }, [character, direction, action, frame, zoom]);

  // Handle Overview Generation with Gemini Provider
  const handleGenerateOverview = async () => {
    setIsGenerating(true);
    setErrorMsg(null);

    const job = Orchestrator.createJob(
      character.id,
      'perfectpixel',
      'overview',
      `PerfectPixel Overview for ${character.identity.name}`
    );

    try {
      Orchestrator.updateJobProgress(job.id, 25, 'running', 'Contacting Gemini Provider...');
      
      const overviewResult = await generateCharacterOverviewWithGemini(
        character,
        settings.geminiApiKey,
        settings.geminiModel
      );

      Orchestrator.updateJobProgress(job.id, 75, 'running', 'Synthesizing pixel sprite frames & 8-direction alignment...');

      const spriteDataUrl = generateSingleSpriteDataUrl(character, 'S', 'IDLE', 0, 8);

      const newAsset: CharacterAsset = {
        id: `asset_pp_${Date.now()}`,
        characterId: character.id,
        engine: 'perfectpixel',
        category: 'overview',
        dataUrl: spriteDataUrl,
        metadata: {
          prompt: overviewResult.perfectPixelPrompt,
          model: settings.geminiModel,
          direction: 'S',
          action: 'IDLE',
          width: 256,
          height: 256,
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

  const handleOpenSpriteSheetModal = () => {
    const sheet = generateSpriteSheetDataUrl(character, action);
    setSpriteSheetDataUrl(sheet);
    setShowSpriteSheetModal(true);
  };

  const handleApproveCanonical = () => {
    if (!latestGeneratedAsset) return;
    Orchestrator.approveAsset(latestGeneratedAsset.id, character, onUpdateCharacter);
    setLatestGeneratedAsset(null);
  };

  const isCanonical = Boolean(character.visualReferences.canonicalOverviewAssetId);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Stage A Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-950 border border-amber-500/30 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-serif font-bold text-slate-100">
                {t.stageA.title}
              </h2>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {t.stageA.badge}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {t.stageA.subtitle}
            </p>
          </div>
        </div>

        {isCanonical && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{t.stageA.canonicalBadge}</span>
          </div>
        )}
      </div>

      {/* User Review / Approval Banner */}
      {latestGeneratedAsset && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/70 to-slate-900 border border-amber-400/50 shadow-2xl animate-in fade-in flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img 
              src={latestGeneratedAsset.dataUrl} 
              alt="Generated Sprite Overview" 
              className="w-12 h-12 rounded-xl bg-slate-950 border border-amber-400/40 object-contain p-1 shrink-0" 
            />
            <div>
              <p className="font-serif font-bold text-amber-200 text-xs sm:text-sm">
                Stage A Generation Complete · User Review Required
              </p>
              <p className="text-[11px] text-slate-300">
                {t.stageA.approvalBanner}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setLatestGeneratedAsset(null)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors cursor-pointer"
            >
              {t.stageA.reject}
            </button>
            <button
              type="button"
              onClick={handleApproveCanonical}
              className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-serif font-bold text-xs shadow-lg shadow-amber-950/50 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.stageA.approveCanonical}</span>
            </button>
          </div>
        </div>
      )}

      {/* Error Alert */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40 text-rose-200 text-xs flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <div>
              <p className="font-bold">PerfectPixel Generation Error</p>
              <p className="text-[11px] text-rose-300">{errorMsg}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenSettings}
            className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-200 hover:bg-rose-500/30 font-mono text-[11px] border border-rose-500/30 cursor-pointer"
          >
            Check API Key
          </button>
        </div>
      )}

      {/* Main Studio Viewport Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Canvas Viewport & Controls */}
        <div className="lg:col-span-7 flex flex-col gap-4 bg-slate-950/90 border border-slate-800 p-4 rounded-2xl shadow-xl">
          {/* Top Toolbar */}
          <div className="flex items-center justify-between text-xs border-b border-slate-900 pb-3">
            <div className="flex items-center gap-2 font-mono text-slate-300 text-[11px]">
              <span className="font-bold text-amber-400">PERFECTPIXEL</span>
              <span className="text-slate-600">|</span>
              <span>{DIRECTION_LABELS[direction].en}</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400 font-bold">{action} (F{frame + 1}/{maxFrames})</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowGrid(prev => !prev)}
                title={t.stageA.grid}
                className={`p-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                  showGrid ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsAutoRotate(prev => !prev)}
                title={t.stageA.turntable360}
                className={`px-2 py-1 rounded-lg border text-[11px] font-mono transition-colors flex items-center gap-1 cursor-pointer ${
                  isAutoRotate ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300 animate-pulse' : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <RotateCw className="w-3 h-3" />
                <span>360°</span>
              </button>
            </div>
          </div>

          {/* Canvas Display */}
          <div className="relative w-full aspect-square max-h-80 bg-slate-950 rounded-2xl border border-slate-800/80 flex items-center justify-center overflow-hidden shadow-inner">
            {showCheckerboard && (
              <div 
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage: `linear-gradient(45deg, #334155 25%, transparent 25%), linear-gradient(-45deg, #334155 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #334155 75%), linear-gradient(-45deg, transparent 75%, #334155 75%)`,
                  backgroundSize: '16px 16px',
                  backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px'
                }}
              />
            )}

            <canvas
              ref={canvasRef}
              width={32 * zoom}
              height={32 * zoom}
              className={`relative z-10 drop-shadow-2xl ${showGrid ? 'ring-1 ring-slate-800/80' : ''}`}
            />
          </div>

          {/* Timeline & Playback Controller */}
          <div className="flex flex-col gap-2.5 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying(prev => !prev)}
                  className="p-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => { setIsPlaying(false); setFrame(prev => (prev - 1 + maxFrames) % maxFrames); }}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => { setIsPlaying(false); setFrame(prev => (prev + 1) % maxFrames); }}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* FPS & Zoom Selectors */}
              <div className="flex items-center gap-3 text-[11px] font-mono">
                <div className="flex items-center gap-1">
                  <span className="text-slate-400">FPS:</span>
                  {([4, 8, 12, 16] as const).map(f => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFps(f)}
                      className={`px-1.5 py-0.5 rounded cursor-pointer ${
                        fps === f ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30' : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  <span className="text-slate-400">Zoom:</span>
                  {([3, 4, 6, 8] as const).map(z => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZoom(z)}
                      className={`px-1.5 py-0.5 rounded cursor-pointer ${
                        zoom === z ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30' : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {z}X
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 8-Direction Rosette, Actions & Generate Trigger */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* 1. 8-Direction Compass Rosette */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <h3 className="text-xs font-semibold text-amber-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>{t.stageA.directions}</span>
              </span>
              <span className="font-mono text-[10px] text-slate-400">{DIRECTION_LABELS[direction].en}</span>
            </h3>

            <div className="grid grid-cols-3 gap-1.5 text-xs font-mono">
              {([
                { id: 'NW' as const, label: 'NW ↖' },
                { id: 'N' as const, label: 'N ↑' },
                { id: 'NE' as const, label: 'NE ↗' },
                { id: 'W' as const, label: 'W ←' },
                { id: 'S' as const, label: 'S ↓ (Front)' },
                { id: 'E' as const, label: 'E →' },
                { id: 'SW' as const, label: 'SW ↙' },
                { id: 'S' as const, label: 'S ↓' },
                { id: 'SE' as const, label: 'SE ↘' }
              ]).map((d, idx) => {
                if (idx === 4) {
                  return (
                    <div key="center" className="flex items-center justify-center p-1 bg-slate-900/40 rounded-xl text-[10px] text-slate-500 font-bold">
                      PIXEL
                    </div>
                  );
                }
                const isSelected = direction === d.id;
                return (
                  <button
                    key={`${d.id}_${idx}`}
                    type="button"
                    onClick={() => setDirection(d.id)}
                    className={`py-2 px-1 rounded-xl border text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold shadow-xs'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Motion Presets */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <h3 className="text-xs font-semibold text-amber-300">
              {t.stageA.actions}
            </h3>

            <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
              {ACTIONS.map(a => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => { setAction(a.id); setFrame(0); }}
                  className={`py-1.5 px-2.5 rounded-xl border text-left transition-all cursor-pointer truncate ${
                    action === a.id
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Action Triggers: Generate Overview & Export Sprite Sheet */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5">
            <button
              type="button"
              onClick={handleGenerateOverview}
              disabled={isGenerating}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-slate-950 font-serif font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40 transition-all cursor-pointer disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? t.common.loading : t.stageA.generateOverview}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenSpriteSheetModal}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-mono text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.stageA.exportSpriteSheet}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sprite Sheet Export Modal */}
      {showSpriteSheetModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-slate-950 border border-amber-500/40 rounded-2xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-serif font-bold text-slate-100 text-sm flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>32-Frame 8-Direction Sprite Sheet</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowSpriteSheetModal(false)}
                className="text-slate-400 hover:text-slate-200 text-xs font-mono cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center justify-center bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              <img 
                src={spriteSheetDataUrl} 
                alt="32-Frame Sprite Sheet" 
                className="max-h-72 w-auto object-contain image-rendering-pixelated drop-shadow-md" 
              />
            </div>

            <p className="text-[11px] text-slate-400 text-center font-mono">
              Dimension: 128×256 px (8 directions × 4 frames, {action} action)
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowSpriteSheetModal(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-300 text-xs hover:bg-slate-800 cursor-pointer"
              >
                {t.common.cancel}
              </button>
              <a
                href={spriteSheetDataUrl}
                download={`${character.identity.name.replace(/\s+/g, '_')}_${action}_spritesheet.png`}
                className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.common.download}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
