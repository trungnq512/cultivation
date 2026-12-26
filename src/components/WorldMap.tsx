import React, { useMemo, useState } from 'react';
import {
  Home,
  Swords,
  Landmark,
  Sparkles,
  Store,
  Compass,
  Coins,
  BookOpen,
  Shield,
  Zap,
  Heart,
  ChevronRight,
  Lock,
  Award,
  Flame,
  Snowflake,
  Mountain,
  Skull,
  Orbit,
  Play,
  Square,
  Moon
} from 'lucide-react';
import { CultivatorState } from '../types/cultivation';
import {
  MAGICKA_REALMS,
  CORPORIA_REALMS,
  SWORD_QI_REALMS,
  SOUL_REALMS
} from '../utils/cultivationData';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { CoreType } from '../features/cores/types';
import {
  TEMPERING_ENVIRONMENTS,
  DISCIPLE_RANKS,
  FIFTY_SECTS,
  HazardType
} from '../features/sects/sectData';
import { UnifiedAvatarPreview } from './UnifiedAvatarPreview';
import { WorldLocation } from './TopBar';
import heroBannerImg from '../assets/images/overmortal_hero_banner_1791174702936.jpg';
import cauldronImg from '../assets/images/overmortal_spirit_cauldron_1791174726895.jpg';
import foxImg from '../assets/images/overmortal_beast_fox_1791174738917.jpg';
import secludedSanctuaryImg from '../assets/images/secluded_idle_sanctuary_1798261248337.jpg';
import journeyStarfieldImg from '../assets/images/journey_abyssal_starfield_1798261245988.jpg';

interface WorldMapProps {
  cultivator: CultivatorState;
  isDestinyLocked?: boolean;
  onSelectLocation: (loc: WorldLocation) => void;
  onAttemptRestrictedLocation?: (locationName: string) => void;
  onOpenShop?: () => void;
  onSelectTemperingEnv?: (envId: string | null) => void;
}

const CORE_ORDER: CoreType[] = ['PHAP_TU', 'THE_TU', 'KHI_TU', 'HON_TU'];

