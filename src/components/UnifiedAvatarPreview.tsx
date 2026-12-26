import React, { useEffect, useState, useRef } from 'react';
import { Loader2, RefreshCw, User } from 'lucide-react';
import {
  AppLanguage,
  CharacterExpression,
  CultivatorAppearance,
  MaplePose,
  MapleSelectionState
} from '../types/cultivation';
import {
  DEFAULT_MAPLE_SELECTION,
  POSE_FRAME_TIMINGS,
  getMapleIoCharacterUrl,
  loadMapleCatalog
} from '../utils/maple-catalog';
import { ComposedAnimationFrame, renderJavipenAnimation } from '../utils/javipen-compositor';

interface UnifiedAvatarPreviewProps {
  appearance?: CultivatorAppearance;
  mapleSelection?: MapleSelectionState;
  language?: AppLanguage;
  mode?: 'PORTRAIT' | 'FULL_BODY' | 'STAGE' | 'BATTLE';
  faceRight?: boolean;
  poseOverride?: MaplePose;
  expressionOverride?: CharacterExpression;
  isPlaying?: boolean;
  zoom?: number;
  reloadSignal?: number;
  onEngineResolved?: (engine: 'LAYERED' | 'ARCHIVE') => void;
  /** Kept optional for call-site backward compatibility; ignored. */
  avatarSystem?: unknown;
  lpcSelection?: unknown;
  showControls?: boolean;
  onChangeMaplePose?: (pose: MaplePose) => void;
  onToggleMapleFlip?: () => void;
}

