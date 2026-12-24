import React, { useState } from 'react';
import { CultivatorState, AppLanguage, CultivationPath, CultivatorAppearance } from '../types/cultivation';
import { getEmptyMortalDestiny } from '../features/providence/registry';
import { CharacterDestiny } from '../features/providence/types';
import { DestinyRollModal } from './DestinyRollModal';
import { PHYSIQUE_REGISTRY } from '../features/physique/registry';
import { SPECIAL_PHYSIQUES, DEFAULT_MISSIONS } from '../utils/cultivationData';
import { getInitialCoresState } from '../features/cores/core-engine';
import { CoreType } from '../features/cores/types';
import { getT } from '../utils/i18n';
import { sounds } from '../utils/audio';
import { User } from 'firebase/auth';
import { LpcAvatarPreview, LpcAvatarConfig } from './LpcAvatarPreview';
import { 
  LPC_PAGE1_CATEGORIES, 
  LPC_ALL_CATEGORIES, 
  LpcCategory, 
  getCategoryItems, 
  cycleCategoryAsset, 
  cycleCategoryVariant,
  lpcCatalog, 
  DEFAULT_LPC_SELECTION,
  LpcSelectionState 
} from '../utils/lpc-sprites-loader';
import { 
  Sparkles, 
  User as UserIcon, 
  Flame, 
  Shield, 
  Scroll, 
  Compass, 
  CheckCircle2, 
  Shuffle,
  ChevronRight,
  ChevronLeft,
  Palette,
  Scissors,
  Eye,
  Smile,
  Layers,
  Shirt,
  Crown,
  Sword,
  Gem,
  Award,
  Zap,
  Swords
} from 'lucide-react';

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

