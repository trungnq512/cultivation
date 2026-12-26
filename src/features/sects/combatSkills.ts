import { CultivatorState, Technique } from '../../types/cultivation';
import { SectMemberDefender } from './sectPool';

export type CoreTabId = 'PHAP_TU' | 'THE_TU' | 'KHI_TU' | 'HON_TU';
export type SkillRole = 'ATTACK' | 'BUFF' | 'GUARD';

export interface CombatSkillDef {
  id: string;
  core: CoreTabId;
  role: SkillRole;
  nameVi: string;
  nameEn: string;
  nameDe: string;
  qiCost: number;
  damageMultiplier: number;
  atkBuffPercent?: number;
  defBuffPercent?: number;
  speedBuffPercent?: number;
  healHpPercent?: number;
  shieldPercentMaxHp?: number;
  damageReductionPercent?: number;
  turns?: number;
  descVi: string;
  descEn: string;
  descDe: string;
}

export const CORE_TAB_META: { id: CoreTabId; labelVi: string; labelEn: string; labelDe: string }[] = [
  { id: 'PHAP_TU', labelVi: 'Pháp Tu', labelEn: 'Dharma', labelDe: 'Dharma' },
  { id: 'THE_TU', labelVi: 'Thể Tu', labelEn: 'Corporia', labelDe: 'Körper' },
  { id: 'KHI_TU', labelVi: 'Khí Tu', labelEn: 'Artifact', labelDe: 'Artefakt' },
  { id: 'HON_TU', labelVi: 'Hồn Tu', labelEn: 'Soul', labelDe: 'Seele' }
];

