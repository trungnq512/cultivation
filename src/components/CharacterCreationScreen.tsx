import React, { useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Dices,
  Flame,
  FlipHorizontal2,
  Pause,
  Play,
  Scroll,
  Shield,
  Shuffle,
  Sparkles,
  Swords,
  Zap,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import stageBackdrop from '../assets/images/character_creation_stage_bg_1798086803890.jpg';
import {
  AppLanguage,
  CultivatorAppearance,
  CultivatorState,
  MaplePose,
  MapleSelectionState
} from '../types/cultivation';
import { getEmptyMortalDestiny } from '../features/providence/registry';
import { CharacterDestiny } from '../features/providence/types';
import { DestinyRollModal } from './DestinyRollModal';
import { PHYSIQUE_REGISTRY } from '../features/physique/registry';
import {
  SPECIAL_PHYSIQUES,
  DEFAULT_MISSIONS,
  INITIAL_INVENTORY,
  DEFAULT_CORPORIA_TRAINING,
  DEFAULT_SWORD_STATE,
  DEFAULT_SOUL_STATE
} from '../utils/cultivationData';
import { getInitialCoresState, syncCultivatorWithCores } from '../features/cores/core-engine';
import { createStarterPrimaryStats } from '../features/stats/entity-stats';
import { sounds } from '../utils/audio';
import { UnifiedAvatarPreview } from './UnifiedAvatarPreview';
import { MapleAssetPicker } from './MapleAssetPicker';
import {
  CreationSourceFilter,
  DEFAULT_MAPLE_SELECTION,
  MapleUnifiedCatalog,
  getRandomMapleSelection,
  lookupMapleItem
} from '../utils/maple-catalog';

interface CharacterCreationScreenProps {
  currentUser: User;
  language: AppLanguage;
  onCreateCharacter: (newCultivator: CultivatorState) => void;
  onCancel?: () => void;
}

const SAMPLE_DAO_NAMES_MALE = [
  'Lý Huyền Cơ', 'Hàn Lập', 'Vương Lâm', 'Bạch Tiểu Thuần', 'Diệp Phàm', 'Thạch Hạo', 'Tiêu Viêm', 'Mạc Phàm'
];

const SAMPLE_DAO_NAMES_FEMALE = [
  'Lạc Thần Tuyết', 'Nam Cung Uyển', 'Vân Cơ Tiên Tử', 'Liễu Như Yên', 'Thẩm Nhược Băng', 'Hàn Nguyệt Tiên', 'Triệu Linh Nhi'
];

const STAGE_MOTES = [
  { left: '14%', bottom: '28%', size: 4, dur: '7.5s', delay: '0s' },
  { left: '22%', bottom: '24%', size: 3, dur: '9s', delay: '1.8s' },
  { left: '34%', bottom: '30%', size: 5, dur: '8.2s', delay: '3.1s' },
  { left: '19%', bottom: '36%', size: 3, dur: '6.8s', delay: '4.4s' },
  { left: '39%', bottom: '25%', size: 4, dur: '10s', delay: '2.2s' },
  { left: '28%', bottom: '34%', size: 2.5, dur: '7s', delay: '5.5s' },
  { left: '12%', bottom: '42%', size: 3.5, dur: '8.8s', delay: '0.9s' },
  { left: '43%', bottom: '36%', size: 3, dur: '9.4s', delay: '3.9s' }
];

const POSE_OPTIONS: { id: MaplePose; vi: string; en: string; de: string }[] = [
  { id: 'stand1', vi: 'Đứng', en: 'Stand', de: 'Stehen' },
  { id: 'walk1', vi: 'Đi', en: 'Walk', de: 'Gehen' },
  { id: 'jump', vi: 'Nhảy', en: 'Jump', de: 'Springen' },
  { id: 'alert', vi: 'Cảnh giác', en: 'Alert', de: 'Bereit' }
];

const UI_COPY: Record<AppLanguage, {
  title: string;
  cancel: string;
  tabLook: string;
  tabWardrobe: string;
  tabPath: string;
  nameLabel: string;
  namePlaceholder: string;
  randomName: string;
  unnamed: string;
  gender: string;
  male: string;
  female: string;
  randomizeLook: string;
  flip: string;
  play: string;
  pause: string;
  back: string;
  next: string;
  create: string;
  creating: string;
  pathTitle: string;
  pathDesc: string;
  destinyTitle: string;
  destinyDesc: string;
  rollBtn: string;
  noDestiny: string;
  poseLabel: string;
  mortalTier: string;
}> = {
  vi: {
    title: 'Khởi Tạo Nhân Vật',
    cancel: 'Quay lại',
    tabLook: 'Diện mạo',
    tabWardrobe: 'Trang phục',
    tabPath: 'Thiên mệnh',
    nameLabel: 'Đạo hiệu',
    namePlaceholder: 'Nhập tên nhân vật...',
    randomName: 'Ngẫu nhiên',
    unnamed: 'Vô Danh Đạo Hữu',
    gender: 'Giới tính',
    male: 'Nam',
    female: 'Nữ',
    randomizeLook: 'Đổi ngẫu nhiên',
    flip: 'Xoay hướng',
    play: 'Chạy',
    pause: 'Dừng',
    back: 'Trước',
    next: 'Tiếp',
    create: 'Bắt đầu tu tiên',
    creating: 'Đang khởi tạo...',
    pathTitle: 'Tứ Đại Cảnh Giới Khai Mở',
    pathDesc: 'Cả 4 đạo cơ (Pháp, Thể, Khí, Hồn) đều mở sẵn. Khởi đầu với 0 công pháp — hãy thu thập tại Ngoại Vực hoặc Tông Môn.',
    destinyTitle: 'Thiên mệnh sơ khởi',
    destinyDesc: 'Xoay thiên mệnh để nhận thể chất bẩm sinh.',
    rollBtn: 'Xoay thiên mệnh',
    noDestiny: 'Chưa xoay thiên mệnh. Bạn có thể xoay ở trên hoặc bắt đầu với Phàm Thân.',
    poseLabel: 'Động tác',
    mortalTier: 'Tiên thể'
  },
  en: {
    title: 'Create Character',
    cancel: 'Back',
    tabLook: 'Look',
    tabWardrobe: 'Wardrobe',
    tabPath: 'Destiny',
    nameLabel: 'Name',
    namePlaceholder: 'Enter character name...',
    randomName: 'Random',
    unnamed: 'Unnamed Wanderer',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    randomizeLook: 'Randomize',
    flip: 'Flip',
    play: 'Play',
    pause: 'Pause',
    back: 'Back',
    next: 'Next',
    create: 'Begin Journey',
    creating: 'Creating...',
    pathTitle: 'All Four Realms Unlocked',
    pathDesc: 'Magicka, Corporia, Weapon, and Soul cores start unlocked. Begin with 0 techniques and seek manuals in the Outer Realm or Sects.',
    destinyTitle: 'Innate Destiny',
    destinyDesc: 'Roll for a special innate physique.',
    rollBtn: 'Roll Destiny',
    noDestiny: 'No destiny rolled yet. Roll above or begin with a mortal body.',
    poseLabel: 'Pose',
    mortalTier: 'Immortal Tier'
  },
  de: {
    title: 'Charakter erstellen',
    cancel: 'Zurück',
    tabLook: 'Aussehen',
    tabWardrobe: 'Kleidung',
    tabPath: 'Pfad',
    nameLabel: 'Name',
    namePlaceholder: 'Charaktername eingeben...',
    randomName: 'Zufall',
    unnamed: 'Namenloser Wanderer',
    gender: 'Geschlecht',
    male: 'Männlich',
    female: 'Weiblich',
    randomizeLook: 'Zufallslook',
    flip: 'Drehen',
    play: 'Start',
    pause: 'Pause',
    back: 'Zurück',
    next: 'Weiter',
    create: 'Reise beginnen',
    creating: 'Erstelle...',
    pathTitle: 'Erster Kultivierungspfad',
    pathDesc: 'Wähle deine erste Disziplin für die Startwerte.',
    destinyTitle: 'Angeborenes Schicksal',
    destinyDesc: 'Würfle für einen besonderen Körperbau und eine Startkunst.',
    rollBtn: 'Schicksal würfeln',
    noDestiny: 'Noch kein Schicksal gewählt. Würfle oben oder starte als Sterblicher.',
    poseLabel: 'Pose',
    mortalTier: 'Unsterblich'
  }
};

export const CharacterCreationScreen: React.FC<CharacterCreationScreenProps> = ({
  currentUser,
  language,
  onCreateCharacter,
  onCancel
}) => {
  const t = UI_COPY[language] || UI_COPY.en;

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState(currentUser.displayName || '');
  const [gender, setGender] = useState<'MALE' | 'FEMALE'>('MALE');
  const [sourceFilter, setSourceFilter] = useState<CreationSourceFilter>('ALL');
  const [catalogRef, setCatalogRef] = useState<MapleUnifiedCatalog | null>(null);

  const [mapleSelection, setMapleSelection] = useState<MapleSelectionState>({
    ...DEFAULT_MAPLE_SELECTION,
    expression: 'default'
  });

  // Interactive Stage State
  const [isPlaying, setIsPlaying] = useState(true);
  const [stageZoom, setStageZoom] = useState(2.7);

  // Destiny State (All 4 realms unlocked from start; no Focus Mode)
  const [rolledDestiny, setRolledDestiny] = useState<CharacterDestiny | null>(null);
  const [isRollModalOpen, setIsRollModalOpen] = useState(false);
  const [creationRollsLeft, setCreationRollsLeft] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRandomName = () => {
    sounds.playClick();
    const list = gender === 'MALE' ? SAMPLE_DAO_NAMES_MALE : SAMPLE_DAO_NAMES_FEMALE;
    const next = list[Math.floor(Math.random() * list.length)];
    setName(next);
  };

  const handleRandomizeLook = () => {
    if (!catalogRef) return;
    sounds.playClick();
    setMapleSelection(prev => getRandomMapleSelection(catalogRef, gender, prev, sourceFilter));
  };

  const handleConsumeCreationRoll = (): boolean => {
    if (creationRollsLeft <= 0) return false;
    setCreationRollsLeft(prev => Math.max(0, prev - 1));
    return true;
  };

  const handleConfirmInitialDestiny = (destiny: CharacterDestiny) => {
    setRolledDestiny(destiny);
    setIsRollModalOpen(false);
    sounds.playBreakthrough();
  };

  const equippedSummary = useMemo(() => {
    const hair = lookupMapleItem(mapleSelection.hairId, 'HAIR')?.name;
    const face = lookupMapleItem(mapleSelection.faceId, 'FACE')?.name;
    const longcoat = mapleSelection.longcoatId
      ? lookupMapleItem(mapleSelection.longcoatId, 'LONGCOAT')?.name
      : undefined;
    const coat = !mapleSelection.longcoatId ? lookupMapleItem(mapleSelection.coatId, 'COAT')?.name : undefined;
    const pants = !mapleSelection.longcoatId ? lookupMapleItem(mapleSelection.pantsId, 'PANTS')?.name : undefined;
    const shoes = lookupMapleItem(mapleSelection.shoesId, 'SHOES')?.name;
    return [hair, face, longcoat, coat, pants, shoes].filter(Boolean) as string[];
  }, [
    catalogRef,
    mapleSelection.hairId,
    mapleSelection.faceId,
    mapleSelection.longcoatId,
    mapleSelection.coatId,
    mapleSelection.pantsId,
    mapleSelection.shoesId
  ]);

  const activePathMeta = { vi: 'Tứ Đạo Đồng Tu', en: 'Four Realms', de: 'Vier Reiche' };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    const finalName = trimmed || (gender === 'MALE' ? SAMPLE_DAO_NAMES_MALE[0] : SAMPLE_DAO_NAMES_FEMALE[0]);

    setIsSubmitting(true);
    sounds.playBreakthrough();

    const finalDestiny = rolledDestiny || getEmptyMortalDestiny();
    const targetPhysiqueId = finalDestiny.physiqueId || 'physique_mortal_none';
    const targetPhysiqueDef = PHYSIQUE_REGISTRY[targetPhysiqueId];

    const mappedRarity =
      targetPhysiqueDef?.rarity === 'IMMORTAL'
        ? ('IMMORTAL' as const)
        : targetPhysiqueDef?.rarity === 'EARTH'
        ? ('EARTH' as const)
        : targetPhysiqueDef?.rarity === 'MORTAL'
        ? ('MORTAL' as const)
        : ('HEAVEN' as const);

    const mortalPhysique = SPECIAL_PHYSIQUES.find(p => p.id === targetPhysiqueId) || {
      id: targetPhysiqueId,
      name: targetPhysiqueDef?.vietnameseName || finalDestiny.physiqueName || 'Phàm Thân',
      englishName: targetPhysiqueDef?.englishName || finalDestiny.physiqueName || 'Mortal Body',
      germanName: targetPhysiqueDef?.germanName || finalDestiny.physiqueName || 'Sterblicher Körper',
      rarity: mappedRarity,
      description: targetPhysiqueDef?.description || finalDestiny.description || '',
      modifiers: {
        vitalityBonusPercent: targetPhysiqueDef?.modifiers.vitalityBonusPercent ?? 10,
        qiRateBonus: targetPhysiqueDef?.modifiers.qiRateBonus ?? 1.0,
        dharmaAtkBonusPercent: targetPhysiqueDef?.modifiers.dharmaAtkBonusPercent ?? 10,
        physAtkBonusPercent: targetPhysiqueDef?.modifiers.physAtkBonusPercent ?? 10,
        defenseBonusPercent: targetPhysiqueDef?.modifiers.defenseBonusPercent ?? 8,
        critRateBonus: targetPhysiqueDef?.modifiers.critRateBonus ?? 0.03
      }
    };

    const appearance: CultivatorAppearance = {
      skinTone: mapleSelection.skinId,
      bodyBuild: 'STANDARD',
      hairStyle: mapleSelection.hairId,
      hairColor: 'default',
      eyeStyle: mapleSelection.faceId,
      eyeColor: 'default',
      noseStyle: 'standard',
      mouthStyle: mapleSelection.expression || 'default',
      robeStyle: mapleSelection.longcoatId || mapleSelection.coatId || '',
      robeColor: 'default',
      avatarSystem: 'MAPLE',
      mapleSelection: {
        ...mapleSelection,
        pose: 'stand1',
        expression: 'default'
      }
    };

    const newCultivator: CultivatorState = syncCultivatorWithCores({
      name: finalName,
      title:
        language === 'en'
          ? gender === 'MALE'
            ? 'Mortal Seeker'
            : 'Mortal Maiden'
          : language === 'de'
          ? gender === 'MALE'
            ? 'Sterblicher Suchender'
            : 'Sterbliche Suchende'
          : gender === 'MALE'
          ? 'Phàm Nhân Nhập Đạo'
          : 'Phàm Nữ Vấn Đạo',
      gender,
      appearance,
      magicka: { majorIndex: 0, subLevel: 1, stage: 'EARLY', currentExp: 0, maxExp: 1000 },
      corporia: { majorIndex: 0, subLevel: 1, stage: 'EARLY', currentExp: 0, maxExp: 1000 },
      spiritStones: 120,
      daoPoints: 0,
      sectContribution: 0,
      sectId: null,
      sectAlignment: null,
      discipleRank: 0,
      basePrimaryStats: createStarterPrimaryStats({ destiny: finalDestiny }),
      baseVitality: 100,
      baseQi: 50,
      baseDharmaAtk: 10,
      basePhysAtk: 10,
      baseDharmaDef: 5,
      basePhysDef: 5,
      specialPhysique: mortalPhysique,
      physiqueState: {
        primaryId: targetPhysiqueId,
        secondaryId: null,
        awakeningStage: targetPhysiqueId === 'physique_mortal_none' ? 0 : 1,
        awakeningProgress: 0,
        conditionState: 'STABLE',
        unlockedPassives: [],
        unlockedActives: [],
        cooldowns: {},
        synergyScore: 0,
        conflictPenalty: 0
      },
      destiny: finalDestiny,
      spiritArrayLevel: 1,
      herbPlots: [
        { id: 1, seedId: null, plantedAt: null, duration: 0 },
        { id: 2, seedId: null, plantedAt: null, duration: 0 },
        { id: 3, seedId: null, plantedAt: null, duration: 0 },
        { id: 4, seedId: null, plantedAt: null, duration: 0 }
      ],
      inventory: INITIAL_INVENTORY.map(item => ({ ...item })),
      equipment: { weapon: null, robe: null, ring: null, treasure: null },
      techniques: [],
      spiritBeast: null,
      unlockedRecipes: [],
      hasCirculatedQi: false,
      cores: getInitialCoresState('PHAP_TU'),
      corporiaTraining: { ...DEFAULT_CORPORIA_TRAINING, resistances: { ...DEFAULT_CORPORIA_TRAINING.resistances } },
      swordState: { ...DEFAULT_SWORD_STATE },
      soulState: { ...DEFAULT_SOUL_STATE, capturedSpirits: [] },
      totalMonstersSlain: 0,
      totalPillsCrafted: 0,
      lastOnlineTimestamp: Date.now(),
      sectMissions: DEFAULT_MISSIONS,
      soundEnabled: true,
      language,
      availableDestinyRolls: creationRollsLeft,
      hasPurchasedWorldAccess: false,
      lastDailyFreeRollDate: new Date().toISOString().split('T')[0],
      isNewCharacter: true
    });

    onCreateCharacter(newCultivator);
  };

  const tabs: { num: 1 | 2 | 3; label: string }[] = [
    { num: 1, label: t.tabLook },
    { num: 2, label: t.tabWardrobe },
    { num: 3, label: t.tabPath }
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0c141c] text-slate-100 flex flex-col">
      {/* Full-bleed Painted Sanctuary Backdrop */}
      <img
        src={stageBackdrop}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 w-full h-full object-cover object-left-bottom"
      />
      {/* Gentle atmospheric scrim for panel contrast & edge framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-r from-[#070d14]/20 via-[#070d14]/15 to-[#070d14]/78"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-t from-[#070d14]/80 via-transparent to-[#070d14]/45"
      />

      {/* Ambient Floating Spirit Motes over the Stage */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden hidden lg:block">
        {STAGE_MOTES.map((m, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-amber-200/80 animate-stage-mote"
            style={
              {
                left: m.left,
                bottom: m.bottom,
                width: m.size,
                height: m.size,
                ['--mote-dur' as string]: m.dur,
                ['--mote-delay' as string]: m.delay
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Minimal Top Navigation Bar (3 clean zones) */}
      <header className="relative z-20 flex items-center justify-between gap-6 px-5 sm:px-8 py-4">
        <h1 className="font-serif text-lg sm:text-xl font-bold tracking-wide text-amber-100 drop-shadow-md whitespace-nowrap shrink-0">
          {t.title}
        </h1>

        <nav className="hidden sm:flex items-center gap-6 text-sm font-medium">
          {tabs.map(tab => (
            <button
              key={tab.num}
              type="button"
              onClick={() => {
                sounds.playClick();
                setCurrentStep(tab.num);
              }}
              className={`pb-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                currentStep === tab.num
                  ? 'border-amber-300 text-amber-200'
                  : 'border-transparent text-slate-200/75 hover:text-white'
              }`}
            >
              {tab.num}. {tab.label}
            </button>
          ))}
        </nav>

        <div className="shrink-0">
          {onCancel ? (
            <button
              type="button"
              onClick={onCancel}
              className="px-3.5 py-1.5 rounded-lg bg-slate-950/60 hover:bg-slate-900/80 border border-white/15 text-xs font-medium text-slate-200 whitespace-nowrap cursor-pointer backdrop-blur-sm transition-colors"
            >
              {t.cancel}
            </button>
          ) : (
            <div className="w-16" aria-hidden="true" />
          )}
        </div>
      </header>

      {/* Main Split Stage Layout */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* LEFT ZONE: Live Animated Character Pedestal Stage */}
        <section className="lg:col-span-7 flex flex-col justify-between min-h-[380px] sm:min-h-[480px] lg:min-h-[calc(100vh-92px)]">
          {/* Upper Stage Viewport: Character Stands Directly on the Painted Stone Platform */}
          <div className="relative flex-1 flex flex-col items-center justify-end lg:items-start lg:pl-[17%] xl:pl-[18%] pb-4 lg:pb-[16%]">
            <div className="flex flex-col items-center">
              <UnifiedAvatarPreview
                mapleSelection={mapleSelection}
                language={language}
                mode="STAGE"
                poseOverride={mapleSelection.pose}
                expressionOverride={mapleSelection.expression || 'default'}
                isPlaying={isPlaying}
                zoom={stageZoom}
              />

              {/* Classic Floating Name Plaque Under Pedestal */}
              <div className="mt-4 px-5 py-2 rounded-xl bg-[#09111a]/82 border border-amber-300/35 backdrop-blur-sm text-center shadow-lg min-w-[200px]">
                <div className="font-serif text-base font-bold text-amber-100 leading-tight truncate max-w-[260px]">
                  {name.trim() || t.unnamed}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-300 flex items-center justify-center gap-1.5">
                  <span>{gender === 'MALE' ? t.male : t.female}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activePathMeta[language] || activePathMeta.en}</span>
                </div>
              </div>

              {/* Quiet Unboxed Equipped Summary */}
              {equippedSummary.length > 0 && (
                <p className="mt-2 text-[11px] text-amber-50/75 text-center max-w-[340px] truncate drop-shadow">
                  {equippedSummary.join(' · ')}
                </p>
              )}
            </div>
          </div>

          {/* Bottom Stage Controls Dock (Pose, Play/Pause, Flip, Zoom, Randomize) */}
          <div className="w-full max-w-[660px] bg-[#09111a]/80 backdrop-blur-md border border-white/15 rounded-2xl p-3 flex flex-col gap-2.5 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {/* Pose Switcher */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-950/75 border border-white/10">
                {POSE_OPTIONS.map(p => {
                  const active = mapleSelection.pose === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setMapleSelection(prev => ({ ...prev, pose: p.id }));
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        active
                          ? 'bg-amber-400/25 text-amber-100'
                          : 'text-slate-300/80 hover:text-white'
                      }`}
                    >
                      {p[language] || p.en}
                    </button>
                  );
                })}
              </div>

              {/* Stage Utility Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying(p => !p)}
                  title={isPlaying ? t.pause : t.play}
                  aria-label={isPlaying ? t.pause : t.play}
                  className="p-2 rounded-xl bg-slate-950/75 hover:bg-slate-800 border border-white/10 text-slate-200 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setMapleSelection(prev => ({ ...prev, flipX: !prev.flipX }))}
                  title={t.flip}
                  aria-label={t.flip}
                  className="p-2 rounded-xl bg-slate-950/75 hover:bg-slate-800 border border-white/10 text-slate-200 cursor-pointer"
                >
                  <FlipHorizontal2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setStageZoom(z => Math.max(1.8, Number((z - 0.3).toFixed(1))))}
                  title="Zoom out"
                  aria-label="Zoom out"
                  className="p-2 rounded-xl bg-slate-950/75 hover:bg-slate-800 border border-white/10 text-slate-200 cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setStageZoom(z => Math.min(3.6, Number((z + 0.3).toFixed(1))))}
                  title="Zoom in"
                  aria-label="Zoom in"
                  className="p-2 rounded-xl bg-slate-950/75 hover:bg-slate-800 border border-white/10 text-slate-200 cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleRandomizeLook}
                  disabled={!catalogRef}
                  className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-100 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40"
                >
                  <Dices className="w-3.5 h-3.5" />
                  <span>{t.randomizeLook}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT ZONE: Clean Translucent Customization Drawer */}
        <aside className="lg:col-span-5 flex flex-col bg-[#0a121b]/88 backdrop-blur-md border border-amber-200/18 rounded-2xl shadow-2xl overflow-hidden lg:max-h-[calc(100vh-92px)]">
          {/* Drawer Tab Switcher */}
          <div className="p-3 border-b border-white/10">
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-950/75 border border-white/10">
              {tabs.map(tab => (
                <button
                  key={tab.num}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setCurrentStep(tab.num);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    currentStep === tab.num
                      ? 'bg-amber-400/20 text-amber-200'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable Drawer Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-4">
            {currentStep === 1 && (
              <>
                {/* Name & Gender Row */}
                <div className="flex flex-col gap-3 pb-3 border-b border-white/10">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="cultivator-name" className="font-medium text-slate-300">
                        {t.nameLabel}
                      </label>
                      <button
                        type="button"
                        onClick={handleRandomName}
                        className="text-[11px] text-amber-300 hover:text-amber-200 flex items-center gap-1 cursor-pointer"
                      >
                        <Shuffle className="w-3 h-3" />
                        <span>{t.randomName}</span>
                      </button>
                    </div>
                    <input
                      id="cultivator-name"
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-xl bg-slate-950/80 border border-white/12 focus:border-amber-400/70 focus:outline-none px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-300">{t.gender}</span>
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-950/75 border border-white/10 w-48">
                      {(['MALE', 'FEMALE'] as const).map(g => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => {
                            sounds.playClick();
                            setGender(g);
                          }}
                          className={`py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                            gender === g
                              ? 'bg-amber-400/20 text-amber-200'
                              : 'text-slate-400 hover:text-slate-100'
                          }`}
                        >
                          {g === 'MALE' ? t.male : t.female}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Skin, Hair & Face Picker */}
                <MapleAssetPicker
                  mode="FACE_HAIR"
                  gender={gender}
                  sourceFilter={sourceFilter}
                  onSourceFilterChange={setSourceFilter}
                  selection={mapleSelection}
                  onChange={setMapleSelection}
                  language={language}
                  onCatalogReady={setCatalogRef}
                />
              </>
            )}

            {currentStep === 2 && (
              <MapleAssetPicker
                mode="OUTFIT"
                gender={gender}
                sourceFilter={sourceFilter}
                onSourceFilterChange={setSourceFilter}
                selection={mapleSelection}
                onChange={setMapleSelection}
                language={language}
                onCatalogReady={setCatalogRef}
              />
            )}

            {currentStep === 3 && (
              <div className="flex flex-col gap-5">
                {/* Four Realms Overview (All Unlocked, 0 Starting Techniques) */}
                <div className="flex flex-col gap-3">
                  <div>
                    <h2 className="text-sm font-serif font-bold text-amber-100 flex items-center gap-2">
                      <Compass className="w-4 h-4 text-amber-300" />
                      <span>{t.pathTitle}</span>
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">{t.pathDesc}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { name: language === 'en' ? 'Magicka' : 'Pháp Tu', mechanism: language === 'en' ? 'Ambient Qi/s' : 'Hấp thụ Linh Khí', icon: Flame, accent: 'text-cyan-300 border-cyan-500/35 bg-cyan-950/25' },
                      { name: language === 'en' ? 'Corporia' : 'Thể Tu', mechanism: language === 'en' ? '50 Zones · Baths · Lightning' : '50 Vùng · Dược Dục · Lôi Kiếp', icon: Shield, accent: 'text-amber-300 border-amber-500/35 bg-amber-950/25' },
                      { name: language === 'en' ? 'Artifact Core' : 'Khí Tu', mechanism: language === 'en' ? 'Natal Weapon · Steles' : 'Bổn Mệnh Binh Khí · Bia Cổ', icon: Swords, accent: 'text-rose-300 border-rose-500/35 bg-rose-950/25' },
                      { name: language === 'en' ? 'Soul Core' : 'Hồn Tu', mechanism: language === 'en' ? 'Soul Orbs · Banner · Trials' : 'Hồn Châu · Hồn Phiên · Tâm Ma', icon: Zap, accent: 'text-violet-300 border-violet-500/35 bg-violet-950/25' }
                    ].map(c => {
                      const IconComp = c.icon;
                      return (
                        <div key={c.name} className={`p-3 rounded-xl border ${c.accent} flex flex-col gap-1`}>
                          <div className="flex items-center gap-1.5 text-xs font-serif font-bold">
                            <IconComp className="w-3.5 h-3.5" />
                            <span>{c.name}</span>
                          </div>
                          <div className="text-[11px] text-slate-300">{c.mechanism}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Innate Destiny Section */}
                <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-sm font-serif font-bold text-amber-100 flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-300" />
                        <span>{t.destinyTitle}</span>
                      </h2>
                      <p className="text-xs text-slate-400 mt-0.5">{t.destinyDesc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setIsRollModalOpen(true);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-100 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t.rollBtn} ({creationRollsLeft})</span>
                    </button>
                  </div>

                  {rolledDestiny ? (
                    <div className="p-4 rounded-xl bg-slate-950/70 border border-amber-400/35 flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-base font-bold text-amber-200">
                          {rolledDestiny.physiqueName}
                        </span>
                        <span className="text-[11px] text-amber-300/90 tabular-nums">
                          {rolledDestiny.physiqueTier || t.mortalTier}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {rolledDestiny.description}
                      </p>
                      {(rolledDestiny.startingCultivationArt || rolledDestiny.startingCombatArt) && (
                        <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 border-t border-white/10 text-[11px] text-slate-300">
                          {rolledDestiny.startingCultivationArt && (
                            <span>{rolledDestiny.startingCultivationArt.vietnameseName}</span>
                          )}
                          {rolledDestiny.startingCombatArt && (
                            <span>{rolledDestiny.startingCombatArt.vietnameseName}</span>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-5 rounded-xl bg-slate-950/45 border border-dashed border-white/15 flex flex-col items-center justify-center gap-2 text-center">
                      <Scroll className="w-6 h-6 text-slate-500" />
                      <p className="text-xs text-slate-400 max-w-xs">{t.noDestiny}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Pinned Drawer Footer Action Bar */}
          <div className="p-4 border-t border-white/10 bg-[#080f17]/90 flex items-center justify-between gap-3">
            <div>
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setCurrentStep(s => (s === 3 ? 2 : 1));
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/12 text-xs font-medium text-slate-200 flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{t.back}</span>
                </button>
              ) : (
                <div className="text-[11px] text-slate-500 tabular-nums">
                  {currentStep} / 3
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              {currentStep < 3 && (
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setCurrentStep(s => (s === 1 ? 2 : 3));
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/15 text-xs font-semibold text-slate-100 flex items-center gap-1 cursor-pointer"
                >
                  <span>{t.next}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs sm:text-sm whitespace-nowrap shadow-lg shadow-amber-500/20 cursor-pointer disabled:opacity-50 transition-colors"
              >
                {isSubmitting ? t.creating : t.create}
              </button>
            </div>
          </div>
        </aside>
      </form>

      {/* Destiny Roll Modal */}
      {isRollModalOpen && (
        <DestinyRollModal
          language={language}
          isOpen={isRollModalOpen}
          initialDestiny={rolledDestiny || undefined}
          rollsLeft={creationRollsLeft}
          onConsumeRoll={handleConsumeCreationRoll}
          onConfirmDestiny={handleConfirmInitialDestiny}
          onClose={() => setIsRollModalOpen(false)}
        />
      )}
    </div>
  );
};