export const CharacterCreationScreen: React.FC<CharacterCreationScreenProps> = ({
  currentUser,
  language,
  onCreateCharacter,
  onCancel
}) => {
  // 3-Step Wizard State
  // Step 1: Two-column layout with preview on left & LPC asset category cyclers on right
  // Step 2: Ngoại Hình - Thân Hình, Y Phục, Mũ, Vũ Khí, Phụ Kiện từ /assets
  // Step 3: Định Hướng Tu Lộ & Trạng Thái Thiên Mệnh
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);

  // Identity State
  const [name, setName] = useState(currentUser.displayName || '');
  const [gender, setGender] = useState<'MALE' | 'FEMALE'>('MALE');

  // Universal LPC Selection State directly connected to lpc-sprites-loader
  const [lpcSelection, setLpcSelection] = useState<LpcSelectionState>({
    ...DEFAULT_LPC_SELECTION,
    gender: 'male'
  });

  // Step 3: Cultivation Focus & Destiny
  const [primaryPath, setPrimaryPath] = useState<CultivationPath>('MAGICKA');
  const [primaryCore, setPrimaryCore] = useState<CoreType>('PHAP_TU');
  const [rolledDestiny, setRolledDestiny] = useState<CharacterDestiny | null>(null);
  const [isRollModalOpen, setIsRollModalOpen] = useState(false);
  const [hasRolledAtLeastOnce, setHasRolledAtLeastOnce] = useState(false);
  const [creationRollsLeft, setCreationRollsLeft] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const t = getT(language);

  const handleRandomName = () => {
    sounds.playClick();
    const list = gender === 'MALE' ? SAMPLE_DAO_NAMES_MALE : SAMPLE_DAO_NAMES_FEMALE;
    const rand = list[Math.floor(Math.random() * list.length)];
    setName(rand);
  };

  const handleConsumeCreationRoll = (): boolean => {
    if (creationRollsLeft <= 0) return false;
    setCreationRollsLeft(prev => Math.max(0, prev - 1));
    return true;
  };

  const handleConfirmInitialDestiny = (destiny: CharacterDestiny) => {
    setRolledDestiny(destiny);
    setHasRolledAtLeastOnce(true);
    setIsRollModalOpen(false);
    sounds.playBreakthrough();
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!name.trim()) {
        handleRandomName();
      }
      sounds.playClick();
      setCurrentStep(2);
    } else if (currentStep === 2) {
      sounds.playClick();
      setCurrentStep(3);
    }
  };

  const handlePrevStep = () => {
    sounds.playClick();
    if (currentStep === 3) setCurrentStep(2);
    else if (currentStep === 2) setCurrentStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    sounds.playBreakthrough();

    const finalDestiny = rolledDestiny || getEmptyMortalDestiny();
    const targetPhysiqueId = finalDestiny.physiqueId || 'physique_mortal_none';
    const targetPhysiqueDef = PHYSIQUE_REGISTRY[targetPhysiqueId];

    const mortalPhysique = SPECIAL_PHYSIQUES.find(p => p.id === targetPhysiqueId) || {
      id: targetPhysiqueId,
      name: finalDestiny.physiqueName || 'Phàm Thân',
      englishName: targetPhysiqueDef?.englishName || finalDestiny.physiqueName || 'Mortal Body',
      germanName: targetPhysiqueDef?.germanName || finalDestiny.physiqueName || 'Sterblicher Körper',
      rarity: 'HEAVEN' as const,
      description: targetPhysiqueDef?.description || '',
      modifiers: {
        vitalityBonusPercent: 20,
        qiRateBonus: 2.5,
        dharmaAtkBonusPercent: 15,
        physAtkBonusPercent: 15,
        defenseBonusPercent: 10,
        critRateBonus: 0.05
      }
    };

    const initialTechs: any[] = [];
    if (finalDestiny.startingCultivationArt) {
      initialTechs.push({
        id: finalDestiny.startingCultivationArt.id,
        name: finalDestiny.startingCultivationArt.englishName,
        vietnameseName: finalDestiny.startingCultivationArt.vietnameseName,
        category: 'MENTAL' as const,
        tier: finalDestiny.startingCultivationArt.rarity === 'IMMORTAL' ? 'IMMORTAL' as const : 'MORTAL' as const,
        currentLayer: 1,
        maxLayer: 9,
        costDaoPoints: 40,
        description: finalDestiny.startingCultivationArt.description,
        bonus: {
          qiRate: finalDestiny.startingCultivationArt.initialBonus.qiRate || 1.5,
          dharmaAtk: finalDestiny.startingCultivationArt.initialBonus.dharmaAtk || 10,
          maxVitality: finalDestiny.startingCultivationArt.initialBonus.vitality || 50
        }
      });
    }

    const legacyAppearance: CultivatorAppearance = {
      skinTone: lpcSelection.bodyVariant,
      bodyBuild: lpcSelection.gender === 'muscular' ? 'MUSCULAR' : 'STANDARD',
      hairStyle: lpcSelection.hairId,
      hairColor: lpcSelection.hairVariant,
      eyeStyle: lpcSelection.eyesId,
      eyeColor: lpcSelection.eyesVariant,
      noseStyle: lpcSelection.noseId,
      mouthStyle: 'mouth_neutral',
      robeStyle: lpcSelection.clothesId,
      robeColor: lpcSelection.clothesVariant,
      lpcSelection: lpcSelection
    };

    const newCultivator: CultivatorState = {
      name: name.trim(),
      title: gender === 'MALE' ? 'Phàm Nhân Nhập Đạo' : 'Phàm Nữ Vấn Đạo',
      gender,
      appearance: legacyAppearance,
      primaryPath,
      magicka: {
        majorIndex: -1,
        subLevel: 0,
        stage: 'EARLY',
        currentExp: 0,
        maxExp: 100
      },
      corporia: {
        majorIndex: -1,
        subLevel: 0,
        stage: 'EARLY',
        currentExp: 0,
        maxExp: 100
      },
      spiritStones: 100,
      daoPoints: 0,
      sectContribution: 0,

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
        { id: 1, seedId: 'seed_spirit_grass', plantedAt: null, duration: 0 },
        { id: 2, seedId: null, plantedAt: null, duration: 0 },
        { id: 3, seedId: null, plantedAt: null, duration: 0 },
        { id: 4, seedId: null, plantedAt: null, duration: 0 }
      ],

      inventory: [
        {
          id: 'item_spirit_stone_pouch',
          name: 'Spirit Stone Pouch',
          vietnameseName: 'Túi Trữ Vật Sơ Khai',
          category: 'MATERIAL',
          quality: 'COMMON',
          count: 1,
          description: 'Túi trữ vật cơ bản dành cho người mới bước chân vào con đường tu đạo.'
        },
        {
          id: 'pill_qi_gathering',
          name: 'Qi Gathering Pill',
          vietnameseName: 'Tụ Khí Đan',
          category: 'PILL',
          quality: 'COMMON',
          count: 3,
          description: 'Đan dược nhập môn giúp tăng nhanh tu vi.',
          effect: { expMagicka: 120, expCorporia: 60 }
        },
        {
          id: 'herb_spirit_grass',
          name: 'Spirit Grass',
          vietnameseName: 'Linh Thảo',
          category: 'HERB',
          quality: 'COMMON',
          count: 5,
          description: 'Dược liệu căn bản dùng để luyện đan.'
        }
      ],
      equipment: {
        weapon: null,
        robe: null,
        ring: null,
        treasure: null
      },
      techniques: initialTechs.length > 0 ? initialTechs : [
        {
          id: 'tech_basic_qi',
          name: 'Azure Cloud Qi Art',
          vietnameseName: 'Thanh Vân Dẫn Khí Quyết',
          category: 'MENTAL',
          tier: 'MORTAL',
          currentLayer: 1,
          maxLayer: 9,
          costDaoPoints: 35,
          description: 'Tâm pháp nhập môn của chính đạo, dẫn thiên địa linh khí vào đan điền.',
          bonus: { qiRate: 2.0, dharmaAtk: 10, maxVitality: 40 }
        }
      ],
      spiritBeast: {
        id: 'beast_azure_fox',
        name: 'Azure Spirit Fox',
        vietnameseName: 'Thanh Hồ Linh Thú',
        title: 'Linh Sủng Nhập Môn',
        level: 1,
        maxLevel: 30,
        element: 'YIN_YANG',
        bonusQiRate: 1.2,
        bonusAtk: 15,
        affinity: 40,
        skillName: 'Huyền Hồ Hộ Chủ',
        skillDesc: 'Hỗ trợ tụ linh khí và gia tăng sát thương cơ bản cho chủ nhân.'
      },
      cores: getInitialCoresState(primaryCore),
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
    };

    onCreateCharacter(newCultivator);
  };

  // Helper component to render Category Cycler Cards for Page 2 & extra categories
  const renderAssetSelector = (
    label: string,
    categoryName: string,
    selectedIdKey: keyof LpcSelectionState,
    selectedVariantKey: keyof LpcSelectionState,
    allowNone: boolean = true
  ) => {
    const items = lpcCatalog[categoryName] || [];
    const currentSelectedId = (lpcSelection[selectedIdKey] as string) || '';
    const currentSelectedVariant = (lpcSelection[selectedVariantKey] as string) || '';

    const currentItem = items.find(i => i.id === currentSelectedId);
    const availableVariants = currentItem ? currentItem.variants : [];

    return (
      <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-amber-200 flex items-center gap-1.5">
            <span>{label}</span>
            <span className="text-[10px] text-slate-500 font-mono">({items.length} mẫu)</span>
          </span>
          {allowNone && currentSelectedId && (
            <button
              type="button"
              onClick={() => setLpcSelection(prev => ({
                ...prev,
                [selectedIdKey]: '',
                [selectedVariantKey]: ''
              }))}
              className="text-[10px] text-rose-400 hover:text-rose-300 transition-colors font-medium"
            >
              Gỡ Bỏ
            </button>
          )}
        </div>

        <select
          value={currentSelectedId}
          onChange={(e) => {
            const newId = e.target.value;
            const item = items.find(i => i.id === newId);
            const defaultVar = item ? (item.variants[0] || 'default') : '';
            setLpcSelection(prev => ({
              ...prev,
              [selectedIdKey]: newId,
              [selectedVariantKey]: defaultVar
            }));
          }}
          className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-xl p-2.5 focus:outline-none focus:border-amber-500/60"
        >
          {allowNone && <option value="">-- Không Dùng (Trống) --</option>}
          {items.map(item => (
            <option key={item.id} value={item.id}>
              {item.name} ({item.variants.length} màu)
            </option>
          ))}
        </select>

        {availableVariants.length > 0 && (
          <div className="flex flex-col gap-1.5 pt-1">
            <span className="text-[11px] text-slate-400">Chọn Màu Sắc / Biến Thể ({availableVariants.length} màu):</span>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto custom-scrollbar p-1 bg-slate-900/60 rounded-xl border border-slate-800">
              {availableVariants.map(v => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setLpcSelection(prev => ({
                    ...prev,
                    [selectedVariantKey]: v
                  }))}
                  className={`px-2 py-1 rounded-lg text-[10px] font-medium transition-all ${
                    currentSelectedVariant === v
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-3 sm:p-6 bg-radial from-slate-900 via-slate-950 to-black relative overflow-hidden">
      {/* Background Decorative Aura */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-6xl bg-slate-900/90 border border-amber-500/30 rounded-3xl p-4 sm:p-8 shadow-2xl backdrop-blur-md relative z-10 flex flex-col gap-6">
        
        {/* Wizard Header & Progress Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <span>Khởi Tạo Nhân Vật Tu Tiên</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {currentStep === 1 && 'Trang 1: Đạo Hiệu, Giới Tính & Điều Chỉnh LPC Assets (lpc-sprites-loader)'}
              {currentStep === 2 && 'Trang 2: Ngoại Hình - Thân Hình, Y Phục, Mũ, Vũ Khí, Phụ Kiện'}
              {currentStep === 3 && 'Trang 3: Định Hướng Tu Lộ & Trạng Thái Thiên Mệnh'}
            </p>
          </div>

          {/* 3-Step Wizard Navigation Badges */}
          <div className="flex items-center gap-2">
            {[
              { num: 1, title: 'Khuôn Mặt & Tóc' },
              { num: 2, title: 'Ngoại Hình' },
              { num: 3, title: 'Định Hướng Tu Lộ' }
            ].map(s => (
              <button
                key={s.num}
                type="button"
                onClick={() => setCurrentStep(s.num as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                  currentStep === s.num
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-slate-900/40 flex items-center justify-center text-[10px] font-bold">
                  {s.num}
                </span>
                <span>{s.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Wizard Step Content */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

          {/* ----------------- STEP 1: Page 1 Two-Column Layout (Preview Left, LPC Asset Cyclers Right) ----------------- */}
          {currentStep === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Live Combined Character Preview */}
              <div className="lg:col-span-5 flex flex-col items-center gap-4 bg-slate-950/80 border border-slate-800 p-5 rounded-3xl shadow-xl sticky top-4">
                <div className="text-center">
                  <span className="text-xs font-semibold text-amber-300 uppercase tracking-widest font-mono">
                    Combined Character Preview
                  </span>
                  <p className="text-[11px] text-slate-400">Xem trước nhân vật trực tiếp theo Universal LPC Engine</p>
                </div>

                <LpcAvatarPreview
                  lpcSelection={lpcSelection}
                  language={language}
                  mode="PORTRAIT"
                  showControls={true}
                />

                <div className="w-full bg-slate-900/80 p-3 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-300 font-serif">Đạo Hiệu Hiện Tại:</span>
                  <p className="text-base font-bold text-amber-300 font-serif">{name || 'Chưa Đặt Đạo Hiệu'}</p>
                </div>
              </div>

              {/* Right Column: LPC Category Cycling Controls loaded from lpc-sprites-loader */}
              <div className="lg:col-span-7 flex flex-col gap-5">
                
                {/* Đạo Hiệu Input & Random */}
                <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex flex-col gap-2">
                  <label className="text-xs font-semibold text-amber-300 flex items-center justify-between">
                    <span>Đạo Hiệu (Tên Nhân Vật)</span>
                    <button
                      type="button"
                      onClick={handleRandomName}
                      className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 bg-amber-500/10 px-2 py-1 rounded-lg border border-amber-500/30"
                    >
                      <Shuffle className="w-3 h-3" />
                      <span>Ngẫu Nhiên</span>
                    </button>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nhập Đạo Hiệu tu tiên (ví dụ: Lý Huyền Cơ)..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-500/80"
                    required
                  />
                </div>

                {/* Giới Tính & Khung Xương */}
                <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex flex-col gap-3">
                  <span className="text-xs font-semibold text-amber-300">Giới Tính & Khung Xương (Gender Archetype)</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'MALE', label: 'Nam Nam (Male)', lpcKey: 'male' },
                      { id: 'FEMALE', label: 'Nữ Tử (Female)', lpcKey: 'female' },
                      { id: 'MUSCULAR', label: 'Cường Tráng', lpcKey: 'muscular' },
                      { id: 'TEEN', label: 'Thiếu Niên', lpcKey: 'teen' }
                    ].map(g => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => {
                          if (g.id === 'MALE' || g.id === 'FEMALE') {
                            setGender(g.id as any);
                          }
                          setLpcSelection(prev => ({ ...prev, gender: g.lpcKey as any }));
                        }}
                        className={`p-2.5 rounded-xl text-xs font-semibold border text-center transition-all ${
                          lpcSelection.gender === g.lpcKey
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* LPC Asset Category Cycling Controls loaded from lpc-sprites-loader */}
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-amber-200 uppercase font-mono tracking-wider">
                      LPC Asset Category Controls (lpc-sprites-loader)
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">Dùng Nút Mũi Tên Chuyển Nhanh</span>
                  </div>

                  {LPC_PAGE1_CATEGORIES.map(category => {
                    const items = getCategoryItems(category);
                    const currentId = (lpcSelection[category.idKey] as string) || '';
                    const currentVariant = (lpcSelection[category.variantKey] as string) || '';
                    const currentItem = items.find(i => i.id === currentId);
                    const variants = currentItem ? currentItem.variants : [];

                    return (
                      <div key={category.id} className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl flex flex-col gap-3">
                        {/* Category Header */}
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                            <span>{category.name}</span>
                            <span className="text-[10px] text-slate-500 font-mono">({items.length} mẫu)</span>
                          </span>
                          {category.allowNone && currentId && (
                            <button
                              type="button"
                              onClick={() => setLpcSelection(prev => ({
                                ...prev,
                                [category.idKey]: '',
                                [category.variantKey]: ''
                              }))}
                              className="text-[10px] text-rose-400 hover:text-rose-300 font-medium transition-colors"
                            >
                              Gỡ Bỏ
                            </button>
                          )}
                        </div>

                        {/* Asset Item Cycling Control Bar */}
                        <div className="flex items-center justify-between gap-2 bg-slate-900/90 border border-slate-800 p-1.5 rounded-xl">
                          <button
                            type="button"
                            onClick={() => setLpcSelection(prev => cycleCategoryAsset(prev, category, 'PREV'))}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all flex items-center gap-1"
                            title="Mẫu Trước"
                          >
                            <ChevronLeft className="w-4 h-4" />
                            <span className="hidden sm:inline text-[10px]">Trước</span>
                          </button>

                          <div className="flex-1 text-center px-2">
                            <span className="text-xs font-semibold text-slate-200 block truncate">
                              {currentItem ? currentItem.name : (category.allowNone ? 'Không Sử Dụng' : 'Chưa Chọn')}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setLpcSelection(prev => cycleCategoryAsset(prev, category, 'NEXT'))}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all flex items-center gap-1"
                            title="Mẫu Kế Tiếp"
                          >
                            <span className="hidden sm:inline text-[10px]">Tiếp</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Variant / Color Cycling Control Bar */}
                        {variants.length > 0 && (
                          <div className="flex flex-col gap-2 pt-1">
                            <div className="flex items-center justify-between text-[11px] text-slate-400">
                              <span>Màu Sắc / Biến Thể ({variants.length} màu):</span>
                              <span className="text-amber-400 font-mono font-bold">{currentVariant || 'mặc định'}</span>
                            </div>

                            <div className="flex items-center justify-between gap-2 bg-slate-900/60 border border-slate-800 p-1.5 rounded-xl">
                              <button
                                type="button"
                                onClick={() => setLpcSelection(prev => cycleCategoryVariant(prev, category, 'PREV'))}
                                className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                              </button>

                              <div className="flex-1 flex flex-wrap gap-1 justify-center max-h-16 overflow-y-auto p-1 custom-scrollbar">
                                {variants.map(v => (
                                  <button
                                    key={v}
                                    type="button"
                                    onClick={() => setLpcSelection(prev => ({
                                      ...prev,
                                      [category.variantKey]: v
                                    }))}
                                    className={`px-2 py-0.5 rounded text-[10px] font-medium transition-all ${
                                      currentVariant === v
                                        ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                                    }`}
                                  >
                                    {v}
                                  </button>
                                ))}
                              </div>

                              <button
                                type="button"
                                onClick={() => setLpcSelection(prev => cycleCategoryVariant(prev, category, 'NEXT'))}
                                className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
                              >
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>

              </div>
            </div>
          )}

          {/* ----------------- STEP 2: Page 2 (Ngoại Hình: Màu da, Thân hình, Y phục, Nón, Vũ khí, Phụ kiện) ----------------- */}
          {currentStep === 2 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Live Overview Preview */}
              <div className="lg:col-span-5 flex flex-col items-center gap-4 bg-slate-950/80 border border-slate-800 p-5 rounded-3xl shadow-xl sticky top-4">
                <div className="text-center">
                  <span className="text-xs font-semibold text-amber-300 uppercase tracking-widest font-mono">
                    Overview - Ngoại Hình & Trang Phục
                  </span>
                  <p className="text-[11px] text-slate-400">Xem trước toàn thân theo Universal LPC Engine</p>
                </div>

                <LpcAvatarPreview
                  lpcSelection={lpcSelection}
                  language={language}
                  mode="FULL_BODY"
                  showControls={true}
                />

                <div className="w-full bg-slate-900/80 p-3 rounded-2xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-300 font-serif">Đạo Hiệu:</span>
                  <p className="text-base font-bold text-amber-300 font-serif">{name || 'Chưa Đặt Đạo Hiệu'}</p>
                </div>
              </div>

              {/* Right Column: Detailed Controls for Step 2 */}
              <div className="lg:col-span-7 flex flex-col gap-5">
                
                {renderAssetSelector('Màu Da & Thân Thể (Skin Tones)', 'Body', 'bodyVariant', 'bodyVariant', false)}
                {renderAssetSelector('Áo & Y Phục (Torso / Clothes / Robes)', 'Torso & Clothes', 'clothesId', 'clothesVariant', true)}
                {renderAssetSelector('Quần & Thượng Y (Legs / Pants / Skirts)', 'Legs & Pants', 'legsId', 'legsVariant', true)}
                {renderAssetSelector('Giày & Ủng (Shoes & Boots)', 'Shoes & Boots', 'shoesId', 'shoesVariant', true)}
                {renderAssetSelector('Mũ, Nón & Trâm Cài (Hats & Headwear)', 'Hats & Headwear', 'hatId', 'hatVariant', true)}
                {renderAssetSelector('Áo Choàng & Cánh / Lưng (Capes & Back)', 'Capes & Back', 'capeId', 'capeVariant', true)}
                {renderAssetSelector('Tiên Kiếm & Vũ Khí & Khiên (Weapons & Shields)', 'Weapons & Shields', 'weaponId', 'weaponVariant', true)}
                {renderAssetSelector('Phụ Kiện, Thắt Lưng & Xâu Chuỗi (Accessories)', 'Accessories', 'accessoryId', 'accessoryVariant', true)}

              </div>
            </div>
          )}

          {/* ----------------- STEP 3: Page 3 (Định hướng tu lộ, Trạng thái thiên mệnh, 4 Cores) ----------------- */}
          {currentStep === 3 && (
            <div className="flex flex-col gap-8">
              
              {/* Direction Focus: Primary Cultivation Path */}
              <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-3xl flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-serif font-bold text-amber-200">
                    Định Hướng Tu Lộ (Primary Cultivation Focus)
                  </h3>
                </div>
                <p className="text-xs text-slate-400">
                  Lựa chọn công pháp chủ tu đầu tiên. Định hướng này sẽ quyết định đường hướng ngộ đạo và thuộc tính khởi đầu.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                  {[
                    { id: 'MAGICKA', core: 'PHAP_TU', name: 'Pháp Tu (Vô Thượng Pháp Thuật)', desc: 'Chuyên ngộ thần thông, pháp thuật cuồng phong lôi điện.', icon: Flame, color: 'border-cyan-500/50 bg-cyan-950/20 text-cyan-300' },
                    { id: 'BODY', core: 'THE_TU', name: 'Thể Tu (Vô Thượng Thần Lực)', desc: 'Rèn luyện nhục thân kim cang bất hoại, độc tôn võ đạo.', icon: Shield, color: 'border-amber-500/50 bg-amber-950/20 text-amber-300' },
                    { id: 'SOUL', core: 'HON_TU', name: 'Hồn Tu (Vô Thượng Thần Thức)', desc: 'Tu luyện linh hồn thần thức, áp chế vạn vật bằng ý niệm.', icon: Zap, color: 'border-purple-500/50 bg-purple-950/20 text-purple-300' },
                    { id: 'SWORD', core: 'KHIEM_TU', name: 'Kiếm Tu (Ngự Kiếm Quy Tông)', desc: 'Lấy kiếm nhập đạo, một kiếm phá muôn pháp.', icon: Swords, color: 'border-rose-500/50 bg-rose-950/20 text-rose-300' }
                  ].map(p => {
                    const IconComp = p.icon;
                    const isSelected = primaryPath === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setPrimaryPath(p.id as any);
                          setPrimaryCore(p.core as any);
                          sounds.playClick();
                        }}
                        className={`p-4 rounded-2xl border text-left flex flex-col gap-3 transition-all ${
                          isSelected
                            ? `${p.color} ring-2 ring-amber-400/50 shadow-xl`
                            : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <IconComp className="w-6 h-6" />
                          {isSelected && <CheckCircle2 className="w-5 h-5 text-amber-400" />}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold font-serif">{p.name}</h4>
                          <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{p.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Trạng Thái Thiên Mệnh & Bản Mệnh Sơ Khởi (Destiny Roll) */}
              <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-3xl flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-amber-200 flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-400" />
                      <span>Trạng Thái Thiên Mệnh (Bản Mệnh Sơ Khởi)</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Vận mệnh thiên định ban cho thể chất đặc biệt và công pháp truyền thừa khởi đầu.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      setIsRollModalOpen(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Xoay Cầu Nguyện Thiên Mệnh ({creationRollsLeft} lượt)</span>
                  </button>
                </div>

                {/* Display Current Rolled Destiny Details */}
                {rolledDestiny ? (
                  <div className="bg-slate-900/80 border border-amber-500/40 p-4 rounded-2xl flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-[10px] uppercase font-mono text-amber-400 font-bold">Thể Chất Ban Đầu</span>
                        <h4 className="text-base font-serif font-bold text-amber-200">{rolledDestiny.physiqueName}</h4>
                      </div>
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        {rolledDestiny.physiqueTier || 'TIÊN THỂ'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">{rolledDestiny.description}</p>

                    {(rolledDestiny.startingCultivationArt || rolledDestiny.startingCombatArt) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {rolledDestiny.startingCultivationArt && (
                          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col gap-1">
                            <span className="text-[10px] text-cyan-400 font-mono">Công Pháp Tâm Pháp:</span>
                            <span className="text-xs font-bold text-slate-200">{rolledDestiny.startingCultivationArt.vietnameseName}</span>
                          </div>
                        )}
                        {rolledDestiny.startingCombatArt && (
                          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col gap-1">
                            <span className="text-[10px] text-rose-400 font-mono">Công Pháp Thể Thuật:</span>
                            <span className="text-xs font-bold text-slate-200">{rolledDestiny.startingCombatArt.vietnameseName}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 text-center flex flex-col items-center justify-center gap-2">
                    <Scroll className="w-8 h-8 text-slate-600" />
                    <span className="text-xs text-slate-400">Chưa xoay cầu nguyện thiên mệnh. Bạn có thể bấm nút xoay ở trên hoặc bắt đầu với Phàm Thân.</span>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* Bottom Wizard Control Buttons */}
          <div className="flex items-center justify-between gap-4 border-t border-slate-800 pt-5">
            <div>
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 text-xs font-semibold transition-all cursor-pointer"
                >
                  Hủy Bỏ
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Quay Lại</span>
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                  <span>Tiếp Theo</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting || !name.trim()}
                  className="px-8 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-xl shadow-amber-500/30 transition-all cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isSubmitting ? 'Đang Khởi Tạo...' : 'Hoàn Tất - Khởi Đầu Tu Tiên'}</span>
                </button>
              )}
            </div>
          </div>

        </form>
      </div>

      {/* Destiny Roll Modal */}
      {isRollModalOpen && (
        <DestinyRollModal
          language={language}
          isOpen={isRollModalOpen}
          rollsLeft={creationRollsLeft}
          onConsumeRoll={handleConsumeCreationRoll}
          onConfirmDestiny={handleConfirmInitialDestiny}
          onClose={() => setIsRollModalOpen(false)}
        />
      )}
    </div>
  );
};