// Built-in core techniques ensuring rich Attack / Buff / Guard combos in every core tab
export const BUILTIN_COMBAT_SKILLS: CombatSkillDef[] = [
  // PHAP_TU (Dharma)
  {
    id: 'sk_phap_atk_1',
    core: 'PHAP_TU',
    role: 'ATTACK',
    nameVi: 'Thanh Liên Hỏa Ấn',
    nameEn: 'Azure Lotus Flame Seal',
    nameDe: 'Azurlotus-Flammensiegel',
    qiCost: 14,
    damageMultiplier: 1.28,
    descVi: 'Gây 128% sát thương Pháp thuật.',
    descEn: 'Deals 128% Dharma damage.',
    descDe: '128% Dharma-Schaden.'
  },
  {
    id: 'sk_phap_atk_2',
    core: 'PHAP_TU',
    role: 'ATTACK',
    nameVi: 'Cửu Thiên Lôi Phạt',
    nameEn: 'Nine-Heaven Thunder Judgment',
    nameDe: 'Neunhimmel-Donnerurteil',
    qiCost: 24,
    damageMultiplier: 1.72,
    descVi: 'Triệu thiên lôi gây 172% sát thương.',
    descEn: 'Calls lightning for 172% damage.',
    descDe: 'Ruft Blitz für 172% Schaden.'
  },
  {
    id: 'sk_phap_buff_1',
    core: 'PHAP_TU',
    role: 'BUFF',
    nameVi: 'Tụ Linh Chân Quyết',
    nameEn: 'Spirit Gathering Mantra',
    nameDe: 'Geistersammel-Mantra',
    qiCost: 12,
    damageMultiplier: 0,
    atkBuffPercent: 26,
    turns: 2,
    descVi: 'Tăng +26% Công trong 2 lượt.',
    descEn: '+26% ATK for 2 turns.',
    descDe: '+26% ANG für 2 Züge.'
  },
  {
    id: 'sk_phap_buff_2',
    core: 'PHAP_TU',
    role: 'BUFF',
    nameVi: 'Ngự Phong Thuật',
    nameEn: 'Wind-Riding Surge',
    nameDe: 'Windritt-Schub',
    qiCost: 10,
    damageMultiplier: 0,
    speedBuffPercent: 32,
    healHpPercent: 8,
    turns: 2,
    descVi: 'Tăng +32% Tốc Độ (2 lượt) & hồi 8% Sinh Lực.',
    descEn: '+32% Speed (2 turns) & heal 8% HP.',
    descDe: '+32% Tempo & 8% LP.'
  },
  {
    id: 'sk_phap_guard_1',
    core: 'PHAP_TU',
    role: 'GUARD',
    nameVi: 'Bích Ngọc Linh Thuẫn',
    nameEn: 'Jade Spirit Shield',
    nameDe: 'Jade-Geisterschild',
    qiCost: 14,
    damageMultiplier: 0,
    shieldPercentMaxHp: 20,
    turns: 2,
    descVi: 'Tạo hộ thuẫn bằng 20% Sinh Lực tối đa.',
    descEn: 'Grants barrier equal to 20% Max HP.',
    descDe: 'Schild in Höhe von 20% Max-LP.'
  },
  {
    id: 'sk_phap_guard_2',
    core: 'PHAP_TU',
    role: 'GUARD',
    nameVi: 'Huyền Băng Kết Giới',
    nameEn: 'Frost Ward Barrier',
    nameDe: 'Frostschutz-Barriere',
    qiCost: 16,
    damageMultiplier: 0,
    damageReductionPercent: 32,
    shieldPercentMaxHp: 10,
    turns: 2,
    descVi: 'Giảm 32% sát thương nhận & +10% hộ thuẫn.',
    descEn: 'Reduces damage taken by 32% & +10% shield.',
    descDe: '-32% Schaden & +10% Schild.'
  },

  // THE_TU (Corporia)
  {
    id: 'sk_the_atk_1',
    core: 'THE_TU',
    role: 'ATTACK',
    nameVi: 'Bá Vương Phá Sơn Quyền',
    nameEn: 'Overlord Mountain Fist',
    nameDe: 'Bergbrecher-Faust',
    qiCost: 10,
    damageMultiplier: 1.32,
    descVi: 'Quyền kình gây 132% sát thương Thể chất.',
    descEn: 'Heavy fist dealing 132% Physical damage.',
    descDe: '132% physischer Schaden.'
  },
  {
    id: 'sk_the_atk_2',
    core: 'THE_TU',
    role: 'ATTACK',
    nameVi: 'Long Tượng Hám Địa',
    nameEn: 'Dragon-Elephant Quake',
    nameDe: 'Drachen-Elefanten-Beben',
    qiCost: 18,
    damageMultiplier: 1.66,
    descVi: 'Đập tan phòng ngự với 166% sát thương.',
    descEn: 'Crushes guard for 166% damage.',
    descDe: '166% Schaden.'
  },
  {
    id: 'sk_the_buff_1',
    core: 'THE_TU',
    role: 'BUFF',
    nameVi: 'Huyết Khí Bộc Phát',
    nameEn: 'Blood-Qi Eruption',
    nameDe: 'Blut-Qi-Ausbruch',
    qiCost: 10,
    damageMultiplier: 0,
    atkBuffPercent: 30,
    healHpPercent: 10,
    turns: 2,
    descVi: 'Tăng +30% Công & hồi 10% Sinh Lực.',
    descEn: '+30% ATK & heal 10% HP.',
    descDe: '+30% ANG & 10% LP.'
  },
  {
    id: 'sk_the_buff_2',
    core: 'THE_TU',
    role: 'BUFF',
    nameVi: 'Bàn Thạch Cương Thân',
    nameEn: 'Titan Iron Meridian',
    nameDe: 'Titanen-Eisenmeridian',
    qiCost: 10,
    damageMultiplier: 0,
    defBuffPercent: 35,
    turns: 2,
    descVi: 'Tăng +35% Thủ trong 2 lượt.',
    descEn: '+35% DEF for 2 turns.',
    descDe: '+35% VER für 2 Züge.'
  },
  {
    id: 'sk_the_guard_1',
    core: 'THE_TU',
    role: 'GUARD',
    nameVi: 'Kim Cang Bất Hoại',
    nameEn: 'Vajra Indestructible Body',
    nameDe: 'Vajra-Körper',
    qiCost: 12,
    damageMultiplier: 0,
    damageReductionPercent: 38,
    turns: 2,
    descVi: 'Giảm 38% sát thương nhận trong 2 lượt.',
    descEn: 'Cuts incoming damage by 38% for 2 turns.',
    descDe: '-38% erlittener Schaden.'
  },
  {
    id: 'sk_the_guard_2',
    core: 'THE_TU',
    role: 'GUARD',
    nameVi: 'Huyền Vũ Giáp Khí',
    nameEn: 'Black Tortoise Shell',
    nameDe: 'Schwarze-Schildkröte-Panzer',
    qiCost: 14,
    damageMultiplier: 0,
    shieldPercentMaxHp: 22,
    defBuffPercent: 18,
    turns: 2,
    descVi: 'Tạo hộ thuẫn 22% HP & +18% Thủ.',
    descEn: '22% Max HP barrier & +18% DEF.',
    descDe: '22% LP-Schild & +18% VER.'
  },

  // KHI_TU (Sword / Weapon)
  {
    id: 'sk_khi_atk_1',
    core: 'KHI_TU',
    role: 'ATTACK',
    nameVi: 'Trảm Phong Nhất Kiếm',
    nameEn: 'Gale-Cleaving Slash',
    nameDe: 'Sturmspalt-Hieb',
    qiCost: 13,
    damageMultiplier: 1.38,
    descVi: 'Chém nhanh gây 138% sát thương.',
    descEn: 'Swift slash for 138% damage.',
    descDe: '138% schneller Schaden.'
  },
  {
    id: 'sk_khi_atk_2',
    core: 'KHI_TU',
    role: 'ATTACK',
    nameVi: 'Vạn Kiếm Quy Tông',
    nameEn: 'Myriad Swords Return',
    nameDe: 'Zehntausend Schwerter',
    qiCost: 22,
    damageMultiplier: 1.78,
    descVi: 'Mưa kiếm liên hoàn gây 178% sát thương.',
    descEn: 'Sword barrage for 178% damage.',
    descDe: 'Schwertregen für 178% Schaden.'
  },
  {
    id: 'sk_khi_buff_1',
    core: 'KHI_TU',
    role: 'BUFF',
    nameVi: 'Kiếm Ý Thông Minh',
    nameEn: 'Lucid Sword Intent',
    nameDe: 'Klare Schwertabsicht',
    qiCost: 12,
    damageMultiplier: 0,
    atkBuffPercent: 24,
    speedBuffPercent: 28,
    turns: 2,
    descVi: '+24% Công & +28% Tốc Độ (2 lượt).',
    descEn: '+24% ATK & +28% Speed (2 turns).',
    descDe: '+24% ANG & +28% Tempo.'
  },
  {
    id: 'sk_khi_buff_2',
    core: 'KHI_TU',
    role: 'BUFF',
    nameVi: 'Nhân Kiếm Hợp Nhất',
    nameEn: 'Man-Sword Unity',
    nameDe: 'Mensch-Schwert-Einheit',
    qiCost: 15,
    damageMultiplier: 0,
    atkBuffPercent: 34,
    turns: 2,
    descVi: 'Tăng mạnh +34% Công trong 2 lượt.',
    descEn: 'Boosts ATK by +34% for 2 turns.',
    descDe: '+34% ANG für 2 Züge.'
  },
  {
    id: 'sk_khi_guard_1',
    core: 'KHI_TU',
    role: 'GUARD',
    nameVi: 'Kiếm Trận Hộ Thân',
    nameEn: 'Protective Sword Array',
    nameDe: 'Schutz-Schwertformation',
    qiCost: 14,
    damageMultiplier: 0,
    shieldPercentMaxHp: 18,
    damageReductionPercent: 20,
    turns: 2,
    descVi: 'Hộ thuẫn 18% HP & giảm 20% sát thương.',
    descEn: '18% HP barrier & -20% damage taken.',
    descDe: '18% Schild & -20% Schaden.'
  },
  {
    id: 'sk_khi_guard_2',
    core: 'KHI_TU',
    role: 'GUARD',
    nameVi: 'Phá Đòn Kiếm Ảnh',
    nameEn: 'Parry Afterimage',
    nameDe: 'Parier-Nachbild',
    qiCost: 10,
    damageMultiplier: 0,
    damageReductionPercent: 34,
    turns: 1,
    descVi: 'Gạt đòn giảm 34% sát thương lượt này.',
    descEn: 'Parries for -34% damage this turn.',
    descDe: 'Pariert -34% Schaden.'
  },

  // HON_TU (Soul)
  {
    id: 'sk_hon_atk_1',
    core: 'HON_TU',
    role: 'ATTACK',
    nameVi: 'Thần Thức Trảm Hồn',
    nameEn: 'Divine Sense Soul Blade',
    nameDe: 'Geistessinn-Seelenklinge',
    qiCost: 15,
    damageMultiplier: 1.36,
    descVi: 'Xuyên phòng ngự gây 136% sát thương Hồn.',
    descEn: 'Pierces defense for 136% Soul damage.',
    descDe: '136% Seelenschaden.'
  },
  {
    id: 'sk_hon_atk_2',
    core: 'HON_TU',
    role: 'ATTACK',
    nameVi: 'Nhiếp Hồn Ma Âm',
    nameEn: 'Soul-Seizing Resonance',
    nameDe: 'Seelenraub-Resonanz',
    qiCost: 23,
    damageMultiplier: 1.7,
    descVi: 'Chấn động thần hồn gây 170% sát thương.',
    descEn: 'Shatters spirit for 170% damage.',
    descDe: '170% Geistschaden.'
  },
  {
    id: 'sk_hon_buff_1',
    core: 'HON_TU',
    role: 'BUFF',
    nameVi: 'Minh Tâm Thần Tĩnh',
    nameEn: 'Clear Heart Illumination',
    nameDe: 'Klarherz-Erleuchtung',
    qiCost: 11,
    damageMultiplier: 0,
    speedBuffPercent: 36,
    defBuffPercent: 18,
    turns: 2,
    descVi: '+36% Phản xạ/Tốc độ & +18% Thủ.',
    descEn: '+36% Speed & +18% DEF.',
    descDe: '+36% Tempo & +18% VER.'
  },
  {
    id: 'sk_hon_buff_2',
    core: 'HON_TU',
    role: 'BUFF',
    nameVi: 'Thần Niệm Trụ Trì',
    nameEn: 'Soul Anchor Surge',
    nameDe: 'Seelenanker-Schub',
    qiCost: 14,
    damageMultiplier: 0,
    atkBuffPercent: 22,
    healHpPercent: 14,
    turns: 2,
    descVi: '+22% Công & hồi 14% Sinh Lực.',
    descEn: '+22% ATK & heal 14% HP.',
    descDe: '+22% ANG & 14% LP.'
  },
  {
    id: 'sk_hon_guard_1',
    core: 'HON_TU',
    role: 'GUARD',
    nameVi: 'Hộ Hồn Quang Mạc',
    nameEn: 'Soul-Ward Veil',
    nameDe: 'Seelenschutz-Schleier',
    qiCost: 14,
    damageMultiplier: 0,
    shieldPercentMaxHp: 21,
    turns: 2,
    descVi: 'Dựng màng chắn hồn 21% HP tối đa.',
    descEn: 'Creates a 21% Max HP soul barrier.',
    descDe: '21% Max-LP Seelenschild.'
  },
  {
    id: 'sk_hon_guard_2',
    core: 'HON_TU',
    role: 'GUARD',
    nameVi: 'Kính Hoa Thủy Nguyệt',
    nameEn: 'Mirror-Moon Reflection',
    nameDe: 'Spiegelmond-Reflexion',
    qiCost: 15,
    damageMultiplier: 0,
    damageReductionPercent: 30,
    shieldPercentMaxHp: 12,
    turns: 2,
    descVi: 'Giảm 30% sát thương & +12% hộ thuẫn.',
    descEn: '-30% damage taken & +12% shield.',
    descDe: '-30% Schaden & +12% Schild.'
  }
];

