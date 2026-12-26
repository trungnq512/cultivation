import { AppLanguage, CultivatorState } from '../../types/cultivation';
import { CoreType, CultivationCoresState, SingleCoreState } from './types';
import { getMaxExpForSubLevel, getStageFromSubLevel } from '../../utils/cultivationData';
import { evaluateDestinySoulAffinity } from '../providence/registry';

export interface CoreAwakeningRequirement {
  id: string;
  met: boolean;
  labelVi: string;
  labelEn: string;
  labelDe: string;
  progressText?: string;
}

export interface CoreAwakeningStatus {
  coreType: CoreType;
  isActive: boolean;
  canAwaken: boolean;
  destinyBlocked: boolean;
  spiritStoneCost: number;
  daoPointCost: number;
  passiveHintVi?: string;
  passiveHintEn?: string;
  passiveHintDe?: string;
  requirements: CoreAwakeningRequirement[];
}

export function getBlacksmithMasteryInfo(masteryExp = 0): {
  level: number;
  titleVi: string;
  titleEn: string;
  titleDe: string;
  forgeBonusPercent: number;
  nextLevelExp: number;
} {
  const safeExp = Math.max(0, Math.floor(masteryExp));
  const level = Math.min(10, Math.floor(Math.sqrt(safeExp / 80)) + 1);
  const nextLevelExp = level * level * 80;
  const titles = [
    { vi: 'Học Đồ Rèn Khí', en: 'Forge Apprentice', de: 'Schmiedelehrling' },
    { vi: 'Thiết Tượng Nhập Môn', en: 'Iron Temperer', de: 'Eisenhärter' },
    { vi: 'Luyện Khí Sư', en: 'Weapon Smith', de: 'Waffenschmied' },
    { vi: 'Bách Luyện Đại Tượng', en: 'Master Forger', de: 'Meisterschmied' },
    { vi: 'Linh Binh Tông Sư', en: 'Spirit Armorer', de: 'Geisterwaffenschmied' },
    { vi: 'Thiên Công Thần Tượng', en: 'Celestial Artisan', de: 'Himmlischer Kunsthandwerker' }
  ];
  const tierIdx = Math.min(titles.length - 1, Math.floor((level - 1) / 2));
  return {
    level,
    titleVi: titles[tierIdx].vi,
    titleEn: titles[tierIdx].en,
    titleDe: titles[tierIdx].de,
    forgeBonusPercent: (level - 1) * 4 + Math.min(20, Math.floor(safeExp / 250)),
    nextLevelExp
  };
}

function makeCore(
  type: CoreType,
  vietnameseName: string,
  englishName: string,
  germanName: string,
  description: string,
  englishDescription: string,
  germanDescription: string,
  color: string,
  isPrimary: boolean
): SingleCoreState {
  return {
    type,
    vietnameseName,
    englishName,
    germanName,
    description,
    englishDescription,
    germanDescription,
    role: isPrimary ? 'PRIMARY' : 'SECONDARY',
    state: 'LOCKED',
    majorIndex: 0,
    subLevel: 1,
    stage: 'EARLY',
    currentExp: 0,
    maxExp: 1000,
    masteryPercent: isPrimary ? 35 : 20,
    investmentPercent: isPrimary ? 100 : 25,
    color
  };
}

