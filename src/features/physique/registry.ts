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
      enemyDebuff: 'Áp chế linh khí kẻ địch trong 30 trượng',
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
    potentialRank: 18,
    description: 'Thân thể phàm nhân thuần khiết, dễ dàng chuyển hóa theo công pháp tu luyện.',
    lore: 'Mọi bậc đại năng tiên giới đều từng khởi đầu từ phàm thân kiên định.',
    tags: ['Cân Bằng', 'Phàm Căn'],
    counterTags: [],
    compatibleArtTags: ['Cân Bằng', 'Tụ Khí', 'Nhập Môn'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 1.0, corporia: 1.0, dual: 1.0, soul: 1.0, magickaEfficiency: 100, corporiaEfficiency: 100, breakthroughBonus: 5, tribulationResistance: 5 },
    modifiers: { vitalityBonusPercent: 5, qiRateBonus: 0.5, dharmaAtkBonusPercent: 5, physAtkBonusPercent: 5, defenseBonusPercent: 5, critRateBonus: 0.02 },
    awakeningStages: [
      makeStage(1, 'Sơ Khởi', 0, 0, 'Khai mở linh giác cơ bản.', -1, 0),
      makeStage(2, 'Thông Linh', 200, 50, '+15% Sinh Lực & +1.0 Tốc độ tụ khí.', 0, 0.15),
      makeStage(3, 'Phàm Cốt Hóa Ngọc', 600, 150, '+30% Công Thủ toàn diện.', 1, 0.3)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_mortal_will', name: 'Đạo Tâm Kiên Định', desc: 'Tăng nhẹ khả năng hấp thụ linh khí khi bế quan.' }],
    domainEffect: makeDomain('Phàm Tâm Lĩnh Vực', 'Mortal Mind Domain', 'Ổn định tâm thần, giảm áp lực công kích xung quanh.', 20, 10, 15, 0)
  },
  phy_mortal_iron_bone: {
    id: 'phy_mortal_iron_bone',
    name: 'Thiết Cốt Phàm Khu',
    vietnameseName: 'Thiết Cốt Phàm Khu',
    englishName: 'Iron Bone Frame',
    germanName: 'Eisenknochen-Körper',
    rarity: 'MORTAL',
    archetype: 'METAL',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Thích hợp mọi tu sĩ luyện thể.', reconciliationMethod: 'Rèn Cốt Dẫn Huyết' },
    potentialRank: 34,
    description: 'Gân cốt cứng cỏi hơn người thường, chịu đòn bền bỉ khi đối đầu yêu thú.',
    lore: 'Người sinh ra mang thiết cốt ít bệnh tật, dễ bước vào ngưỡng cửa Thể Tu.',
    tags: ['Thể Tu', 'Phòng Ngự'],
    counterTags: [],
    compatibleArtTags: ['Thể Tu', 'Kim Cương', 'Phòng Ngự'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 0.9, corporia: 1.15, dual: 1.0, soul: 0.95, magickaEfficiency: 90, corporiaEfficiency: 115, breakthroughBonus: 6, tribulationResistance: 10 },
    modifiers: { vitalityBonusPercent: 16, qiRateBonus: 0.8, dharmaAtkBonusPercent: 4, physAtkBonusPercent: 12, defenseBonusPercent: 18, critRateBonus: 0.02 },
    awakeningStages: [
      makeStage(1, 'Cốt Cứng Như Thiết', 0, 0, '+18% Phòng Ngự vật lý.', -1, 0),
      makeStage(2, 'Bách Luyện Kim Thân', 320, 75, '+25% Sinh Lực tối đa.', 0, 0.18)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_iron_frame', name: 'Thiết Cốt Hộ Thân', desc: 'Giảm sát thương vật lý khi khí huyết dưới 50%.' }],
    domainEffect: makeDomain('Thiết Bích Vực', 'Iron Bastion Domain', 'Tăng cường độ cứng gân cốt trong giao chiến gần.', 22, 8, 22, 0)
  },
  phy_mortal_herb_spirit: {
    id: 'phy_mortal_herb_spirit',
    name: 'Linh Thảo Mộc Thân',
    vietnameseName: 'Linh Thảo Mộc Thân',
    englishName: 'Spirit Herb Body',
    germanName: 'Geistkraut-Körper',
    rarity: 'MORTAL',
    archetype: 'WOOD',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Tương hợp cao với luyện đan.', reconciliationMethod: 'Thanh Mộc Dưỡng Sinh' },
    potentialRank: 38,
    description: 'Cơ thể thân hòa với thảo mộc, hấp thu dược lực đan dược hiệu quả hơn.',
    lore: 'Hương cỏ thuốc thoang thoảng quanh thân, đan độc khó xâm nhập kinh mạch.',
    tags: ['Mộc Linh', 'Hồi Phục', 'Luyện Đan'],
    counterTags: ['Độc Khí'],
    compatibleArtTags: ['Mộc Linh', 'Dưỡng Sinh', 'Tụ Khí'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 1.1, corporia: 1.0, dual: 1.05, soul: 1.1, magickaEfficiency: 110, corporiaEfficiency: 100, breakthroughBonus: 8, tribulationResistance: 8 },
    modifiers: { vitalityBonusPercent: 18, qiRateBonus: 1.4, dharmaAtkBonusPercent: 8, physAtkBonusPercent: 6, defenseBonusPercent: 10, critRateBonus: 0.03 },
    awakeningStages: [
      makeStage(1, 'Thân Hòa Thảo Mộc', 0, 0, '+1.4 Tốc độ tụ khí.', -1, 0),
      makeStage(2, 'Thanh Mộc Trường Sinh', 350, 80, 'Tăng hiệu suất hồi phục sinh lực.', 0, 0.2)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_herb_affinity', name: 'Dược Hương Hộ Mạch', desc: 'Tăng nhẹ hiệu quả đan dược và tốc độ tích linh.' }],
    domainEffect: makeDomain('Bách Thảo Sinh Vực', 'Verdant Herb Domain', 'Phát tán sinh cơ giúp ổn định khí huyết.', 24, 12, 16, 0)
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
    potentialRank: 68,
    description: 'Linh thể ẩn chứa hàn khí u minh, chuyên khắc chế hỏa hệ và tăng pháp phòng.',
    lore: 'Hàn khí từ đáy u minh ngưng tụ thành hộ giáp vô hình bảo vệ chủ nhân.',
    tags: ['Âm Hàn', 'Phòng Ngự'],
    counterTags: ['Dương Cương'],
    compatibleArtTags: ['Âm Hàn', 'Phòng Ngự'],
    conflictingArtTags: ['Dương Cương'],
    cultivationPathAffinity: { magicka: 1.2, corporia: 1.05, dual: 1.1, soul: 1.15, magickaEfficiency: 120, corporiaEfficiency: 105, breakthroughBonus: 10, tribulationResistance: 15 },
    modifiers: { vitalityBonusPercent: 22, qiRateBonus: 2.2, dharmaAtkBonusPercent: 20, physAtkBonusPercent: 10, defenseBonusPercent: 26, critRateBonus: 0.04 },
    awakeningStages: [
      makeStage(1, 'U Minh Nhập Cốt', 0, 0, '+26% Phòng Ngự.', -1, 0),
      makeStage(2, 'Hàn Vụ Tứ Tán', 400, 90, 'Giảm sát thương nhận vào.', 0, 0.2)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_nether_guard', name: 'Hàn Giáp', desc: 'Tăng khả năng chống chịu pháp thuật.' }],
    domainEffect: makeDomain('U Minh Hàn Vực', 'Nether Ice Domain', 'Áp chế hỏa linh và tăng pháp phòng.', 30, 15, 32, 4)
  },
  phy_earth_azure_sword: {
    id: 'phy_earth_azure_sword',
    name: 'Thanh Phong Kiếm Thể',
    vietnameseName: 'Thanh Phong Kiếm Thể',
    englishName: 'Azure Gale Sword Body',
    germanName: 'Azurwind-Schwertkörper',
    rarity: 'EARTH',
    archetype: 'SWORD',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Thích hợp mọi kiếm tu.', reconciliationMethod: 'Tụ Phong Luyện Kiếm' },
    potentialRank: 72,
    description: 'Kiếm ý nảy mầm từ trong xương thịt, xuất chiêu nhanh như gió thanh.',
    lore: 'Kiếm khí thoảng qua khiến lá rụng thành đôi, sinh ra đã hữu duyên với kiếm đạo.',
    tags: ['Kiếm Tu', 'Tốc Độ', 'Chí Mạng'],
    counterTags: ['Thủ Cứng'],
    compatibleArtTags: ['Kiếm Đạo', 'Phong Hệ', 'Thân Pháp'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 1.05, corporia: 1.15, dual: 1.25, soul: 1.05, magickaEfficiency: 105, corporiaEfficiency: 115, breakthroughBonus: 10, tribulationResistance: 12 },
    modifiers: { vitalityBonusPercent: 18, qiRateBonus: 2.0, dharmaAtkBonusPercent: 18, physAtkBonusPercent: 24, defenseBonusPercent: 12, critRateBonus: 0.07 },
    awakeningStages: [
      makeStage(1, 'Kiếm Ý Sơ Minh', 0, 0, '+24% Thể Công & +7% Chí Mạng.', -1, 0),
      makeStage(2, 'Thanh Phong Hóa Kiếm', 450, 100, 'Tăng mạnh uy lực kiếm chiêu.', 0, 0.22)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_gale_edge', name: 'Phong Nhận', desc: 'Tăng sát thương chí mạng của đòn kiếm.' }],
    domainEffect: makeDomain('Thanh Phong Kiếm Vực', 'Azure Gale Domain', 'Phong kiếm luân chuyển xung quanh gây cắt xé liên tục.', 28, 25, 12, 4)
  },
  phy_earth_mountain_titan: {
    id: 'phy_earth_mountain_titan',
    name: 'Hậu Thổ Bàn Sơn Thể',
    vietnameseName: 'Hậu Thổ Bàn Sơn Thể',
    englishName: 'Earth Mountain Body',
    germanName: 'Erdberg-Körper',
    rarity: 'EARTH',
    archetype: 'EARTH',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Thích hợp mọi thể tu.', reconciliationMethod: 'Địa Mạch Quy Nguyên' },
    potentialRank: 70,
    description: 'Khí huyết nặng tựa núi non, phòng ngự kiên cố và kháng lôi kiếp vượt trội.',
    lore: 'Chân chạm mặt đất liền mượn địa lực nâng đỡ, khó bị đánh lùi.',
    tags: ['Thổ Linh', 'Thể Tu', 'Phòng Ngự'],
    counterTags: ['Lôi Điện'],
    compatibleArtTags: ['Thổ Linh', 'Thể Tu', 'Phòng Ngự'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 0.95, corporia: 1.28, dual: 1.1, soul: 1.0, magickaEfficiency: 95, corporiaEfficiency: 128, breakthroughBonus: 9, tribulationResistance: 18 },
    modifiers: { vitalityBonusPercent: 32, qiRateBonus: 1.6, dharmaAtkBonusPercent: 10, physAtkBonusPercent: 20, defenseBonusPercent: 30, critRateBonus: 0.03 },
    awakeningStages: [
      makeStage(1, 'Thạch Cốt', 0, 0, '+32% Sinh Lực & +30% Phòng Ngự.', -1, 0),
      makeStage(2, 'Sơn Nhạc Bất Động', 480, 110, 'Tăng khả năng kháng lôi kiếp.', 0, 0.25)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_earth_anchor', name: 'Địa Lực Hộ Thân', desc: 'Tăng phòng thủ khi đứng vững trước sát thương nặng.' }],
    domainEffect: makeDomain('Bàn Sơn Hậu Thổ Vực', 'Mountain Bastion Domain', 'Địa lực dày đặc làm chậm kẻ địch.', 30, 16, 35, 3)
  },
  phy_earth_spirit_eye: {
    id: 'phy_earth_spirit_eye',
    name: 'Linh Đồng Tuệ Thể',
    vietnameseName: 'Linh Đồng Tuệ Thể',
    englishName: 'Spirit Sight Physique',
    germanName: 'Geistblick-Körper',
    rarity: 'EARTH',
    archetype: 'SOUL',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Thích hợp mọi thần thức tu sĩ.', reconciliationMethod: 'Tĩnh Thần Quan Tưởng' },
    potentialRank: 74,
    description: 'Đôi mắt thấu thị linh mạch, phát hiện điểm yếu trận pháp và tăng tốc ngộ đạo.',
    lore: 'Có thể nhìn thấy luồng linh khí ẩn tàng giữa trời đất ngay từ tuổi thiếu niên.',
    tags: ['Hồn Tu', 'Thần Thức', 'Ngộ Tính'],
    counterTags: ['Huyễn Cảnh'],
    compatibleArtTags: ['Hồn Tu', 'Trận Pháp', 'Tụ Khí'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 1.2, corporia: 0.95, dual: 1.1, soul: 1.3, magickaEfficiency: 120, corporiaEfficiency: 95, breakthroughBonus: 14, tribulationResistance: 12 },
    modifiers: { vitalityBonusPercent: 14, qiRateBonus: 2.6, dharmaAtkBonusPercent: 22, physAtkBonusPercent: 8, defenseBonusPercent: 14, critRateBonus: 0.06 },
    awakeningStages: [
      makeStage(1, 'Minh Mục', 0, 0, '+2.6 Tốc độ tụ khí & +6% Chí Mạng.', -1, 0),
      makeStage(2, 'Phá Huyễn Chân Đồng', 480, 110, 'Kháng mạnh tâm ma và ảo ảnh.', 0, 0.22)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_spirit_eye', name: 'Thấu Thị', desc: 'Tăng tỷ lệ nhìn thấu sơ hở của địch.' }],
    domainEffect: makeDomain('Linh Đồng Quan Thế Vực', 'Spirit Sight Domain', 'Áp chế ảo thuật và khuếch đại pháp thuật.', 28, 22, 18, 2)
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
    potentialRank: 86,
    description: 'Tụ linh khí cực hàn giữa ngàn năm tuyết phủ, tăng mạnh Pháp Công và tốc độ tụ khí.',
    lore: 'Sinh ra giữa băng nguyên ngàn năm, đan điền ngưng tụ một đóa thanh liên bất hủ.',
    tags: ['Âm Hàn', 'Pháp Tu', 'Tụ Khí'],
    counterTags: ['Hỏa Diễm'],
    compatibleArtTags: ['Băng Hàn', 'Pháp Tu', 'Tụ Khí'],
    conflictingArtTags: ['Hỏa Diễm'],
    cultivationPathAffinity: { magicka: 1.35, corporia: 0.95, dual: 1.15, soul: 1.25, magickaEfficiency: 135, corporiaEfficiency: 95, breakthroughBonus: 12, tribulationResistance: 18 },
    modifiers: { vitalityBonusPercent: 20, qiRateBonus: 3.6, dharmaAtkBonusPercent: 36, physAtkBonusPercent: 10, defenseBonusPercent: 20, critRateBonus: 0.06 },
    awakeningStages: [
      makeStage(1, 'Hàn Băng Sơ Ngưng', 0, 0, '+36% Pháp Công.', -1, 0),
      makeStage(2, 'Băng Liên Nở Rộ', 450, 100, '+30% Tốc độ tụ khí.', 0, 0.2),
      makeStage(3, 'Tuyệt Đối Linh Độ', 1200, 250, 'Đóng băng tốc độ đánh của kẻ địch.', 1, 0.45)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_ice_clarity', name: 'Băng Tâm Thanh Tịnh', desc: 'Tăng hiệu suất đột phá bình cảnh.' }],
    domainEffect: makeDomain('Huyền Băng Tuyết Vực', 'Glacial Frost Domain', 'Lạnh buốt thần hồn, suy giảm phòng ngự địch thủ.', 35, 30, 25, 5)
  },
  phy_heaven_purple_thunder: {
    id: 'phy_heaven_purple_thunder',
    name: 'Tử Tiêu Lôi Thể',
    vietnameseName: 'Tử Tiêu Lôi Thể',
    englishName: 'Purple Thunder Physique',
    germanName: 'Purpurdonner-Körper',
    rarity: 'HEAVEN',
    archetype: 'THUNDER',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Tương hợp cao với lôi pháp.', reconciliationMethod: 'Dẫn Lôi Tôi Thể' },
    potentialRank: 88,
    description: 'Mượn tử lôi tôi luyện kinh mạch, bộc phát sát thương lôi đình và kháng thiên kiếp cực cao.',
    lore: 'Khi độ kiếp, lôi điện giáng xuống không chỉ không tổn thương mà còn nuôi dưỡng thân thể.',
    tags: ['Lôi Điện', 'Pháp Tu', 'Chí Mạng'],
    counterTags: ['Ma Khí', 'Tà Tu'],
    compatibleArtTags: ['Lôi Điện', 'Pháp Tu', 'Phá Tà'],
    conflictingArtTags: ['Âm Ma'],
    cultivationPathAffinity: { magicka: 1.3, corporia: 1.15, dual: 1.25, soul: 1.1, magickaEfficiency: 130, corporiaEfficiency: 115, breakthroughBonus: 14, tribulationResistance: 28 },
    modifiers: { vitalityBonusPercent: 24, qiRateBonus: 3.4, dharmaAtkBonusPercent: 34, physAtkBonusPercent: 22, defenseBonusPercent: 18, critRateBonus: 0.08 },
    awakeningStages: [
      makeStage(1, 'Tử Lôi Nhập Mạch', 0, 0, '+34% Pháp Công & kháng lôi kiếp.', -1, 0),
      makeStage(2, 'Thiên Lôi Chi Thân', 600, 140, 'Phóng điện phản kích kẻ tấn công.', 0, 0.28)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_thunder_resist', name: 'Ngự Lôi', desc: 'Giảm đáng kể sát thương thiên kiếp.' }],
    domainEffect: makeDomain('Tử Tiêu Lôi Vực', 'Purple Thunder Domain', 'Sấm sét tử tiêu oanh kích liên hồi.', 36, 34, 18, 7)
  },
  phy_heaven_crimson_phoenix: {
    id: 'phy_heaven_crimson_phoenix',
    name: 'Chu Tước Phần Thiên Thể',
    vietnameseName: 'Chu Tước Phần Thiên Thể',
    englishName: 'Crimson Phoenix Body',
    germanName: 'Purpurphönix-Körper',
    rarity: 'HEAVEN',
    archetype: 'FIRE',
    genderAffinity: 'FEMALE',
    genderConfig: { preferredGender: 'FEMALE', maleLabel: 'Nam', femaleLabel: 'Nữ (+10%)', harmonyNote: 'Tương hợp hỏa linh chân truyền.', reconciliationMethod: 'Niết Bàn Dẫn Hỏa' },
    potentialRank: 85,
    description: 'Chân hỏa niết bàn ẩn trong huyết dịch, công thủ toàn diện và hồi phục bền bỉ.',
    lore: 'Truyền thừa huyết ý từ thần điểu phương nam, càng cận tử cảnh càng bộc phát.',
    tags: ['Hỏa Diễm', 'Hồi Phục', 'Pháp Tu'],
    counterTags: ['Âm Hàn', 'Độc Khí'],
    compatibleArtTags: ['Hỏa Diễm', 'Pháp Tu', 'Niết Bàn'],
    conflictingArtTags: ['Thủy Hàn'],
    cultivationPathAffinity: { magicka: 1.32, corporia: 1.1, dual: 1.2, soul: 1.15, magickaEfficiency: 132, corporiaEfficiency: 110, breakthroughBonus: 13, tribulationResistance: 20 },
    modifiers: { vitalityBonusPercent: 28, qiRateBonus: 3.3, dharmaAtkBonusPercent: 32, physAtkBonusPercent: 18, defenseBonusPercent: 18, critRateBonus: 0.07 },
    awakeningStages: [
      makeStage(1, 'Hỏa Vũ Sơ Khai', 0, 0, '+32% Pháp Công & +28% Sinh Lực.', -1, 0),
      makeStage(2, 'Niết Bàn Trọng Sinh', 620, 150, 'Tự phục hồi sinh lực khi trọng thương.', 0, 0.28)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_phoenix_ember', name: 'Tàn Hỏa Niết Bàn', desc: 'Sinh lực hồi nhanh hơn khi thoát giao chiến.' }],
    domainEffect: makeDomain('Chu Tước Hỏa Hải', 'Phoenix Flame Domain', 'Ngọn lửa niết bàn thiêu rụi chướng khí.', 35, 32, 20, 6)
  },
  phy_saint_sword_dao: {
    id: 'phy_saint_sword_dao',
    name: 'Tiên Thiên Kiếm Thai',
    vietnameseName: 'Tiên Thiên Kiếm Thai',
    englishName: 'Innate Sword Embryo',
    germanName: 'Angeborener Schwertembryo',
    rarity: 'SAINT',
    archetype: 'SWORD',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Đỉnh cao tư chất kiếm đạo.', reconciliationMethod: 'Vạn Kiếm Quy Tông' },
    potentialRank: 93,
    description: 'Đan điền tự thai nghén một thanh tiên kiếm vô hình, kiếm chiêu bén nhọn vô song.',
    lore: 'Vạn cổ khó gặp một vị kiếm thai, chỉ cần một cành trúc cũng có thể chém nát pháp bảo.',
    tags: ['Kiếm Tu', 'Chí Mạng', 'Song Tu'],
    counterTags: ['Hộ Giáp', 'Ma Vực'],
    compatibleArtTags: ['Kiếm Đạo', 'Sát Phạt', 'Thần Thông'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 1.25, corporia: 1.28, dual: 1.4, soul: 1.2, magickaEfficiency: 125, corporiaEfficiency: 128, breakthroughBonus: 16, tribulationResistance: 22 },
    modifiers: { vitalityBonusPercent: 26, qiRateBonus: 3.8, dharmaAtkBonusPercent: 34, physAtkBonusPercent: 40, defenseBonusPercent: 20, critRateBonus: 0.1 },
    awakeningStages: [
      makeStage(1, 'Kiếm Thai Khai Quang', 0, 0, '+40% Thể Công & +10% Chí Mạng.', -1, 0),
      makeStage(2, 'Kiếm Tâm Thông Minh', 750, 180, 'Mọi công pháp kiếm đạo tăng uy lực.', 0, 0.35),
      makeStage(3, 'Vạn Kiếm Tề Minh', 1600, 340, 'Triệu hoán kiếm ảnh áp chế toàn trường.', 1, 0.55)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_sword_embryo', name: 'Kiếm Ý Vô Cực', desc: 'Tăng sát thương chí mạng và xuyên giáp.' }],
    domainEffect: makeDomain('Vạn Kiếm Quy Tông Vực', 'Myriad Sword Domain', 'Hàng ngàn kiếm khí vây khốn kẻ địch.', 42, 42, 22, 8)
  },
  phy_saint_starlight_soul: {
    id: 'phy_saint_starlight_soul',
    name: 'Tinh Thần Đạo Hồn Thể',
    vietnameseName: 'Tinh Thần Đạo Hồn Thể',
    englishName: 'Starlight Dao Soul Body',
    germanName: 'Sternenlicht-Seelenkörper',
    rarity: 'SAINT',
    archetype: 'SOUL',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Đỉnh cao hồn tu và pháp tu.', reconciliationMethod: 'Tinh Hà Quan Tưởng' },
    potentialRank: 92,
    description: 'Thần hồn tương thông với chư thiên tinh tú, ban đêm tu luyện nhanh gấp bội.',
    lore: 'Ánh sao chiếu rọi thức hải, biến thần thức thành tinh hà bất tận.',
    tags: ['Hồn Tu', 'Pháp Tu', 'Tụ Khí'],
    counterTags: ['Huyễn Cảnh', 'Tâm Ma'],
    compatibleArtTags: ['Hồn Tu', 'Tinh Thần', 'Pháp Tu'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 1.38, corporia: 1.05, dual: 1.25, soul: 1.45, magickaEfficiency: 138, corporiaEfficiency: 105, breakthroughBonus: 18, tribulationResistance: 22 },
    modifiers: { vitalityBonusPercent: 26, qiRateBonus: 4.5, dharmaAtkBonusPercent: 42, physAtkBonusPercent: 14, defenseBonusPercent: 22, critRateBonus: 0.08 },
    awakeningStages: [
      makeStage(1, 'Tinh Quang Nhập Hồn', 0, 0, '+4.5 Tốc độ tụ khí & +42% Pháp Công.', -1, 0),
      makeStage(2, 'Tinh Hà Thức Hải', 780, 190, 'Mở rộng thần thức và kháng huyễn cảnh.', 0, 0.35)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_star_mind', name: 'Tinh Thần Tĩnh Tâm', desc: 'Tăng mạnh khả năng chống tâm ma khi đột phá.' }],
    domainEffect: makeDomain('Chư Thiên Tinh Vực', 'Astral Starfield Domain', 'Tinh lực giáng thế áp chế thần thức đối thủ.', 40, 38, 26, 7)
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
    potentialRank: 97,
    description: 'Chí dương chí cương thánh thể, vạn tà bất xâm, tu luyện hỏa hệ và thể thuật cực nhanh.',
    lore: 'Truyền thuyết kể rằng người sở hữu Cửu Dương Thánh Thể có khí huyết rực cháy như cửu luân liệt nhật.',
    tags: ['Dương Cương', 'Hỏa Diễm', 'Thể Tu'],
    counterTags: ['Âm Hàn', 'Ma Khí'],
    compatibleArtTags: ['Hỏa Diễm', 'Thể Tu', 'Dương Cương'],
    conflictingArtTags: ['Âm Hàn'],
    cultivationPathAffinity: { magicka: 1.15, corporia: 1.4, dual: 1.3, soul: 1.05, magickaEfficiency: 115, corporiaEfficiency: 140, breakthroughBonus: 18, tribulationResistance: 26 },
    modifiers: { vitalityBonusPercent: 40, qiRateBonus: 4.2, dharmaAtkBonusPercent: 28, physAtkBonusPercent: 44, defenseBonusPercent: 30, critRateBonus: 0.09 },
    awakeningStages: [
      makeStage(1, 'Dương Hỏa Sơ Khai', 0, 0, '+40% Sinh Lực & +44% Thể Công.', -1, 0),
      makeStage(2, 'Cửu Dương Phá Chướng', 800, 190, '+50% Hỏa Kháng & +5% Chí Mạng.', 0, 0.3),
      makeStage(3, 'Liệt Nhật Chân Thân', 1800, 380, 'Tạo phản đòn hỏa diễm khi bị tấn công.', 1, 0.6)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_yang_shield', name: 'Dương Viêm Hộ Thể', desc: 'Tự hồi phục sinh lực nhẹ theo mỗi nhịp giao tranh.' }],
    domainEffect: makeDomain('Cửu Dương Liệt Nhật Vực', 'Nine Yang Solar Domain', 'Thiêu đốt địch thủ trong phạm vi bằng chân hỏa dương cương.', 44, 42, 26, 9)
  },
  phy_immortal_void_chaos: {
    id: 'phy_immortal_void_chaos',
    name: 'Hỗn Độn Đạo Thể',
    vietnameseName: 'Hỗn Độn Đạo Thể',
    englishName: 'Primordial Chaos Body',
    germanName: 'Urchaos-Körper',
    rarity: 'IMMORTAL',
    archetype: 'VOID',
    genderAffinity: 'ALL',
    genderConfig: { preferredGender: 'ALL', maleLabel: 'Nam', femaleLabel: 'Nữ', harmonyNote: 'Tương thích vạn pháp chư thiên.', reconciliationMethod: 'Hỗn Độn Quy Nguyên' },
    potentialRank: 99,
    description: 'Thể chất khai thiên lập địa, dung nạp ngũ hành âm dương không tương khắc.',
    lore: 'Cả thiên địa cũng phải chú ý khi một Hỗn Độn Đạo Thể giáng trần.',
    tags: ['Hỗn Độn', 'Song Tu', 'Toàn Năng'],
    counterTags: ['Ngũ Hành', 'Hư Không'],
    compatibleArtTags: ['Hỗn Độn', 'Song Tu', 'Thần Thông'],
    conflictingArtTags: [],
    cultivationPathAffinity: { magicka: 1.4, corporia: 1.4, dual: 1.5, soul: 1.35, magickaEfficiency: 140, corporiaEfficiency: 140, breakthroughBonus: 20, tribulationResistance: 30 },
    modifiers: { vitalityBonusPercent: 45, qiRateBonus: 5.0, dharmaAtkBonusPercent: 42, physAtkBonusPercent: 42, defenseBonusPercent: 32, critRateBonus: 0.12 },
    awakeningStages: [
      makeStage(1, 'Hỗn Độn Sơ Khai', 0, 0, '+45% Sinh Lực & +42% Song Công.', -1, 0),
      makeStage(2, 'Khai Thiên Tịch Địa', 950, 220, 'Dung hợp toàn bộ thuộc tính ngũ hành.', 0, 0.35),
      makeStage(3, 'Vạn Pháp Quy Nhất', 2200, 450, 'Tăng đột phá và kháng mọi debuff.', 1, 0.65)
    ],
    transformationRules: [],
    passives: [{ id: 'pas_chaos_harmony', name: 'Hỗn Độn Dung Nạp', desc: 'Không bị xung khắc công pháp ngũ hành.' }],
    domainEffect: makeDomain('Hỗn Độn Khai Thiên Vực', 'Primordial Chaos Domain', 'Vặn xoắn linh khí vạn vật quanh thân.', 48, 46, 32, 10)
  }
};

type CompactRarity = 'MORTAL' | 'EARTH' | 'HEAVEN' | 'SAINT' | 'IMMORTAL';

type CompactPhysiqueSpec = [
  id: string,
  vn: string,
  en: string,
  de: string,
  rarity: CompactRarity,
  archetype: string,
  gender: 'ALL' | 'MALE' | 'FEMALE',
  rank: number,
  desc: string,
  tags: string[],
  counterTags: string[],
  passiveName: string,
  domainVn: string,
  domainEn: string
];

const EXTRA_PHYSIQUE_SPECS: CompactPhysiqueSpec[] = [
  // ===== 20 NEW MORTAL PHYSIQUES (total MORTAL = 23) =====
  ['phy_mortal_stone_skin', 'Thạch Bì Phàm Thân', 'Stone Skin Body', 'Steinhaut-Körper', 'MORTAL', 'EARTH', 'ALL', 22, 'Làn da săn chắc như đá núi, chịu gió sương và đao kiếm thường khó tổn thương.', ['Thể Tu', 'Phòng Ngự'], [], 'Bì Nham', 'Thạch Bì Vực', 'Stone Skin Domain'],
  ['phy_mortal_swift_wind', 'Khinh Phong Phàm Thể', 'Breeze Runner Body', 'Windläufer-Körper', 'MORTAL', 'WIND', 'ALL', 25, 'Bước chân nhẹ như gió thoảng, tránh né nhanh và thích hợp du ngoạn tìm thảo dược.', ['Phong Hệ', 'Tốc Độ'], [], 'Khinh Thân', 'Vi Phong Vực', 'Breeze Domain'],
  ['phy_mortal_river_calm', 'Tĩnh Thủy Phàm Khu', 'Calm Brook Frame', 'Stiller-Bach-Körper', 'MORTAL', 'WATER', 'ALL', 26, 'Khí huyết êm ả như dòng suối nhỏ, ít bị tâm ma quấy nhiễu khi nhập môn.', ['Thủy Linh', 'Tĩnh Tâm'], [], 'Thủy Tâm', 'Tĩnh Thủy Vực', 'Calm Brook Domain'],
  ['phy_mortal_ember_palm', 'Tàn Hỏa Phàm Thể', 'Warm Ember Body', 'Glut-Körper', 'MORTAL', 'FIRE', 'ALL', 28, 'Lòng bàn tay luôn mang hơi ấm dương hỏa, chịu lạnh tốt và hợp luyện khí sơ cấp.', ['Hỏa Diễm', 'Thể Tu'], ['Âm Hàn'], 'Noãn Mạch', 'Vi Hỏa Vực', 'Warm Ember Domain'],
  ['phy_mortal_copper_tendon', 'Đồng Cân Phàm Thân', 'Bronze Sinew Body', 'Bronze-Sehnen-Körper', 'MORTAL', 'METAL', 'MALE', 30, 'Gân cốt dẻo dai như đồng đúc, phát lực tay không mạnh mẽ hơn phàm nhân.', ['Thể Tu', 'Sức Mạnh'], [], 'Đồng Cân', 'Cương Cân Vực', 'Bronze Sinew Domain'],
  ['phy_mortal_dew_drop', 'Thanh Lộ Linh Khu', 'Morning Dew Body', 'Morgentau-Körper', 'MORTAL', 'WATER', 'FEMALE', 31, 'Dễ ngưng tụ linh lộ buổi sớm để thanh lọc tạp chất trong kinh mạch.', ['Thủy Linh', 'Hồi Phục'], [], 'Tẩy Trần', 'Thanh Lộ Vực', 'Morning Dew Domain'],
  ['phy_mortal_night_owl', 'Dạ Mục Phàm Thể', 'Night Sight Body', 'Nachtsicht-Körper', 'MORTAL', 'SHADOW', 'ALL', 29, 'Thị lực sắc bén trong đêm tối, thuận lợi thám hiểm sơn động và mật đạo.', ['Ám Ảnh', 'Thần Thức'], [], 'Dạ Minh', 'U Dạ Vực', 'Night Sight Domain'],
  ['phy_mortal_pine_root', 'Thanh Tùng Cốt Thể', 'Pine Root Body', 'Kiefernwurzel-Körper', 'MORTAL', 'WOOD', 'ALL', 32, 'Sức sống bền bỉ tựa tùng xanh trên vách núi, tuổi thọ tự nhiên dài hơn người thường.', ['Mộc Linh', 'Trường Thọ'], [], 'Tùng Tâm', 'Thanh Tùng Vực', 'Pine Vitality Domain'],
  ['phy_mortal_ox_strength', 'Man Ngưu Lực Thể', 'Ox Strength Frame', 'Ochsenkraft-Körper', 'MORTAL', 'EARTH', 'MALE', 33, 'Vai rộng lưng dày, sức gánh nặng gấp nhiều lần, nền tảng vững chắc cho quyền pháp.', ['Thể Tu', 'Sức Mạnh'], [], 'Trọng Lực', 'Man Lực Vực', 'Ox Might Domain'],
  ['phy_mortal_clear_ear', 'Linh Nhĩ Thông Thể', 'Keen Ear Body', 'Spürsinn-Körper', 'MORTAL', 'SOUL', 'ALL', 27, 'Thính giác tinh tế nghe rõ động tĩnh trăm bước, khó bị đánh lén.', ['Thần Thức', 'Nhanh Nhẹn'], [], 'Bách Bộ Văn', 'Linh Âm Vực', 'Keen Ear Domain'],
  ['phy_mortal_bamboo_heart', 'Hư Trúc Phàm Tâm', 'Hollow Bamboo Body', 'Bambusherz-Körper', 'MORTAL', 'WOOD', 'ALL', 35, 'Lòng tĩnh như đốt trúc rỗng, dễ lãnh ngộ khẩu quyết cơ bản của các đại phái.', ['Ngộ Tính', 'Mộc Linh'], [], 'Trúc Tâm', 'Thanh Trúc Vực', 'Bamboo Mind Domain'],
  ['phy_mortal_frost_breath', 'Sương Hàn Phàm Thể', 'Frost Breath Body', 'Frosthauch-Körper', 'MORTAL', 'ICE', 'ALL', 30, 'Hơi thở mang tia sương lạnh, giúp hạ nhiệt độc khi luyện đan hoặc bị thương.', ['Âm Hàn', 'Phòng Ngự'], ['Hỏa Diễm'], 'Hàn Tức', 'Sương Phong Vực', 'Frost Breath Domain'],
  ['phy_mortal_sand_step', 'Hoàng Sa Du Thân', 'Desert Strider Body', 'Wüstenläufer-Körper', 'MORTAL', 'EARTH', 'ALL', 29, 'Chịu khát chịu nóng bền bỉ, thân pháp vững vàng trên địa hình hiểm trở.', ['Thổ Linh', 'Tốc Độ'], [], 'Bất Khuất', 'Sa Mạc Vực', 'Sand Strider Domain'],
  ['phy_mortal_spark_blood', 'Tinh Hỏa Huyết Khu', 'Spark Blood Body', 'Funkenblut-Körper', 'MORTAL', 'THUNDER', 'ALL', 36, 'Huyết khí thi thoảng lóe tia điện nhỏ, kích thích phản xạ chiến đấu nhạy bén.', ['Lôi Điện', 'Tốc Độ'], [], 'Tĩnh Điện', 'Vi Lôi Vực', 'Spark Blood Domain'],
  ['phy_mortal_venom_gut', 'Bách Thảo Kháng Thể', 'Herb Immunity Body', 'Kräuterschutz-Körper', 'MORTAL', 'POISON', 'ALL', 37, 'Dạ dày quen chịu độc thảo, giảm đáng kể sát thương chướng khí rừng sâu.', ['Độc Khí', 'Hồi Phục'], ['Độc Khí'], 'Kháng Độc', 'Tịch Độc Vực', 'Antidote Domain'],
  ['phy_mortal_crane_bone', 'Bạch Hạc Cốt Khu', 'Crane Frame Body', 'Kranich-Körper', 'MORTAL', 'WIND', 'ALL', 33, 'Khung xương nhẹ nhàng thanh thoát, phối hợp tốt với kiếm pháp và khinh công.', ['Phong Hệ', 'Kiếm Tu'], [], 'Hạc Bộ', 'Bạch Hạc Vực', 'Crane Grace Domain'],
  ['phy_mortal_iron_lung', 'Thiết Phế Tức Thể', 'Iron Lung Body', 'Eisenlungen-Körper', 'MORTAL', 'METAL', 'ALL', 28, 'Hơi thở sâu dài, bế quan hay lặn nước đều duy trì linh khí ổn định.', ['Tụ Khí', 'Trường Thọ'], [], 'Trường Tức', 'Nội Tức Vực', 'Iron Breath Domain'],
  ['phy_mortal_moon_calm', 'Nguyệt Hoa Tĩnh Thể', 'Moon Calm Body', 'Mondruh-Körper', 'MORTAL', 'SOUL', 'FEMALE', 36, 'Hấp thụ ánh trăng dịu nhẹ về đêm để xoa dịu thần thức mệt mỏi.', ['Hồn Tu', 'Tụ Khí'], [], 'Nguyệt Tĩnh', 'Nguyệt Quang Vực', 'Moon Calm Domain'],
  ['phy_mortal_wild_wolf', 'Dã Lang Phàm Thể', 'Wild Wolf Body', 'Wildwolf-Körper', 'MORTAL', 'BLOOD', 'ALL', 35, 'Bản năng sinh tồn mãnh liệt, khi bị thương càng đánh càng hăng.', ['Huyết Khí', 'Chí Mạng'], [], 'Dã Tính', 'Lang Hồn Vực', 'Wolf Instinct Domain'],
  ['phy_mortal_ink_scholar', 'Thanh Nho Tuệ Thể', 'Scholar Mind Body', 'Gelehrten-Körper', 'MORTAL', 'LIGHT', 'ALL', 34, 'Trí nhớ siêu phàm, đọc cổ thư và phù lục sơ cấp hiểu nhanh hơn người.', ['Ngộ Tính', 'Trận Pháp'], [], 'Minh Trí', 'Văn Quang Vực', 'Scholar Clarity Domain'],

  // ===== 22 NEW EARTH PHYSIQUES (total EARTH = 26) =====
  ['phy_earth_gold_tiger', 'Bạch Hổ Kim Sát Thể', 'White Tiger Body', 'Weißtiger-Körper', 'EARTH', 'METAL', 'ALL', 66, 'Khí tức sắc lạnh như móng vuốt bạch hổ, chuyên công phá phòng ngự và tăng chí mạng.', ['Kim Hệ', 'Chí Mạng'], ['Mộc Linh'], 'Hổ Trảo', 'Kim Sát Vực', 'White Tiger Domain'],
  ['phy_earth_black_tortoise', 'Huyền Vũ Thụ Giáp Thể', 'Black Tortoise Body', 'Schildkröten-Körper', 'EARTH', 'WATER', 'ALL', 67, 'Phòng ngự thủy thổ giao hòa, gánh chịu đòn công kích nặng như mai huyền vũ.', ['Thủy Linh', 'Phòng Ngự'], ['Hỏa Diễm'], 'Huyền Giáp', 'Huyền Vũ Vực', 'Tortoise Shell Domain'],
  ['phy_earth_jade_spirit', 'Bích Ngọc Linh Thể', 'Jade Spirit Body', 'Jadegeist-Körper', 'EARTH', 'WOOD', 'FEMALE', 69, 'Kinh mạch trong suốt như ngọc xanh, dẫn linh khí mượt mà hiếm bị tắc nghẽn.', ['Tụ Khí', 'Mộc Linh'], [], 'Ngọc Mạch', 'Bích Ngọc Vực', 'Jade Spirit Domain'],
  ['phy_earth_blaze_wolf', 'Xích Diễm Lang Thể', 'Blaze Wolf Body', 'Flammenwolf-Körper', 'EARTH', 'FIRE', 'ALL', 65, 'Ngọn lửa hoang dã thiêu đốt máu huyết để gia tăng tốc độ và công kích.', ['Hỏa Diễm', 'Tốc Độ'], ['Âm Hàn'], 'Diễm Hào', 'Xích Lang Vực', 'Blaze Wolf Domain'],
  ['phy_earth_rain_lotus', 'Tử Vũ Thanh Liên Thể', 'Rain Lotus Body', 'Regenlotus-Körper', 'EARTH', 'WATER', 'ALL', 64, 'Mưa xuân nuôi dưỡng sinh lực liên tục, rất hợp đánh tiêu hao lâu dài.', ['Thủy Linh', 'Hồi Phục'], ['Hỏa Diễm'], 'Vũ Sinh', 'Thanh Liên Vũ Vực', 'Rain Lotus Domain'],
  ['phy_earth_bronze_bell', 'Kim Chung Trấn Thể', 'Bronze Bell Body', 'Bronzeglocken-Körper', 'EARTH', 'METAL', 'MALE', 68, 'Gồng khí huyết tạo tiếng chuông vang phản chấn đòn tấn công cận chiến.', ['Thể Tu', 'Phòng Ngự'], [], 'Chung Minh', 'Kim Chung Vực', 'Bronze Bell Domain'],
  ['phy_earth_gale_hawk', 'Tật Phong Ưng Thể', 'Gale Hawk Body', 'Sturmfalken-Körper', 'EARTH', 'WIND', 'ALL', 66, 'Khí lưu xoáy quanh thân giúp thân pháp đột kích nhanh như chim ưng.', ['Phong Hệ', 'Tốc Độ'], ['Thổ Linh'], 'Ưng Kích', 'Tật Phong Vực', 'Gale Hawk Domain'],
  ['phy_earth_venombane', 'Bách Độc Ách Thể', 'Venom Bane Body', 'Giftbann-Körper', 'EARTH', 'POISON', 'ALL', 67, 'Biến chướng khí độc tố thành linh lực hộ thân, khiến kẻ thù dè chừng.', ['Độc Khí', 'Phòng Ngự'], ['Hồi Phục'], 'Hóa Độc', 'Vạn Độc Vực', 'Venom Bane Domain'],
  ['phy_earth_blood_lotus', 'Huyết Liên Yêu Thể', 'Blood Lotus Body', 'Blutlotus-Körper', 'EARTH', 'BLOOD', 'FEMALE', 71, 'Hấp thụ huyết khí trong giao chiến để chữa lành vết thương nhẹ.', ['Huyết Khí', 'Hồi Phục'], [], 'Huyết Nở', 'Huyết Liên Vực', 'Blood Lotus Domain'],
  ['phy_earth_thunder_ape', 'Lôi Viên Bá Thể', 'Thunder Ape Body', 'Donneraffen-Körper', 'EARTH', 'THUNDER', 'MALE', 73, 'Cương lực bộc phát kèm sấm chớp, đập tan hộ giáp vật lý của yêu thú.', ['Lôi Điện', 'Thể Tu'], ['Tà Tu'], 'Lôi Quyền', 'Cuồng Lôi Vực', 'Thunder Ape Domain'],
  ['phy_earth_shadow_cat', 'Huyền Ảnh Miêu Thể', 'Shadow Lynx Body', 'Schattenluchs-Körper', 'EARTH', 'SHADOW', 'ALL', 69, 'Hòa mình vào bóng tối, tăng mạnh sát thương đòn đánh bất ngờ.', ['Ám Ảnh', 'Chí Mạng'], [], 'Ẩn Ảnh', 'Huyền Ảnh Vực', 'Shadow Veil Domain'],
  ['phy_earth_dawn_light', 'Thần Quang Diệu Thể', 'Dawn Light Body', 'Morgenlicht-Körper', 'EARTH', 'LIGHT', 'ALL', 71, 'Tỏa ánh sáng bình minh xua tan tà khí, tăng khả năng kháng âm sát.', ['Quang Minh', 'Pháp Tu'], ['Ma Khí'], 'Diệu Nhật', 'Thần Quang Vực', 'Dawn Light Domain'],
  ['phy_earth_frost_spear', 'Hàn Thương Chiến Thể', 'Frost Lance Body', 'Frostspeer-Körper', 'EARTH', 'ICE', 'ALL', 70, 'Kết hợp hàn khí với thương ý sắc bén, đòn đánh xuyên thấu làm chậm địch.', ['Âm Hàn', 'Kiếm Tu'], ['Hỏa Diễm'], 'Hàn Mang', 'Băng Thương Vực', 'Frost Lance Domain'],
  ['phy_earth_silver_moon', 'Ngân Nguyệt Hồ Thể', 'Silver Moon Fox Body', 'Silbermond-Körper', 'EARTH', 'SOUL', 'FEMALE', 73, 'Thần thức mê hoặc mềm dẻo, chuyên phá vỡ phòng tuyến tâm lý của địch.', ['Hồn Tu', 'Huyễn Cảnh'], [], 'Nguyệt Mị', 'Ngân Nguyệt Vực', 'Silver Moon Domain'],
  ['phy_earth_amber_pine', 'Hổ Phách Cổ Mộc Thể', 'Amber Wood Body', 'Bernsteinholz-Körper', 'EARTH', 'WOOD', 'ALL', 65, 'Nhựa cổ mộc bảo hộ kinh mạch, ít bị thương tổn khi đột phá thất bại.', ['Mộc Linh', 'Trường Thọ'], [], 'Hổ Phách', 'Cổ Mộc Vực', 'Amber Wood Domain'],
  ['phy_earth_quicksand', 'Lưu Sa Trấn Địa Thể', 'Quicksand Body', 'Treibsand-Körper', 'EARTH', 'EARTH', 'ALL', 67, 'Biến mặt đất xung quanh thành cát lún kiềm chế đối thủ nhanh nhẹn.', ['Thổ Linh', 'Khống Chế'], ['Phong Hệ'], 'Trầm Sa', 'Lưu Sa Vực', 'Quicksand Domain'],
  ['phy_earth_iron_feather', 'Thiết Vũ Phi Thể', 'Iron Feather Body', 'Eisenfeder-Körper', 'EARTH', 'METAL', 'ALL', 66, 'Khí tức ngưng tụ thành lông vũ kim loại sắc nhọn công thủ linh hoạt.', ['Kim Hệ', 'Tốc Độ'], [], 'Phi Vũ', 'Thiết Vũ Vực', 'Iron Feather Domain'],
  ['phy_earth_crimson_vine', 'Xích Đằng Linh Thể', 'Crimson Vine Body', 'Purpurranken-Körper', 'EARTH', 'WOOD', 'ALL', 68, 'Triệu hóa dây leo đỏ rực trói buộc linh khí đối phương trong chiến đấu.', ['Mộc Linh', 'Khống Chế'], ['Hỏa Diễm'], 'Xích Đằng', 'Vạn Đằng Vực', 'Crimson Vine Domain'],
  ['phy_earth_mist_dragon', 'Vân Giao Linh Thể', 'Mist Drake Body', 'Nebeldrachen-Körper', 'EARTH', 'DRAGON', 'ALL', 74, 'Mang một tia huyết mạch giao long vùng đầm lầy, sức mạnh thủy phong hòa quyện.', ['Long Uy', 'Thủy Linh'], [], 'Giao Khí', 'Vân Giao Vực', 'Mist Drake Domain'],
  ['phy_earth_star_sand', 'Tinh Sa Tụ Thể', 'Star Sand Body', 'Sternensand-Körper', 'EARTH', 'VOID', 'ALL', 75, 'Hút bụi sao mịn giữa trời đêm giúp pháp lực tinh thuần vượt trội.', ['Tinh Thần', 'Tụ Khí'], [], 'Tụ Tinh', 'Tinh Sa Vực', 'Star Sand Domain'],
  ['phy_earth_blood_iron', 'Huyết Thiết Chiến Thể', 'Blood Iron Body', 'Bluteisen-Körper', 'EARTH', 'BLOOD', 'MALE', 72, 'Rèn da thịt qua chém giết, càng chiến càng cứng cỏi.', ['Thể Tu', 'Huyết Khí'], [], 'Chiến Huyết', 'Thiết Huyết Vực', 'Blood Iron Domain'],
  ['phy_earth_echo_soul', 'Hồi Âm Linh Thể', 'Echo Soul Body', 'Echoseelen-Körper', 'EARTH', 'SOUL', 'ALL', 70, 'Sóng âm thần thức vang dội giúp đánh tan huyễn thuật và nhiễu loạn địch.', ['Hồn Tu', 'Pháp Tu'], ['Huyễn Cảnh'], 'Chấn Âm', 'Hồi Âm Vực', 'Echo Soul Domain'],

  // ===== 20 NEW HEAVEN PHYSIQUES (total HEAVEN = 23) =====
  ['phy_heaven_jade_dragon', 'Thanh Long Đạo Thể', 'Azure Dragon Body', 'Azurdrachen-Körper', 'HEAVEN', 'DRAGON', 'ALL', 87, 'Sinh cơ cuồn cuộn tựa đông hải thanh long, công thủ pháp thể đều đỉnh cấp.', ['Long Uy', 'Mộc Linh', 'Song Tu'], ['Âm Ma'], 'Long Tức', 'Thanh Long Vực', 'Azure Dragon Domain'],
  ['phy_heaven_eclipse_sun', 'Nhật Thực Thần Thể', 'Solar Eclipse Body', 'Finsternis-Körper', 'HEAVEN', 'SHADOW', 'ALL', 85, 'Giao thoa giữa dương quang và bóng tối, bộc phát chí mạng cực đoan.', ['Quang Minh', 'Ám Ảnh', 'Chí Mạng'], [], 'Nhật Thực', 'Ám Nhật Vực', 'Eclipse Domain'],
  ['phy_heaven_gale_sword', 'Cửu Tiêu Phong Kiếm Thể', 'Sky Gale Sword Body', 'Himmelswind-Körper', 'HEAVEN', 'SWORD', 'ALL', 86, 'Kiếm khí sắc bén như cuồng phong cửu tiêu, phá vỡ hộ giáp từ trăm trượng.', ['Kiếm Tu', 'Phong Hệ', 'Tốc Độ'], ['Thổ Linh'], 'Cửu Tiêu', 'Phong Kiếm Vực', 'Sky Gale Domain'],
  ['phy_heaven_blood_asura', 'Tu La Huyết Thể', 'Asura Blood Body', 'Asura-Blutkörper', 'HEAVEN', 'BLOOD', 'MALE', 88, 'Sát ý tu la ngút trời, chuyển hóa sát thương nhận vào thành cuồng nộ.', ['Huyết Khí', 'Thể Tu', 'Chí Mạng'], ['Tà Tu'], 'Tu La Ý', 'Tu La Huyết Vực', 'Asura Blood Domain'],
  ['phy_heaven_celestial_jade', 'Tiên Ngọc Bất Bại Thể', 'Celestial Jade Body', 'Himmelsjade-Körper', 'HEAVEN', 'LIGHT', 'FEMALE', 84, 'Cơ thể óng ánh như tiên ngọc không tì vết, kháng độc và kháng huyễn tuyệt vời.', ['Quang Minh', 'Hồi Phục', 'Pháp Tu'], ['Độc Khí'], 'Ngọc Quang', 'Tiên Ngọc Vực', 'Celestial Jade Domain'],
  ['phy_heaven_abyss_tide', 'Thương Hải Triều Thể', 'Abyss Tide Body', 'Abgrundflut-Körper', 'HEAVEN', 'WATER', 'ALL', 85, 'Pháp lực cuộn trào như sóng thần biển sâu, cuốn phăng mọi phòng ngự.', ['Thủy Linh', 'Pháp Tu', 'Khống Chế'], ['Hỏa Diễm'], 'Triều Tịch', 'Thương Hải Vực', 'Abyss Tide Domain'],
  ['phy_heaven_golden_crow', 'Kim Ô Xích Dương Thể', 'Golden Crow Body', 'Goldkrähen-Körper', 'HEAVEN', 'FIRE', 'ALL', 89, 'Thần hỏa thái dương ngưng trong tim, thiêu rụi yêu ma và hàn băng ngàn năm.', ['Hỏa Diễm', 'Dương Cương', 'Pháp Tu'], ['Âm Hàn'], 'Kim Ô Hỏa', 'Đại Nhật Kim Ô Vực', 'Golden Crow Domain'],
  ['phy_heaven_earth_king', 'Địa Hoàng Bá Thể', 'Earth Sovereign Body', 'Erdherrscher-Körper', 'HEAVEN', 'EARTH', 'MALE', 86, 'Mượn mạch đất nghìn dặm nâng đỡ thân thể, kháng lôi kiếp cực mạnh.', ['Thổ Linh', 'Thể Tu', 'Phòng Ngự'], ['Lôi Điện'], 'Hoàng Địa', 'Địa Hoàng Vực', 'Earth Sovereign Domain'],
  ['phy_heaven_void_whisper', 'Hư Không U Ảnh Thể', 'Void Whisper Body', 'Leerengeist-Körper', 'HEAVEN', 'VOID', 'ALL', 87, 'Thoắt ẩn thoắt hiện giữa kẽ hở không gian, khó bị thần thức khóa mục tiêu.', ['Hư Không', 'Tốc Độ', 'Ám Ảnh'], [], 'Độn Không', 'U Ảnh Hư Vực', 'Void Whisper Domain'],
  ['phy_heaven_frost_mirror', 'Băng Kính Pháp Thể', 'Frost Mirror Body', 'Eisspiegel-Körper', 'HEAVEN', 'ICE', 'FEMALE', 84, 'Phản xạ một phần pháp thuật của đối phương bằng hàn kính vô hình.', ['Âm Hàn', 'Pháp Tu', 'Phòng Ngự'], ['Hỏa Diễm'], 'Kính Phản', 'Băng Kính Vực', 'Frost Mirror Domain'],
  ['phy_heaven_thunder_sword', 'Lôi Ngục Kiếm Thể', 'Thunder Sword Body', 'Donnerschwert-Körper', 'HEAVEN', 'THUNDER', 'ALL', 88, 'Kiếm chiêu dẫn động sấm sét thiên đình, uy lực phá tà vô song.', ['Lôi Điện', 'Kiếm Tu', 'Chí Mạng'], ['Ma Khí'], 'Lôi Kiếm', 'Lôi Ngục Vực', 'Thunder Prison Domain'],
  ['phy_heaven_myriad_herb', 'Vạn Dược Thánh Khu', 'Myriad Herb Body', 'Heilkraut-Körper', 'HEAVEN', 'WOOD', 'ALL', 83, 'Luyện đan không bao giờ hỏng vì tạp chất, dược lực hấp thu tăng vượt bậc.', ['Mộc Linh', 'Luyện Đan', 'Hồi Phục'], ['Độc Khí'], 'Dược Linh', 'Vạn Dược Vực', 'Myriad Herb Domain'],
  ['phy_heaven_star_spear', 'Bắc Đẩu Tinh Thể', 'North Star Body', 'Nordstern-Körper', 'HEAVEN', 'SOUL', 'ALL', 86, 'Tương ứng thất tinh bắc đẩu, điều phối linh lực chuẩn xác cực hạn.', ['Tinh Thần', 'Pháp Tu', 'Ngộ Tính'], [], 'Tinh Trận', 'Bắc Đẩu Vực', 'North Star Domain'],
  ['phy_heaven_venom_king', 'Vạn Cổ Độc Vương Thể', 'Venom Monarch Body', 'Giftmonarch-Körper', 'HEAVEN', 'POISON', 'ALL', 85, 'Ngự trị trăm loài kịch độc không hề tổn thương, biến chiến trường thành tử địa.', ['Độc Khí', 'Khống Chế', 'Pháp Tu'], ['Hồi Phục'], 'Độc Vương', 'Vạn Độc Vương Vực', 'Venom Monarch Domain'],
  ['phy_heaven_gilded_vajra', 'Kim Cương Bất Hoại Thể', 'Gilded Vajra Body', 'Vajra-Körper', 'HEAVEN', 'METAL', 'MALE', 87, 'Da thịt hóa kim quang bất hoại, chống chịu trực diện đòn sát phạt đỉnh cấp.', ['Kim Hệ', 'Thể Tu', 'Phòng Ngự'], ['Tà Tu'], 'Kim Cương', 'Bất Hoại Vực', 'Vajra Domain'],
  ['phy_heaven_dream_weaver', 'Mộng Điệp Hồn Thể', 'Dream Moth Soul Body', 'Traumfalter-Körper', 'HEAVEN', 'SOUL', 'FEMALE', 84, 'Dệt mộng cảnh tinh vi khiến đối thủ lún sâu không phân biệt thực hư.', ['Hồn Tu', 'Huyễn Cảnh', 'Ngộ Tính'], [], 'Nhập Mộng', 'Mộng Điệp Vực', 'Dream Weaver Domain'],
  ['phy_heaven_tempest_wing', 'Cuồng Phong Thiên Dực Thể', 'Tempest Wing Body', 'Sturmschwingen-Körper', 'HEAVEN', 'WIND', 'ALL', 85, 'Tốc độ phi hành và né tránh vượt xa cùng cảnh giới.', ['Phong Hệ', 'Tốc Độ', 'Song Tu'], ['Thổ Linh'], 'Phong Dực', 'Cuồng Phong Vực', 'Tempest Wing Domain'],
  ['phy_heaven_yin_yang_jade', 'Âm Dương Hòa Hợp Thể', 'Yin Yang Jade Body', 'Yin-Yang-Körper', 'HEAVEN', 'BALANCED', 'ALL', 88, 'Âm dương luân chuyển tự nhiên trong đan điền, hợp song tu và đột phá đại cảnh.', ['Cân Bằng', 'Song Tu', 'Tụ Khí'], [], 'Âm Dương', 'Thái Cực Vực', 'Yin Yang Domain'],
  ['phy_heaven_fossil_dragon', 'Thạch Long Cổ Thể', 'Ancient Stone Drake', 'Steindrachen-Körper', 'HEAVEN', 'DRAGON', 'ALL', 86, 'Sức nặng núi non kết hợp long uy viễn cổ, không dễ bị khống chế.', ['Long Uy', 'Thổ Linh', 'Phòng Ngự'], [], 'Long Bàn', 'Cổ Long Nham Vực', 'Stone Drake Domain'],
  ['phy_heaven_chronos_eye', 'Thời Tức Linh Thể', 'Time Flicker Body', 'Zeithauch-Körper', 'HEAVEN', 'TIME', 'ALL', 89, 'Cảm nhận nhịp thời gian tinh vi, tăng tốc tụ khí và giảm hồi chiêu kỹ năng.', ['Thời Gian', 'Ngộ Tính', 'Pháp Tu'], [], 'Tuế Nguyệt', 'Thời Tức Vực', 'Time Flicker Domain'],

  // ===== 14 NEW SAINT PHYSIQUES (total SAINT = 16) =====
  ['phy_saint_immortal_phoenix', 'Phượng Hoàng Niết Bàn Thể', 'Nirvana Phoenix Body', 'Nirvana-Phönix-Körper', 'SAINT', 'PHOENIX', 'FEMALE', 94, 'Ngọn lửa bất tử tái sinh thân xác từ tro tàn, uy năng áp đảo âm tà.', ['Hỏa Diễm', 'Hồi Phục', 'Pháp Tu'], ['Âm Hàn', 'Ma Khí'], 'Niết Bàn', 'Phượng Hoàng Vực', 'Nirvana Phoenix Domain'],
  ['phy_saint_ancestral_dragon', 'Tổ Long Bá Huyết Thể', 'Ancestral Dragon Body', 'Urdrachen-Körper', 'SAINT', 'DRAGON', 'ALL', 95, 'Huyết mạch long tộc thượng cổ, áp chế khí thế mọi yêu thú cùng giai.', ['Long Uy', 'Thể Tu', 'Song Tu'], ['Hộ Giáp'], 'Long Hoàng', 'Tổ Long Vực', 'Ancestral Dragon Domain'],
  ['phy_saint_void_monarch', 'Thái Hư Thánh Thể', 'Grand Void Saint Body', 'Große-Leere-Körper', 'SAINT', 'VOID', 'ALL', 94, 'Thấu hiểu quy tắc không gian sâu sắc, tung chiêu vượt khoảng cách.', ['Hư Không', 'Pháp Tu', 'Chí Mạng'], ['Thổ Linh'], 'Hư Ấn', 'Thái Hư Vực', 'Grand Void Domain'],
  ['phy_saint_nine_nether', 'Cửu U Minh Hoàng Thể', 'Nine Nether Monarch', 'Unterwelt-Monarch', 'SAINT', 'ICE', 'ALL', 92, 'Hàn khí chín tầng u minh đóng băng thần hồn lẫn linh lực địch nhân.', ['Âm Hàn', 'Khống Chế', 'Hồn Tu'], ['Hỏa Diễm'], 'U Hoàng', 'Cửu U Vực', 'Nine Nether Domain'],
  ['phy_saint_heaven_thunder', 'Cửu Thiên Lôi Đế Thể', 'Nine Heaven Thunder', 'Donnerkaiser-Körper', 'SAINT', 'THUNDER', 'ALL', 94, 'Chế ngự cửu thiên thần lôi, biến kiếp nạn thiên đạo thành sức mạnh bản thân.', ['Lôi Điện', 'Pháp Tu', 'Chí Mạng'], ['Tà Tu', 'Ma Khí'], 'Lôi Đế', 'Cửu Thiên Lôi Vực', 'Thunder Emperor Domain'],
  ['phy_saint_buddha_light', 'Đại Nhật Như Lai Thể', 'Solar Buddha Body', 'Sonnen-Buddha-Körper', 'SAINT', 'LIGHT', 'MALE', 93, 'Kim thân phát quang xua tan mọi tà ma và tâm ma đột phá.', ['Quang Minh', 'Phòng Ngự', 'Hồi Phục'], ['Ma Khí', 'Ám Ảnh'], 'Phật Quang', 'Đại Nhật Vực', 'Solar Buddha Domain'],
  ['phy_saint_evergreen_dao', 'Trường Thanh Đạo Thể', 'Evergreen Dao Body', 'Immergrün-Körper', 'SAINT', 'WOOD', 'ALL', 91, 'Sinh cơ bất tuyệt tựa thần thụ khai thiên, tuổi thọ và hồi phục vô song.', ['Mộc Linh', 'Trường Thọ', 'Hồi Phục'], ['Độc Khí'], 'Bất Lão', 'Thần Thụ Vực', 'Evergreen Domain'],
  ['phy_saint_blood_emperor', 'Huyết Hải Thánh Thể', 'Blood Sea Saint Body', 'Blutmeer-Körper', 'SAINT', 'BLOOD', 'ALL', 92, 'Một giọt máu có thể ngưng tụ kiếm ảnh sát phạt, sức sống dai dẳng đáng sợ.', ['Huyết Khí', 'Thể Tu', 'Hồi Phục'], ['Quang Minh'], 'Huyết Hải', 'Huyết Hải Vực', 'Blood Sea Domain'],
  ['phy_saint_space_weaver', 'Không Gian Thánh Khu', 'Space Weaver Body', 'Raumweber-Körper', 'SAINT', 'SPACE', 'ALL', 93, 'Dịch chuyển trong nháy mắt và bẻ cong quỹ đạo đòn tấn công đối phương.', ['Không Gian', 'Tốc Độ', 'Song Tu'], [], 'Na Di', 'Không Gian Vực', 'Space Weaver Domain'],
  ['phy_saint_taiji_harmony', 'Thái Cực Đạo Thai', 'Taiji Dao Embryo', 'Taiji-Embryo-Körper', 'SAINT', 'BALANCED', 'ALL', 94, 'Công thủ dung hợp không kẽ hở, tu luyện đồng thời pháp thể cực nhanh.', ['Cân Bằng', 'Song Tu', 'Ngộ Tính'], [], 'Vô Cực', 'Thái Cực Đạo Vực', 'Taiji Domain'],
  ['phy_saint_metal_sovereign', 'Canh Kim Thánh Thể', 'Prime Metal Saint', 'Ur-Metall-Körper', 'SAINT', 'METAL', 'ALL', 92, 'Đỉnh cao sát phạt kim hệ, mọi pháp khí trong tay đều sắc bén gấp đôi.', ['Kim Hệ', 'Kiếm Tu', 'Chí Mạng'], ['Mộc Linh'], 'Bạch Đế', 'Canh Kim Vực', 'Prime Metal Domain'],
  ['phy_saint_shadow_reaper', 'U Minh Ảnh Đế Thể', 'Shadow Sovereign Body', 'Schattenkaiser-Körper', 'SAINT', 'SHADOW', 'ALL', 92, 'Chúa tể bóng đêm, đòn chí mạng có thể xuyên qua phòng ngự tinh thần.', ['Ám Ảnh', 'Chí Mạng', 'Hồn Tu'], ['Quang Minh'], 'Ảnh Đế', 'Vĩnh Dạ Vực', 'Eternal Night Domain'],
  ['phy_saint_ocean_emperor', 'Bắc Minh Hải Đế Thể', 'North Sea Emperor', 'Nordmeer-Körper', 'SAINT', 'WATER', 'ALL', 91, 'Dung nạp vô tận linh lực như vực sâu bắc minh, không bao giờ cạn kiệt.', ['Thủy Linh', 'Tụ Khí', 'Pháp Tu'], ['Hỏa Diễm'], 'Côn Bằng', 'Bắc Minh Vực', 'North Sea Domain'],
  ['phy_saint_time_sage', 'Tuế Nguyệt Thánh Thể', 'Chronos Saint Body', 'Zeitweisen-Körper', 'SAINT', 'TIME', 'ALL', 95, 'Thấm nhuần dòng chảy tuế nguyệt, ngộ đạo và tích lũy nhanh vượt thời đại.', ['Thời Gian', 'Ngộ Tính', 'Hồn Tu'], [], 'Thời Lưu', 'Tuế Nguyệt Vực', 'Chronos Domain'],

  // ===== 10 NEW IMMORTAL PHYSIQUES (total IMMORTAL = 12) =====
  ['phy_immortal_star_emperor', 'Chư Thiên Tinh Đế Thể', 'Astral Emperor Body', 'Sternenkaiser-Körper', 'IMMORTAL', 'SOUL', 'ALL', 98, 'Hiệu lệnh hàng vạn tinh thần chư thiên, mỗi hơi thở đều hấp thu tinh lực vô tận.', ['Tinh Thần', 'Pháp Tu', 'Hồn Tu'], ['Ma Khí'], 'Tinh Đế', 'Chư Thiên Tinh Vực', 'Astral Emperor Domain'],
  ['phy_immortal_desolate_titan', 'Hoang Cổ Thần Thân', 'Desolate Titan Body', 'Urzeit-Titanen-Körper', 'IMMORTAL', 'EARTH', 'MALE', 98, 'Thân xác kim hoàng sánh ngang tiên khí thượng cổ, một quyền chấn nát sơn hà.', ['Thể Tu', 'Phòng Ngự', 'Sức Mạnh'], ['Huyễn Cảnh'], 'Hoang Cổ', 'Thần Ma Trấn Vực', 'Desolate Titan Domain'],
  ['phy_immortal_innate_dao', 'Tiên Thiên Đạo Thể', 'Innate Dao Body', 'Angeborener-Dao-Körper', 'IMMORTAL', 'BALANCED', 'ALL', 99, 'Thân hòa thiên đạo ngay từ lúc sinh ra, đột phá gần như không gặp tâm ma.', ['Cân Bằng', 'Ngộ Tính', 'Tụ Khí'], [], 'Đạo Minh', 'Vạn Đạo Vực', 'Innate Dao Domain'],
  ['phy_immortal_heaven_sword', 'Kiếm Đạo Độc Tôn Thể', 'Sovereign Sword Body', 'Schwertherrscher-Körper', 'IMMORTAL', 'SWORD', 'ALL', 98, 'Cả người là một thanh thần kiếm chí tôn, chém đứt cả nhân quả lẫn hư không.', ['Kiếm Tu', 'Chí Mạng', 'Song Tu'], ['Hộ Giáp', 'Ma Vực'], 'Kiếm Tôn', 'Độc Tôn Kiếm Vực', 'Sovereign Sword Domain'],
  ['phy_immortal_primordial_yin', 'Cửu Âm Huyền Nữ Thể', 'Primordial Yin Body', 'Ur-Yin-Körper', 'IMMORTAL', 'ICE', 'FEMALE', 97, 'Chí âm thuần khiết ngưng tụ tiên hà băng giá, trấn áp vạn vật hỏa hệ.', ['Âm Hàn', 'Pháp Tu', 'Tụ Khí'], ['Dương Cương', 'Hỏa Diễm'], 'Huyền Âm', 'Cửu Âm Tiên Vực', 'Primordial Yin Domain'],
  ['phy_immortal_karma_lotus', 'Nhân Quả Thanh Liên Thể', 'Karma Lotus Body', 'Karmalotus-Körper', 'IMMORTAL', 'WOOD', 'ALL', 98, 'Thanh liên khai hóa từ hỗn độn, tự miễn nhiễm phần lớn kiếp nạn nhân quả.', ['Mộc Linh', 'Hồi Phục', 'Ngộ Tính'], ['Độc Khí', 'Tà Tu'], 'Tịnh Liên', 'Nhân Quả Liên Vực', 'Karma Lotus Domain'],
  ['phy_immortal_time_space', 'Thời Không Chí Tôn Thể', 'Spacetime Sovereign', 'Raumzeit-Körper', 'IMMORTAL', 'TIME', 'ALL', 99, 'Chưởng khống hai đại chí cao pháp tắc Thời Gian và Không Gian.', ['Thời Gian', 'Không Gian', 'Song Tu'], [], 'Thời Không', 'Thời Không Vực', 'Spacetime Domain'],
  ['phy_immortal_chaos_dragon', 'Hỗn Độn Tổ Long Thể', 'Chaos Ancestor Dragon', 'Chaosdrachen-Körper', 'IMMORTAL', 'DRAGON', 'ALL', 98, 'Thân rồng hỗn độn vượt ngoài tam giới, khí huyết cuồn cuộn vạn cổ.', ['Long Uy', 'Hỗn Độn', 'Thể Tu'], ['Ngũ Hành'], 'Hỗn Long', 'Tổ Long Hỗn Độn Vực', 'Chaos Dragon Domain'],
  ['phy_immortal_sky_thunder', 'Hồng Mông Lôi Đế Thể', 'Primordial Thunder', 'Urdonner-Körper', 'IMMORTAL', 'THUNDER', 'ALL', 97, 'Thần lôi hồng mông khai thiên, hủy diệt vạn pháp tà ác trong một niệm.', ['Lôi Điện', 'Pháp Tu', 'Chí Mạng'], ['Ma Khí', 'Tà Tu'], 'Hồng Lôi', 'Hồng Mông Lôi Vực', 'Primordial Thunder Domain'],
  ['phy_immortal_eternal_reign', 'Vĩnh Hằng Tiên Vương Thể', 'Eternal King Body', 'Ewiger-König-Körper', 'IMMORTAL', 'LIGHT', 'ALL', 99, 'Khí vận tiên vương vạn kiếp bất diệt, ánh sáng chiếu rọi chư thiên.', ['Quang Minh', 'Toàn Năng', 'Song Tu'], ['Ma Khí', 'Ám Ảnh'], 'Vĩnh Hằng', 'Tiên Vương Vực', 'Eternal King Domain']
];

const RARITY_SCALE: Record<CompactRarity, {
  vit: number; qi: number; datk: number; patk: number; def: number; crit: number;
  eff: number; brk: number; tri: number; s1: number; s2: number;
}> = {
  MORTAL: { vit: 10, qi: 0.9, datk: 6, patk: 8, def: 9, crit: 0.025, eff: 105, brk: 6, tri: 8, s1: 280, s2: 70 },
  EARTH: { vit: 20, qi: 2.0, datk: 18, patk: 18, def: 18, crit: 0.05, eff: 118, brk: 10, tri: 14, s1: 440, s2: 105 },
  HEAVEN: { vit: 26, qi: 3.3, datk: 31, patk: 24, def: 22, crit: 0.075, eff: 130, brk: 14, tri: 20, s1: 620, s2: 150 },
  SAINT: { vit: 32, qi: 4.1, datk: 37, patk: 33, def: 26, crit: 0.09, eff: 138, brk: 17, tri: 25, s1: 820, s2: 200 },
  IMMORTAL: { vit: 42, qi: 4.9, datk: 43, patk: 41, def: 32, crit: 0.115, eff: 146, brk: 20, tri: 30, s1: 1100, s2: 260 }
};

function buildPhysiqueFromSpec(spec: CompactPhysiqueSpec, idx: number): MasterPhysiqueDefinition {
  const [id, vn, en, de, rarity, archetype, gender, rank, desc, tags, counterTags, passiveName, domainVn, domainEn] = spec;
  const sc = RARITY_SCALE[rarity];
  const jitter = (idx % 5) - 2; // subtle deterministic balance tweak
  const isPhys = tags.some(t => t.includes('Thể') || t.includes('Sức') || t.includes('Kiếm') || t.includes('Huyết'));
  const isMag = tags.some(t => t.includes('Pháp') || t.includes('Hồn') || t.includes('Tinh') || t.includes('Tụ Khí'));
  const vit = Math.max(5, sc.vit + jitter * 2);
  const qi = Number(Math.max(0.5, sc.qi + jitter * 0.15).toFixed(1));
  const datk = Math.max(4, sc.datk + (isMag ? 5 : 0) + jitter);
  const patk = Math.max(4, sc.patk + (isPhys ? 6 : 0) + jitter);
  const def = Math.max(5, sc.def + (tags.includes('Phòng Ngự') ? 8 : 0) + jitter);
  const crit = Number(Math.max(0.01, sc.crit + (tags.includes('Chí Mạng') ? 0.02 : 0)).toFixed(3));
  const tierIdx = ['MORTAL', 'EARTH', 'HEAVEN', 'SAINT', 'IMMORTAL'].indexOf(rarity);

  return {
    id,
    name: vn,
    vietnameseName: vn,
    englishName: en,
    germanName: de,
    rarity,
    archetype,
    genderAffinity: gender,
    genderConfig: {
      preferredGender: gender,
      maleLabel: gender === 'MALE' ? 'Nam (+12%)' : 'Nam',
      femaleLabel: gender === 'FEMALE' ? 'Nữ (+12%)' : 'Nữ',
      harmonyNote: gender === 'ALL' ? 'Thích hợp mọi tu sĩ.' : gender === 'MALE' ? 'Tương hợp cao với dương khí.' : 'Tương hợp cao với âm linh.',
      reconciliationMethod: 'Điều Hòa Âm Dương'
    },
    potentialRank: rank,
    description: desc,
    lore: `${vn} là một trong Bách Thể Đồ Lục, gắn liền với truyền thừa ${tags[0] || 'Cổ Tu'}.`,
    tags,
    counterTags,
    compatibleArtTags: tags.slice(0, 3),
    conflictingArtTags: [],
    cultivationPathAffinity: {
      magicka: Number((1 + tierIdx * 0.09 + (isMag ? 0.08 : -0.02)).toFixed(2)),
      corporia: Number((1 + tierIdx * 0.09 + (isPhys ? 0.08 : -0.02)).toFixed(2)),
      dual: Number((1 + tierIdx * 0.08).toFixed(2)),
      soul: Number((1 + tierIdx * 0.08 + (archetype === 'SOUL' ? 0.1 : 0)).toFixed(2)),
      magickaEfficiency: sc.eff + (isMag ? 6 : 0),
      corporiaEfficiency: sc.eff + (isPhys ? 6 : 0),
      breakthroughBonus: sc.brk,
      tribulationResistance: sc.tri
    },
    modifiers: {
      vitalityBonusPercent: vit,
      qiRateBonus: qi,
      dharmaAtkBonusPercent: datk,
      physAtkBonusPercent: patk,
      defenseBonusPercent: def,
      critRateBonus: crit
    },
    awakeningStages: [
      makeStage(1, 'Sơ Khai', 0, 0, `+${vit}% Sinh Lực & +${qi} Tụ khí.`, -1, 0),
      makeStage(2, 'Thức Tỉnh', sc.s1, sc.s2, `Khai mở uy năng ${tags[0] || 'bản nguyên'}.`, 0, 0.2 + tierIdx * 0.05),
      ...(tierIdx >= 2 ? [makeStage(3, 'Đại Thành', Math.round(sc.s1 * 2.2), Math.round(sc.s2 * 2.1), `Kích phát toàn bộ tiềm năng ${vn}.`, 1, 0.4 + tierIdx * 0.07)] : [])
    ],
    transformationRules: [],
    passives: [{ id: `pas_${id}`, name: passiveName, desc: desc }],
    domainEffect: makeDomain(domainVn, domainEn, desc, 22 + tierIdx * 6, 12 + tierIdx * 7, 14 + tierIdx * 4, tierIdx >= 1 ? tierIdx * 2 : 0)
  };
}

EXTRA_PHYSIQUE_SPECS.forEach((spec, idx) => {
  PHYSIQUE_REGISTRY[spec[0]] = buildPhysiqueFromSpec(spec, idx);
});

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

const EVIL_ARCHETYPES = new Set(['BLOOD', 'POISON', 'SHADOW']);
const EVIL_PHYSIQUE_IDS = new Set([
  'phy_rank_82_nether_ice',
  'phy_saint_nine_nether',
  'phy_heaven_blood_asura',
  'phy_saint_blood_emperor',
  'phy_saint_shadow_reaper',
  'phy_heaven_venom_king',
  'phy_earth_venombane',
  'phy_earth_blood_lotus',
  'phy_earth_blood_iron',
  'phy_mortal_venom_gut',
  'phy_mortal_wild_wolf',
  'phy_mortal_night_owl',
  'phy_earth_shadow_cat',
  'phy_heaven_void_whisper'
]);

export function isEvilPhysique(def?: MasterPhysiqueDefinition): boolean {
  if (!def) return false;
  if (EVIL_ARCHETYPES.has(def.archetype || '') || EVIL_PHYSIQUE_IDS.has(def.id)) {
    return true;
  }
  const tagText = (def.tags || []).join(' ').toLowerCase();
  return (
    tagText.includes('huyết') ||
    tagText.includes('độc') ||
    tagText.includes('ám ảnh') ||
    tagText.includes('tà') ||
    tagText.includes('ma')
  );
}

/**
 * Evil physiques suffer x1.2 to x5.0 Heavenly Tribulation damage depending on karma.
 */
export function getEvilPhysiqueKarmaMultiplier(
  def: MasterPhysiqueDefinition | undefined,
  karma: number
): number {
  if (!isEvilPhysique(def)) return 1;
  // Negative or heavy karma magnifies tribulation wrath cleanly from 1.2x up to 5.0x
  const severity =
    karma < 0
      ? Math.min(1, 0.5 + Math.abs(karma) / 40)
      : Math.min(1, karma / 80);
  return Number((1.2 + severity * 3.8).toFixed(2));
}

export function getEvilPhysiqueQiModifiers(def?: MasterPhysiqueDefinition): {
  isEvil: boolean;
  qiCultivationMultiplier: number;
  qiCostMultiplier: number;
} {
  const evil = isEvilPhysique(def);
  return {
    isEvil: evil,
    qiCultivationMultiplier: evil ? 1.3 : 1,
    qiCostMultiplier: evil ? 1.4 : 1
  };
}

export const DOMAIN_REQUIRED_SOUL_REALM_INDEX = 3; // 4th Soul Realm: Void Spirit (Hư Thần)

// Smoothly decreases Domain cooldown from 30 mins (1800s) at Realm 4 down to ~3 mins (180s) at late realms
const DOMAIN_COOLDOWN_BY_SOUL_REALM: Record<number, number> = {
  3: 1800,
  4: 1080,
  5: 600,
  6: 360,
  7: 180
};

export function getDomainRequirements(
  def: MasterPhysiqueDefinition | undefined,
  soulMajorIndex: number,
  magickaMajorIndex: number = 0
) {
  const safeSoul = Math.max(0, soulMajorIndex);
  const safeMagicka = Math.max(0, magickaMajorIndex);
  const baseCost = def?.domainEffect?.qiCost || 30;
  const { qiCostMultiplier } = getEvilPhysiqueQiModifiers(def);
  const soulFactor = 1 + safeSoul * 0.85;
  const activationQiCost = Math.round(baseCost * (1.6 + soulFactor) * qiCostMultiplier);
  const upkeepQiPerSec = Math.round(
    (12 + safeSoul * 10 + (def?.domainEffect?.bonusAtkPercent || 15) * 0.35) * qiCostMultiplier
  );
  const cooldownSeconds =
    safeSoul <= 3
      ? 1800
      : DOMAIN_COOLDOWN_BY_SOUL_REALM[Math.min(7, safeSoul)] ?? 180;
  const powerMultiplier = Number(
    (1 + Math.max(0, safeSoul - 2) * 0.25 + safeMagicka * 0.15).toFixed(2)
  );
  const scaledBonusAtkPercent = Math.round(
    (def?.domainEffect?.bonusAtkPercent || 15) * powerMultiplier
  );
  const scaledBonusDefPercent = Math.round(
    (def?.domainEffect?.bonusDefPercent || 15) * powerMultiplier
  );
  return {
    requiredSoulRealmIndex: DOMAIN_REQUIRED_SOUL_REALM_INDEX,
    activationQiCost,
    upkeepQiPerSec,
    cooldownSeconds,
    powerMultiplier,
    qiCostMultiplier,
    scaledBonusAtkPercent,
    scaledBonusDefPercent
  };
}

