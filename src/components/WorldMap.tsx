import React from 'react';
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
  Award
} from 'lucide-react';
import { CultivatorState } from '../types/cultivation';
import { MAGICKA_REALMS, CORPORIA_REALMS } from '../utils/cultivationData';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { LpcAvatarPreview } from './LpcAvatarPreview';
import { DEFAULT_LPC_SELECTION } from '../utils/lpcCatalogHelper';
import heroBannerImg from '../assets/images/overmortal_hero_banner_1791174702936.jpg';
import cauldronImg from '../assets/images/overmortal_spirit_cauldron_1791174726895.jpg';
import foxImg from '../assets/images/overmortal_beast_fox_1791174738917.jpg';

interface WorldMapProps {
  cultivator: CultivatorState;
  onSelectLocation: (loc: 'WORLD_MAP' | 'DONGFU' | 'EXPEDITION' | 'SECT') => void;
  onAttemptRestrictedLocation?: (locationName: string) => void;
  onOpenShop?: () => void;
}

export const WorldMap: React.FC<WorldMapProps> = ({
  cultivator,
  onSelectLocation,
  onAttemptRestrictedLocation,
  onOpenShop
}) => {
  const lang = cultivator.language || 'vi';
  const stats = calculateCultivatorStats(cultivator);

  const magickaRealm =
    cultivator.magicka.majorIndex >= 0
      ? MAGICKA_REALMS[Math.min(cultivator.magicka.majorIndex, MAGICKA_REALMS.length - 1)]
      : null;
  const corporiaRealm =
    cultivator.corporia.majorIndex >= 0
      ? CORPORIA_REALMS[Math.min(cultivator.corporia.majorIndex, CORPORIA_REALMS.length - 1)]
      : null;

  const magickaLabel = magickaRealm
    ? `${lang === 'vi' ? magickaRealm.vietnameseName : lang === 'de' ? magickaRealm.germanName : magickaRealm.name} · ${cultivator.magicka.subLevel}`
    : lang === 'vi'
    ? 'Phàm Nhân'
    : 'Mortal';

  const corporiaLabel = corporiaRealm
    ? `${lang === 'vi' ? corporiaRealm.vietnameseName : lang === 'de' ? corporiaRealm.germanName : corporiaRealm.name} · ${cultivator.corporia.subLevel}`
    : lang === 'vi'
    ? 'Phàm Thân'
    : 'Mortal Body';

  const magickaProgress =
    cultivator.magicka.maxExp > 0
      ? Math.min(100, Math.round((cultivator.magicka.currentExp / cultivator.magicka.maxExp) * 100))
      : 0;

  const readyPlots = (cultivator.herbPlots || []).filter(p => {
    if (!p.seedId || !p.plantedAt) return false;
    return (Date.now() - p.plantedAt) / 1000 >= p.duration;
  }).length;

  const claimableMissions = (cultivator.sectMissions || []).filter(m => m.completed && !m.claimed).length;

  const text = {
    worldTitle: lang === 'vi' ? 'Cửu Châu Tiên Giới' : lang === 'de' ? 'Neun-Provinzen-Welt' : 'Nine Provinces Realm',
    worldSubtitle:
      lang === 'vi'
        ? 'Chọn địa điểm trên bản đồ để tu luyện, luyện đan, thám hiểm bí cảnh hoặc lĩnh thưởng tông môn.'
        : lang === 'de'
        ? 'Wähle einen Ort zum Kultivieren, Erkunden oder Handeln.'
        : 'Select a destination to cultivate, explore secret realms, or visit your sect.',
    dongfuTitle: lang === 'vi' ? 'Động Phủ Tu Luyện' : lang === 'de' ? 'Höhlenresidenz' : 'Cave Abode (Dongfu)',
    dongfuDesc:
      lang === 'vi'
        ? 'Bế quan thổ nạp, đột phá cảnh giới, quản lý Tứ Đại Tu Lộ, Dược Viên, Luyện Đan, Công Pháp & Linh Thú.'
        : lang === 'de'
        ? 'Kultiviere Qi, braue Pillen, pflege Kräuter und verbessere Techniken.'
        : 'Cultivate Qi, break through realms, manage Four Cores, Herb Garden, Alchemy, Techniques & Spirit Beast.',
    dongfuAction: lang === 'vi' ? 'Tiến Vào Động Phủ' : lang === 'de' ? 'Betreten' : 'Enter Dongfu',
    realmTitle: lang === 'vi' ? 'Bí Cảnh Thám Hiểm' : lang === 'de' ? 'Geheimes Reich' : 'Secret Realms',
    realmDesc:
      lang === 'vi'
        ? 'Khiêu chiến yêu thú Trúc Lâm Mê Vụ & Xích Viêm Hạp Cốc để thu thập tu vi, linh thạch và dược liệu quý.'
        : lang === 'de'
        ? 'Bekämpfe Bestien für EXP, Geiststeine und seltene Kräuter.'
        : 'Battle beasts in Misty Bamboo Forest & Crimson Gorge for EXP, spirit stones, and rare herbs.',
    realmAction: lang === 'vi' ? 'Xuất Phát Thám Hiểm' : lang === 'de' ? 'Erkunden' : 'Enter Realm',
    sectTitle: lang === 'vi' ? 'Tông Môn & Phường Thị' : lang === 'de' ? 'Sekte & Markt' : 'Sect & Marketplace',
    sectDesc:
      lang === 'vi'
        ? 'Nhận thưởng nhiệm vụ tông môn, giao dịch đan dược, hạt giống và trang bị linh bảo tại Phường Thị.'
        : lang === 'de'
        ? 'Erfülle Sektenmissionen und handle im Marktplatz.'
        : 'Claim sect mission rewards and trade pills, seeds, and spiritual equipment.',
    sectAction: lang === 'vi' ? 'Vào Tông Môn' : lang === 'de' ? 'Zur Sekte' : 'Visit Sect',
    outerTitle: lang === 'vi' ? 'Huyền Thiên Cổ Điện' : lang === 'de' ? 'Uralter Himmelstempel' : 'Ancient Sky Sanctum',
    outerDesc:
      lang === 'vi'
        ? 'Khu vực thượng cổ dành cho đạo hữu sở hữu Thiên Đạo Lệnh (có thể nhận miễn phí trong Kỳ Trân Các).'
        : lang === 'de'
        ? 'Höheres Reich für Inhaber des Himmels-Passes.'
        : 'Higher-tier sanctum unlocked with the World Access Pass (available in the Shop).',
    enter: lang === 'vi' ? 'Mở Khóa / Vào' : lang === 'de' ? 'Betreten' : 'Enter',
    stones: lang === 'vi' ? 'Linh Thạch' : lang === 'de' ? 'Geiststeine' : 'Spirit Stones',
    daoPoints: lang === 'vi' ? 'Đạo Điểm' : lang === 'de' ? 'Dao-Punkte' : 'Dao Points',
    contrib: lang === 'vi' ? 'Cống Hiến' : lang === 'de' ? 'Beitrag' : 'Contribution',
    qiRate: lang === 'vi' ? 'Tụ Khí' : lang === 'de' ? 'Qi-Rate' : 'Qi/s'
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
              <LpcAvatarPreview
                lpcSelection={cultivator.appearance?.lpcSelection || DEFAULT_LPC_SELECTION}
                mode="PORTRAIT"
                showControls={false}
              />
            </div>
            <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/30 text-amber-200 text-[10px] font-semibold uppercase tracking-wider">
              {cultivator.specialPhysique?.name || 'Phàm Thân'}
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
                {cultivator.title || 'Tán Tu Nhập Đạo'} · {text.worldSubtitle}
              </p>
            </div>

            {/* Dual Path Realms */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-xl bg-slate-950/75 border border-cyan-500/25">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="text-cyan-300 font-semibold">Pháp Tu: {magickaLabel}</span>
                  <span className="font-mono text-cyan-200">{magickaProgress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-sky-300 transition-all duration-300"
                    style={{ width: `${magickaProgress}%` }}
                  />
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950/75 border border-amber-500/25 flex items-center justify-between">
                <span className="text-[11px] text-amber-300 font-semibold">Thể Tu: {corporiaLabel}</span>
                <span className="text-[11px] font-mono text-slate-300">
                  HP {stats.maxVitality}
                </span>
              </div>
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
                <Sparkles className="w-3 h-3 text-cyan-400" /> Pháp Công
              </span>
              <span className="font-mono text-cyan-200 font-semibold">{stats.dharmaAtk}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Swords className="w-3 h-3 text-amber-400" /> Thể Công
              </span>
              <span className="font-mono text-amber-200 font-semibold">{stats.physAtk}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 flex items-center gap-1">
                <Shield className="w-3 h-3 text-emerald-400" /> Phòng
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
                {readyPlots} Dược thảo chín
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

        {/* 2. Secret Realm Expedition */}
        <button
          type="button"
          onClick={() => onSelectLocation('EXPEDITION')}
          className="group relative text-left rounded-2xl overflow-hidden bg-slate-900/90 border border-amber-500/30 hover:border-amber-400 transition-all duration-200 shadow-xl hover:-translate-y-0.5 flex flex-col cursor-pointer"
        >
          <div className="h-36 w-full relative overflow-hidden bg-slate-950">
            <img
              src={foxImg}
              alt="Secret Realm"
              className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
            <div className="absolute top-3 left-3 p-2 rounded-xl bg-slate-950/80 border border-amber-500/40 text-amber-300">
              <Swords className="w-5 h-5" />
            </div>
            <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-amber-500/90 text-slate-950 text-[10px] font-bold">
              {cultivator.totalMonstersSlain} Đã trảm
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
                {claimableMissions} Thưởng chờ nhận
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
                  {lang === 'vi' ? 'Kỳ Trân Các & Lượt Thiên Mệnh' : 'Treasure Pavilion & Destiny Rolls'}
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2">
                  {lang === 'vi'
                    ? `Đang có ${cultivator.availableDestinyRolls || 0} lượt quay Thiên Mệnh. Nhận gói dùng thử miễn phí tại đây.`
                    : `${cultivator.availableDestinyRolls || 0} destiny rolls available. Claim demo packs inside.`}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-amber-400 shrink-0" />
          </button>
        )}
      </section>
    </div>
  );
};