export const WorldMap: React.FC<WorldMapProps> = ({
  cultivator,
  isDestinyLocked = false,
  onSelectLocation,
  onAttemptRestrictedLocation,
  onOpenShop,
  onSelectTemperingEnv
}) => {
  const [envScope, setEnvScope] = useState<'ALL' | 'OPEN' | 'ORTHODOX' | 'DEMONIC'>('ALL');
  const [hazardFilter, setHazardFilter] = useState<'ALL' | HazardType>('ALL');
  const lang = cultivator.language || 'vi';
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;
  const stats = calculateCultivatorStats(cultivator);

  const corporiaMajor = Math.max(0, cultivator.cores?.cores?.THE_TU?.majorIndex ?? cultivator.corporia?.majorIndex ?? 0);
  const activeEnvId = cultivator.corporiaTraining?.activeEnvId || null;
  const activeEnv = TEMPERING_ENVIRONMENTS.find(e => e.id === activeEnvId) || null;
  const joinedSect = FIFTY_SECTS.find(s => s.id === cultivator.sectId) || null;
  const playerDiscipleRank = cultivator.discipleRank ?? 0;

  const filteredEnvs = useMemo(() => {
    return TEMPERING_ENVIRONMENTS.filter(env => {
      if (envScope === 'OPEN' && env.sectAlignmentLock !== null) return false;
      if (envScope === 'ORTHODOX' && env.sectAlignmentLock !== 'ORTHODOX') return false;
      if (envScope === 'DEMONIC' && env.sectAlignmentLock !== 'DEMONIC') return false;
      if (hazardFilter !== 'ALL' && env.hazardType !== hazardFilter) return false;
      return true;
    });
  }, [envScope, hazardFilter]);

  const getCoreRealmInfo = (type: CoreType, majorIndex: number, subLevel: number) => {
    if (majorIndex < 0) {
      return type === 'THE_TU'
        ? msg('Phàm Thân', 'Mortal Body', 'Sterblicher Körper')
        : msg('Phàm Nhân', 'Mortal', 'Sterblicher');
    }
    const table =
      type === 'THE_TU'
        ? CORPORIA_REALMS
        : type === 'KHI_TU'
        ? SWORD_QI_REALMS
        : type === 'HON_TU'
        ? SOUL_REALMS
        : MAGICKA_REALMS;
    const realm = table[Math.min(majorIndex, table.length - 1)] || table[0];
    const realmName = lang === 'vi' ? realm.vietnameseName : lang === 'de' ? realm.germanName : realm.name;
    return `${realmName} · ${subLevel || 1}`;
  };

  const coreMap = cultivator.cores?.cores;
  const unlockedCores = coreMap
    ? CORE_ORDER.map(type => coreMap[type]).filter(c => c && c.state !== 'LOCKED')
    : [];

  const readyPlots = (cultivator.herbPlots || []).filter(p => {
    if (!p.seedId || !p.plantedAt) return false;
    return (Date.now() - p.plantedAt) / 1000 >= p.duration;
  }).length;

  const claimableMissions = (cultivator.sectMissions || []).filter(m => m.completed && !m.claimed).length;

  const physiqueTitle =
    lang === 'en'
      ? cultivator.specialPhysique?.englishName || 'Mortal Body'
      : lang === 'de'
      ? cultivator.specialPhysique?.germanName || cultivator.specialPhysique?.englishName || 'Sterblicher Körper'
      : cultivator.specialPhysique?.name || 'Phàm Thân';

  const text = {
    worldTitle: msg('Cửu Châu Tiên Giới', 'Nine Provinces Realm', 'Neun-Provinzen-Welt'),
    worldSubtitle: msg(
      'Chọn địa điểm trên bản đồ để tu luyện, tôi luyện nhục thân, thám hiểm Ngoại Vực hoặc lĩnh thưởng tông môn.',
      'Select a destination to cultivate, temper your body, explore the Outer Realm, or visit your sect.',
      'Wähle einen Ort zum Kultivieren, Abhärten, Erkunden oder Handeln.'
    ),
    dongfuTitle: msg('Động Phủ Tu Luyện', 'Cave Abode (Dongfu)', 'Höhlenresidenz'),
    dongfuDesc: msg(
      'Bế quan thổ nạp, đột phá Cảnh Giới, quản lý Dược Viên, Luyện Đan, Công Pháp & Linh Thú.',
      'Circulate Qi, advance your Realms, manage Herb Garden, Alchemy, Techniques & Spirit Beast.',
      'Kultiviere Qi, steigere deine Reiche, braue Pillen und verbessere Techniken.'
    ),
    dongfuAction: msg('Tiến Vào Động Phủ', 'Enter Dongfu', 'Betreten'),
    realmTitle: msg('Ngoại Vực Thám Hiểm', 'Outer Realm', 'Äußeres Reich'),
    realmDesc: msg(
      'Khiêu chiến 72 vùng Ngoại Vực (0–100.000.000 lực chiến) chia theo 4 cấp độ sức mạnh để thu thập tu vi, linh thạch và dược liệu quý.',
      'Battle across 72 ranked Outer Realm sub-zones (0 to 100,000,000 Rec. Power) for EXP, spirit stones, and rare loot.',
      'Kämpfe in 72 Zonen des Äußeren Reiches (0–100 Mio. Kraft) für EXP, Geiststeine und Beute.'
    ),
    realmAction: msg('Tiến Vào Ngoại Vực', 'Enter Outer Realm', 'Erkunden'),
    sectTitle: msg('Tông Môn & Phường Thị', 'Sect & Marketplace', 'Sekte & Markt'),
    sectDesc: msg(
      'Nhận thưởng nhiệm vụ tông môn, giao dịch đan dược, hạt giống, đan phương và trang bị tại Phường Thị.',
      'Claim sect mission rewards and trade pills, seeds, recipes, and spiritual gear.',
      'Erfülle Sektenmissionen und handle im Marktplatz.'
    ),
    sectAction: msg('Vào Tông Môn', 'Visit Sect', 'Zur Sekte'),
    outerTitle: msg('Huyền Thiên Cổ Điện', 'Ancient Sky Sanctum', 'Uralter Himmelstempel'),
    outerDesc: msg(
      'Khu vực thượng cổ dành cho đạo hữu sở hữu Thiên Đạo Lệnh (có thể nhận miễn phí trong Kỳ Trân Các).',
      'Higher-tier sanctum unlocked with the World Access Pass (available in the Shop).',
      'Höheres Reich für Inhaber des Himmels-Passes.'
    ),
    enter: msg('Mở Khóa / Vào', 'Enter', 'Betreten'),
    stones: msg('Linh Thạch', 'Spirit Stones', 'Geiststeine'),
    daoPoints: msg('Đạo Điểm', 'Dao Points', 'Dao-Punkte'),
    contrib: msg('Cống Hiến', 'Contribution', 'Beitrag'),
    qiRate: msg('Tụ Khí', 'Qi/s', 'Qi-Rate'),
    dharmaAtk: msg('Pháp Công', 'Dharma ATK', 'Magicka-ANG'),
    physAtk: msg('Thể Công', 'Body ATK', 'Körper-ANG'),
    defense: msg('Phòng', 'DEF', 'VER')
  };

  const handleEnterRestricted = () => {
    if (cultivator.hasPurchasedWorldAccess) {
      onSelectLocation('EXPEDITION');
    } else if (onAttemptRestrictedLocation) {
      onAttemptRestrictedLocation(text.outerTitle);
    } else if (onOpenShop) {
      onOpenShop();
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Hero Banner with Cultivator Overview */}
      <section className="relative rounded-2xl overflow-hidden border border-amber-500/30 bg-slate-900 shadow-2xl">
        <div className="absolute inset-0">
          <img
            src={heroBannerImg}
            alt="Cultivation World"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050b11]/95 via-[#050b11]/80 to-[#050b11]/55" />
        </div>

        <div className="relative z-10 p-5 sm:p-7 flex flex-col md:flex-row items-center gap-6">
          {/* Avatar */}
          <div className="shrink-0 flex flex-col items-center gap-2">
            <div className="w-28 h-28 rounded-2xl bg-slate-950/80 border border-amber-500/40 flex items-center justify-center overflow-hidden shadow-inner">
              <UnifiedAvatarPreview
                appearance={cultivator.appearance}
                mode="PORTRAIT"
              />
            </div>
            <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/30 text-amber-200 text-[10px] font-semibold uppercase tracking-wider">
              {physiqueTitle}
            </span>
          </div>

          {/* Cultivator Info & Stats */}
          <div className="flex-1 w-full text-center md:text-left flex flex-col gap-3">
            <div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-1">
                <span className="text-[10px] uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" />
                  {text.worldTitle}
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-100">
                {cultivator.name}
              </h1>
              <p className="text-xs text-slate-300 mt-0.5">
                {cultivator.title || msg('Tán Tu Nhập Đạo', 'Wandering Cultivator', 'Wandernder Kultivierer')} · {text.worldSubtitle}
              </p>
            </div>

            {/* All Unlocked Cultivation Cores (Synced 1-4) */}
            <div className={`grid grid-cols-1 ${unlockedCores.length >= 2 ? 'sm:grid-cols-2' : ''} gap-2.5`}>
              {unlockedCores.map(core => {
                const maxExp = Math.max(1, core.maxExp || 100);
                const curExp = core.currentExp || 0;
                const progress = core.majorIndex >= 0 ? Math.min(100, Math.round((curExp / maxExp) * 100)) : 0;
                const coreName =
                  lang === 'en'
                    ? core.englishName
                    : lang === 'de'
                    ? (core.germanName || core.englishName)
                    : core.vietnameseName;
                const realmLabel = getCoreRealmInfo(core.type, core.majorIndex, core.subLevel);

                return (
                  <div
                    key={core.type}
                    className="p-2.5 rounded-xl bg-slate-950/75 border border-slate-800/90"
                    style={{ borderColor: `${core.color}44` }}
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1 gap-2">
                      <span className="font-semibold truncate" style={{ color: core.color }}>
                        {coreName}: {realmLabel}
                      </span>
                      <span className="font-mono text-slate-200 shrink-0">
                        {core.state === 'DORMANT'
                          ? msg('Ngủ Đông', 'Dormant', 'Ruhend')
                          : `${progress}%`}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full transition-all duration-300"
                        style={{ width: `${progress}%`, backgroundColor: core.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Currency & Vital Strip */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1 text-xs">
              <div className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-slate-400">{text.stones}:</span>
                <span className="font-mono font-bold text-amber-300">{cultivator.spiritStones.toLocaleString()}</span>
              </div>
              <div className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-slate-400">{text.daoPoints}:</span>
                <span className="font-mono font-bold text-cyan-300">{cultivator.daoPoints.toLocaleString()}</span>
              </div>
              <div className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-slate-400">{text.contrib}:</span>
                <span className="font-mono font-bold text-emerald-300">{cultivator.sectContribution.toLocaleString()}</span>
              </div>
              <div className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-slate-400">{text.qiRate}:</span>
                <span className="font-mono font-bold text-purple-300">+{stats.qiRatePerSec.toFixed(1)}/s</span>
              </div>
            </div>
          </div>

          {/* Quick Combat Stat Box */}
          <div className="w-full md:w-44 shrink-0 grid grid-cols-2 md:grid-cols-1 gap-2 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Heart className="w-3 h-3 text-rose-400" /> HP
              </span>
              <span className="font-mono text-slate-100 font-semibold">{stats.maxVitality}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" /> {text.dharmaAtk}
              </span>
              <span className="font-mono text-cyan-200 font-semibold">{stats.dharmaAtk}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Swords className="w-3 h-3 text-amber-400" /> {text.physAtk}
              </span>
              <span className="font-mono text-amber-200 font-semibold">{stats.physAtk}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Shield className="w-3 h-3 text-emerald-400" /> {text.defense}
              </span>
              <span className="font-mono text-emerald-200 font-semibold">{stats.physDef + stats.dharmaDef}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Destinations Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* 1. Dongfu (Cave Abode) */}
        <button
          type="button"
          onClick={() => onSelectLocation('DONGFU')}
          className="group relative text-left rounded-2xl overflow-hidden bg-slate-900/90 border border-cyan-500/30 hover:border-cyan-400 transition-all duration-200 shadow-xl hover:-translate-y-0.5 flex flex-col cursor-pointer"
        >
          <div className="h-36 w-full relative overflow-hidden bg-slate-950">
            <img
              src={cauldronImg}
              alt="Dongfu"
              className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
            <div className="absolute top-3 left-3 p-2 rounded-xl bg-slate-950/80 border border-cyan-500/40 text-cyan-300">
              <Home className="w-5 h-5" />
            </div>
            {readyPlots > 0 && (
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-emerald-500 text-slate-950 text-[10px] font-bold">
                {readyPlots} {msg('Dược thảo chín', 'Herbs Ready', 'Kräuter reif')}
              </div>
            )}
          </div>
          <div className="p-5 flex-1 flex flex-col gap-2.5">
            <h2 className="font-serif text-lg font-bold text-cyan-200 group-hover:text-cyan-100">
              {text.dongfuTitle}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed flex-1">
              {text.dongfuDesc}
            </p>
            <div className="pt-2 flex items-center justify-between text-xs font-semibold text-cyan-300 border-t border-slate-800/80">
              <span>{text.dongfuAction}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>

        {/* 2. Outer Realm Expedition */}
        <button
          type="button"
          onClick={() => onSelectLocation('EXPEDITION')}
          className="group relative text-left rounded-2xl overflow-hidden bg-slate-900/90 border border-amber-500/30 hover:border-amber-400 transition-all duration-200 shadow-xl hover:-translate-y-0.5 flex flex-col cursor-pointer"
        >
          <div className="h-36 w-full relative overflow-hidden bg-slate-950">
            <img
              src={foxImg}
              alt="Outer Realm"
              className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
            <div className="absolute top-3 left-3 p-2 rounded-xl bg-slate-950/80 border border-amber-500/40 text-amber-300">
              <Swords className="w-5 h-5" />
            </div>
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-amber-500/90 text-slate-950 text-[10px] font-bold">
              {cultivator.totalMonstersSlain} {msg('Đã trảm', 'Slain', 'Besiegt')}
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col gap-2.5">
            <h2 className="font-serif text-lg font-bold text-amber-200 group-hover:text-amber-100">
              {text.realmTitle}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed flex-1">
              {text.realmDesc}
            </p>
            <div className="pt-2 flex items-center justify-between text-xs font-semibold text-amber-300 border-t border-slate-800/80">
              <span>{text.realmAction}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>

        {/* 3. Sect & Marketplace */}
        <button
          type="button"
          onClick={() => onSelectLocation('SECT')}
          className="group relative text-left rounded-2xl overflow-hidden bg-slate-900/90 border border-emerald-500/30 hover:border-emerald-400 transition-all duration-200 shadow-xl hover:-translate-y-0.5 flex flex-col cursor-pointer"
        >
          <div className="h-36 w-full relative overflow-hidden bg-slate-950">
            <img
              src={heroBannerImg}
              alt="Sect Marketplace"
              className="w-full h-full object-cover object-right opacity-65 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
            <div className="absolute top-3 left-3 p-2 rounded-xl bg-slate-950/80 border border-emerald-500/40 text-emerald-300">
              <Landmark className="w-5 h-5" />
            </div>
            {claimableMissions > 0 && (
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-emerald-500 text-slate-950 text-[10px] font-bold">
                {claimableMissions} {msg('Thưởng chờ nhận', 'Rewards Ready', 'Belohnungen')}
              </div>
            )}
          </div>
          <div className="p-5 flex-1 flex flex-col gap-2.5">
            <h2 className="font-serif text-lg font-bold text-emerald-200 group-hover:text-emerald-100">
              {text.sectTitle}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed flex-1">
              {text.sectDesc}
            </p>
            <div className="pt-2 flex items-center justify-between text-xs font-semibold text-emerald-300 border-t border-slate-800/80">
              <span>{text.sectAction}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>
      </section>

      {/* Featured Modes: Secluded Idle Sanctuary & Cultivation Journey */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* 4. Secluded Idle Sanctuary */}
        <button
          type="button"
          onClick={() => onSelectLocation('IDLE')}
          className="group relative text-left rounded-2xl overflow-hidden bg-slate-900/90 border border-cyan-500/35 hover:border-cyan-400 transition-all duration-200 shadow-xl hover:-translate-y-0.5 flex flex-col cursor-pointer"
        >
          <div className="h-32 w-full relative overflow-hidden bg-slate-950">
            <img
              src={secludedSanctuaryImg}
              alt="Secluded Idle Sanctuary"
              className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/35 to-transparent" />
            <div className="absolute top-3 left-3 p-2 rounded-xl bg-slate-950/80 border border-cyan-500/40 text-cyan-300">
              <Moon className="w-5 h-5" />
            </div>
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-cyan-500/90 text-slate-950 text-[10px] font-bold">
              +50% EXP · 2× Sta
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col gap-2">
            <h2 className="font-serif text-lg font-bold text-cyan-200 group-hover:text-cyan-100">
              {msg('Bế Quan Tĩnh Tu (Treo Máy)', 'Secluded Idle Sanctuary', 'Abgeschiedener Ruhemodus')}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed flex-1">
              {msg(
                'Nhập định trong tịnh thất linh tuyền với +50% tốc độ tụ khí, rèn thể và x2 tốc độ hồi Thể Lực.',
                'Enter deep meditation in a dedicated sanctuary for +50% Qi & Body EXP rate and 2× Stamina recovery.',
                'Meditiere abgeschieden für +50% Qi- & Körper-EXP-Rate und doppelte Ausdauer-Erholung.'
              )}
            </p>
            <div className="pt-2 flex items-center justify-between text-xs font-semibold text-cyan-300 border-t border-slate-800/80">
              <span>{msg('Bắt Đầu Bế Quan', 'Enter Seclusion', 'Ruhemodus starten')}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>

        {/* 5. Cultivation Journey (Outer Space & Realms) */}
        <button
          type="button"
          onClick={() => onSelectLocation('JOURNEY')}
          className="group relative text-left rounded-2xl overflow-hidden bg-slate-900/90 border border-purple-500/35 hover:border-purple-400 transition-all duration-200 shadow-xl hover:-translate-y-0.5 flex flex-col cursor-pointer"
        >
          <div className="h-32 w-full relative overflow-hidden bg-slate-950">
            <img
              src={journeyStarfieldImg}
              alt="Cultivation Journey"
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/35 to-transparent" />
            <div className="absolute top-3 left-3 p-2 rounded-xl bg-slate-950/80 border border-purple-500/40 text-purple-300">
              <Compass className="w-5 h-5" />
            </div>
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-purple-500/90 text-slate-950 text-[10px] font-bold">
              {msg('Du Hành Tinh Hải', 'Outer Space & Realms', 'Sternenreise')}
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col gap-2">
            <h2 className="font-serif text-lg font-bold text-purple-200 group-hover:text-purple-100">
              {msg('Du Hành Thiên Địa & Tinh Không', 'Cultivation Journey', 'Kultivierungsreise')}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed flex-1">
              {msg(
                'Chọn bản đồ tinh hải để phiêu lưu 10 chặng — chạm trán dị thú, cao nhân & đàn Thiên Mệnh theo Nhân Quả, Phúc Duyên và Thiên Đạo Chú Ý.',
                'Select a realm or outer-space map for a 10-step adventure where events, beasts, NPCs, and Destiny Altars scale with Karma, Luck & Heaven Attention.',
                'Wähle eine Sternenkarte für ein 10-Etappen-Abenteuer beeinflusst von Karma, Glück & Himmelsblick.'
              )}
            </p>
            <div className="pt-2 flex items-center justify-between text-xs font-semibold text-purple-300 border-t border-slate-800/80">
              <span>{msg('Khởi Hành Phiêu Lưu', 'Begin Journey', 'Reise beginnen')}</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>
      </section>

      {/* Secondary Row: Ancient Sanctum + Quick Shop Shortcut */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={handleEnterRestricted}
          className="p-4 rounded-xl bg-slate-900/75 border border-purple-500/25 hover:border-purple-400/60 transition-colors flex items-center justify-between gap-4 text-left cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0">
              {cultivator.hasPurchasedWorldAccess ? <Sparkles className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div className="min-w-0">
              <div className="font-serif text-sm font-bold text-purple-200 truncate">
                {text.outerTitle}
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2">{text.outerDesc}</p>
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-200 text-xs font-semibold shrink-0">
            {text.enter}
          </span>
        </button>

        {onOpenShop && (
          <button
            type="button"
            onClick={onOpenShop}
            className="p-4 rounded-xl bg-slate-900/75 border border-amber-500/25 hover:border-amber-400/60 transition-colors flex items-center justify-between gap-4 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-300 shrink-0">
                <Store className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-serif text-sm font-bold text-amber-200 truncate">
                  {isDestinyLocked
                    ? msg('Kỳ Trân Các & Đan Tư Chất', 'Treasure Pavilion & Aptitude Pills', 'Schatzhaus & Begabungspillen')
                    : msg('Kỳ Trân Các & Lượt Thiên Mệnh', 'Treasure Pavilion & Destiny Rolls', 'Schatzhaus & Schicksalswürfe')}
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 tabular-nums">
                  {isDestinyLocked
                    ? msg(
                        `Tư Chất cộng thêm: +${Math.min(5, Math.floor((cultivator.aptitudePillProgressPercent || 0) / 100))}/5 (${cultivator.aptitudePillProgressPercent || 0}%). Nhận 5 bậc Đan Tư Chất tại đây.`,
                        `Bonus Aptitude: +${Math.min(5, Math.floor((cultivator.aptitudePillProgressPercent || 0) / 100))}/5 (${cultivator.aptitudePillProgressPercent || 0}%). Claim 5 tiers of Aptitude Pills.`,
                        `Bonus-Begabung: +${Math.min(5, Math.floor((cultivator.aptitudePillProgressPercent || 0) / 100))}/5 (${cultivator.aptitudePillProgressPercent || 0}%).`
                      )
                    : msg(
                        `Đang có ${cultivator.availableDestinyRolls || 0} lượt quay Thiên Mệnh. Nhận gói dùng thử miễn phí tại đây.`,
                        `${cultivator.availableDestinyRolls || 0} destiny rolls available. Claim demo packs inside.`,
                        `${cultivator.availableDestinyRolls || 0} Schicksalswürfe verfügbar. Demo-Pakete hier abholen.`
                      )}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-amber-400 shrink-0" />
          </button>
        )}
      </section>

      {/* 50 Extreme Tempering Environments World Map Selector */}
      <section className="rounded-2xl bg-slate-900/90 border border-amber-500/30 p-5 flex flex-col gap-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-lg font-bold text-amber-200 flex items-center gap-2">
              <Mountain className="w-5 h-5 text-amber-400" />
              <span>
                {msg(
                  'Bản Đồ 50 Vùng Tôi Luyện Nhục Thân',
                  'World Map: 50 Extreme Tempering Environments',
                  'Weltkarte: 50 Abhärtungszonen'
                )}
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {msg(
                'Chọn trực tiếp vùng cực hạn để rèn Thể Tu. 26 Thánh Địa Tông Môn yêu cầu gia nhập Chính/Ma Tông và thăng cấp Đệ Tử.',
                'Select an extreme zone directly to temper Corporia. 26 Sect Sanctums require Orthodox/Demonic membership and Disciple Rank.',
                'Wähle eine Extremzone zur Körperabhärtung. 26 Sektenzonen erfordern Sektenmitgliedschaft & Rang.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {joinedSect ? (
              <span className="text-xs text-emerald-300 font-medium">
                {lang === 'vi' ? joinedSect.vietnameseName : joinedSect.name} ·{' '}
                {lang === 'vi'
                  ? DISCIPLE_RANKS[playerDiscipleRank]?.vietnameseName
                  : DISCIPLE_RANKS[playerDiscipleRank]?.name}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onSelectLocation('SECT')}
                className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-xs font-semibold text-emerald-200 cursor-pointer"
              >
                {msg('Chưa Nhập Tông · Vào Tông Môn', 'No Sect · Join Sect', 'Keine Sekte · Beitreten')}
              </button>
            )}
          </div>
        </div>

        {/* Active Zone Status Strip */}
        {activeEnv && (
          <div className="p-3.5 rounded-xl bg-amber-950/35 border border-amber-400/50 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Flame className="w-5 h-5 text-amber-300 shrink-0 animate-pulse" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-amber-200 truncate">
                  {msg('Đang tôi luyện:', 'Currently Tempering:', 'Aktiv:')}{' '}
                  {lang === 'vi' ? activeEnv.vietnameseName : lang === 'de' ? activeEnv.germanName : activeEnv.name}
                </div>
                <div className="text-[11px] text-slate-300 tabular-nums">
                  +{activeEnv.bodyExpPerTick} {msg('Thể Tu/s', 'Body EXP/s', 'Körper-EXP/s')} · +
                  {activeEnv.temperingPointsPerTick} {msg('Điểm Rèn/s', 'Temp Pts/s', 'Pkt/s')} · -
                  {activeEnv.damagePerTick} {msg('Khí Huyết/s', 'HP/s', 'LP/s')}
                </div>
              </div>
            </div>
            {onSelectTemperingEnv && (
              <button
                type="button"
                onClick={() => onSelectTemperingEnv(null)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-xs font-semibold text-rose-200 cursor-pointer"
              >
                <Square className="w-3 h-3" />
                <span>{msg('Rời Vùng Tôi Luyện', 'Leave Zone', 'Verlassen')}</span>
              </button>
            )}
          </div>
        )}

        {/* Scope & Hazard Filters */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['ALL', msg('Tất Cả (50)', 'All (50)', 'Alle (50)')],
                ['OPEN', msg('Thế Giới Tự Do (24)', 'Open World (24)', 'Offen (24)')],
                ['ORTHODOX', msg('Chính Đạo Tông Môn (13)', 'Orthodox Sect (13)', 'Orthodox (13)')],
                ['DEMONIC', msg('Ma Đạo Cấm Địa (13)', 'Demonic Sect (13)', 'Dämonisch (13)')]
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setEnvScope(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  envScope === key
                    ? 'bg-amber-500/25 text-amber-200 border border-amber-400/50'
                    : 'bg-slate-950/70 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1">
            {(['ALL', 'LAVA', 'ICE', 'GRAVITY', 'THUNDER', 'POISON', 'VOID'] as const).map(hz => (
              <button
                key={hz}
                type="button"
                onClick={() => setHazardFilter(hz)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  hazardFilter === hz
                    ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40'
                    : 'bg-slate-950/60 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {hz}
              </button>
            ))}
          </div>
        </div>

        {/* 50-Zone Interactive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
          {filteredEnvs.map(env => {
            const isActive = activeEnvId === env.id;
            const alignmentOk = !env.sectAlignmentLock || cultivator.sectAlignment === env.sectAlignmentLock;
            const rankOk = !env.sectAlignmentLock || playerDiscipleRank >= env.minDiscipleRank;
            const realmOk = corporiaMajor >= env.minCorporiaMajor;
            const canEnter = alignmentOk && rankOk && realmOk;
            const reqRank = DISCIPLE_RANKS[env.minDiscipleRank] || DISCIPLE_RANKS[0];
            const reqRealm = CORPORIA_REALMS[Math.min(CORPORIA_REALMS.length - 1, env.minCorporiaMajor)] || CORPORIA_REALMS[0];

            const HazardIcon =
              env.hazardType === 'LAVA'
                ? Flame
                : env.hazardType === 'ICE'
                ? Snowflake
                : env.hazardType === 'GRAVITY'
                ? Mountain
                : env.hazardType === 'THUNDER'
                ? Zap
                : env.hazardType === 'POISON'
                ? Skull
                : Orbit;

            return (
              <div
                key={env.id}
                className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 transition-colors ${
                  isActive
                    ? 'bg-amber-500/15 border-amber-400'
                    : canEnter
                    ? 'bg-slate-950/75 border-slate-800 hover:border-slate-600'
                    : 'bg-slate-950/45 border-slate-800/70 opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-700/80 text-amber-300 shrink-0">
                      <HazardIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-serif font-bold text-slate-100 truncate">
                        #{env.index} · {lang === 'vi' ? env.vietnameseName : lang === 'de' ? env.germanName : env.name}
                      </div>
                      <div className="text-[11px] text-slate-400 tabular-nums">
                        {env.hazardType} · Tier {env.tier}
                        {env.sectAlignmentLock && (
                          <> · {env.sectAlignmentLock === 'ORTHODOX' ? msg('Chính Đạo', 'Orthodox', 'Orthodox') : msg('Ma Đạo', 'Demonic', 'Dämonisch')}</>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-300 tabular-nums">
                  +{env.bodyExpPerTick} EXP/s · +{env.temperingPointsPerTick} {msg('Rèn/s', 'Pts/s', 'Pkt/s')} · -{env.damagePerTick} HP/s
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                  <div className="text-[10px] text-slate-400 truncate">
                    {!alignmentOk
                      ? msg(
                          `Cần tông ${env.sectAlignmentLock === 'ORTHODOX' ? 'Chính Đạo' : 'Ma Đạo'}`,
                          `Needs ${env.sectAlignmentLock} Sect`,
                          `Benötigt ${env.sectAlignmentLock}`
                        )
                      : !rankOk
                      ? msg(
                          `Cần ${reqRank.vietnameseName}`,
                          `Needs ${reqRank.name}`,
                          `Benötigt ${reqRank.germanName}`
                        )
                      : !realmOk
                      ? msg(
                          `Cần Thể Tu ${reqRealm.vietnameseName}`,
                          `Needs ${reqRealm.name}`,
                          `Benötigt ${reqRealm.germanName}`
                        )
                      : msg('Đủ điều kiện tôi luyện', 'Ready to enter', 'Bereit')}
                  </div>

                  {onSelectTemperingEnv && (
                    <button
                      type="button"
                      disabled={!canEnter && !isActive}
                      onClick={() => onSelectTemperingEnv(isActive ? null : env.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 shrink-0 cursor-pointer disabled:cursor-not-allowed ${
                        isActive
                          ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40'
                          : canEnter
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isActive ? (
                        <>
                          <Square className="w-3 h-3" />
                          <span>{msg('Dừng', 'Stop', 'Stopp')}</span>
                        </>
                      ) : canEnter ? (
                        <>
                          <Play className="w-3 h-3" />
                          <span>{msg('Vào Rèn', 'Enter', 'Betreten')}</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-3 h-3" />
                          <span>{msg('Khóa', 'Locked', 'Gesperrt')}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
