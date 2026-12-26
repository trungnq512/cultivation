import React, { useState } from 'react';
import {
  Map,
  Home,
  Swords,
  Landmark,
  Sparkles,
  Store,
  Volume2,
  VolumeX,
  CloudUpload,
  CloudDownload,
  Loader2,
  RotateCcw,
  Trash2,
  UserPlus,
  LogOut,
  LogIn,
  ChevronDown,
  Globe,
  Check,
  Lock,
  Moon,
  Compass,
  Clock
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { AppLanguage } from '../types/cultivation';

export type WorldLocation = 'WORLD_MAP' | 'DONGFU' | 'EXPEDITION' | 'SECT' | 'IDLE' | 'JOURNEY';

interface TopBarProps {
  currentLocation: WorldLocation;
  onGoToMap: () => void;
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onResetSave: () => void;
  currentUser: User | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onCloudSave: () => void;
  onCloudLoad: () => void;
  isCloudSaving: boolean;
  isCloudLoading: boolean;
  availableRolls: number;
  hasWorldAccess: boolean;
  hasCharacter: boolean;
  canRerollDestiny?: boolean;
  onOpenShop: () => void;
  onOpenDestinyRoll: () => void;
  onCreateNewCharacter: () => void;
  onDeleteCharacter: () => void;
  isRepentanceLocked?: boolean;
  nextAutoSaveMs?: number;
}

const LOCATION_LABELS: Record<WorldLocation, Record<AppLanguage, string>> = {
  WORLD_MAP: { vi: 'Thế Giới Tu Tiên', en: 'Cultivation World', de: 'Kultivierungswelt' },
  DONGFU: { vi: 'Động Phủ', en: 'Cave Abode', de: 'Höhlenresidenz' },
  EXPEDITION: { vi: 'Ngoại Vực', en: 'Outer Realm', de: 'Äußeres Reich' },
  SECT: { vi: 'Tông Môn & Phường Thị', en: 'Sect & Market', de: 'Sekte & Markt' },
  IDLE: { vi: 'Bế Quan Tĩnh Tu', en: 'Secluded Idle', de: 'Abgeschiedener Ruhemodus' },
  JOURNEY: { vi: 'Du Hành Tinh Hải', en: 'Cultivation Journey', de: 'Kultivierungsreise' }
};

export const TopBar: React.FC<TopBarProps> = ({
  currentLocation,
  onGoToMap,
  language,
  onChangeLanguage,
  soundEnabled,
  onToggleSound,
  onResetSave,
  currentUser,
  onSignIn,
  onSignOut,
  onCloudSave,
  onCloudLoad,
  isCloudSaving,
  isCloudLoading,
  availableRolls,
  hasWorldAccess,
  hasCharacter,
  canRerollDestiny = true,
  onOpenShop,
  onOpenDestinyRoll,
  onCreateNewCharacter,
  onDeleteCharacter,
  isRepentanceLocked = false,
  nextAutoSaveMs
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const formatCountdown = (ms?: number) => {
    if (typeof ms !== 'number' || ms <= 0) return '30:00';
    const totalSec = Math.ceil(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const labels = {
    backToMap: language === 'vi' ? 'Bản Đồ' : language === 'de' ? 'Karte' : 'World Map',
    destiny: language === 'vi' ? 'Thiên Mệnh' : language === 'de' ? 'Schicksal' : 'Destiny',
    destinyLocked: language === 'vi' ? 'Thiên Mệnh Đã Định' : language === 'de' ? 'Schicksal besiegelt' : 'Destiny Sealed',
    shop: language === 'vi' ? 'Kỳ Trân Các' : language === 'de' ? 'Schatzhaus' : 'Shop',
    save: language === 'vi' ? 'Lưu Đám Mây' : language === 'de' ? 'Cloud speichern' : 'Cloud Save',
    load: language === 'vi' ? 'Tải Đám Mây' : language === 'de' ? 'Cloud laden' : 'Cloud Load',
    newChar: language === 'vi' ? 'Tạo Nhân Vật Mới' : language === 'de' ? 'Neuer Charakter' : 'New Character',
    reset: language === 'vi' ? 'Luân Hồi (Đặt Lại)' : language === 'de' ? 'Zurücksetzen' : 'Reincarnate (Reset)',
    deleteChar: language === 'vi' ? 'Xóa Nhân Vật' : language === 'de' ? 'Charakter löschen' : 'Delete Character',
    signOut: language === 'vi' ? 'Đăng Xuất' : language === 'de' ? 'Abmelden' : 'Sign Out',
    signIn: language === 'vi' ? 'Đăng Nhập' : language === 'de' ? 'Anmelden' : 'Sign In',
    unlocked: language === 'vi' ? 'Đã mở thông hành' : language === 'de' ? 'Zugang frei' : 'Pass Active',
    cultivatorFallback: language === 'vi' ? 'Đạo Hữu' : language === 'de' ? 'Kultivierer' : 'Cultivator',
    autoSaveIn: language === 'vi' ? 'Tự động lưu sau' : language === 'de' ? 'Auto-Speichern in' : 'Auto-save in'
  };

  const LocationIcon =
    currentLocation === 'DONGFU'
      ? Home
      : currentLocation === 'EXPEDITION'
      ? Swords
      : currentLocation === 'SECT'
      ? Landmark
      : currentLocation === 'IDLE'
      ? Moon
      : currentLocation === 'JOURNEY'
      ? Compass
      : Map;

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070f18]/95 border-b border-amber-500/20 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left: Brand + Return to Map */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            disabled={isRepentanceLocked}
            onClick={onGoToMap}
            className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/30 to-cyan-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 shadow-lg shadow-amber-900/20 group-hover:border-amber-400 transition-colors">
              <LocationIcon className="w-4 h-4" />
            </div>
            <div className="hidden sm:block">
              <div className="font-serif font-bold text-sm text-amber-200 leading-tight tracking-wide">
                Overmortal
              </div>
              <div className="text-[10px] text-slate-400 leading-tight flex items-center gap-1">
                <span>{LOCATION_LABELS[currentLocation]?.[language] || LOCATION_LABELS[currentLocation].vi}</span>
              </div>
            </div>
          </button>

          {currentLocation !== 'WORLD_MAP' && (
            <button
              type="button"
              disabled={isRepentanceLocked}
              onClick={onGoToMap}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <Map className="w-3.5 h-3.5 text-amber-400" />
              <span>{labels.backToMap}</span>
            </button>
          )}
        </div>

        {/* Center/Right: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {hasCharacter && (
            <>
              <button
                type="button"
                onClick={onOpenDestinyRoll}
                disabled={isRepentanceLocked || !canRerollDestiny}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                  !isRepentanceLocked && canRerollDestiny
                    ? 'bg-purple-500/15 hover:bg-purple-500/25 border-purple-500/40 text-purple-200 cursor-pointer'
                    : 'bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed opacity-50'
                }`}
                title={canRerollDestiny ? labels.destiny : labels.destinyLocked}
              >
                {canRerollDestiny ? (
                  <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-slate-500" />
                )}
                <span className="hidden md:inline">
                  {canRerollDestiny ? labels.destiny : labels.destinyLocked}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-purple-950/80 text-purple-200 font-mono text-[10px] leading-none">
                  {availableRolls}
                </span>
              </button>

              <button
                type="button"
                disabled={isRepentanceLocked}
                onClick={onOpenShop}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-200 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                title={labels.shop}
              >
                <Store className="w-3.5 h-3.5 text-amber-300" />
                <span className="hidden md:inline">{labels.shop}</span>
                {hasWorldAccess && (
                  <Check className="w-3 h-3 text-emerald-400" />
                )}
              </button>
            </>
          )}

          {/* Language Selector */}
          <div className="hidden sm:flex items-center rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-[10px] font-bold">
            {(['vi', 'en', 'de'] as AppLanguage[]).map(lang => (
              <button
                key={lang}
                type="button"
                disabled={isRepentanceLocked}
                onClick={() => onChangeLanguage(lang)}
                className={`px-2 py-1 rounded-md uppercase transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  language === lang
                    ? 'bg-amber-500/25 text-amber-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            disabled={isRepentanceLocked}
            onClick={onToggleSound}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            title={soundEnabled ? 'Mute' : 'Unmute'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
          </button>

          {/* Cloud Save button */}
          {currentUser && hasCharacter && (
            <button
              type="button"
              onClick={onCloudSave}
              disabled={isCloudSaving}
              className="hidden sm:flex items-center gap-1 p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-cyan-300 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              title={labels.save}
            >
              {isCloudSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CloudUpload className="w-3.5 h-3.5" />}
            </button>
          )}

          {/* User Account Menu */}
          {currentUser ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen(o => !o)}
                className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-xs text-slate-200 transition-colors cursor-pointer"
              >
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt={currentUser.displayName || 'Account'}
                    className="w-6 h-6 rounded-md object-cover border border-amber-500/30"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-md bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-[11px]">
                    {(currentUser.displayName || currentUser.email || 'U').charAt(0).toUpperCase()}
                  </div>
                )}
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-60 z-50 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden py-1.5">
                    <div className="px-3.5 py-2 border-b border-slate-800">
                      <div className="text-xs font-semibold text-slate-100 truncate">
                        {currentUser.displayName || labels.cultivatorFallback}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {currentUser.email}
                      </div>
                      {hasWorldAccess && (
                        <div className="mt-1 inline-flex items-center gap-1 text-[10px] text-emerald-300">
                          <Check className="w-3 h-3" />
                          <span>{labels.unlocked}</span>
                        </div>
                      )}
                      {hasCharacter && typeof nextAutoSaveMs === 'number' && (
                        <div className="mt-1.5 pt-1.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono tabular-nums text-slate-400">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-cyan-400" />
                            {labels.autoSaveIn}
                          </span>
                          <span className="text-cyan-300 font-semibold">{formatCountdown(nextAutoSaveMs)}</span>
                        </div>
                      )}
                    </div>

                    {/* Mobile language picker */}
                    <div className="sm:hidden px-3.5 py-2 border-b border-slate-800 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5" /> Language
                      </span>
                      <div className="flex gap-1">
                        {(['vi', 'en', 'de'] as AppLanguage[]).map(lang => (
                          <button
                            key={lang}
                            type="button"
                            disabled={isRepentanceLocked}
                            onClick={() => onChangeLanguage(lang)}
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase disabled:opacity-40 disabled:cursor-not-allowed ${
                              language === lang ? 'bg-amber-500/30 text-amber-200' : 'text-slate-400'
                            }`}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                    </div>

                    {hasCharacter && (
                      <div className="py-1 border-b border-slate-800">
                        <button
                          type="button"
                          onClick={() => {
                            setMenuOpen(false);
                            onCloudSave();
                          }}
                          disabled={isCloudSaving}
                          className="w-full px-3.5 py-2 flex items-center gap-2.5 text-xs text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <CloudUpload className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{labels.save}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMenuOpen(false);
                            onCloudLoad();
                          }}
                          disabled={isCloudLoading}
                          className="w-full px-3.5 py-2 flex items-center gap-2.5 text-xs text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          <CloudDownload className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{labels.load}</span>
                        </button>
                      </div>
                    )}

                    <div className="py-1 border-b border-slate-800">
                      <button
                        type="button"
                        disabled={isRepentanceLocked}
                        onClick={() => {
                          setMenuOpen(false);
                          onCreateNewCharacter();
                        }}
                        className="w-full px-3.5 py-2 flex items-center gap-2.5 text-xs text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <UserPlus className="w-3.5 h-3.5 text-amber-400" />
                        <span>{labels.newChar}</span>
                      </button>
                      {hasCharacter && (
                        <>
                          <button
                            type="button"
                            disabled={isRepentanceLocked}
                            onClick={() => {
                              setMenuOpen(false);
                              onResetSave();
                            }}
                            className="w-full px-3.5 py-2 flex items-center gap-2.5 text-xs text-amber-200 hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
                            <span>{labels.reset}</span>
                          </button>
                          <button
                            type="button"
                            disabled={isRepentanceLocked}
                            onClick={() => {
                              setMenuOpen(false);
                              onDeleteCharacter();
                            }}
                            className="w-full px-3.5 py-2 flex items-center gap-2.5 text-xs text-rose-300 hover:bg-rose-950/50 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                            <span>{labels.deleteChar}</span>
                          </button>
                        </>
                      )}
                    </div>

                    <div className="py-1">
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          onSignOut();
                        }}
                        className="w-full px-3.5 py-2 flex items-center gap-2.5 text-xs text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5 text-slate-400" />
                        <span>{labels.signOut}</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{labels.signIn}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