export const UnifiedAvatarPreview: React.FC<UnifiedAvatarPreviewProps> = ({
  appearance,
  mapleSelection,
  mode = 'PORTRAIT',
  faceRight = false,
  poseOverride,
  expressionOverride,
  isPlaying = true,
  zoom,
  reloadSignal = 0,
  onEngineResolved
}) => {
  const baseSelection = mapleSelection || appearance?.mapleSelection || DEFAULT_MAPLE_SELECTION;
  const activePose: MaplePose = poseOverride || baseSelection.pose || 'stand1';
  const activeExpression: CharacterExpression =
    expressionOverride || baseSelection.expression || 'default';
  const effectiveFlipX = faceRight ? true : baseSelection.flipX;

  const effectiveZoom =
    zoom ?? (mode === 'STAGE' ? 2.6 : mode === 'FULL_BODY' ? 2.2 : mode === 'BATTLE' ? 1.45 : 1.55);

  const [frames, setFrames] = useState<ComposedAnimationFrame[]>([]);
  const [frameIdx, setFrameIdx] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [engine, setEngine] = useState<'LAYERED' | 'ARCHIVE'>('LAYERED');
  const [retryCount, setRetryCount] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Build animation frames whenever appearance / pose / expression / flip changes
  useEffect(() => {
    let cancelled = false;

    const effectiveSelection: MapleSelectionState = {
      ...baseSelection,
      pose: activePose,
      expression: activeExpression,
      flipX: effectiveFlipX
    };

    const loadFrames = async () => {
      setLoading(true);
      setError(null);

      const loadArchiveFrames = async () => {
        const timings = POSE_FRAME_TIMINGS[activePose] || POSE_FRAME_TIMINGS.stand1;
        const nextFrames: ComposedAnimationFrame[] = timings.map(t => ({
          dataUrl: getMapleIoCharacterUrl(effectiveSelection, t.frame),
          delay: t.delay
        }));

        // Preload secondary frames offscreen for flicker-free cycling
        await Promise.allSettled(
          nextFrames.map(
            f =>
              new Promise<void>(resolve => {
                const img = new Image();
                img.referrerPolicy = 'no-referrer';
                img.onload = () => resolve();
                img.onerror = () => resolve();
                img.src = f.dataUrl;
              })
          )
        );

        if (!cancelled && mountedRef.current) {
          setFrames(nextFrames);
          setFrameIdx(0);
          setEngine('ARCHIVE');
          onEngineResolved?.('ARCHIVE');
          setLoading(false);
        }
      };

      try {
        await loadMapleCatalog();
        if (cancelled || !mountedRef.current) return;

        try {
          const anim = await renderJavipenAnimation(effectiveSelection, activeExpression);
          if (!cancelled && mountedRef.current) {
            setFrames(anim.frames);
            setFrameIdx(0);
            setEngine('LAYERED');
            onEngineResolved?.('LAYERED');
            setLoading(false);
            return;
          }
        } catch {
          // Fall through smoothly to archive frame renderer
        }

        await loadArchiveFrames();
      } catch {
        await loadArchiveFrames();
      }
    };

    loadFrames();
    return () => {
      cancelled = true;
    };
  }, [
    baseSelection.skinId,
    baseSelection.skinIndex,
    baseSelection.hairId,
    baseSelection.faceId,
    baseSelection.longcoatId,
    baseSelection.coatId,
    baseSelection.pantsId,
    baseSelection.shoesId,
    effectiveFlipX,
    activePose,
    activeExpression,
    retryCount,
    reloadSignal
  ]);

  // Multi-frame animation scheduler honoring each frame's exact delay
  const shouldAnimate = isPlaying && !prefersReducedMotion && frames.length > 1;
  useEffect(() => {
    if (!shouldAnimate) return;
    const current = frames[frameIdx % frames.length];
    const delay = Math.max(70, current?.delay || 240);
    const timer = window.setTimeout(() => {
      setFrameIdx(prev => (prev + 1) % frames.length);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [shouldAnimate, frames, frameIdx]);

  const activeFrame = frames.length ? frames[frameIdx % frames.length] : null;
  const isJumping = activePose === 'jump' && isPlaying && !prefersReducedMotion;

  const handleImgError = () => {
    if (engine === 'LAYERED') {
      const effectiveSelection: MapleSelectionState = {
        ...baseSelection,
        pose: activePose,
        expression: activeExpression,
        flipX: effectiveFlipX
      };
      const timings = POSE_FRAME_TIMINGS[activePose] || POSE_FRAME_TIMINGS.stand1;
      setFrames(
        timings.map(t => ({
          dataUrl: getMapleIoCharacterUrl(effectiveSelection, t.frame),
          delay: t.delay
        }))
      );
      setFrameIdx(0);
      setEngine('ARCHIVE');
      onEngineResolved?.('ARCHIVE');
    } else {
      setError('Sprite unavailable');
    }
  };

  if (mode === 'STAGE') {
    return (
      <div className="relative flex flex-col items-center justify-end select-none">
        {loading && !activeFrame && (
          <div className="mb-8 flex items-center gap-2 text-amber-200/90 text-xs">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading character...</span>
          </div>
        )}

        {error ? (
          <div className="mb-6 flex flex-col items-center gap-2 text-center">
            <User className="w-12 h-12 text-slate-300/60" />
            <span className="text-xs text-slate-200/80">{error}</span>
            <button
              type="button"
              onClick={() => setRetryCount(c => c + 1)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-amber-400/30 text-xs text-amber-200 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : activeFrame ? (
          <div className="relative flex flex-col items-center justify-end">
            {/* Animated Sprite Layer */}
            <div
              className={`relative z-10 origin-bottom transition-transform duration-150 ${
                isJumping ? 'animate-stage-jump' : ''
              }`}
              style={{
                transform: isJumping ? undefined : 'translateY(0)'
              }}
            >
              <img
                src={activeFrame.dataUrl}
                alt="Character preview"
                referrerPolicy="no-referrer"
                onError={handleImgError}
                draggable={false}
                style={{
                  transform: `scale(${effectiveZoom})`,
                  transformOrigin: 'bottom center'
                }}
                className={`block max-h-24 w-auto object-contain [image-rendering:pixelated] transition-opacity duration-150 ${
                  loading ? 'opacity-70' : 'opacity-100'
                }`}
              />
            </div>

            {/* Grounded Contact Shadow beneath feet */}
            <div
              className={`-mt-2 w-24 h-4 rounded-full bg-black/55 blur-[5px] pointer-events-none ${
                isJumping ? 'animate-stage-shadow-jump' : ''
              }`}
              style={{
                transform: `scaleX(${Math.max(0.75, Math.min(1.4, effectiveZoom / 2.4))})`
              }}
            />

            {/* Subtle inline updating indicator when switching outfits */}
            {loading && (
              <div className="absolute -top-6 right-1/2 translate-x-1/2 text-amber-200/80">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              </div>
            )}
          </div>
        ) : null}
      </div>
    );
  }

  if (mode === 'BATTLE') {
    return (
      <div className="relative flex items-end justify-center select-none" style={{ height: 116 }}>
        {loading && !activeFrame && (
          <Loader2 className="w-4 h-4 animate-spin text-amber-300 mb-6" />
        )}
        {error ? (
          <button
            type="button"
            onClick={() => setRetryCount(c => c + 1)}
            className="flex flex-col items-center gap-1 text-slate-400 hover:text-amber-300 cursor-pointer mb-2"
            title="Retry sprite"
          >
            <User className="w-8 h-8" />
          </button>
        ) : activeFrame ? (
          <img
            src={activeFrame.dataUrl}
            alt="Cultivator avatar"
            referrerPolicy="no-referrer"
            onError={handleImgError}
            draggable={false}
            style={{
              transform: `scale(${effectiveZoom})`,
              transformOrigin: 'bottom center'
            }}
            className={`block max-h-20 w-auto object-contain [image-rendering:pixelated] transition-opacity duration-150 select-none ${
              loading ? 'opacity-70' : 'opacity-100'
            }`}
          />
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${
        mode === 'FULL_BODY' ? 'min-h-[220px] py-4' : 'min-h-[96px] py-1'
      }`}
    >
      {loading && !activeFrame && (
        <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
      )}

      {error ? (
        <button
          type="button"
          onClick={() => setRetryCount(c => c + 1)}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-amber-300 cursor-pointer"
          title="Retry sprite"
        >
          <User className="w-7 h-7" />
        </button>
      ) : activeFrame ? (
        <img
          src={activeFrame.dataUrl}
          alt="Cultivator avatar"
          referrerPolicy="no-referrer"
          onError={handleImgError}
          draggable={false}
          style={{ transform: `scale(${effectiveZoom})` }}
          className={`max-h-24 w-auto object-contain [image-rendering:pixelated] transition-opacity duration-150 select-none ${
            loading ? 'opacity-70' : 'opacity-100'
          }`}
        />
      ) : null}
    </div>
  );
};