export function getInitialCoresState(primaryCore: CoreType = 'PHAP_TU'): CultivationCoresState {
  return {
    primaryCoreType: primaryCore,
    awakeningInitialized: true,
    cores: {
      PHAP_TU: makeCore(
        'PHAP_TU',
        'Pháp Tu',
        'Magicka Core',
        'Magicka-Kern',
        'Ngộ thiên địa linh khí, chuyển hóa linh lực tăng tu vi Pháp Tu.',
        'Channel heaven-and-earth Qi to advance the Magicka Core.',
        'Kanalisiere Himmel-und-Erde-Qi für den Magicka-Kern.',
        'cyan',
        primaryCore === 'PHAP_TU'
      ),
      THE_TU: makeCore(
        'THE_TU',
        'Thể Tu',
        'Corporia Core',
        'Körper-Kern',
        'Tôi luyện nhục thân qua môi trường khắc nghiệt, dược dục, huyệt vị và lôi kiếp.',
        'Temper flesh via extreme environments, medicinal baths, acupoints, and lightning.',
        'Stähle deinen Körper durch Extremzonen, Heilbäder und Blitze.',
        'amber',
        primaryCore === 'THE_TU'
      ),
      KHI_TU: makeCore(
        'KHI_TU',
        'Khí Tu',
        'Weapon Core',
        'Waffen-Kern',
        'Rèn đúc tại Lò Rèn Tông Môn, dưỡng Bổn Mệnh Binh Khí và lĩnh ngộ Khí Ý.',
        'Forge in the Sect Blacksmith, nurture your Natal Weapon, and comprehend Weapon Intent.',
        'Schmiede in der Sektenschmiede, nähre deine Natalwaffe und meistere Waffenwillen.',
        'rose',
        primaryCore === 'KHI_TU'
      ),
      HON_TU: makeCore(
        'HON_TU',
        'Hồn Tu',
        'Soul Core',
        'Seelen-Kern',
        'Thức tỉnh qua Mệnh Cách Hồn Đạo, hấp thụ Hồn Châu và luyện Vạn Hồn Phiên.',
        'Awaken via Soul Destiny, absorb Soul Orbs, empower Soul Banners, and overcome Heart Demons.',
        'Erwecke über Seelenschicksal, absorbiere Seelenperlen und besiege Herzdämonen.',
        'purple',
        primaryCore === 'HON_TU'
      )
    },
    overallEfficiencyPercent: 100,
    activeSynergies: [],
    activeConflicts: [],
    foundationCapacity: 100,
    currentBurden: 0,
    foundationPressurePercent: 0,
    coreSynchronizationPercent: 100
  };
}

export function calculateFocusEfficiency(_activeCount: number = 1, vitalityBonus: number = 0): number {
  return Math.min(120, Math.round(100 + vitalityBonus * 0.15));
}

export function calculateFoundationCapacity(cultivator?: {
  magicka?: { majorIndex?: number };
  corporia?: { majorIndex?: number };
  cores?: CultivationCoresState;
}): number {
  const m = Math.max(0, cultivator?.magicka?.majorIndex ?? 0);
  const c = Math.max(0, cultivator?.corporia?.majorIndex ?? 0);
  const k = Math.max(0, cultivator?.cores?.cores?.KHI_TU?.majorIndex ?? 0);
  const h = Math.max(0, cultivator?.cores?.cores?.HON_TU?.majorIndex ?? 0);
  return 100 + (m + c + k + h) * 35;
}

export function calculateCultivationBurden(state?: CultivationCoresState): number {
  if (!state?.cores) return 0;
  const active = Object.values(state.cores).filter(c => c.state === 'ACTIVE').length;
  return Math.min(100, active * 15);
}

export function calculateCoreSynchronization(_state?: CultivationCoresState): number {
  return 100;
}

export function detectCoreSynergiesAndConflicts(
  state?: CultivationCoresState,
  lang: AppLanguage = 'vi'
): { synergies: string[]; conflicts: string[] } {
  const synergies: string[] = [];
  const conflicts: string[] = [];
  if (!state?.cores) return { synergies, conflicts };

  const active = Object.values(state.cores)
    .filter(c => c.state === 'ACTIVE')
    .map(c => c.type);

  if (active.includes('PHAP_TU') && active.includes('HON_TU')) {
    synergies.push(
      lang === 'en'
        ? 'Dharma-Soul Resonance: +15% Dharma ATK & Soul Shield.'
        : lang === 'de'
        ? 'Dharma-Seelen-Resonanz: +15% Dharma-ANG & Seelenschild.'
        : 'Pháp Hồn Tương Thông: +15% Pháp Công & Hồn Thuẫn.'
    );
  }
  if (active.includes('THE_TU') && active.includes('KHI_TU')) {
    synergies.push(
      lang === 'en'
        ? 'Weapon-Body Unity: +15% Physical ATK & +5% Crit Rate.'
        : lang === 'de'
        ? 'Waffen-Körper-Einheit: +15% Phys-ANG & +5% Krit.'
        : 'Khí Thể Hợp Nhất: +15% Thể Công & +5% Chí Mạng.'
    );
  }
  if (active.includes('PHAP_TU') && active.includes('THE_TU')) {
    synergies.push(
      lang === 'en'
        ? 'Dual Cultivation Harmony: Balanced Magicka & Corporia growth.'
        : lang === 'de'
        ? 'Doppel-Kultivierungsharmonie: Ausgewogenes Wachstum.'
        : 'Pháp Thể Song Tu: Cân bằng Linh Lực & Nhục Thân.'
    );
  }
  if (active.length === 4) {
    synergies.push(
      lang === 'en'
        ? 'Four-Core Convergence: All 4 cultivation paths awakened in harmony.'
        : lang === 'de'
        ? 'Vier-Kern-Konvergenz: Alle 4 Kultivierungspfade erwacht.'
        : 'Tứ Đạo Quy Nhất: Bốn Đạo Cơ đều đã thức tỉnh viên mãn.'
    );
  }
  return { synergies, conflicts };
}