function inferTechRole(tech: Technique): SkillRole {
  if (tech.skillRole) return tech.skillRole;
  if (tech.category === 'BODY') return 'GUARD';
  if (tech.category === 'MENTAL') return 'BUFF';
  return 'ATTACK';
}

export function getSkillsByCore(cultivator: CultivatorState, core: CoreTabId): CombatSkillDef[] {
  const builtin = BUILTIN_COMBAT_SKILLS.filter(s => s.core === core);
  const learned = (cultivator.techniques || [])
    .filter(t => {
      const targetCore: CoreTabId = t.coreType || t.attackProfile?.coreTarget || 'PHAP_TU';
      return targetCore === core;
    })
    .map<CombatSkillDef>(t => {
      const role = inferTechRole(t);
      const layerMult = 1 + Math.max(0, (t.currentLayer || 1) - 1) * 0.08;
      return {
        id: `learned_${t.id}`,
        core,
        role,
        nameVi: t.vietnameseName,
        nameEn: t.name,
        nameDe: t.germanName || t.name,
        qiCost: Math.max(8, t.attackProfile?.qiCost || 14),
        damageMultiplier: role === 'ATTACK' ? Number(((t.attackProfile?.damageMultiplier || 1.35) * layerMult).toFixed(2)) : 0,
        atkBuffPercent: t.buffEffect?.atkPercent || (role === 'BUFF' ? Math.round(20 * layerMult) : undefined),
        defBuffPercent: t.buffEffect?.defPercent,
        speedBuffPercent: t.buffEffect?.speedPercent,
        healHpPercent: t.buffEffect?.healHpPercent,
        shieldPercentMaxHp: t.guardEffect?.shieldPercentMaxHp || (role === 'GUARD' ? Math.round(16 * layerMult) : undefined),
        damageReductionPercent: t.guardEffect?.damageReductionPercent || (role === 'GUARD' ? Math.round(20 * layerMult) : undefined),
        turns: t.buffEffect?.turns || t.guardEffect?.turns || 2,
        descVi: t.description || t.vietnameseName,
        descEn: `${role} technique (${t.name})`,
        descDe: `${role}-Technik (${t.germanName || t.name})`
      };
    });

  return [...learned, ...builtin];
}

