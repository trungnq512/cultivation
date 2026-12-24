import { MasterPhysiqueDefinition } from './types';

function makeStage(
  stage: number,
  name: string,
  costStones: number,
  requiredDaoPoints: number,
  bonusDesc: string,
  requiredRealmIndex = 0,
  statMultiplierBonus = stage * 0.15
) {
  return {
    stage,
    name,
    vietnameseName: name,
    costStones,
    costDaoPoints: requiredDaoPoints,
    requiredDaoPoints,
    requiredRealmIndex,
    statMultiplierBonus,
    bonusDesc,
    description: bonusDesc,
    unlockedPassives: []
  };
}

function makeDomain(
  name: string,
  englishName: string,
  desc: string,
  qiCost: number,
  bonusAtkPercent: number,
  bonusDefPercent: number,
  dotPercent: number
) {
  return {
    name,
    vietnameseName: name,
    englishName,
    desc,
    description: desc,
    qiCost,
    bonusAtkPercent,
    bonusDefPercent,
    dotPercent,
    radiusMeters: 30,
    durationSeconds: 20,
    cooldownSeconds: 45,
    effects: {
      selfBuff: `+${bonusAtkPercent}% Công Kích · +${bonusDefPercent}% Phòng Ngự`,
      enemyDebuff: `Áp chế linh khí kẻ địch trong 30 trượng`,
      dotDamage: dotPercent > 0 ? `${dotPercent}% HP/giây` : 'Không',
      selfAtkBoostPercent: bonusAtkPercent,
      enemySpeedReductionPercent: dotPercent > 0 ? 15 : 5,
      selfDmgReductionPercent: Math.round(bonusDefPercent * 0.5)
    }
  };
}

