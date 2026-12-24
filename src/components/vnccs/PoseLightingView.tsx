import React, { useState } from 'react';
import { Character, AppLanguage, VnccsLightingMood, VnccsCameraAngle } from '../../types/character';
import { getT } from '../../utils/i18n';
import { 
  SunMedium, 
  RotateCw, 
  Sliders, 
  Layers, 
  Compass, 
  Sparkles,
  Camera
} from 'lucide-react';

interface PoseLightingViewProps {
  character: Character;
  language: AppLanguage;
  onUpdateCharacter: (updated: Character) => void;
}

export const PoseLightingView: React.FC<PoseLightingViewProps> = ({
  character,
  language,
  onUpdateCharacter
}) => {
  const t = getT(language);

  const [azimuth, setAzimuth] = useState<number>(0);
  const [elevation, setElevation] = useState<number>(15);
  const [keyLightIntensity, setKeyLightIntensity] = useState<number>(1.2);
  const [rimLightIntensity, setRimLightIntensity] = useState<number>(0.8);
  const [ambientQiColor, setAmbientQiColor] = useState<string>('#38bdf8');

  const skinTone = character.appearance.skinTone || '#fde68a';
  const hairColor = character.appearance.hair.color || '#1e293b';
  const robeColor = character.clothing.mainColor || '#0f766e';

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-slate-900 to-cyan-950/40 border border-indigo-500/30 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
            <SunMedium className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-slate-100">
              VNCCS 3D Pose Studio & Multi-Point Lighting
            </h2>
            <p className="text-xs text-slate-400">
              Interactive 3D camera azimuth, elevation, and multi-point lighting simulator (VNCCS Pose Studio node).
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive 3D Lighting Viewport */}
        <div className="lg:col-span-7 flex flex-col gap-4 bg-slate-950/90 border border-slate-800 p-4 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between text-xs border-b border-slate-900 pb-3">
            <div className="flex items-center gap-2 font-mono text-slate-300 text-[11px]">
              <span className="font-bold text-indigo-400">POSE STUDIO</span>
              <span className="text-slate-600">|</span>
              <span>Azimuth: {azimuth}°</span>
              <span className="text-slate-600">|</span>
              <span>Pitch: {elevation}°</span>
            </div>

            <button
              type="button"
              onClick={() => { setAzimuth(0); setElevation(15); setKeyLightIntensity(1.2); }}
              className="text-[10px] text-slate-400 hover:text-slate-200 font-mono cursor-pointer"
            >
              Reset Camera
            </button>
          </div>

          <div className="relative w-full aspect-square max-h-80 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden shadow-inner p-4">
            {/* Ambient Lighting Background */}
            <div 
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                background: `radial-gradient(circle at ${50 + Math.sin(azimuth * Math.PI / 180) * 30}% ${50 - Math.cos(azimuth * Math.PI / 180) * 30}%, ${ambientQiColor}, transparent 70%)`
              }}
            />

            {/* Simulated 3D Character Bust with Lighting Vectors */}
            <svg 
              viewBox="0 0 200 240" 
              className="w-full h-full relative z-10 drop-shadow-2xl transition-transform duration-100"
              style={{
                transform: `rotateY(${azimuth}deg) rotateX(${elevation - 15}deg)`
              }}
            >
              {/* Shoulders */}
              <path d="M 40 210 Q 100 170 160 210 L 175 240 L 25 240 Z" fill={robeColor} stroke="#334155" strokeWidth="2" />
              {/* Neck */}
              <rect x="86" y="145" width="28" height="35" rx="5" fill={skinTone} />
              {/* Face */}
              <path d="M 60 70 Q 100 35 140 70 Q 145 120 100 155 Q 55 120 60 70 Z" fill={skinTone} stroke="#475569" strokeWidth="1.5" />
              {/* Hair */}
              <path d="M 50 75 Q 100 25 150 75 Q 140 40 100 30 Q 60 40 50 75 Z" fill={hairColor} />
            </svg>
          </div>
        </div>

        {/* Right Column: Camera & Lighting Sliders */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Camera Angles */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <h3 className="text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-indigo-400" />
              <span>Camera Orientation</span>
            </h3>

            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                <span>Azimuth Rotation (X-Axis)</span>
                <span className="font-mono text-indigo-300 font-bold">{azimuth}°</span>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                value={azimuth}
                onChange={(e) => setAzimuth(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                <span>Elevation Pitch (Y-Axis)</span>
                <span className="font-mono text-indigo-300 font-bold">{elevation}°</span>
              </div>
              <input
                type="range"
                min="-30"
                max="60"
                value={elevation}
                onChange={(e) => setElevation(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Multi-Point Lighting */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
            <h3 className="text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-indigo-400" />
              <span>Multi-Point Lighting Rigs</span>
            </h3>

            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                <span>Key Light Intensity</span>
                <span className="font-mono text-indigo-300 font-bold">{keyLightIntensity}x</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="2.5"
                step="0.1"
                value={keyLightIntensity}
                onChange={(e) => setKeyLightIntensity(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                <span>Rim Light Intensity</span>
                <span className="font-mono text-indigo-300 font-bold">{rimLightIntensity}x</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="2.0"
                step="0.1"
                value={rimLightIntensity}
                onChange={(e) => setRimLightIntensity(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Ambient Qi Aura Color</label>
              <div className="flex items-center gap-2">
                {['#38bdf8', '#f59e0b', '#ef4444', '#a855f7', '#e2e8f0'].map(c => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setAmbientQiColor(c)}
                    className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                      ambientQiColor === c ? 'border-indigo-400 scale-110 shadow-sm' : 'border-slate-800'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
