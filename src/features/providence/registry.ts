import { CharacterDestiny } from './types';

export function getEmptyMortalDestiny(): CharacterDestiny {
  return {
    physiqueId: 'physique_mortal_none',
    physiqueName: 'Phàm Thân Sơ Khởi',
    physiqueTier: 'MORTAL',
    description: 'Thân thể phàm nhân thuần khiết, sẵn sàng đón nhận cơ duyên thiên đạo.',
    fatePattern: {
      name: 'Wandering Mortal',
      vietnameseName: 'Phàm Nhân Vấn Đạo',
      rarity: 'MORTAL',
      description: 'Mệnh cách bình ổn, tự tay nghịch thiên cải mệnh.'
    },
    providence: {
      fortune: 50,
      comprehension: 50,
      karma: 50,
      willpower: 60,
      longevity: 55,
      affinity: 50
    },
    spiritualRoot: {
      name: 'Five-Element Root',
      vietnameseName: 'Ngũ Hành Linh Căn',
      rarity: 'COMMON',
      description: 'Tương thích với cả năm loại linh khí thiên địa.',
      bonusText: '+0.5 Tốc độ tụ khí'
    },
    bloodline: {
      name: 'Pure Human',
      vietnameseName: 'Nhân Tộc Thuần Huyết',
      rarity: 'COMMON',
      description: 'Ý chí bền bỉ, không bị huyết mạch áp chế.',
      bonusText: '+5% Sinh Lực'
    },
    daoBone: {
      name: 'Clear Bone',
      vietnameseName: 'Thanh Minh Đạo Cốt',
      rarity: 'COMMON',
      description: 'Tư chất cân bằng, dễ tiếp thu tâm pháp cơ bản.',
      bonusText: '+5% Tốc độ ngộ đạo'
    },
    soulAptitude: {
      name: 'Calm Mind',
      vietnameseName: 'Tĩnh Tâm Linh Hồn',
      rarity: 'COMMON',
      description: 'Thần thức vững vàng khi độ kiếp.',
      bonusText: '+5% Kháng Tâm Ma'
    },
    startingCultivationArt: {
      id: 'tech_basic_qi',
      englishName: 'Azure Cloud Qi Art',
      vietnameseName: 'Thanh Vân Dẫn Khí Quyết',
      rarity: 'MORTAL',
      description: 'Tâm pháp nhập môn của chính đạo, dẫn thiên địa linh khí vào đan điền.',
      initialBonus: { qiRate: 2.0, dharmaAtk: 10, vitality: 40 }
    }
  };
}

export function getDefaultDestiny(): CharacterDestiny {
  return getEmptyMortalDestiny();
}

const DESTINY_POOL: CharacterDestiny[] = [
  getEmptyMortalDestiny(),
  {
    ...getEmptyMortalDestiny(),
    physiqueId: 'physique_nine_yang',
    physiqueName: 'Cửu Dương Thánh Thể',
    physiqueTier: 'IMMORTAL',
    description: 'Khí huyết như liệt nhật, vạn tà bất xâm, tu luyện thần tốc.',
    fatePattern: {
      name: 'Solar Sovereign',
      vietnameseName: 'Liệt Nhật Chí Tôn',
      rarity: 'IMMORTAL',
      description: 'Ánh dương chiếu rọi, cơ duyên chiến đấu liên tiếp tìm đến.'
    },
    providence: { fortune: 88, comprehension: 82, karma: 60, willpower: 95, longevity: 90, affinity: 75 },
    spiritualRoot: { name: 'Pure Solar Root', vietnameseName: 'Chí Dương Thiên Linh Căn', rarity: 'IMMORTAL', description: 'Hấp thụ linh khí hỏa dương x3.', bonusText: '+3.5 Tốc độ tụ khí' },
    startingCombatArt: {
      id: 'tech_nine_yang_fist',
      englishName: 'Nine Yang Sky Fist',
      vietnameseName: 'Cửu Dương Phá Thiên Quyền',
      rarity: 'IMMORTAL',
      description: 'Quyền pháp chí cương bùng nổ hỏa kình.',
      initialBonus: { physAtk: 30, vitality: 120 }
    }
  },
  {
    ...getEmptyMortalDestiny(),
    physiqueId: 'physique_glacial_lotus',
    physiqueName: 'Huyền Băng Liên Thể',
    physiqueTier: 'HEAVEN',
    description: 'Linh đài thanh khiết như băng liên, pháp lực tinh thuần.',
    fatePattern: {
      name: 'Celestial Frost',
      vietnameseName: 'Huyền Băng Tiên Mệnh',
      rarity: 'HEAVEN',
      description: 'Tĩnh lặng như tuyết, lĩnh ngộ đạo pháp cực nhanh.'
    },
    providence: { fortune: 80, comprehension: 92, karma: 70, willpower: 85, longevity: 88, affinity: 86 },
    spiritualRoot: { name: 'Mutant Ice Root', vietnameseName: 'Biến Dị Băng Linh Căn', rarity: 'HEAVEN', description: 'Thích hợp tu luyện Pháp Tu & Hồn Tu.', bonusText: '+4.0 Tốc độ tụ khí' },
    startingCultivationArt: {
      id: 'tech_frost_lotus_sutra',
      englishName: 'Glacial Lotus Sutra',
      vietnameseName: 'Huyền Băng Liên Hoa Kinh',
      rarity: 'HEAVEN',
      description: 'Tâm pháp tụ khí cực hàn giúp tăng mạnh Pháp Công.',
      initialBonus: { qiRate: 3.5, dharmaAtk: 28, vitality: 70 }
    }
  }
];

export function rollRandomDestiny(): CharacterDestiny {
  return DESTINY_POOL[Math.floor(Math.random() * DESTINY_POOL.length)];
}