export const PHYSIQUE_REGISTRY: Record<string, MasterPhysiqueDefinition> = {
  physique_mortal_none: {
    id: 'physique_mortal_none',
    name: 'Phàm Thân',
    vietnameseName: 'Phàm Thân Sơ Khởi',
    englishName: 'Mortal Body',
    germanName: 'Sterblicher Körper',
    rarity: 'MORTAL',
    archetype: 'BALANCED',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Thích hợp cả Nam lẫn Nữ.', reconciliationMethod: 'Tự nhiên hòa hợp' },
    potentialRank: 15,
    description: 'Thân thể phàm nhân thuần khiết, dễ dàng chuyển hóa theo công pháp tu luyện.',
    lore: 'Mọi bậc đại năng tiên giới đều từng khởi đầu từ phàm thân kiên định.',
    tags: ['Cân Bằng', 'Phàm Căn'],
    counterTags: [],
    compatibleArtTags: ['Cân Bằng', 'Tụ Khí', 'Nhập Môn'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 1.0, corporia: 1.0, dual: 1.0, soul: 1.0, magickaEfficiency: 100, corporiaEfficiency: 100, breakthroughBonus: 5, tribulationResistance: 5 },
    modifiers: {
      vitalityBonusPercent: 5,
      qiRateBonus: 0.5,
      dharmaAtkBonusPercent: 5,
      physAtkBonusPercent: 5,
      defenseBonusPercent: 5,
      critRateBonus: 0.02
    },
    awakeningStages: [
      makeStage(1, 'Sơ Khởi', 0, 0, 'Khai mở linh giác cơ bản.', -1, 0),
      makeStage(2, 'Thông Linh', 200, 50, '+15% Sinh Lực & +1.0 Tốc độ tụ khí.', 0, 0.15),
      makeStage(3, 'Phàm Cốt Hóa Ngọc', 600, 150, '+30% Công Thủ toàn diện.', 1, 0.3)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_mortal_will', name: 'Đạo Tâm Kiên Định', desc: 'Tăng nhẹ khả năng hấp thụ linh khí khi bế quan.' }],
    domainEffect: makeDomain('Phàm Tâm Lĩnh Vực', 'Mortal Mind Domain', 'Ổn định tâm thần, giảm áp lực công kích xung quanh.', 20, 10, 15, 0)
  },
  physique_nine_yang: {
    id: 'physique_nine_yang',
    name: 'Cửu Dương Thánh Thể',
    vietnameseName: 'Cửu Dương Thánh Thể',
    englishName: 'Nine Yang Sacred Body',
    germanName: 'Neun-Yang-Heiliger-Körper',
    rarity: 'IMMORTAL',
    archetype: 'FIRE',
    genderAffinity: 'MALE',
    genderConfig: { preferredGender: 'MALE', maleLabel: 'Nam (+15%)', femaleLabel: 'Nữ', harmonyNote: 'Tương hợp cao với dương khí.', reconciliationMethod: 'Song Tu Điều Hòa Âm Dương' },
    potentialRank: 96,
    description: 'Chí dương chí cương thánh thể, vạn tà bất xâm, tu luyện hỏa hệ và thể thuật cực nhanh.',
    lore: 'Truyền thuyết kể rằng người sở hữu Cửu Dương Thánh Thể có khí huyết rực cháy như cửu luân liệt nhật.',
    tags: ['Dương Cương', 'Hỏa Diễm', 'Thể Tu'],
    counterTags: ['Âm Hàn', 'Ma Khí'],
    compatibleArtTags: ['Hỏa Diễm', 'Thể Tu', 'Dương Cương'],
    conflictingArtTags: ['Âm Hàn'],
    cultivationPathAffinity: { magicka: 1.1, corporia: 1.35, dual: 1.25, soul: 0.95, magickaEfficiency: 110, corporiaEfficiency: 135, breakthroughBonus: 15, tribulationResistance: 20 },
    modifiers: {
      vitalityBonusPercent: 35,
      qiRateBonus: 3.5,
      dharmaAtkBonusPercent: 20,
      physAtkBonusPercent: 35,
      defenseBonusPercent: 25,
      critRateBonus: 0.08
    },
    awakeningStages: [
      makeStage(1, 'Dương Hỏa Sơ Khai', 0, 0, '+35% Sinh Lực & Thể Công.', -1, 0),
      makeStage(2, 'Cửu Dương Phá Chướng', 500, 120, '+50% Hỏa Kháng & Chí mạng +5%.', 0, 0.25),
      makeStage(3, 'Liệt Nhật Chân Thân', 1500, 300, 'Tạo phản đòn hỏa diễm khi bị tấn công.', 1, 0.5)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_yang_shield', name: 'Dương Viêm Hộ Thể', desc: 'Tự hồi phục sinh lực nhẹ theo mỗi nhịp giao tranh.' }],
    domainEffect: makeDomain('Cửu Dương Liệt Nhật Vực', 'Nine Yang Solar Domain', 'Thiêu đốt địch thủ trong phạm vi bằng chân hỏa dương cương.', 40, 35, 20, 8)
  },
  physique_glacial_lotus: {
    id: 'physique_glacial_lotus',
    name: 'Huyền Băng Liên Thể',
    vietnameseName: 'Huyền Băng Liên Thể',
    englishName: 'Glacial Lotus Physique',
    germanName: 'Gletscher-Lotus-Körper',
    rarity: 'HEAVEN',
    archetype: 'ICE',
    genderAffinity: 'FEMALE',
    genderConfig: { preferredGender: 'FEMALE', maleLabel: 'Nam', femaleLabel: 'Nữ (+15%)', harmonyNote: 'Tương hợp cao với băng linh.', reconciliationMethod: 'Huyền Băng Tĩnh Tâm Quyết' },
    potentialRank: 92,
    description: 'Tụ linh khí cực hàn giữa ngàn năm tuyết phủ, tăng mạnh Pháp Công và tốc độ tụ khí.',
    lore: 'Sinh ra giữa băng nguyên ngàn năm, đan điền ngưng tụ một đóa thanh liên bất hủ.',
    tags: ['Âm Hàn', 'Pháp Tu', 'Tụ Khí'],
    counterTags: ['Hỏa Diễm'],
    compatibleArtTags: ['Băng Hàn', 'Pháp Tu', 'Tụ Khí'],
    conflictingArtTags: ['Hỏa Diễm'],
    cultivationPathAffinity: { magicka: 1.35, corporia: 0.95, dual: 1.15, soul: 1.25, magickaEfficiency: 135, corporiaEfficiency: 95, breakthroughBonus: 12, tribulationResistance: 18 },
    modifiers: {
      vitalityBonusPercent: 20,
      qiRateBonus: 4.0,
      dharmaAtkBonusPercent: 40,
      physAtkBonusPercent: 10,
      defenseBonusPercent: 20,
      critRateBonus: 0.06
    },
    awakeningStages: [
      makeStage(1, 'Hàn Băng Sơ Ngưng', 0, 0, '+40% Pháp Công.', -1, 0),
      makeStage(2, 'Băng Liên Nở Rộ', 450, 100, '+30% Tốc độ tụ khí.', 0, 0.2),
      makeStage(3, 'Tuyệt Đối Linh Độ', 1200, 250, 'Đóng băng tốc độ đánh của kẻ địch.', 1, 0.45)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_ice_clarity', name: 'Băng Tâm Thanh Tịnh', desc: 'Tăng hiệu suất đột phá bình cảnh.' }],
    domainEffect: makeDomain('Huyền Băng Tuyết Vực', 'Glacial Frost Domain', 'Lạnh buốt thần hồn, suy giảm phòng ngự địch thủ.', 35, 30, 25, 5)
  },
  phy_rank_82_nether_ice: {
    id: 'phy_rank_82_nether_ice',
    name: 'U Minh Hàn Thể',
    vietnameseName: 'U Minh Hàn Thể',
    englishName: 'Nether Ice Physique',
    germanName: 'Unterwelt-Eiskörper',
    rarity: 'EARTH',
    archetype: 'ICE',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Thích hợp mọi tu sĩ.', reconciliationMethod: 'U Minh Dẫn Khí' },
    potentialRank: 82,
    description: 'Linh thể ẩn chứa hàn khí u minh, chuyên khắc chế hỏa hệ và tăng pháp phòng.',
    lore: 'Hàn khí từ đáy u minh ngưng tụ thành hộ giáp vô hình bảo vệ chủ nhân.',
    tags: ['Âm Hàn', 'Phòng Ngự'],
    counterTags: ['Dương Cương'],
    compatibleArtTags: ['Âm Hàn', 'Phòng Ngự'],
    conflictingArtTags: ['Dương Cương'],
    cultivationPathAffinity: { magicka: 1.2, corporia: 1.05, dual: 1.1, soul: 1.15, magickaEfficiency: 120, corporiaEfficiency: 105, breakthroughBonus: 10, tribulationResistance: 15 },
    modifiers: {
      vitalityBonusPercent: 25,
      qiRateBonus: 2.2,
      dharmaAtkBonusPercent: 22,
      physAtkBonusPercent: 12,
      defenseBonusPercent: 30,
      critRateBonus: 0.04
    },
    awakeningStages: [
      makeStage(1, 'U Minh Nhập Cốt', 0, 0, '+30% Phòng Ngự.', -1, 0),
      makeStage(2, 'Hàn Vụ Tứ Tán', 400, 90, 'Giảm sát thương nhận vào.', 0, 0.2)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_nether_guard', name: 'Hàn Giáp', desc: 'Tăng khả năng chống chịu pháp thuật.' }],
    domainEffect: makeDomain('U Minh Hàn Vực', 'Nether Ice Domain', 'Áp chế hỏa linh và tăng pháp phòng.', 30, 15, 35, 4)
  }
};

export function getAllPhysiques(): MasterPhysiqueDefinition[] {
  return Object.values(PHYSIQUE_REGISTRY);
}

export function filterPhysiques(filters?: {
  search?: string;
  archetype?: string;
  rarity?: string;
  gender?: string;
  genderAffinity?: string;
}): MasterPhysiqueDefinition[] {
  const list = Object.values(PHYSIQUE_REGISTRY);
  if (!filters) return list;
  const g = filters.gender || filters.genderAffinity;
  return list.filter(p => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!p.vietnameseName.toLowerCase().includes(q) && !p.englishName.toLowerCase().includes(q)) return false;
    }
    if (filters.archetype && filters.archetype !== 'ALL' && p.archetype !== filters.archetype) return false;
    if (filters.rarity && filters.rarity !== 'ALL' && p.rarity !== filters.rarity) return false;
    if (g && g !== 'ALL' && p.genderAffinity !== 'ALL' && p.genderAffinity !== g) return false;
    return true;
  });
}

export function getPhysiqueById(id: string): MasterPhysiqueDefinition {
  return PHYSIQUE_REGISTRY[id] || PHYSIQUE_REGISTRY['physique_mortal_none'];
}