export interface ComboInitiativeResult {
  playerFirst: boolean;
  playerScore: number;
  enemyScore: number;
  playerEffectiveness: number; // 0.6..1.0
  enemyEffectiveness: number; // 0.6..1.0
  playerMaxSkills: number; // May interrupt trailing combo skills if way slower
  enemyMaxSkills: number;
}

export function resolveComboInitiative(
  pSpeed: number,
  pReflection: number,
  pReaction: number,
  eSpeed: number,
  eReflection: number,
  eReaction: number,
  playerSelectedCount: number,
  enemySelectedCount: number
): ComboInitiativeResult {
  const playerScore = Math.max(10, Math.round(pSpeed * 0.5 + pReaction * 0.3 + pReflection * 0.2));
  const enemyScore = Math.max(10, Math.round(eSpeed * 0.5 + eReaction * 0.3 + eReflection * 0.2));
  const playerFirst = playerScore >= enemyScore;
  const ratio = playerFirst ? playerScore / enemyScore : enemyScore / playerScore;

  // Significantly slower side suffers combo interruption / lowered effectiveness
  const slowerEff = ratio >= 1.55 ? 0.62 : ratio >= 1.28 ? 0.78 : ratio >= 1.12 ? 0.9 : 1.0;
  const interruptThreshold = ratio >= 1.6 ? 1 : ratio >= 1.32 ? 2 : 99;

  return {
    playerFirst,
    playerScore,
    enemyScore,
    playerEffectiveness: playerFirst ? 1.0 : slowerEff,
    enemyEffectiveness: playerFirst ? slowerEff : 1.0,
    playerMaxSkills: playerFirst ? playerSelectedCount : Math.min(playerSelectedCount, Math.max(1, interruptThreshold)),
    enemyMaxSkills: playerFirst ? Math.min(enemySelectedCount, Math.max(1, interruptThreshold)) : enemySelectedCount
  };
}