export function getCoreAwakeningStatus(
  cultivator: CultivatorState,
  coreType: CoreType
): CoreAwakeningStatus {
  const core = cultivator.cores?.cores?.[coreType];
  const isActive = core?.state === 'ACTIVE';
  const stones = Math.floor(cultivator.spiritStones || 0);
  const daoPoints = Math.floor(cultivator.daoPoints || 0);

  if (coreType === 'PHAP_TU') {
    const spiritStoneCost = 50;
    const daoPointCost = 0;
    const hasMethod =
      (cultivator.techniques?.length ?? 0) >= 1 ||
      Boolean(cultivator.hasCirculatedQi) ||
      (cultivator.magicka?.currentExp ?? 0) > 0;
    const hasStones = stones >= spiritStoneCost;

    const requirements: CoreAwakeningRequirement[] = [
      {
        id: 'phap_method',
        met: hasMethod,
        labelVi: 'Thổ nạp dẫn khí ít nhất 1 lần hoặc học 1 Công Pháp',
        labelEn: 'Circulate Qi at least once or learn 1 Technique',
        labelDe: 'Mindestens 1x Qi zirkulieren oder 1 Technik lernen',
        progressText: hasMethod ? '1/1' : '0/1'
      },
      {
        id: 'phap_stones',
        met: hasStones,
        labelVi: `Tiêu hao ${spiritStoneCost} Linh Thạch khai mở Đan Điền`,
        labelEn: `Spend ${spiritStoneCost} Spirit Stones to open Dantian`,
        labelDe: `${spiritStoneCost} Geistersteine für Dantian-Öffnung`,
        progressText: `${Math.min(stones, spiritStoneCost)}/${spiritStoneCost}`
      }
    ];

    return {
      coreType,
      isActive,
      canAwaken: !isActive && requirements.every(r => r.met),
      destinyBlocked: false,
      spiritStoneCost,
      daoPointCost,
      passiveHintVi: 'Dễ thức tỉnh nhất: Thổ nạp hoặc học Công Pháp để mở Linh Mạch.',
      passiveHintEn: 'Easiest awakening: Circulate Qi or learn any Technique to open your Dantian.',
      passiveHintDe: 'Leichteste Erweckung: Qi zirkulieren oder beliebige Technik lernen.',
      requirements
    };
  }

  if (coreType === 'THE_TU') {
    const spiritStoneCost = 150;
    const daoPointCost = 0;
    const bodyExp = Math.floor(core?.currentExp ?? cultivator.corporia?.currentExp ?? 0);
    const bodySub = core?.subLevel ?? cultivator.corporia?.subLevel ?? 1;
    const bodyMajor = core?.majorIndex ?? cultivator.corporia?.majorIndex ?? 0;
    const temperPts = Math.floor(cultivator.corporiaTraining?.temperingPoints ?? 0);
    const hasBodyFoundation = bodyExp >= 300 || bodySub >= 2 || bodyMajor >= 1 || temperPts >= 25;
    const hasStones = stones >= spiritStoneCost;

    const requirements: CoreAwakeningRequirement[] = [
      {
        id: 'the_temper',
        met: hasBodyFoundation,
        labelVi: 'Tích lũy 300 Thể Tu EXP (qua Lôi Kiếp / Tôi Luyện) hoặc 25 Điểm Tôi Luyện',
        labelEn: 'Accumulate 300 Body EXP (via Tribulation / Tempering) or 25 Tempering Points',
        labelDe: 'Sammle 300 Körper-EXP (Tribulation / Härten) oder 25 Härtepunkte',
        progressText: `${Math.max(bodyExp, temperPts * 12)}/300`
      },
      {
        id: 'the_stones',
        met: hasStones,
        labelVi: `Tiêu hao ${spiritStoneCost} Linh Thạch kích hoạt Thể Phách`,
        labelEn: `Spend ${spiritStoneCost} Spirit Stones to awaken Physique Core`,
        labelDe: `${spiritStoneCost} Geistersteine für Körper-Kern-Erweckung`,
        progressText: `${Math.min(stones, spiritStoneCost)}/${spiritStoneCost}`
      }
    ];

    return {
      coreType,
      isActive,
      canAwaken: !isActive && requirements.every(r => r.met),
      destinyBlocked: false,
      spiritStoneCost,
      daoPointCost,
      passiveHintVi: 'Dù chưa thức tỉnh, mỗi tia Thiên Lôi trong Độ Kiếp vẫn tự động tôi luyện Thể Tu EXP.',
      passiveHintEn: 'Even while locked, every Heavenly Tribulation strike passively feeds Corporia EXP.',
      passiveHintDe: 'Auch gesperrt speist jeder Blitzschlag der Tribulation passiv Körper-EXP.',
      requirements
    };
  }

  if (coreType === 'KHI_TU') {
    const spiritStoneCost = 250;
    const daoPointCost = 30;
    const hasWeapon = Boolean(cultivator.equipment?.weapon);
    const weaponExp = Math.floor(core?.currentExp ?? 0);
    const weaponSub = core?.subLevel ?? 1;
    const weaponMajor = core?.majorIndex ?? 0;
    const masteryExp = Math.floor(cultivator.blacksmithState?.masteryExp ?? 0);
    const hasForgeProgress = weaponExp >= 400 || weaponSub >= 2 || weaponMajor >= 1 || masteryExp >= 200;
    const hasStones = stones >= spiritStoneCost;
    const hasDao = daoPoints >= daoPointCost;

    const requirements: CoreAwakeningRequirement[] = [
      {
        id: 'khi_weapon',
        met: hasWeapon,
        labelVi: 'Trang bị ít nhất 1 Vũ Khí (Trang bị -> Vũ Khí)',
        labelEn: 'Equip at least 1 Weapon in Weapon slot',
        labelDe: 'Mindestens 1 Waffe im Waffenplatz ausrüsten',
        progressText: hasWeapon ? '1/1' : '0/1'
      },
      {
        id: 'khi_forge',
        met: hasForgeProgress,
        labelVi: 'Đạt 400 Khí Tu EXP hoặc 200 Thông Thạo Rèn Khí tại Tông Môn',
        labelEn: 'Reach 400 Weapon EXP or 200 Sect Blacksmith Mastery EXP',
        labelDe: 'Erreiche 400 Waffen-EXP oder 200 Sektenschmiede-Meisterschafts-EXP',
        progressText: `${Math.max(weaponExp, masteryExp * 2)}/400`
      },
      {
        id: 'khi_stones',
        met: hasStones,
        labelVi: `Tiêu hao ${spiritStoneCost} Linh Thạch`,
        labelEn: `Spend ${spiritStoneCost} Spirit Stones`,
        labelDe: `${spiritStoneCost} Geistersteine verbrauchen`,
        progressText: `${Math.min(stones, spiritStoneCost)}/${spiritStoneCost}`
      },
      {
        id: 'khi_dao',
        met: hasDao,
        labelVi: `Tiêu hao ${daoPointCost} Điểm Đạo`,
        labelEn: `Spend ${daoPointCost} Dao Points`,
        labelDe: `${daoPointCost} Dao-Punkte verbrauchen`,
        progressText: `${Math.min(daoPoints, daoPointCost)}/${daoPointCost}`
      }
    ];

    return {
      coreType,
      isActive,
      canAwaken: !isActive && requirements.every(r => r.met),
      destinyBlocked: false,
      spiritStoneCost,
      daoPointCost,
      passiveHintVi: 'Gia nhập Tông Môn và rèn đúc, tinh luyện quặng hoặc cường hóa trang bị tại Lò Rèn để tích Khí Tu EXP.',
      passiveHintEn: 'Join a Sect and forge, smelt ores, or reforge gear in the Sect Blacksmith to progress Weapon Core.',
      passiveHintDe: 'Schmiede, schmelze Erze oder verstärke Ausrüstung in der Sektenschmiede für Waffen-EXP.',
      requirements
    };
  }

  // HON_TU — Hardest & strictly Destiny-gated
  const spiritStoneCost = 400;
  const daoPointCost = 60;
  const soulAffinity = evaluateDestinySoulAffinity(cultivator.destiny);
  const destinyAllows = soulAffinity.canAwakenSoul;
  const divineSense = Math.floor(cultivator.soulState?.divineSense ?? 40);
  const orbs = Math.floor(cultivator.soulState?.soulOrbsAbsorbed ?? 0);
  const soulExp = Math.floor(core?.currentExp ?? 0);
  const soulSub = core?.subLevel ?? 1;
  const soulMajor = core?.majorIndex ?? 0;
  const hasSoulReadiness =
    divineSense >= 75 || orbs >= 1 || soulExp >= 300 || soulSub >= 2 || soulMajor >= 1;
  const hasStones = stones >= spiritStoneCost;
  const hasDao = daoPoints >= daoPointCost;

  const requirements: CoreAwakeningRequirement[] = [
    {
      id: 'hon_destiny',
      met: destinyAllows,
      labelVi: 'Mệnh Cách có Đặc Tính Hồn Đạo hoặc Tư Chất Hồn bậc Thiên trở lên',
      labelEn: 'Destiny has an explicit Soul Trait or Heaven+ Soul Aptitude',
      labelDe: 'Schicksal besitzt ein Seelenmerkmal oder Himmel+ Seelentalent',
      progressText: destinyAllows ? '✓' : '✕'
    },
    {
      id: 'hon_sense',
      met: hasSoulReadiness,
      labelVi: 'Thần Thức đạt 75m, hoặc hấp thụ 1 Hồn Châu, hoặc tích lũy 300 Hồn Tu EXP',
      labelEn: 'Reach 75m Divine Sense, absorb 1 Soul Orb, or gain 300 Soul EXP',
      labelDe: '75m Göttlicher Sinn, 1 Seelenperle absorbieren oder 300 Seelen-EXP',
      progressText: `${Math.max(divineSense, Math.round(soulExp / 4))}/75`
    },
    {
      id: 'hon_stones',
      met: hasStones,
      labelVi: `Tiêu hao ${spiritStoneCost} Linh Thạch`,
      labelEn: `Spend ${spiritStoneCost} Spirit Stones`,
      labelDe: `${spiritStoneCost} Geistersteine verbrauchen`,
      progressText: `${Math.min(stones, spiritStoneCost)}/${spiritStoneCost}`
    },
    {
      id: 'hon_dao',
      met: hasDao,
      labelVi: `Tiêu hao ${daoPointCost} Điểm Đạo`,
      labelEn: `Spend ${daoPointCost} Dao Points`,
      labelDe: `${daoPointCost} Dao-Punkte verbrauchen`,
      progressText: `${Math.min(daoPoints, daoPointCost)}/${daoPointCost}`
    }
  ];

  return {
    coreType,
    isActive,
    canAwaken: !isActive && destinyAllows && requirements.every(r => r.met),
    destinyBlocked: !destinyAllows,
    spiritStoneCost,
    daoPointCost,
    passiveHintVi: destinyAllows
      ? `Mệnh Cách tương thông Hồn Đạo (Hồn EXP ×${soulAffinity.soulExpMultiplier.toFixed(2)}). Sau khi thức tỉnh nhận 10×–50× thuộc tính Hồn Tu.`
      : 'Không thể thức tỉnh Hồn Tu nếu Mệnh Cách thiếu Đặc Tính Hồn hoặc Tư Chất Hồn bậc Thiên trở lên. Hồn EXP bị áp chế còn 0.10×.',
    passiveHintEn: destinyAllows
      ? `Destiny unlocked Soul Path (Soul EXP ×${soulAffinity.soulExpMultiplier.toFixed(2)}). Grants 10×–50× Soul stats when awakened.`
      : 'Cannot awaken Soul Core by any means without a Soul Destiny trait or Heaven+ Soul Aptitude. Soul EXP gain is suppressed to 0.10×.',
    passiveHintDe: destinyAllows
      ? `Schicksal ermöglicht Seelenpfad (Seelen-EXP ×${soulAffinity.soulExpMultiplier.toFixed(2)}). Gewährt 10×–50× Seelenwerte.`
      : 'Seelen-Kern kann ohne Seelenschicksal oder Himmel+ Seelentalent nicht erweckt werden (Seelen-EXP 0.10×).',
    requirements
  };
}

