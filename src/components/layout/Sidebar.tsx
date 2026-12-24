import React from 'react';
import { AppLanguage } from '../../types/character';
import { getT } from '../../utils/i18n';
import { 
  User, 
  Palette, 
  Compass, 
  Sparkles, 
  Smile, 
  SunMedium, 
  FolderGit2, 
  Settings,
  ShieldCheck
} from 'lucide-react';

export type ActiveTab = 
  | 'CHARACTER'
  | 'APPEARANCE'
  | 'STAGE_A'
  | 'STAGE_B'
  | 'EMOTIONS'
  | 'POSES'
  | 'ASSETS'
  | 'SETTINGS';

interface SidebarProps {
  activeTab: ActiveTab;
  language: AppLanguage;
  canonicalOverviewReady: boolean;
  canonicalPortraitReady: boolean;
  onSelectTab: (tab: ActiveTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  language,
  canonicalOverviewReady,
  canonicalPortraitReady,
  onSelectTab
}) => {
  const t = getT(language);

  const navItems = [
    {
      id: 'CHARACTER' as const,
      label: t.nav.character,
      icon: User,
      color: 'text-blue-400'
    },
    {
      id: 'APPEARANCE' as const,
      label: t.nav.appearance,
      icon: Palette,
      color: 'text-emerald-400'
    },
    {
      id: 'STAGE_A' as const,
      label: t.nav.stageA,
      icon: Compass,
      color: 'text-amber-400',
      badge: canonicalOverviewReady ? 'CANONICAL' : undefined,
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40'
    },
    {
      id: 'STAGE_B' as const,
      label: t.nav.stageB,
      icon: Sparkles,
      color: 'text-cyan-400',
      badge: canonicalPortraitReady ? 'APPROVED' : undefined,
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
    },
    {
      id: 'EMOTIONS' as const,
      label: t.nav.emotions,
      icon: Smile,
      color: 'text-pink-400'
    },
    {
      id: 'POSES' as const,
      label: t.nav.poses,
      icon: SunMedium,
      color: 'text-indigo-400'
    },
    {
      id: 'ASSETS' as const,
      label: t.nav.assets,
      icon: FolderGit2,
      color: 'text-purple-400'
    },
    {
      id: 'SETTINGS' as const,
      label: t.nav.settings,
      icon: Settings,
      color: 'text-slate-400'
    }
  ];

  return (
    <aside className="w-full md:w-64 shrink-0 bg-slate-950/80 border-r border-slate-800/80 p-3 sm:p-4 flex flex-col gap-2">
      <div className="px-3 py-2 text-[10px] font-mono tracking-wider text-slate-500 uppercase font-bold">
        Workflow Stages
      </div>

      <nav className="flex flex-col gap-1.5">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-800/90 text-slate-100 border border-slate-700/80 shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Icon className={`w-4 h-4 shrink-0 ${item.color}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-900 text-[10px] text-slate-500 text-center flex items-center justify-center gap-1.5 font-mono">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
        <span>Locked DNA Checksum Active</span>
      </div>
    </aside>
  );
};