export interface EnemyComboMove {
  role: SkillRole;
  nameVi: string;
  nameEn: string;
  nameDe: string;
  powerMult: number;
}

export function buildOpponentComboStrategy(
  defender: SectMemberDefender,
  enemyHpRatio: number,
  turnIndex: number
): EnemyComboMove[] {
  const moves: EnemyComboMove[] = [];
  if (enemyHpRatio < 0.45) {
    moves.push({
      role: 'GUARD',
      nameVi: 'Hộ Thể Linh Quang',
      nameEn: 'Defensive Spirit Barrier',
      nameDe: 'Schutzbarriere',
      powerMult: 0.16
    });
  } else if (turnIndex % 3 === 1) {
    moves.push({
      role: 'BUFF',
      nameVi: 'Bộc Phát Chiến Ý',
      nameEn: 'Battle Intent Surge',
      nameDe: 'Kampfeswille',
      powerMult: 0.22
    });
  }

  moves.push({
    role: 'ATTACK',
    nameVi: defender.isLeader ? 'Trấn Phái Tuyệt Kỹ' : 'Linh Khí Trảm Kích',
    nameEn: defender.isLeader ? 'Sect-Ruling Strike' : 'Spirit Slash',
    nameDe: defender.isLeader ? 'Sekten-Meisterschlag' : 'Geisterhieb',
    powerMult: defender.isLeader ? 1.2 : 1.0
  });

  if (defender.rankIndex >= 2 && turnIndex % 2 === 0) {
    moves.push({
      role: 'ATTACK',
      nameVi: defender.treasure.vietnameseName,
      nameEn: defender.treasure.name,
      nameDe: defender.treasure.germanName,
      powerMult: 0.55
    });
  }
  return moves;
}