export function checkCoreActivationRequirements(
  cultivator: CultivatorState,
  type: CoreType
): { spiritStoneCost: number; daoPointCost: number } {
  const status = getCoreAwakeningStatus(cultivator, type);
  return { spiritStoneCost: status.spiritStoneCost, daoPointCost: status.daoPointCost };
}

export function recomputeCoreMetrics(
  coresState: CultivationCoresState,
  cultivator?: Pick<CultivatorState, 'magicka' | 'corporia' | 'specialPhysique' | 'language'>
): CultivationCoresState {
  const activeCount = Object.values(coresState.cores).filter(c => c.state === 'ACTIVE').length;
  const efficiency = calculateFocusEfficiency(
    Math.max(1, activeCount),
    cultivator?.specialPhysique?.modifiers?.vitalityBonusPercent || 0
  );
  const capacity = calculateFoundationCapacity({
    magicka: cultivator?.magicka,
    corporia: cultivator?.corporia,
    cores: coresState
  });
  const burden = calculateCultivationBurden(coresState);
  const { synergies, conflicts } = detectCoreSynergiesAndConflicts(coresState, cultivator?.language || 'vi');

  return {
    ...coresState,
    overallEfficiencyPercent: efficiency,
    activeSynergies: synergies,
    activeConflicts: conflicts,
    foundationCapacity: capacity,
    currentBurden: burden,
    foundationPressurePercent: Math.round((burden / Math.max(1, capacity)) * 100),
    coreSynchronizationPercent: calculateCoreSynchronization(coresState)
  };
}

