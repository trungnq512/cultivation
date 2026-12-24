import React from 'react';
import { Character, AppSettings, AppLanguage } from '../../types/character';
import { getT } from '../../utils/i18n';
import { 
  Sparkles, 
  Cpu, 
  Server, 
  Settings, 
  Plus, 
  ChevronDown, 
  ShieldCheck, 
  Languages,
  Activity,
  Layers
} from 'lucide-react';

interface HeaderProps {
  characters: Character[];
  activeCharacter: Character;
  settings: AppSettings;
  activeJobCount: number;
  onSelectCharacter: (char: Character) => void;
  onCreateNewCharacter: () => void;
  onOpenSettings: () => void;
  onToggleJobDrawer: () => void;
  onChangeLanguage: (lang: AppLanguage) => void;
}

export const Header: React.FC<HeaderProps> = ({
  characters,
  activeCharacter,
  settings,
  activeJobCount,
  onSelectCharacter,
  onCreateNewCharacter,
  onOpenSettings,
  onToggleJobDrawer,
  onChangeLanguage
}) => {
  const t = getT(settings.language);

  return (
    <header className="h-16 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Brand & Tagline */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-purple-600 to-cyan-400 p-0.5 shadow-lg shadow-purple-950/50 flex items-center justify-center">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif font-black text-sm sm:text-base tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-slate-100 to-cyan-300">
              CharacterForge Studio
            </h1>
            <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              v2.0 STANDALONE
            </span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans hidden md:block">
            {t.tagline}
          </p>
        </div>
      </div>

      {/* Center: Character Switcher & Quick Create */}
      <div className="flex items-center gap-2">
        <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs shadow-inner">
          <span className="text-slate-400 text-[10px] mr-2 font-mono">CHAR:</span>
          <select
            value={activeCharacter.id}
            onChange={(e) => {
              const found = characters.find(c => c.id === e.target.value);
              if (found) onSelectCharacter(found);
            }}
            className="bg-transparent text-slate-100 font-semibold focus:outline-hidden cursor-pointer text-xs pr-2"
          >
            {characters.map(c => (
              <option key={c.id} value={c.id} className="bg-slate-900 text-slate-100">
                {c.identity.name} ({c.identity.gender === 'FEMALE' ? 'Female' : 'Male'})
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onCreateNewCharacter}
          title={t.common.create}
          className="p-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.common.create}</span>
        </button>
      </div>

      {/* Right: Engine Status Badges, Jobs Drawer & Settings */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* PerfectPixel Gemini Status */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-900/80 border border-amber-500/30 text-[10.5px]">
          <Cpu className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-slate-300 font-medium">PerfectPixel:</span>
          <span className="text-amber-300 font-mono font-bold">
            {settings.geminiApiKey ? 'KEY SET' : 'READY'}
          </span>
        </div>

        {/* ComfyUI VNCCS Status */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-900/80 border text-[10.5px] cursor-pointer"
          style={{ borderColor: settings.comfyConnected ? '#10b981' : '#f43f5e' }}
          onClick={onOpenSettings}
        >
          <Server className={`w-3.5 h-3.5 ${settings.comfyConnected ? 'text-emerald-400' : 'text-rose-400'}`} />
          <span className="text-slate-300 font-medium">ComfyUI:</span>
          <span className={`font-mono font-bold ${settings.comfyConnected ? 'text-emerald-300' : 'text-rose-300'}`}>
            {settings.comfyConnected ? 'ONLINE' : 'DISCONNECTED'}
          </span>
        </div>

        {/* Jobs Tracker Button */}
        <button
          type="button"
          onClick={onToggleJobDrawer}
          className="relative px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors flex items-center gap-1.5 text-xs cursor-pointer"
        >
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline font-mono">{t.nav.jobs}</span>
          {activeJobCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-cyan-500 text-slate-950 font-bold text-[9px] animate-pulse">
              {activeJobCount}
            </span>
          )}
        </button>

        {/* Language Switcher */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-0.5 text-[10px]">
          {(['en', 'vi', 'de'] as const).map(l => (
            <button
              key={l}
              type="button"
              onClick={() => onChangeLanguage(l)}
              className={`px-1.5 py-1 rounded-lg uppercase font-mono font-bold transition-all cursor-pointer ${
                settings.language === l
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {/* Settings Modal Button */}
        <button
          type="button"
          onClick={onOpenSettings}
          title={t.nav.settings}
          className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors cursor-pointer"
        >
          <Settings className="w-4 h-4 text-purple-400" />
        </button>
      </div>
    </header>
  );
};