/**
 * Synchronizes CultivatorState.magicka / corporia / primaryPath with the 4-Core state
 * while preserving Awake Core lock/active states:
 * - On legacy saves (awakeningInitialized not yet set): progressed cores stay ACTIVE, unprogressed lock.
 * - After initialization: preserve explicit ACTIVE/LOCKED state even when passive Tribulation/Blacksmith EXP builds.
 */
export function syncCultivatorWithCores(
  cultivator: CultivatorState
): CultivatorState & { cores: CultivationCoresState } {
  const fallbackPrimary: CoreType = 'PHAP_TU';
  const baseDefaults = getInitialCoresState(cultivator.cores?.primaryCoreType || fallbackPrimary);
  const rawCores = cultivator.cores?.cores || baseDefaults.cores;
  const wasInitialized = Boolean(cultivator.cores?.awakeningInitialized);

  const resolveLegacyOrCurrentState = (
    rawCore: Partial<SingleCoreState> | undefined,
    fallbackMajor: number,
    fallbackSub: number,
    fallbackExp: number
  ): 'ACTIVE' | 'LOCKED' => {
    if (wasInitialized) {
      return rawCore?.state === 'ACTIVE' ? 'ACTIVE' : 'LOCKED';
    }
    const major = Math.max(0, rawCore?.majorIndex ?? fallbackMajor ?? 0);
    const sub = Math.max(1, rawCore?.subLevel ?? fallbackSub ?? 1);
    const exp = Math.max(0, rawCore?.currentExp ?? fallbackExp ?? 0);
    const isProgressed = major > 0 || sub > 1 || exp > 0 || Boolean(rawCore?.awakenedAt);
    return isProgressed ? 'ACTIVE' : 'LOCKED';
  };

  // Sync PHAP_TU <-> magicka
  const rawMagMajor = Math.max(0, cultivator.magicka?.majorIndex ?? rawCores.PHAP_TU?.majorIndex ?? 0);
  const rawMagSub = Math.max(1, cultivator.magicka?.subLevel ?? rawCores.PHAP_TU?.subLevel ?? 1);
  const magExp = Math.max(0, cultivator.magicka?.currentExp ?? rawCores.PHAP_TU?.currentExp ?? 0);
  const magickaMax = getMaxExpForSubLevel(rawMagMajor, rawMagSub);
  const magicka = {
    majorIndex: rawMagMajor,
    subLevel: rawMagSub,
    stage: getStageFromSubLevel(rawMagSub),
    currentExp: magExp,
    maxExp: magickaMax
  };

  // Sync THE_TU <-> corporia
  const rawCorpMajor = Math.max(0, cultivator.corporia?.majorIndex ?? rawCores.THE_TU?.majorIndex ?? 0);
  const rawCorpSub = Math.max(1, cultivator.corporia?.subLevel ?? rawCores.THE_TU?.subLevel ?? 1);
  const corpExp = Math.max(0, cultivator.corporia?.currentExp ?? rawCores.THE_TU?.currentExp ?? 0);
  const corporiaMax = getMaxExpForSubLevel(rawCorpMajor, rawCorpSub);
  const corporia = {
    majorIndex: rawCorpMajor,
    subLevel: rawCorpSub,
    stage: getStageFromSubLevel(rawCorpSub),
    currentExp: corpExp,
    maxExp: corporiaMax
  };

  const mergedCores: Record<CoreType, SingleCoreState> = {
    PHAP_TU: {
      ...baseDefaults.cores.PHAP_TU,
      ...(rawCores.PHAP_TU || {}),
      ...magicka,
      state: resolveLegacyOrCurrentState(rawCores.PHAP_TU, rawMagMajor, rawMagSub, magExp)
    },
    THE_TU: {
      ...baseDefaults.cores.THE_TU,
      ...(rawCores.THE_TU || {}),
      ...corporia,
      state: resolveLegacyOrCurrentState(rawCores.THE_TU, rawCorpMajor, rawCorpSub, corpExp)
    },
    KHI_TU: (() => {
      const c = rawCores.KHI_TU || baseDefaults.cores.KHI_TU;
      const major = Math.max(0, c.majorIndex ?? 0);
      const sub = Math.max(1, c.subLevel || 1);
      const exp = Math.max(0, c.currentExp ?? 0);
      return {
        ...baseDefaults.cores.KHI_TU,
        ...c,
        englishName: 'Weapon Core',
        germanName: 'Waffen-Kern',
        majorIndex: major,
        subLevel: sub,
        stage: getStageFromSubLevel(sub),
        currentExp: exp,
        maxExp: getMaxExpForSubLevel(major, sub),
        state: resolveLegacyOrCurrentState(c, major, sub, exp)
      };
    })(),
    HON_TU: (() => {
      const c = rawCores.HON_TU || baseDefaults.cores.HON_TU;
      const major = Math.max(0, c.majorIndex ?? 0);
      const sub = Math.max(1, c.subLevel || 1);
      const exp = Math.max(0, c.currentExp ?? 0);
      return {
        ...baseDefaults.cores.HON_TU,
        ...c,
        majorIndex: major,
        subLevel: sub,
        stage: getStageFromSubLevel(sub),
        currentExp: exp,
        maxExp: getMaxExpForSubLevel(major, sub),
        state: resolveLegacyOrCurrentState(c, major, sub, exp)
      };
    })()
  };

  const primaryCoreType = cultivator.cores?.primaryCoreType || fallbackPrimary;
  (Object.keys(mergedCores) as CoreType[]).forEach(ct => {
    mergedCores[ct] = {
      ...mergedCores[ct],
      role: ct === primaryCoreType ? 'PRIMARY' : 'SECONDARY'
    };
  });

  const nextCoresState = recomputeCoreMetrics(
    {
      ...(cultivator.cores || baseDefaults),
      awakeningInitialized: true,
      primaryCoreType,
      cores: mergedCores
    },
    cultivator
  );

  return {
    ...cultivator,
    magicka,
    corporia,
    cores: nextCoresState
  };
}
