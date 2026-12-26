import { CharacterDestiny, DestinySoulAffinity, DestinyTrait } from './types';
import { getAllPhysiques } from '../physique/registry';
import { MasterPhysiqueDefinition } from '../physique/types';

export type DestinyTier = 'MORTAL' | 'EARTH' | 'HEAVEN' | 'SAINT' | 'IMMORTAL';

const TIER_ORDER: Record<string, number> = {
  MORTAL: 0,
  COMMON: 0,
  EARTH: 1,
  PROFOUND: 2,
  HEAVEN: 2,
  SAINT: 3,
  IMMORTAL: 4
};

const TIER_WEIGHTS: { tier: DestinyTier; weight: number }[] = [
  { tier: 'MORTAL', weight: 22 },
  { tier: 'EARTH', weight: 30 },
  { tier: 'HEAVEN', weight: 25 },
  { tier: 'SAINT', weight: 15 },
  { tier: 'IMMORTAL', weight: 8 }
];

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

function rollWeightedTier(biasUp = 0): DestinyTier {
  const adjusted = TIER_WEIGHTS.map((entry, idx) => ({
    tier: entry.tier,
    weight: entry.weight + (idx >= 2 ? biasUp * (idx - 1) : 0)
  }));
  const total = adjusted.reduce((sum, e) => sum + e.weight, 0);
  let r = Math.random() * total;
  for (const e of adjusted) {
    if (r < e.weight) return e.tier;
    r -= e.weight;
  }
  return 'EARTH';
}

// ============================================================
// PROCEDURAL VARIANT TWISTS (attached dynamically to traits)
// ============================================================
interface VariantTwist {
  prefix: string;
  note: string;
  bonusMult: number;
  purityDelta: number;
}

const VARIANT_TWISTS: VariantTwist[] = [
  { prefix: 'Biến Dị', note: 'Ẩn chứa dị biến linh khí hiếm thấy.', bonusMult: 1.15, purityDelta: 6 },
  { prefix: 'Thượng Cổ', note: 'Vương dấu ấn truyền thừa từ thời thượng cổ.', bonusMult: 1.18, purityDelta: 8 },
  { prefix: 'Ẩn Thế', note: 'Nội liễm không lộ ra ngoài, càng tu càng thâm sâu.', bonusMult: 1.08, purityDelta: 4 },
  { prefix: 'Thuần Tịnh', note: 'Lọc sạch tạp chất ngay từ lúc khai sinh.', bonusMult: 1.12, purityDelta: 10 },
  { prefix: 'Nghịch Thiên', note: 'Trái ngược lẽ thường, dễ sinh cơ duyên bất ngờ.', bonusMult: 1.2, purityDelta: 5 },
  { prefix: 'Tương Sinh', note: 'Hòa hợp ngũ hành giúp lưu chuyển mượt mà.', bonusMult: 1.1, purityDelta: 7 },
  { prefix: 'Phong Ấn', note: 'Đang ngủ yên, sẽ thức tỉnh mạnh khi đột phá.', bonusMult: 1.04, purityDelta: -4 },
  { prefix: 'Thiên Thành', note: 'Tự nhiên viên mãn, giảm tâm ma khi độ kiếp.', bonusMult: 1.14, purityDelta: 6 }
];

function maybeApplyTwist(baseName: string, baseDesc: string): {
  name: string;
  desc: string;
  bonusMult: number;
  purityDelta: number;
} {
  if (Math.random() > 0.42) {
    return { name: baseName, desc: baseDesc, bonusMult: 1, purityDelta: 0 };
  }
  const twist = pick(VARIANT_TWISTS);
  return {
    name: `${twist.prefix} · ${baseName}`,
    desc: `${baseDesc} (${twist.note})`,
    bonusMult: twist.bonusMult,
    purityDelta: twist.purityDelta
  };
}

// ============================================================
// FATE PATTERNS (30 total — 6 per tier)
// ============================================================
interface FateTemplate {
  name: string;
  englishName: string;
  vietnameseName: string;
  archetypeName: string;
  corePhilosophy: string;
  rarity: DestinyTier;
  description: string;
}

const FATE_PATTERNS: FateTemplate[] = [
  // MORTAL (6)
  { name: 'Wandering Mortal', englishName: 'Wandering Mortal', vietnameseName: 'Phàm Nhân Vấn Đạo', archetypeName: 'Hành Giả Phàm Trần', corePhilosophy: 'Tích lũy từng bước nhỏ, lấy kiên trì bù thiên tư.', rarity: 'MORTAL', description: 'Mệnh cách bình ổn, tự tay nghịch thiên cải mệnh.' },
  { name: 'Steady Herb Seeker', englishName: 'Herb Seeker', vietnameseName: 'Thảo Dược Dẫn Mệnh', archetypeName: 'Đan Đạo Hậu Duệ', corePhilosophy: 'Lấy dược dưỡng thân, mượn đan phá cảnh.', rarity: 'MORTAL', description: 'Ít gặp đại kiếp, dễ tìm thấy linh thảo nơi hoang dã.' },
  { name: 'Mountain Hermit', englishName: 'Mountain Hermit', vietnameseName: 'Sơn Cốc Ẩn Sĩ', archetypeName: 'Tán Tu An Nhiên', corePhilosophy: 'Lánh xa tranh đấu, mượn sơn thủy dưỡng tâm.', rarity: 'MORTAL', description: 'Tâm cảnh vững vàng, ít bị ngoại vật quấy nhiễu.' },
  { name: 'Village Blacksmith', englishName: 'Forge Apprentice', vietnameseName: 'Bách Luyện Phàm Tượng', archetypeName: 'Khí Đạo Sơ Khai', corePhilosophy: 'Rèn sắt cũng như rèn tâm, bền bỉ thành thép.', rarity: 'MORTAL', description: 'Có duyên với luyện khí và pháp bảo thô sơ.' },
  { name: 'Drifting Scholar', englishName: 'Drifting Scholar', vietnameseName: 'Thanh Y Du Học', archetypeName: 'Văn Đạo Tu Sĩ', corePhilosophy: 'Vạn quyển cổ thư đều ẩn chứa thiên cơ.', rarity: 'MORTAL', description: 'Dễ tìm thấy tàn quyển và bia đá cổ.' },
  { name: 'River Ferryman', englishName: 'River Ferryman', vietnameseName: 'Độ Giang Hành Khách', archetypeName: 'Tùy Duyên Tu Hành', corePhilosophy: 'Thuận dòng nước chảy, đến bến tự ngộ.', rarity: 'MORTAL', description: 'Gặp nhiều kỳ nhân dị sĩ trên đường du lịch.' },
  // EARTH (6)
  { name: 'Hidden Immortal', englishName: 'Hidden Immortal', vietnameseName: 'Ẩn Thế Chân Tiên', archetypeName: 'Đạo Gia Tiên Thể', corePhilosophy: 'Tích cốc tụ khí, bất hiển sơn bất lộ thủy.', rarity: 'EARTH', description: 'Tránh được nhiều thị phi giang hồ, bế quan ổn định.' },
  { name: 'Lone Blade Pilgrim', englishName: 'Lone Blade Pilgrim', vietnameseName: 'Cô Kiếm Du Hiệp', archetypeName: 'Kiếm Khách Tự Do', corePhilosophy: 'Nhất kiếm độc hành giữa hồng trần vạn trượng.', rarity: 'EARTH', description: 'Cơ duyên kiếm đạo dồi dào, thường gặp cao nhân chỉ điểm.' },
  { name: 'Jade Sect Scion', englishName: 'Jade Sect Scion', vietnameseName: 'Danh Môn Chân Truyền', archetypeName: 'Chính Phái Đệ Tử', corePhilosophy: 'Giữ gìn chính đạo, nương nhờ tông môn tiến bước.', rarity: 'EARTH', description: 'Dễ kết giao đồng đạo và nhận tài nguyên tu luyện.' },
  { name: 'Wild Beast Tamer', englishName: 'Wild Beast Tamer', vietnameseName: 'Ngự Thú Hành Giả', archetypeName: 'Linh Thú Đồng Minh', corePhilosophy: 'Kết khế cùng yêu linh, đồng sinh cộng tử.', rarity: 'EARTH', description: 'Hữu duyên thu phục linh thú trung thành.' },
  { name: 'Night Market Broker', englishName: 'Night Market Broker', vietnameseName: 'Hắc Thị Cơ Duyên', archetypeName: 'Thương Đạo Quỷ Tài', corePhilosophy: 'Linh thạch thông thần, vạn bảo quy tâm.', rarity: 'EARTH', description: 'Thường nhặt được bảo vật bị bỏ quên trong phường thị.' },
  { name: 'Ancient Scroll Keeper', englishName: 'Ancient Scroll Keeper', vietnameseName: 'Tàng Kinh Thủ Giả', archetypeName: 'Trận Đạo Học Sĩ', corePhilosophy: 'Nắm giữ trận pháp là nắm giữ thiên địa.', rarity: 'EARTH', description: 'Thông minh nhanh nhạy khi giải mã cổ trận.' },
  // HEAVEN (6)
  { name: 'Azure Sky Chosen', englishName: 'Azure Sky Chosen', vietnameseName: 'Thanh Thiên Chi Tử', archetypeName: 'Chính Đạo Kiêu Tử', corePhilosophy: 'Thuận thế nhi vi, lấy công đức trấn áp thiên ma.', rarity: 'HEAVEN', description: 'Khí vận thịnh vượng, dễ kết thiện duyên cùng đại phái.' },
  { name: 'Frost Lotus Sage', englishName: 'Frost Lotus Sage', vietnameseName: 'Băng Liên Thánh Nhân', archetypeName: 'Thanh Tịnh Pháp Tôn', corePhilosophy: 'Tâm tĩnh như tuyết, vạn pháp tự sinh.', rarity: 'HEAVEN', description: 'Ngộ tính vượt trội khi tham ngộ cổ kinh và trận đồ.' },
  { name: 'Crimson Flame Herald', englishName: 'Crimson Flame Herald', vietnameseName: 'Xích Viêm Sứ Giả', archetypeName: 'Hỏa Đạo Kiêu Hùng', corePhilosophy: 'Lấy liệt hỏa thiêu rụi mọi chướng ngại tu hành.', rarity: 'HEAVEN', description: 'Mạnh mẽ trong bí cảnh hỏa hệ và luyện đan cao giai.' },
  { name: 'Starlight Diviner', englishName: 'Starlight Diviner', vietnameseName: 'Tinh Hà Bói Sư', archetypeName: 'Thiên Cơ Môn Nhân', corePhilosophy: 'Mượn ánh sao đoán định họa phúc nhân gian.', rarity: 'HEAVEN', description: 'Nhạy bén né tránh hung hiểm, đón trước cơ duyên.' },
  { name: 'Storm Chaser', englishName: 'Storm Chaser', vietnameseName: 'Trục Phong Lôi Khách', archetypeName: 'Phong Lôi Đạo Giả', corePhilosophy: 'Tốc độ cực hạn khiến địch không kịp trở tay.', rarity: 'HEAVEN', description: 'Tự do ngang dọc, dễ gặp truyền thừa lôi phong.' },
  { name: 'Moonlit Alchemist', englishName: 'Moonlit Alchemist', vietnameseName: 'Nguyệt Hạ Đan Tôn', archetypeName: 'Đan Đạo Đại Sư', corePhilosophy: 'Một lò linh đan cải mệnh nghịch thiên.', rarity: 'HEAVEN', description: 'Tỷ lệ thành đan và phẩm chất dược lực vượt trội.' },
  // SAINT (6)
  { name: 'Tribulation Walker', englishName: 'Tribulation Walker', vietnameseName: 'Đạp Lôi Hành Giả', archetypeName: 'Thiên Kiếp Chinh Phục', corePhilosophy: 'Càng chịu lôi kiếp càng tôi luyện bất hủ kim thân.', rarity: 'SAINT', description: 'Thiên đạo chú ý cao nhưng phần thưởng sau kiếp gấp bội.' },
  { name: 'Myriad Sword Sovereign', englishName: 'Myriad Sword Sovereign', vietnameseName: 'Vạn Kiếm Chí Tôn', archetypeName: 'Kiếm Đạo Đỉnh Phong', corePhilosophy: 'Một niệm sinh kiếm ý, một kiếm đoạn nhân quả.', rarity: 'SAINT', description: 'Chuyên hút cơ duyên từ kiếm trũng và di tích cổ phái.' },
  { name: 'Reincarnated Sage', englishName: 'Reincarnated Sage', vietnameseName: 'Chuyển Thế Đại Năng', archetypeName: 'Túc Tuệ Giác Tỉnh', corePhilosophy: 'Ký ức kiếp trước dẫn lối vượt mọi bình cảnh.', rarity: 'SAINT', description: 'Ngộ tính cực cao, dễ nhận diện bảo vật thất truyền.' },
  { name: 'Dragon Blood Monarch', englishName: 'Dragon Blood Monarch', vietnameseName: 'Long Uy Bá Chủ', archetypeName: 'Huyết Mạch Đế Vương', corePhilosophy: 'Thần uy trời sinh khiến vạn thú quy phục.', rarity: 'SAINT', description: 'Dễ tìm thấy bí cảnh long tộc và di bảo thượng cổ.' },
  { name: 'Void Seeker Saint', englishName: 'Void Seeker Saint', vietnameseName: 'Thái Hư Hành Thánh', archetypeName: 'Không Gian Đạo Chủ', corePhilosophy: 'Một bước vạn dặm, vượt thoát vòng vây thiên hạ.', rarity: 'SAINT', description: 'Thoát hiểm tuyệt vời, hay phát hiện kẽ hở bí cảnh.' },
  { name: 'Karma Arbiter', englishName: 'Karma Arbiter', vietnameseName: 'Nhân Quả Phán Quan', archetypeName: 'Đạo Tâm Vô Ngã', corePhilosophy: 'Đoạn dứt ác duyên, bồi đắp phúc báo vô biên.', rarity: 'SAINT', description: 'Hòa giải tâm ma dễ dàng, khí vận ngày càng dày.' },
  // IMMORTAL (6)
  { name: 'Solar Sovereign', englishName: 'Solar Sovereign', vietnameseName: 'Liệt Nhật Chí Tôn', archetypeName: 'Thái Dương Thánh Chủ', corePhilosophy: 'Khí huyết như nhật nguyệt, trấn áp bát hoang.', rarity: 'IMMORTAL', description: 'Ánh dương chiếu rọi, cơ duyên chiến đấu liên tiếp tìm đến.' },
  { name: 'Chaos Architect', englishName: 'Chaos Architect', vietnameseName: 'Hỗn Độn Đạo Chủ', archetypeName: 'Vạn Pháp Khởi Nguyên', corePhilosophy: 'Phá vỡ quy tắc cũ, tự lập thiên đạo trong lòng bàn tay.', rarity: 'IMMORTAL', description: 'Mệnh cách nghịch thiên hiếm thấy trong muôn vạn năm.' },
  { name: 'Eternal Sword Immortal', englishName: 'Eternal Sword Immortal', vietnameseName: 'Bất Hủ Kiếm Tiên', archetypeName: 'Tiên Giới Kiếm Tổ', corePhilosophy: 'Một kiếm khai thiên, vạn cổ bất diệt.', rarity: 'IMMORTAL', description: 'Tâm kiếm thông thần, uy thế áp đảo cùng cảnh.' },
  { name: 'Spacetime Chronicler', englishName: 'Spacetime Chronicler', vietnameseName: 'Thời Không Đạo Tổ', archetypeName: 'Tuế Nguyệt Chí Cao', corePhilosophy: 'Nhìn thấu cổ kim, xoay chuyển dòng chảy mệnh vận.', rarity: 'IMMORTAL', description: 'Dễ gặp kỳ ngộ vượt thời gian và truyền thừa tiên giới.' },
  { name: 'Celestial Lotus King', englishName: 'Celestial Lotus King', vietnameseName: 'Thanh Liên Tiên Vương', archetypeName: 'Thánh Vương Bất Tử', corePhilosophy: 'Từ bùn nhơ nở hoa tiên, thanh tịnh trấn áp vạn tà.', rarity: 'IMMORTAL', description: 'Khí vận và trường thọ đạt đến cảnh giới cực phẩm.' },
  { name: 'Primordial Star Ruler', englishName: 'Primordial Star Ruler', vietnameseName: 'Chư Thiên Tinh Chủ', archetypeName: 'Tinh Hải Đế Quân', corePhilosophy: 'Vạn ngôi sao đều xoay quanh một niệm của ta.', rarity: 'IMMORTAL', description: 'Tụ linh tốc độ không tưởng dưới bầu trời sao.' }
];

// ============================================================
// SPIRITUAL ROOTS (25 total — 5 per tier)
// ============================================================
const SPIRITUAL_ROOTS: Omit<DestinyTrait, 'purity' | 'absorptionRateBonus'>[] = [
  // MORTAL (5)
  { name: 'Five-Element Root', vietnameseName: 'Ngũ Hành Tạp Linh Căn', rarity: 'MORTAL', description: 'Tương thích năm hệ nhưng độ tinh khiết phân tán.', bonusText: '+0.8 Tốc độ tụ khí' },
  { name: 'Quad Element Root', vietnameseName: 'Tứ Hành Hỗn Căn', rarity: 'MORTAL', description: 'Thu nạp đa hệ ổn định, dễ đổi tâm pháp nhập môn.', bonusText: '+1.0 Tốc độ tụ khí' },
  { name: 'Earth-Metal Root', vietnameseName: 'Thổ Kim Tạp Căn', rarity: 'MORTAL', description: 'Thiên về phòng ngự và rèn luyện thể lực.', bonusText: '+1.1 Tốc độ tụ khí' },
  { name: 'Wood-Fire Root', vietnameseName: 'Mộc Hỏa Phàm Căn', rarity: 'MORTAL', description: 'Nhẹ nhàng ấm áp, thích hợp luyện đan cơ bản.', bonusText: '+1.2 Tốc độ tụ khí' },
  { name: 'Mist Water Root', vietnameseName: 'Bạc Thủy Tạp Căn', rarity: 'MORTAL', description: 'Dẫn khí ôn hòa, ít xảy ra xung đột kinh mạch.', bonusText: '+1.0 Tốc độ tụ khí' },
  // EARTH (5)
  { name: 'Twin Wood-Water Root', vietnameseName: 'Thủy Mộc Song Linh Căn', rarity: 'EARTH', description: 'Tương sinh ôn hòa, thích hợp tu luyện trường kỳ.', bonusText: '+1.8 Tốc độ tụ khí' },
  { name: 'Pure Metal Root', vietnameseName: 'Canh Kim Linh Căn', rarity: 'EARTH', description: 'Sắc bén cương mãnh, hợp kiếm thuật và pháp khí.', bonusText: '+2.0 Tốc độ tụ khí' },
  { name: 'Gale Wind Root', vietnameseName: 'Thanh Phong Linh Căn', rarity: 'EARTH', description: 'Linh khí nhẹ bén như gió, thân pháp nhanh vượt trội.', bonusText: '+2.1 Tốc độ tụ khí' },
  { name: 'Heavy Earth Root', vietnameseName: 'Hậu Thổ Linh Căn', rarity: 'EARTH', description: 'Chân nguyên dày đặc, vững như núi thái sơn.', bonusText: '+1.9 Tốc độ tụ khí' },
  { name: 'Deep Tide Root', vietnameseName: 'Thương Hải Thủy Căn', rarity: 'EARTH', description: 'Trữ lượng linh lực dồi dào, kéo dài trận chiến.', bonusText: '+2.0 Tốc độ tụ khí' },
  // HEAVEN (5)
  { name: 'Crimson Fire Root', vietnameseName: 'Ly Hỏa Thuần Dương Căn', rarity: 'HEAVEN', description: 'Lửa thuần dương thiêu đốt tà ma, uy lực tăng vọt.', bonusText: '+3.0 Tốc độ tụ khí' },
  { name: 'Mutant Ice Root', vietnameseName: 'Biến Dị Huyền Băng Căn', rarity: 'HEAVEN', description: 'Biến dị linh căn cực hiếm, hợp Pháp Tu và Hồn Tu.', bonusText: '+3.2 Tốc độ tụ khí' },
  { name: 'Sword Metal Root', vietnameseName: 'Thiên Kiếm Kim Căn', rarity: 'HEAVEN', description: 'Linh khí tự ngưng hình kiếm, sát phạt kinh người.', bonusText: '+3.1 Tốc độ tụ khí' },
  { name: 'Verdant Lotus Root', vietnameseName: 'Thanh Liên Mộc Căn', rarity: 'HEAVEN', description: 'Sinh cơ vô tận, hồi phục khí huyết cực nhanh.', bonusText: '+3.0 Tốc độ tụ khí' },
  { name: 'Twin Storm Root', vietnameseName: 'Phong Lôi Biến Dị Căn', rarity: 'HEAVEN', description: 'Hai hệ cuồng bạo tương hỗ, tốc độ đột phá nhanh.', bonusText: '+3.3 Tốc độ tụ khí' },
  // SAINT (5)
  { name: 'Heavenly Thunder Root', vietnameseName: 'Tử Tiêu Thiên Lôi Căn', rarity: 'SAINT', description: 'Trực tiếp dẫn thiên lôi vào đan điền, tốc độ cực nhanh.', bonusText: '+4.0 Tốc độ tụ khí' },
  { name: 'Starlight Astral Root', vietnameseName: 'Tinh Thần Thiên Linh Căn', rarity: 'SAINT', description: 'Hấp thu ánh sao xuyên mây, linh lực tinh thuần vô song.', bonusText: '+4.1 Tốc độ tụ khí' },
  { name: 'Yin Yang Dual Root', vietnameseName: 'Âm Dương Thánh Linh Căn', rarity: 'SAINT', description: 'Cân bằng hai cực thiên địa, ít gặp tâm ma.', bonusText: '+4.2 Tốc độ tụ khí' },
  { name: 'Void Shadow Root', vietnameseName: 'Hư Không U Linh Căn', rarity: 'SAINT', description: 'Giao thoa không gian, khó bị thần thức khóa chặt.', bonusText: '+4.0 Tốc độ tụ khí' },
  { name: 'Solar Flame Root', vietnameseName: 'Thái Dương Thánh Hỏa Căn', rarity: 'SAINT', description: 'Chân hỏa mặt trời thiêu rụi mọi chướng ngại.', bonusText: '+4.3 Tốc độ tụ khí' },
  // IMMORTAL (5)
  { name: 'Primordial Chaos Root', vietnameseName: 'Hỗn Độn Tiên Linh Căn', rarity: 'IMMORTAL', description: 'Dung nạp vạn hệ linh khí không suy hao.', bonusText: '+5.0 Tốc độ tụ khí' },
  { name: 'Hongmeng Origin Root', vietnameseName: 'Hồng Mông Đạo Linh Căn', rarity: 'IMMORTAL', description: 'Sinh ra từ sơ khai vũ trụ, tụ khí gấp bội.', bonusText: '+5.2 Tốc độ tụ khí' },
  { name: 'Spacetime Immortal Root', vietnameseName: 'Thời Không Tiên Căn', rarity: 'IMMORTAL', description: 'Rút ngắn thời gian bế quan, cảm ngộ vượt thời đại.', bonusText: '+5.1 Tốc độ tụ khí' },
  { name: 'Nirvana Fire-Ice Root', vietnameseName: 'Băng Hỏa Niết Bàn Căn', rarity: 'IMMORTAL', description: 'Hai cực đối lập dung hợp thành tiên lực hủy diệt.', bonusText: '+5.0 Tốc độ tụ khí' },
  { name: 'Myriad Dao Root', vietnameseName: 'Vạn Đạo Quy Nhất Căn', rarity: 'IMMORTAL', description: 'Tương thích tuyệt đối với mọi công pháp trong thiên hạ.', bonusText: '+5.4 Tốc độ tụ khí' }
];

// ============================================================
// BLOODLINES (25 total — 5 per tier)
// ============================================================
const BLOODLINES: Omit<DestinyTrait, 'purityPercentage' | 'bloodlinePressure'>[] = [
  // MORTAL (5)
  { name: 'Pure Human', vietnameseName: 'Nhân Tộc Thuần Huyết', rarity: 'MORTAL', description: 'Ý chí bền bỉ, không bị huyết mạch áp chế.', bonusText: '+5% Sinh Lực' },
  { name: 'Hunter Lineage', vietnameseName: 'Sơn Liệp Cổ Huyết', rarity: 'MORTAL', description: 'Giác quan nhạy bén, chịu đói khát tốt.', bonusText: '+6% Tốc Độ' },
  { name: 'Riverfolk Blood', vietnameseName: 'Thủy Cư Huyết Mạch', rarity: 'MORTAL', description: 'Hô hấp bền lâu, hợp thủy thổ vùng sông nước.', bonusText: '+7% Phòng Ngự' },
  { name: 'Herb Clan Blood', vietnameseName: 'Dược Nông Tàn Huyết', rarity: 'MORTAL', description: 'Quen với dược thảo, kháng độc nhẹ.', bonusText: '+6% Hồi Phục' },
  { name: 'Old Soldier Blood', vietnameseName: 'Thiết Huyết Quân Nhân', rarity: 'MORTAL', description: 'Gan dạ bất khuất, khó dao động khi cận chiến.', bonusText: '+8% Thể Công' },
  // EARTH (5)
  { name: 'Mountain Spirit Lineage', vietnameseName: 'Sơn Linh Hậu Duệ', rarity: 'EARTH', description: 'Thân thể cường tráng, chịu đựng địa áp tốt.', bonusText: '+12% Phòng Ngự' },
  { name: 'Azure Fox Lineage', vietnameseName: 'Thanh Hồ Linh Huyết', rarity: 'EARTH', description: 'Thân pháp linh hoạt, tinh thông cảm tri.', bonusText: '+10% Kháng Huyễn' },
  { name: 'Black Wolf Blood', vietnameseName: 'Huyền Lang Huyết Mạch', rarity: 'EARTH', description: 'Bản năng săn mồi sắc bén trong đêm tối.', bonusText: '+14% Chí Mạng' },
  { name: 'Jade Tortoise Blood', vietnameseName: 'Bích Quy Linh Huyết', rarity: 'EARTH', description: 'Sức sống dai dẳng và da thịt bền chắc.', bonusText: '+14% Sinh Lực' },
  { name: 'Storm Hawk Blood', vietnameseName: 'Lôi Ưng Tàn Huyết', rarity: 'EARTH', description: 'Tốc độ bộc phát và tầm nhìn xa.', bonusText: '+12% Thể Công' },
  // HEAVEN (5)
  { name: 'Frost Qilin Blood', vietnameseName: 'Băng Kỳ Lân Huyết', rarity: 'HEAVEN', description: 'Hàn khí thanh khiết chảy trong huyết quản.', bonusText: '+18% Pháp Công' },
  { name: 'White Tiger Blood', vietnameseName: 'Bạch Hổ Thần Huyết', rarity: 'HEAVEN', description: 'Sát phạt kim khí bùng nổ trong từng đòn đánh.', bonusText: '+20% Thể Công' },
  { name: 'Golden Python Blood', vietnameseName: 'Kim Giao Hoàng Huyết', rarity: 'HEAVEN', description: 'Cường độ cơ thể và kháng độc vượt xa cùng giai.', bonusText: '+19% Sinh Lực' },
  { name: 'Moon Spirit Blood', vietnameseName: 'Thái Âm Nguyệt Huyết', rarity: 'HEAVEN', description: 'Thức hải rộng sáng, tăng tốc hồi phục linh lực.', bonusText: '+18% Tụ Khí' },
  { name: 'Flame Ape Blood', vietnameseName: 'Xích Viên Hỏa Huyết', rarity: 'HEAVEN', description: 'Sức mạnh bùng nổ kèm hỏa kình cuồng bạo.', bonusText: '+20% Sát Thương' },
  // SAINT (5)
  { name: 'Crimson Phoenix Blood', vietnameseName: 'Chu Tước Thần Huyết', rarity: 'SAINT', description: 'Ẩn chứa hỏa diễm niết bàn tái tạo sinh cơ.', bonusText: '+24% Sinh Lực' },
  { name: 'Azure Dragon Blood', vietnameseName: 'Thanh Long Vương Huyết', rarity: 'SAINT', description: 'Sinh cơ vô tận và uy áp long tộc đỉnh cao.', bonusText: '+26% Pháp Công' },
  { name: 'Asura Royal Blood', vietnameseName: 'Tu La Hoàng Huyết', rarity: 'SAINT', description: 'Sát ý càng cao chiến lực càng khủng bố.', bonusText: '+27% Chí Mạng' },
  { name: 'Nether Kunpeng Blood', vietnameseName: 'Côn Bằng Tiên Huyết', rarity: 'SAINT', description: 'Cân bằng sức mạnh bầu trời và vực sâu.', bonusText: '+25% Toàn Diện' },
  { name: 'Celestial Crane Blood', vietnameseName: 'Tiên Hạc Thánh Huyết', rarity: 'SAINT', description: 'Thanh thoát bất phàm, trường thọ và tĩnh tâm.', bonusText: '+22% Ngộ Tính' },
  // IMMORTAL (5)
  { name: 'Ancient Titan Gold Blood', vietnameseName: 'Thượng Cổ Thần Tộc Hoàng Kim Huyết', rarity: 'IMMORTAL', description: 'Dòng máu Cổ Thần viễn cổ, thân xác sánh ngang tinh tú.', bonusText: '+35% Thể Công' },
  { name: 'Chaos Ancestor Blood', vietnameseName: 'Hỗn Độn Tổ Thần Huyết', rarity: 'IMMORTAL', description: 'Huyết mạch vượt trên ngũ hành, vạn pháp bất xâm.', bonusText: '+36% Toàn Diện' },
  { name: 'Ancestral Dragon Blood', vietnameseName: 'Thái Cổ Tổ Long Huyết', rarity: 'IMMORTAL', description: 'Áp chế toàn bộ sinh linh cùng cảnh giới.', bonusText: '+34% Sinh Lực' },
  { name: 'True Phoenix Blood', vietnameseName: 'Chân Phượng Bất Tử Huyết', rarity: 'IMMORTAL', description: 'Một giọt máu có thể tái sinh giữa biển lửa.', bonusText: '+35% Hồi Phục' },
  { name: 'Immortal Sovereign Blood', vietnameseName: 'Tiên Vương Đế Huyết', rarity: 'IMMORTAL', description: 'Khí vận đế vương hộ thân, thiên kiếp khó xâm.', bonusText: '+38% Uy Thế' }
];

// ============================================================
// DAO BONES (25 total — 5 per tier)
// ============================================================
const DAO_BONES: Omit<DestinyTrait, 'comprehensionBonusPercent'>[] = [
  // MORTAL (5)
  { name: 'Clear Bone', vietnameseName: 'Thanh Minh Đạo Cốt', rarity: 'MORTAL', description: 'Tư chất cân bằng, dễ tiếp thu tâm pháp cơ bản.', innateTechniqueName: 'Dẫn Khí Nhập Môn' },
  { name: 'Oak Spine Bone', vietnameseName: 'Thiết Mộc Cốt', rarity: 'MORTAL', description: 'Sống lưng dẻo dai, ngồi thiền lâu không mỏi.', innateTechniqueName: 'Tĩnh Tọa Tụ Khí' },
  { name: 'Plain Iron Bone', vietnameseName: 'Phàm Thiết Cốt', rarity: 'MORTAL', description: 'Cứng cáp ổn định, chịu đựng đòn nhẹ.', innateTechniqueName: 'Cương Bì Thuật' },
  { name: 'Swift Step Bone', vietnameseName: 'Khinh Bộ Cốt', rarity: 'MORTAL', description: 'Đôi chân linh hoạt, thích hợp chạy trốn và thám hiểm.', innateTechniqueName: 'Thanh Phong Bộ' },
  { name: 'Scholar Hand Bone', vietnameseName: 'Linh Thủ Cốt', rarity: 'MORTAL', description: 'Đầu ngón tay khéo léo, dễ vẽ phù cơ bản.', innateTechniqueName: 'Họa Phù Sơ Quyết' },
  // EARTH (5)
  { name: 'Tempered Stone Bone', vietnameseName: 'Bàn Thạch Cốt', rarity: 'EARTH', description: 'Kinh mạch vững chắc, khó bị tẩu hỏa nhập ma.', innateTechniqueName: 'Thạch Giáp Hộ Mạch' },
  { name: 'Silver Vein Bone', vietnameseName: 'Ngân Mạch Linh Cốt', rarity: 'EARTH', description: 'Linh khí chảy nhanh hơn trong xương tủy.', innateTechniqueName: 'Ngân Quang Dẫn Mạch' },
  { name: 'Gale Rib Bone', vietnameseName: 'Phong Lặc Linh Cốt', rarity: 'EARTH', description: 'Thân pháp thoát tục như làn gió núi.', innateTechniqueName: 'Tật Phong Độn' },
  { name: 'Frost Marrow Bone', vietnameseName: 'Hàn Tủy Cốt', rarity: 'EARTH', description: 'Tủy xương lạnh lẽo giúp tinh thần tỉnh táo.', innateTechniqueName: 'Hàn Tủy Trấn Tâm' },
  { name: 'Copper Fist Bone', vietnameseName: 'Xích Đồng Quyền Cốt', rarity: 'EARTH', description: 'Song quyền rắn chắc như đúc đồng.', innateTechniqueName: 'Toái Thạch Quyền' },
  // HEAVEN (5)
  { name: 'Forged Sword Bone', vietnameseName: 'Bách Luyện Kiếm Cốt', rarity: 'HEAVEN', description: 'Mỗi đốt xương khắc họa kiếm văn tự nhiên.', innateTechniqueName: 'Kiếm Khí Xuất Thể' },
  { name: 'Jade Lotus Bone', vietnameseName: 'Ngọc Liên Tiên Cốt', rarity: 'HEAVEN', description: 'Khí tức thanh cao, tốc độ lĩnh ngộ vượt bậc.', innateTechniqueName: 'Thanh Liên Tụ Linh' },
  { name: 'Flame Heart Bone', vietnameseName: 'Viêm Tâm Linh Cốt', rarity: 'HEAVEN', description: 'Nhiệt hỏa âm ỉ tôi luyện đan điền không ngừng.', innateTechniqueName: 'Liệt Diễm Tẩy Tủy' },
  { name: 'Star Rune Bone', vietnameseName: 'Tinh Văn Cốt', rarity: 'HEAVEN', description: 'Phù văn tinh tú tự hiện khi thi triển pháp thuật.', innateTechniqueName: 'Tinh Quang Phù Ấn' },
  { name: 'Tide Marrow Bone', vietnameseName: 'Hải Triều Bảo Cốt', rarity: 'HEAVEN', description: 'Chân nguyên dâng trào liên tục như sóng biển.', innateTechniqueName: 'Thủy Triều Phá Lãng' },
  // SAINT (5)
  { name: 'Thunder Drum Bone', vietnameseName: 'Thiên Lôi Cổ Cốt', rarity: 'SAINT', description: 'Xương cốt cộng hưởng lôi đình khi xuất chiêu.', innateTechniqueName: 'Lôi Minh Phá Chướng' },
  { name: 'Dragon Spine Bone', vietnameseName: 'Thần Long Tích Cốt', rarity: 'SAINT', description: 'Cột sống ẩn chứa long uy chấn động đối thủ.', innateTechniqueName: 'Long Hống Chấn Hồn' },
  { name: 'Void Crystal Bone', vietnameseName: 'Hư Tinh Thánh Cốt', rarity: 'SAINT', description: 'Thấu suốt không gian xung quanh thân thể.', innateTechniqueName: 'Hư Không Thuấn Bộ' },
  { name: 'Golden Vajra Bone', vietnameseName: 'Kim Cương Thánh Cốt', rarity: 'SAINT', description: 'Khó bị hủy hoại dù trước công kích đỉnh cấp.', innateTechniqueName: 'Bất Hoại Kim Quang' },
  { name: 'Karma Mirror Bone', vietnameseName: 'Minh Kính Đạo Cốt', rarity: 'SAINT', description: 'Phản chiếu sơ hở của địch thủ khi giao phong.', innateTechniqueName: 'Đạo Kính Chiếu Hồn' },
  // IMMORTAL (5)
  { name: 'Supreme Dao Bone', vietnameseName: 'Chí Tôn Tiên Đạo Cốt', rarity: 'IMMORTAL', description: 'Đạo văn thiên thành, vạn cổ hiếm có.', innateTechniqueName: 'Chí Tôn Vô Thượng Quang' },
  { name: 'Chaos Genesis Bone', vietnameseName: 'Hỗn Độn Khai Nguyên Cốt', rarity: 'IMMORTAL', description: 'Ẩn chứa quy tắc khai thiên trong từng đốt xương.', innateTechniqueName: 'Khai Thiên Thần Quang' },
  { name: 'Time Anchor Bone', vietnameseName: 'Tuế Nguyệt Tiên Cốt', rarity: 'IMMORTAL', description: 'Ổn định dòng thời gian quanh thân khi bế quan.', innateTechniqueName: 'Tuế Nguyệt Đình Trệ' },
  { name: 'Immortal Sword Bone', vietnameseName: 'Vạn Cổ Kiếm Tiên Cốt', rarity: 'IMMORTAL', description: 'Xương cốt tự phát kiếm minh khiến bách binh cúi đầu.', innateTechniqueName: 'Vạn Kiếm Quy Nhất' },
  { name: 'Astral Sovereign Bone', vietnameseName: 'Tinh Đế Thần Cốt', rarity: 'IMMORTAL', description: 'Mỗi hơi thở đều nối liền với chư thiên tinh hải.', innateTechniqueName: 'Chư Thiên Tinh Vẫn' }
];

// ============================================================
// SOUL APTITUDES (20 total — 4 per tier)
// ============================================================
const SOUL_APTITUDES: Omit<DestinyTrait, 'divineSenseRangeMeters' | 'illusionResistancePercent'>[] = [
  // MORTAL (4)
  { name: 'Calm Mind', vietnameseName: 'Tĩnh Tâm Linh Hồn', rarity: 'MORTAL', description: 'Thần thức vững vàng khi độ kiếp.' },
  { name: 'Steady Lamp', vietnameseName: 'Hồn Đăng Ổn Định', rarity: 'MORTAL', description: 'Ánh lửa thần hồn tuy nhỏ nhưng khó dập tắt.' },
  { name: 'Clear Dream', vietnameseName: 'Thanh Mộng Phàm Hồn', rarity: 'MORTAL', description: 'Ít bị ác mộng hay tà âm quấy nhiễu.' },
  { name: 'Patient Spirit', vietnameseName: 'Kiên Nhẫn Đạo Tâm', rarity: 'MORTAL', description: 'Chịu được cảnh cô độc trăm năm bế quan.' },
  // EARTH (4)
  { name: 'Sharp Intuition', vietnameseName: 'Linh Giác Mẫn Nhuệ', rarity: 'EARTH', description: 'Nhạy bén trước sát khí và bẫy rập bí cảnh.' },
  { name: 'Silver Bell Soul', vietnameseName: 'Ngân Linh Hồn Phách', rarity: 'EARTH', description: 'Thần thức thanh trong, dò tìm linh thảo dễ dàng.' },
  { name: 'Echo Sense', vietnameseName: 'Hồi Âm Thức Hải', rarity: 'EARTH', description: 'Cảm nhận dao động pháp thuật từ xa.' },
  { name: 'Stone Will', vietnameseName: 'Bàn Thạch Thần Hồn', rarity: 'EARTH', description: 'Ý chí bền bỉ khó bị công kích tinh thần.' },
  // HEAVEN (4)
  { name: 'Lucid Mirror Soul', vietnameseName: 'Thanh Minh Đạo Tâm Hồn', rarity: 'HEAVEN', description: 'Tâm như mặt hồ phẳng lặng, khó bị huyễn cảnh lay chuyển.' },
  { name: 'Lotus Seat Soul', vietnameseName: 'Thanh Liên Hồn Hải', rarity: 'HEAVEN', description: 'Tự thanh lọc tạp niệm khi nhập định sâu.' },
  { name: 'Thunder Will', vietnameseName: 'Lôi Minh Ý Chí', rarity: 'HEAVEN', description: 'Sẵn sàng đối đầu tâm ma và áp lực thiên uy.' },
  { name: 'Moonlight Mind', vietnameseName: 'Minh Nguyệt Thức Hải', rarity: 'HEAVEN', description: 'Tư duy minh mẫn gấp đôi khi lĩnh ngộ trận pháp.' },
  // SAINT (4)
  { name: 'Frost Glass Soul', vietnameseName: 'Lưu Ly Băng Phách Hồn', rarity: 'SAINT', description: 'Miễn dịch phần lớn tạp niệm và tâm ma đột phá.' },
  { name: 'Nine Palace Soul', vietnameseName: 'Cửu Cung Thánh Hồn', rarity: 'SAINT', description: 'Phân tách thần thức điều khiển nhiều pháp bảo cùng lúc.' },
  { name: 'Dragon Roar Soul', vietnameseName: 'Long Uy Thần Thức', rarity: 'SAINT', description: 'Mỗi tia thần thức mang áp lực nặng nề lên địch.' },
  { name: 'Void Eye Soul', vietnameseName: 'Hư Không Tuệ Hồn', rarity: 'SAINT', description: 'Nhìn xuyên qua ngụy trang và ẩn thân thuật.' },
  // IMMORTAL (4)
  { name: 'Astral Sea Soul', vietnameseName: 'Tinh Hà Thần Thức Hồn', rarity: 'IMMORTAL', description: 'Thức hải rộng lớn như biển sao vô tận.' },
  { name: 'Primordial Soul', vietnameseName: 'Hồng Mông Tiên Hồn', rarity: 'IMMORTAL', description: 'Bất diệt trước kiếp nạn luân hồi.' },
  { name: 'Time Sage Soul', vietnameseName: 'Tuế Nguyệt Thần Thức', rarity: 'IMMORTAL', description: 'Dự cảm trước họa phúc vài nhịp thở.' },
  { name: 'Supreme Will', vietnameseName: 'Vô Thượng Đế Tâm', rarity: 'IMMORTAL', description: 'Vạn ma bất xâm, một niệm chấn động chư thiên.' }
];

// ============================================================
// ARTIFACTS (20 total — 4 per tier)
// ============================================================
const ARTIFACTS = [
  // MORTAL (4)
  { id: 'art_cracked_ring', name: 'Cracked Iron Ring', vietnameseName: 'Giới Chỉ Thiết Vỡ', rarity: 'MORTAL', visibleRarity: 'MORTAL', isSealed: true, unsealCondition: 'Đạt Luyện Khí Tầng 7', description: 'Chiếc nhẫn sắt mòn cũ nhưng giữ được vài tia linh khí cổ.' },
  { id: 'art_wooden_comb', name: 'Old Peach Wood Charm', vietnameseName: 'Bùa Đào Mộc Cũ', rarity: 'MORTAL', visibleRarity: 'MORTAL', isSealed: true, unsealCondition: 'Hấp thu 500 điểm linh khí', description: 'Bùa gỗ xua đuổi chướng khí nhẹ vùng sơn lâm.' },
  { id: 'art_worn_gourd', name: 'Faded Wine Gourd', vietnameseName: 'Hồ Lô Cổ Nhạt Màu', rarity: 'MORTAL', visibleRarity: 'MORTAL', isSealed: true, unsealCondition: 'Uống 3 viên đan hồi khí', description: 'Bên trong vang tiếng nước chảy không rõ nguồn gốc.' },
  { id: 'art_stone_seal', name: 'Chipped Ink Seal', vietnameseName: 'Ấn Đá Sứt Góc', rarity: 'MORTAL', visibleRarity: 'MORTAL', isSealed: true, unsealCondition: 'Lĩnh ngộ 1 công pháp nhập môn', description: 'Vết khắc cổ trên mặt ấn phảng phất đạo ý.' },
  // EARTH (4)
  { id: 'art_rust_mirror', name: 'Sealed Bronze Mirror', vietnameseName: 'Cổ Kính Rỉ Đồng Phong Ấn', rarity: 'EARTH', visibleRarity: 'PROFOUND', isSealed: true, unsealCondition: 'Đột phá lên Trúc Cơ Đỉnh Phong', description: 'Tấm gương đồng cũ kỹ phủ rêu phong, tỏa nhiệt lượng kỳ lạ.' },
  { id: 'art_bamboo_flute', name: 'Jade Spirit Flute', vietnameseName: 'Bích Trúc Trấn Hồn Địch', rarity: 'EARTH', visibleRarity: 'EARTH', isSealed: true, unsealCondition: 'Thần thức đạt 100m hoặc Kết Đan', description: 'Ống sáo trúc xanh giúp làm dịu tâm ma khi bế quan.' },
  { id: 'art_copper_bell', name: 'Tarnished Wind Bell', vietnameseName: 'Phong Linh Đồng Chung', rarity: 'EARTH', visibleRarity: 'EARTH', isSealed: true, unsealCondition: 'Hoàn thành 5 chuyến thám hiểm', description: 'Chuông nhỏ tự ngân khi có sát khí đến gần.' },
  { id: 'art_amber_bead', name: 'Amber Spirit Pearl', vietnameseName: 'Hổ Phách Tụ Linh Châu', rarity: 'EARTH', visibleRarity: 'PROFOUND', isSealed: true, unsealCondition: 'Đạt Trúc Cơ Trung Kỳ', description: 'Ngưng tụ sương linh khí mỗi buổi bình minh.' },
  // HEAVEN (4)
  { id: 'art_broken_sword', name: 'Shattered Sky Blade', vietnameseName: 'Tàn Kiếm Đoạn Thiên', rarity: 'HEAVEN', visibleRarity: 'PROFOUND', isSealed: true, unsealCondition: 'Lĩnh ngộ một môn Kiếm Quyết tầng 5', description: 'Mảnh kiếm cổ vẫn vương vấn sát khí ngàn năm không tan.' },
  { id: 'art_thunder_talisman', name: 'Purple Thunder Talisman', vietnameseName: 'Tử Lôi Cổ Phù', rarity: 'HEAVEN', visibleRarity: 'EARTH', isSealed: true, unsealCondition: 'Vượt qua 1 lần lôi kiếp nhỏ', description: 'Phù lục khắc sấm sét xanh tím chập chờn.' },
  { id: 'art_ice_hairpin', name: 'Glacial Jade Hairpin', vietnameseName: 'Hàn Ngọc Trâm', rarity: 'HEAVEN', visibleRarity: 'HEAVEN', isSealed: true, unsealCondition: 'Tích lũy 200 điểm Ngộ Đạo', description: 'Hàn khí thanh khiết trấn áp hỏa độc và tâm ma.' },
  { id: 'art_sun_compass', name: 'Astral Brass Compass', vietnameseName: 'Tinh Bàn La Kinh', rarity: 'HEAVEN', visibleRarity: 'PROFOUND', isSealed: true, unsealCondition: 'Tìm thấy 2 di tích cổ', description: 'Kim la kinh luôn chỉ về hướng linh mạch lớn nhất.' },
  // SAINT (4)
  { id: 'art_lotus_lamp', name: 'Frost Lotus Lamp', vietnameseName: 'Hàn Liên Cổ Đăng', rarity: 'SAINT', visibleRarity: 'HEAVEN', isSealed: true, unsealCondition: 'Hấp thu 3 đóa linh thảo bậc Địa', description: 'Ngọn đèn băng hỏa soi sáng thức hải khi nhập định.' },
  { id: 'art_dragon_scale', name: 'Golden Dragon Scale', vietnameseName: 'Kim Long Nghịch Lân', rarity: 'SAINT', visibleRarity: 'HEAVEN', isSealed: true, unsealCondition: 'Đột phá Kết Đan', description: 'Vảy rồng óng ánh có thể hóa thành hộ giáp tạm thời.' },
  { id: 'art_star_cauldron', name: 'Starlight Alchemy Furnace', vietnameseName: 'Tinh Hà Đan Đỉnh', rarity: 'SAINT', visibleRarity: 'SAINT', isSealed: true, unsealCondition: 'Luyện thành 1 viên Địa Đan', description: 'Đỉnh cổ có khắc tinh tú, giúp dược lực tinh thuần.' },
  { id: 'art_void_scroll', name: 'Faded Void Scroll', vietnameseName: 'Thái Hư Tàn Đồ', rarity: 'SAINT', visibleRarity: 'EARTH', isSealed: true, unsealCondition: 'Thần thức đạt 250m', description: 'Cuộn giấy tưởng trống rỗng nhưng hiện bản đồ không gian.' },
  // IMMORTAL (4)
  { id: 'art_chaos_bead', name: 'Dim Chaos Bead', vietnameseName: 'Hỗn Độn Hôi Châu', rarity: 'IMMORTAL', visibleRarity: 'EARTH', isSealed: true, unsealCondition: 'Vượt qua Tam Trọng Lôi Kiếp', description: 'Hạt châu xám xịt ẩn chứa không gian tự chủ vô tận.' },
  { id: 'art_time_hourglass', name: 'Silent Time Hourglass', vietnameseName: 'Tuế Nguyệt Sa Lậu', rarity: 'IMMORTAL', visibleRarity: 'PROFOUND', isSealed: true, unsealCondition: 'Đột phá Nguyên Anh', description: 'Cát vàng chảy ngược chậm rãi khi chủ nhân bế quan.' },
  { id: 'art_heaven_seal', name: 'Sovereign Sky Seal', vietnameseName: 'Chí Tôn Thiên Ấn', rarity: 'IMMORTAL', visibleRarity: 'SAINT', isSealed: true, unsealCondition: 'Thu phục 1 dị hỏa hoặc lôi dịch', description: 'Ấn ngọc cổ từng trấn áp cả một phương tiên vực.' },
  { id: 'art_origin_bell', name: 'Hongmeng Origin Bell', vietnameseName: 'Hồng Mông Tổ Chung', rarity: 'IMMORTAL', visibleRarity: 'HEAVEN', isSealed: true, unsealCondition: 'Chịu đựng 9 đạo thiên lôi', description: 'Một tiếng chuông vang đủ đánh tan huyễn giới.' }
];

// ============================================================
// OPPORTUNITIES (20 total — 4 per tier)
// ============================================================
const OPPORTUNITIES = [
  // MORTAL (4)
  { id: 'opp_pine_cliff', name: 'Old Pine Cliff', vietnameseName: 'Vách Đá Cổ Tùng', rarity: 'MORTAL', dangerLevel: 'LOW', locationHint: 'Nam Sơn Ngoại Vi', description: 'Nơi ẩn sĩ từng ngồi thiền và để lại ghi chép luyện khí.' },
  { id: 'opp_abandoned_shrine', name: 'Mossy Shrine', vietnameseName: 'Miếu Cổ Rêu Phong', rarity: 'MORTAL', dangerLevel: 'LOW', locationHint: 'Làng Thanh Thủy', description: 'Dưới bệ tượng cũ giấu một túi linh thạch vụn.' },
  { id: 'opp_market_stall', name: 'Evening Bazaar Stall', vietnameseName: 'Sạp Đèn Phường Thị', rarity: 'MORTAL', dangerLevel: 'LOW', locationHint: 'Thành Vọng Sơn', description: 'Dễ mua nhầm hoặc trúng hời mảnh cổ thư thất truyền.' },
  { id: 'opp_bamboo_spring', name: 'Quiet Bamboo Spring', vietnameseName: 'Suối Thanh Trúc', rarity: 'MORTAL', dangerLevel: 'LOW', locationHint: 'Tây Cốc Thanh Lâm', description: 'Dòng nước mát lành giúp tẩy rửa mệt mỏi kinh mạch.' },
  // EARTH (4)
  { id: 'opp_herb_valley', name: 'Misty Herb Valley', vietnameseName: 'Vân Vụ Dược Cốc', rarity: 'EARTH', dangerLevel: 'LOW', locationHint: 'Đông Lĩnh Thanh Sơn', description: 'Thung lũng ẩn sau màn sương, sinh trưởng nhiều linh thảo cổ.' },
  { id: 'opp_iron_mine', name: 'Spirit Ore Cavern', vietnameseName: 'Động Khoáng Huyền Thiết', rarity: 'EARTH', dangerLevel: 'MODERATE', locationHint: 'Hẻm Núi Thiết Bích', description: 'Quặng linh thạch lẫn sát khí tích tụ lâu năm.' },
  { id: 'opp_fox_cave', name: 'Silver Mist Den', vietnameseName: 'Huyệt Ngân Vụ', rarity: 'EARTH', dangerLevel: 'MODERATE', locationHint: 'Bắc Sườn Tuyết Lĩnh', description: 'Nơi linh hồ từng tu luyện và để lại tinh huyết.' },
  { id: 'opp_sunken_boat', name: 'Sunken Spirit Boat', vietnameseName: 'Linh Thuyền Đắm Đáy Hồ', rarity: 'EARTH', dangerLevel: 'LOW', locationHint: 'Hồ Bích Ba', description: 'Xác thuyền cổ của một vị tán tu mang theo tài vật.' },
  // HEAVEN (4)
  { id: 'opp_sword_tomb', name: 'Myriad Sword Tomb', vietnameseName: 'Kiếm Trũng Vạn Táng', rarity: 'HEAVEN', dangerLevel: 'MODERATE', locationHint: 'Hẻm Núi Đoạn Hồn', description: 'Di tích chôn cất hàng vạn thanh kiếm của một kiếm phái cổ đại.' },
  { id: 'opp_hidden_grotto', name: 'Nameless Immortal Grotto', vietnameseName: 'Vô Danh Động Phủ', rarity: 'HEAVEN', dangerLevel: 'MODERATE', locationHint: 'Chân Núi Tích Cốc', description: 'Động phủ bỏ hoang của một tán tiên ẩn thế để lại tâm pháp.' },
  { id: 'opp_flame_crater', name: 'Crimson Flame Rift', vietnameseName: 'Khe Nứt Xích Viêm', rarity: 'HEAVEN', dangerLevel: 'HIGH', locationHint: 'Hỏa Diệm Sơn', description: 'Nơi xuất hiện linh hỏa tự nhiên tôi luyện thân thể.' },
  { id: 'opp_ice_palace', name: 'Frozen Pavilion', vietnameseName: 'Băng Cung Di Tích', rarity: 'HEAVEN', dangerLevel: 'MODERATE', locationHint: 'Đỉnh Tuyết Vực', description: 'Lầu băng ngàn năm vẫn giữ nguyên trận pháp hộ sơn.' },
  // SAINT (4)
  { id: 'opp_thunder_pool', name: 'Purple Thunder Pool', vietnameseName: 'Tử Lôi Cổ Trì', rarity: 'SAINT', dangerLevel: 'HIGH', locationHint: 'Đỉnh Lôi Minh Phong', description: 'Ao lôi dịch thiên nhiên có thể tôi luyện kinh mạch cực hạn.' },
  { id: 'opp_dragon_bone_rift', name: 'Dragon Burial Gorge', vietnameseName: 'Táng Long Uyên', rarity: 'SAINT', dangerLevel: 'HIGH', locationHint: 'Hoang Mạc Tây Vực', description: 'Xương cốt cổ long tỏa ra long uy nghìn dặm.' },
  { id: 'opp_lotus_lake', name: 'Nine-Petal Lotus Sea', vietnameseName: 'Cửu Diệp Liên Hải', rarity: 'SAINT', dangerLevel: 'MODERATE', locationHint: 'Vực Sương Nam Hải', description: 'Mỗi trăm năm mới nở một đóa thánh liên thanh tâm.' },
  { id: 'opp_ancient_library', name: 'Celestial Script Vault', vietnameseName: 'Tàng Kinh Cổ Các', rarity: 'SAINT', dangerLevel: 'HIGH', locationHint: 'Thành Cổ Trên Mây', description: 'Kho sách cổ lưu giữ công pháp đã thất truyền.' },
  // IMMORTAL (4)
  { id: 'opp_star_altar', name: 'Astral Ruin Altar', vietnameseName: 'Tinh Thần Cổ Đàn', rarity: 'IMMORTAL', dangerLevel: 'EXTREME', locationHint: 'Biển Mây Bắc Hải', description: 'Tế đàn cổ nối liền ánh sao ngoài vực, ẩn giấu truyền thừa thượng cổ.' },
  { id: 'opp_chaos_fissure', name: 'Chaos Border Rift', vietnameseName: 'Hỗn Độn Khe Thiên', rarity: 'IMMORTAL', dangerLevel: 'EXTREME', locationHint: 'Vực Ngoại Hư Không', description: 'Khe nứt hiếm hoi chảy tràn linh khí khai thiên.' },
  { id: 'opp_immortal_garden', name: 'Forgotten Pill Garden', vietnameseName: 'Tiên Dược Cổ Viên', rarity: 'IMMORTAL', dangerLevel: 'HIGH', locationHint: 'Bí Cảnh Luân Hồi', description: 'Khu vườn tiên thảo vạn năm chưa từng có người đặt chân.' },
  { id: 'opp_time_pagoda', name: 'Reversed Time Pagoda', vietnameseName: 'Nghịch Thời Cổ Tháp', rarity: 'IMMORTAL', dangerLevel: 'EXTREME', locationHint: 'Trung Tâm Đạo Giới', description: 'Một ngày trong tháp bằng cả năm bên ngoài.' }
];

// ============================================================
// CULTIVATION & COMBAT ARTS (20 each — 4 per tier)
// ============================================================
const CULTIVATION_ARTS = [
  // MORTAL (4)
  { id: 'tech_basic_qi', englishName: 'Azure Cloud Qi Art', vietnameseName: 'Thanh Vân Dẫn Khí Quyết', rarity: 'MORTAL', description: 'Tâm pháp nhập môn của chính đạo, dẫn linh khí vào đan điền.', initialBonus: { qiRate: 2.0, dharmaAtk: 10, vitality: 40 } },
  { id: 'tech_morning_dew', englishName: 'Morning Dew Breath', vietnameseName: 'Thanh Lộ Tụ Khí Công', rarity: 'MORTAL', description: 'Hấp thu thanh khí buổi sớm, ít sinh tạp chất.', initialBonus: { qiRate: 2.1, dharmaAtk: 9, vitality: 45 } },
  { id: 'tech_calm_earth', englishName: 'Steady Earth Breathing', vietnameseName: 'An Thổ Dưỡng Nguyên Quyết', rarity: 'MORTAL', description: 'Khí huyết vững vàng, ít tốn linh đan phụ trợ.', initialBonus: { qiRate: 1.9, dharmaAtk: 8, vitality: 55 } },
  { id: 'tech_ember_method', englishName: 'Warm Ember Manual', vietnameseName: 'Vi Hỏa Đạo Dẫn', rarity: 'MORTAL', description: 'Tăng nhẹ dương khí trong cơ thể khi tu luyện.', initialBonus: { qiRate: 2.0, dharmaAtk: 12, vitality: 38 } },
  // EARTH (4)
  { id: 'tech_verdant_breath', englishName: 'Verdant Breath Sutra', vietnameseName: 'Thanh Mộc Trường Xuân Kinh', rarity: 'EARTH', description: 'Tâm pháp mộc hệ ôn hòa, tăng sinh lực và tốc độ tụ khí.', initialBonus: { qiRate: 2.6, dharmaAtk: 16, vitality: 65 } },
  { id: 'tech_tide_sutra', englishName: 'Ocean Tide Manual', vietnameseName: 'Thương Hải Triều Sinh Kinh', rarity: 'EARTH', description: 'Linh lực miên man bất tuyệt như sóng thủy triều.', initialBonus: { qiRate: 2.7, dharmaAtk: 18, vitality: 62 } },
  { id: 'tech_metal_core', englishName: 'Golden Vein Sutra', vietnameseName: 'Canh Kim Luyện Mạch Lục', rarity: 'EARTH', description: 'Kinh mạch sắc bén hơn, tăng cường pháp công.', initialBonus: { qiRate: 2.5, dharmaAtk: 21, vitality: 58 } },
  { id: 'tech_moon_still', englishName: 'Silver Moon Meditation', vietnameseName: 'Ngân Nguyệt Tĩnh Tâm Quyết', rarity: 'EARTH', description: 'Hợp tu luyện ban đêm để tăng hiệu suất.', initialBonus: { qiRate: 2.8, dharmaAtk: 17, vitality: 60 } },
  // HEAVEN (4)
  { id: 'tech_frost_lotus_sutra', englishName: 'Glacial Lotus Sutra', vietnameseName: 'Huyền Băng Liên Hoa Kinh', rarity: 'HEAVEN', description: 'Tâm pháp tụ khí cực hàn giúp tăng mạnh Pháp Công.', initialBonus: { qiRate: 3.5, dharmaAtk: 28, vitality: 70 } },
  { id: 'tech_crimson_sun_art', englishName: 'Crimson Sun Scripture', vietnameseName: 'Xích Dương Phần Thiên Kinh', rarity: 'HEAVEN', description: 'Linh lực rực nóng như thái dương thiêu rụi chướng khí.', initialBonus: { qiRate: 3.4, dharmaAtk: 31, vitality: 74 } },
  { id: 'tech_gale_cycle', englishName: 'Nine Gale Cycle', vietnameseName: 'Cửu Phong Tụ Nguyên Kinh', rarity: 'HEAVEN', description: 'Lưu chuyển linh lực siêu nhanh trong chu thiên.', initialBonus: { qiRate: 3.7, dharmaAtk: 26, vitality: 68 } },
  { id: 'tech_jade_heart', englishName: 'Celestial Jade Heart', vietnameseName: 'Ngọc Tâm Bất Nhiễm Lục', rarity: 'HEAVEN', description: 'Ổn định tâm cảnh, hỗ trợ đột phá bình cảnh.', initialBonus: { qiRate: 3.5, dharmaAtk: 27, vitality: 80 } },
  // SAINT (4)
  { id: 'tech_star_river_script', englishName: 'Astral River Scripture', vietnameseName: 'Tinh Hà Quan Tưởng Lục', rarity: 'SAINT', description: 'Mượn tinh lực rèn luyện thần thức và pháp lực tinh thuần.', initialBonus: { qiRate: 4.2, dharmaAtk: 38, vitality: 90 } },
  { id: 'tech_thunder_origin', englishName: 'Purple Thunder Sutra', vietnameseName: 'Tử Tiêu Ngự Lôi Kinh', rarity: 'SAINT', description: 'Chuyển hóa thiên lôi thành chân nguyên thuần khiết.', initialBonus: { qiRate: 4.1, dharmaAtk: 41, vitality: 88 } },
  { id: 'tech_taiji_flow', englishName: 'Grand Taiji Scripture', vietnameseName: 'Thái Cực Âm Dương Kinh', rarity: 'SAINT', description: 'Âm dương điều hòa, công thủ pháp thể đều tăng.', initialBonus: { qiRate: 4.3, dharmaAtk: 36, vitality: 98 } },
  { id: 'tech_nether_mirror', englishName: 'Nine Nether Reflection', vietnameseName: 'Cửu U Minh Kính Kinh', rarity: 'SAINT', description: 'Hấp thu hàn khí trời đất để gia tăng uy lực pháp thuật.', initialBonus: { qiRate: 4.2, dharmaAtk: 40, vitality: 86 } },
  // IMMORTAL (4)
  { id: 'tech_chaos_genesis', englishName: 'Primordial Chaos Sutra', vietnameseName: 'Hỗn Độn Khai Nguyên Kinh', rarity: 'IMMORTAL', description: 'Kinh văn thượng cổ dung hợp vạn hệ linh khí.', initialBonus: { qiRate: 5.0, dharmaAtk: 46, vitality: 110 } },
  { id: 'tech_time_wheel', englishName: 'Eternal Time Sutra', vietnameseName: 'Tuế Nguyệt Luân Hồi Kinh', rarity: 'IMMORTAL', description: 'Xoay chuyển dòng thời gian quanh đan điền.', initialBonus: { qiRate: 5.3, dharmaAtk: 44, vitality: 108 } },
  { id: 'tech_immortal_star', englishName: 'Sovereign Astral Canon', vietnameseName: 'Chư Thiên Tinh Đế Điển', rarity: 'IMMORTAL', description: 'Mở thông tinh hải vô tận trong cơ thể.', initialBonus: { qiRate: 5.1, dharmaAtk: 48, vitality: 106 } },
  { id: 'tech_origin_dao', englishName: 'Hongmeng Origin Canon', vietnameseName: 'Hồng Mông Vô Thượng Kinh', rarity: 'IMMORTAL', description: 'Bản kinh cổ xưa nhất giúp đột phá đại cảnh thuận lợi.', initialBonus: { qiRate: 5.4, dharmaAtk: 49, vitality: 118 } }
];

const COMBAT_ARTS = [
  // MORTAL (4)
  { id: 'tech_iron_palm', englishName: 'Iron Cliff Palm', vietnameseName: 'Thiết Bích Chưởng', rarity: 'MORTAL', description: 'Chưởng pháp cơ bản gia tăng thể công ổn định.', initialBonus: { physAtk: 14, vitality: 45 } },
  { id: 'tech_pine_sword', englishName: 'Pine Shadow Sword', vietnameseName: 'Thanh Tùng Kiếm Pháp', rarity: 'MORTAL', description: 'Đường kiếm giản dị nhưng chắc chắn, khó phá.', initialBonus: { physAtk: 15, vitality: 40 } },
  { id: 'tech_wild_kick', englishName: 'Crashing Wave Kick', vietnameseName: 'Phá Lãng Cước', rarity: 'MORTAL', description: 'Phát lực chân nhanh mạnh, dễ đẩy lùi đối thủ.', initialBonus: { physAtk: 16, vitality: 38 } },
  { id: 'tech_stone_fist', englishName: 'Boulder Fist', vietnameseName: 'Thạch Đầu Quyền', rarity: 'MORTAL', description: 'Nền tảng quyền thuật bền bỉ cho thể tu nhập môn.', initialBonus: { physAtk: 13, vitality: 50 } },
  // EARTH (4)
  { id: 'tech_gale_sword', englishName: 'Azure Gale Sword', vietnameseName: 'Thanh Phong Kiếm Quyết', rarity: 'EARTH', description: 'Kiếm chiêu sắc bén nhanh gọn như gió thanh.', initialBonus: { physAtk: 22, vitality: 60 } },
  { id: 'tech_tiger_claw', englishName: 'White Tiger Claw', vietnameseName: 'Bạch Hổ Sát Trảo', rarity: 'EARTH', description: 'Xé toạc hộ giáp bằng sát khí kim hệ sắc lạnh.', initialBonus: { physAtk: 24, vitality: 55 } },
  { id: 'tech_frost_lance', englishName: 'Cold Mist Lance', vietnameseName: 'Hàn Vụ Thương Pháp', rarity: 'EARTH', description: 'Mũi thương mang sương lạnh làm chậm kẻ địch.', initialBonus: { physAtk: 21, vitality: 64 } },
  { id: 'tech_mountain_palm', englishName: 'Hill Press Palm', vietnameseName: 'Áp Sơn Chưởng', rarity: 'EARTH', description: 'Chưởng lực nặng nề khiến đối thủ khó xoay trở.', initialBonus: { physAtk: 20, vitality: 70 } },
  // HEAVEN (4)
  { id: 'tech_thunder_step', englishName: 'Purple Thunder Strike', vietnameseName: 'Tử Lôi Phá Kích', rarity: 'HEAVEN', description: 'Quyện lôi kình vào đòn đánh gây chấn động mạnh.', initialBonus: { physAtk: 28, vitality: 80 } },
  { id: 'tech_blaze_blade', englishName: 'Crimson Flame Saber', vietnameseName: 'Xích Diễm Đao Quyết', rarity: 'HEAVEN', description: 'Đao quang cuộn lửa thiêu rụi mọi chướng ngại.', initialBonus: { physAtk: 31, vitality: 75 } },
  { id: 'tech_shadow_dagger', englishName: 'Void Shadow Strike', vietnameseName: 'Huyền Ảnh Đoạt Mệnh', rarity: 'HEAVEN', description: 'Xuất chiêu trong bóng tối tăng sát thương chí mạng.', initialBonus: { physAtk: 32, vitality: 70 } },
  { id: 'tech_lotus_spear', englishName: 'Frost Lotus Spear', vietnameseName: 'Băng Liên Phá Quân Thương', rarity: 'HEAVEN', description: 'Công thủ toàn diện, mũi thương lạnh thấu xương.', initialBonus: { physAtk: 29, vitality: 84 } },
  // SAINT (4)
  { id: 'tech_myriad_blade', englishName: 'Myriad Sword Seal', vietnameseName: 'Vạn Kiếm Trấn Ấn', rarity: 'SAINT', description: 'Ngưng tụ vô số kiếm ảnh công phá phòng ngự.', initialBonus: { physAtk: 36, vitality: 100 } },
  { id: 'tech_asura_slash', englishName: 'Asura Blood Slash', vietnameseName: 'Tu La Huyết Trảm', rarity: 'SAINT', description: 'Chiêu thức sát phạt điên cuồng càng đánh càng mạnh.', initialBonus: { physAtk: 39, vitality: 96 } },
  { id: 'tech_dragon_fist', englishName: 'Ancestral Dragon Fist', vietnameseName: 'Tổ Long Phá Thiên Quyền', rarity: 'SAINT', description: 'Long hình quyền ảnh chấn nát núi non.', initialBonus: { physAtk: 38, vitality: 104 } },
  { id: 'tech_void_step', englishName: 'Space Rift Slash', vietnameseName: 'Thái Hư Liệt Không Trảm', rarity: 'SAINT', description: 'Cắt ngang khoảng không tấn công từ góc chết.', initialBonus: { physAtk: 40, vitality: 92 } },
  // IMMORTAL (4)
  { id: 'tech_nine_yang_fist', englishName: 'Nine Yang Sky Fist', vietnameseName: 'Cửu Dương Phá Thiên Quyền', rarity: 'IMMORTAL', description: 'Quyền pháp chí cương bùng nổ hỏa kình.', initialBonus: { physAtk: 44, vitality: 125 } },
  { id: 'tech_chaos_sword', englishName: 'Chaos Splitting Sword', vietnameseName: 'Hỗn Độn Khai Thiên Kiếm', rarity: 'IMMORTAL', description: 'Nhát kiếm tối thượng chẻ đôi hỗn độn.', initialBonus: { physAtk: 48, vitality: 120 } },
  { id: 'tech_star_fall_palm', englishName: 'Falling Star Palm', vietnameseName: 'Chư Thiên Tinh Vẫn Chưởng', rarity: 'IMMORTAL', description: 'Kéo sức nặng tinh tú giáng xuống chiến trường.', initialBonus: { physAtk: 46, vitality: 126 } },
  { id: 'tech_eternal_halberd', englishName: 'Immortal Sovereign Halberd', vietnameseName: 'Vĩnh Hằng Tiên Vương Kích', rarity: 'IMMORTAL', description: 'Binh pháp đế vương trấn áp vạn cổ.', initialBonus: { physAtk: 47, vitality: 130 } }
];

/**
 * Loosened cross-tier selection:
 * - 38% exact tier
 * - 30% within ±1 tier
 * - 20% within ±2 tiers
 * - 12% full wildcard (any tier — creates dramatic hidden-gem or rags-to-riches combos)
 * Optional `exclude` set keeps cards in the same batch diverse.
 */
function pickCrossTier<T extends { rarity: string }>(
  pool: T[],
  targetTier: DestinyTier,
  exclude?: Set<string>,
  getKey?: (item: T) => string
): T {
  const available = exclude && getKey
    ? (() => {
        const filtered = pool.filter(x => !exclude.has(getKey(x)));
        return filtered.length ? filtered : pool;
      })()
    : pool;

  const targetRank = TIER_ORDER[targetTier] ?? 1;
  const roll = Math.random();

  let bucket: T[];
  if (roll < 0.38) {
    bucket = available.filter(x => (TIER_ORDER[x.rarity] ?? 0) === targetRank);
  } else if (roll < 0.68) {
    bucket = available.filter(x => Math.abs((TIER_ORDER[x.rarity] ?? 0) - targetRank) <= 1);
  } else if (roll < 0.88) {
    bucket = available.filter(x => Math.abs((TIER_ORDER[x.rarity] ?? 0) - targetRank) <= 2);
  } else {
    bucket = available;
  }

  return pick(bucket.length ? bucket : available);
}

interface SoulDestinyTraitTemplate {
  id: string;
  nameVi: string;
  nameEn: string;
  nameDe: string;
  expBonus: number;
  minTierRank: number;
}

const SOUL_DESTINY_TRAITS: SoulDestinyTraitTemplate[] = [
  {
    id: 'soul_samsara_echo',
    nameVi: 'Luân Hồi Thức Ấn',
    nameEn: 'Samsara Soul Echo',
    nameDe: 'Samsara-Seelenecho',
    expBonus: 0.45,
    minTierRank: 0
  },
  {
    id: 'soul_resonant_vessel',
    nameVi: 'Linh Hồn Cộng Hưởng',
    nameEn: 'Soul Resonant Vessel',
    nameDe: 'Seelenresonanz-Gefäß',
    expBonus: 0.65,
    minTierRank: 1
  },
  {
    id: 'soul_star_lantern',
    nameVi: 'Tinh Hồn Bảo Đăng',
    nameEn: 'Starlit Soul Lantern',
    nameDe: 'Sternen-Seelenlaterne',
    expBonus: 0.85,
    minTierRank: 2
  },
  {
    id: 'soul_primordial_sea',
    nameVi: 'Nguyên Thần Tổ Hải',
    nameEn: 'Primordial Nascent Sea',
    nameDe: 'Ur-Seelenmeer',
    expBonus: 1.15,
    minTierRank: 3
  }
];

const HEAVEN_PLUS_RARITIES = new Set(['HEAVEN', 'SAINT', 'IMMORTAL']);

const LEGACY_SOUL_FATE_NAMES = new Set([
  'Reincarnated Sage',
  'Karma Arbiter',
  'Void Seeker Saint',
  'Starlight Diviner'
]);

export function evaluateDestinySoulAffinity(destiny?: CharacterDestiny): DestinySoulAffinity {
  const soulRarity = String(destiny?.soulAptitude?.rarity || 'MORTAL').toUpperCase();
  const hasHeavenPlusSoulAptitude = HEAVEN_PLUS_RARITIES.has(soulRarity);
  const savedTraitId = destiny?.soulAffinity?.traitId;
  const matchedTrait = savedTraitId ? SOUL_DESTINY_TRAITS.find(t => t.id === savedTraitId) : undefined;
  const hasLegacySoulFate = LEGACY_SOUL_FATE_NAMES.has(destiny?.fatePattern?.name || '');
  const hasExplicitSoulTrait = Boolean(matchedTrait || hasLegacySoulFate);
  const canAwakenSoul = hasHeavenPlusSoulAptitude || hasExplicitSoulTrait;

  if (!canAwakenSoul) {
    return {
      canAwakenSoul: false,
      soulExpMultiplier: 0.1,
      traitNameVi: 'Phàm Hồn Phong Bế',
      traitNameEn: 'Sealed Mortal Soul',
      traitNameDe: 'Versiegelte Sterbliche Seele',
      reasonVi: 'Mệnh Cách thiếu Linh Hồn Đặc Tính hoặc Tư Chất Hồn bậc Thiên trở lên.',
      reasonEn: 'Destiny lacks an explicit Soul trait or Heaven+ Soul Aptitude.',
      reasonDe: 'Schicksal fehlt ein Seelenmerkmal oder Seelentalent ab Himmel.'
    };
  }

  let baseMult = 1.15;
  if (soulRarity === 'IMMORTAL') baseMult = 2.35;
  else if (soulRarity === 'SAINT') baseMult = 1.85;
  else if (soulRarity === 'HEAVEN') baseMult = 1.4;

  const traitBonus = matchedTrait ? matchedTrait.expBonus : hasLegacySoulFate ? 0.35 : 0;
  const finalMult = Number(Math.min(3.0, Math.max(1.0, baseMult + traitBonus)).toFixed(2));

  const traitNameVi =
    matchedTrait?.nameVi ||
    destiny?.soulAffinity?.traitNameVi ||
    (hasHeavenPlusSoulAptitude
      ? `Thiên Phú Hồn Đạo (${destiny?.soulAptitude?.vietnameseName || soulRarity})`
      : 'Túc Tuệ Hồn Ấn');
  const traitNameEn =
    matchedTrait?.nameEn ||
    destiny?.soulAffinity?.traitNameEn ||
    (hasHeavenPlusSoulAptitude
      ? `Heaven+ Soul Aptitude (${destiny?.soulAptitude?.name || soulRarity})`
      : 'Awakened Soul Seal');
  const traitNameDe =
    matchedTrait?.nameDe ||
    destiny?.soulAffinity?.traitNameDe ||
    (hasHeavenPlusSoulAptitude
      ? `Himmel+ Seelentalent (${destiny?.soulAptitude?.name || soulRarity})`
      : 'Erwecktes Seelensiegel');

  return {
    canAwakenSoul: true,
    soulExpMultiplier: finalMult,
    traitId: matchedTrait?.id || savedTraitId,
    traitNameVi,
    traitNameEn,
    traitNameDe,
    reasonVi: `Có thể thức tỉnh Hồn Tu · Tốc độ tu luyện Hồn Lực ×${finalMult.toFixed(2)}`,
    reasonEn: `Soul Core awakening unlocked · Soul EXP gain ×${finalMult.toFixed(2)}`,
    reasonDe: `Seelenkern-Erweckung frei · Seelen-EXP ×${finalMult.toFixed(2)}`
  };
}

function buildDestinyFromPhysique(
  physique: MasterPhysiqueDefinition,
  usedKeys?: {
    fates: Set<string>;
    roots: Set<string>;
    bloods: Set<string>;
  }
): CharacterDestiny {
  const tier: DestinyTier = (
    ['MORTAL', 'EARTH', 'HEAVEN', 'SAINT', 'IMMORTAL'].includes(physique.rarity)
      ? physique.rarity
      : 'EARTH'
  ) as DestinyTier;
  const rank = TIER_ORDER[tier] ?? 1;

  const fate = pickCrossTier(FATE_PATTERNS, tier, usedKeys?.fates, x => x.vietnameseName);
  const rootBase = pickCrossTier(SPIRITUAL_ROOTS, tier, usedKeys?.roots, x => x.vietnameseName);
  const bloodBase = pickCrossTier(BLOODLINES, tier, usedKeys?.bloods, x => x.vietnameseName);
  const boneBase = pickCrossTier(DAO_BONES, tier);
  const soulBase = pickCrossTier(SOUL_APTITUDES, tier);
  const artifact = pickCrossTier(ARTIFACTS, tier);
  const opportunity = pickCrossTier(OPPORTUNITIES, tier);
  const cultArt = pickCrossTier(CULTIVATION_ARTS, tier);
  const combatArt = pickCrossTier(COMBAT_ARTS, tier);

  usedKeys?.fates.add(fate.vietnameseName);
  usedKeys?.roots.add(rootBase.vietnameseName);
  usedKeys?.bloods.add(bloodBase.vietnameseName);

  const rootTwist = maybeApplyTwist(rootBase.vietnameseName, rootBase.description);
  const bloodTwist = maybeApplyTwist(bloodBase.vietnameseName, bloodBase.description);
  const boneTwist = maybeApplyTwist(boneBase.vietnameseName, boneBase.description);
  const soulTwist = maybeApplyTwist(soulBase.vietnameseName, soulBase.description);

  const scoreBase = 48 + rank * 11;
  const score = Math.min(99, scoreBase + randInt(-8, 10));
  const luck = Math.min(99, 44 + rank * 11 + randInt(-10, 12));
  const karma = randInt(-20, 48) + rank * 6;
  const heavenlyAttention = Math.min(99, 18 + rank * 16 + randInt(-8, 12));
  const opportunityAffinity = Number((0.95 + rank * 0.25 + Math.random() * 0.35).toFixed(2));
  const calamityAffinity = Number(Math.max(0.6, 1.15 - rank * 0.05 + Math.random() * 0.3).toFixed(2));

  const soulAptitude: DestinyTrait = {
    ...soulBase,
    vietnameseName: soulTwist.name,
    description: soulTwist.desc,
    divineSenseRangeMeters: Math.round((40 + (TIER_ORDER[soulBase.rarity] ?? 0) * 28 + randInt(0, 22)) * soulTwist.bonusMult),
    illusionResistancePercent: Math.max(10, Math.min(95, 15 + (TIER_ORDER[soulBase.rarity] ?? 0) * 16 + randInt(0, 10) + Math.round(soulTwist.purityDelta * 0.6)))
  };

  // Roll explicit Soul Destiny trait (~22% on lower tiers, ~48% on Heaven+ or Soul-leaning fate)
  const soulTraitChance =
    HEAVEN_PLUS_RARITIES.has(soulAptitude.rarity) || LEGACY_SOUL_FATE_NAMES.has(fate.name)
      ? 0.48
      : 0.2;
  const eligibleSoulTraits = SOUL_DESTINY_TRAITS.filter(t => t.minTierRank <= rank);
  const rolledSoulTrait =
    Math.random() < soulTraitChance && eligibleSoulTraits.length > 0
      ? pick(eligibleSoulTraits)
      : undefined;

  const builtDestiny: CharacterDestiny = {
    physiqueId: physique.id,
    physiqueName: physique.vietnameseName || physique.name,
    physiqueTier: tier,
    description: physique.description,
    fatePattern: {
      name: fate.name,
      englishName: fate.englishName,
      vietnameseName: fate.vietnameseName,
      archetypeName: fate.archetypeName,
      corePhilosophy: fate.corePhilosophy,
      rarity: fate.rarity,
      description: fate.description
    },
    providence: {
      score,
      luck,
      fortune: score,
      comprehension: Math.min(99, 45 + rank * 11 + randInt(-8, 11)),
      karma,
      willpower: Math.min(99, 50 + rank * 10 + randInt(-7, 10)),
      longevity: Math.min(99, 52 + rank * 9 + randInt(-6, 10)),
      affinity: Math.min(99, 48 + rank * 10 + randInt(-8, 11)),
      heavenlyAttention,
      opportunityAffinity,
      calamityAffinity
    },
    spiritualRoot: {
      ...rootBase,
      vietnameseName: rootTwist.name,
      description: rootTwist.desc,
      purity: Math.max(25, Math.min(99, 52 + (TIER_ORDER[rootBase.rarity] ?? 0) * 10 + randInt(-7, 9) + rootTwist.purityDelta)),
      absorptionRateBonus: Number(((0.15 + (TIER_ORDER[rootBase.rarity] ?? 0) * 0.16 + Math.random() * 0.09) * rootTwist.bonusMult).toFixed(2))
    },
    bloodline: {
      ...bloodBase,
      vietnameseName: bloodTwist.name,
      description: bloodTwist.desc,
      purityPercentage: Math.max(20, Math.min(99, 40 + (TIER_ORDER[bloodBase.rarity] ?? 0) * 13 + randInt(-7, 9) + bloodTwist.purityDelta)),
      bloodlinePressure: String(Math.max(15, Math.min(99, 32 + (TIER_ORDER[bloodBase.rarity] ?? 0) * 14 + randInt(-6, 10))))
    },
    daoBone: {
      ...boneBase,
      vietnameseName: boneTwist.name,
      description: boneTwist.desc,
      comprehensionBonusPercent: Number(((0.08 + (TIER_ORDER[boneBase.rarity] ?? 0) * 0.09 + Math.random() * 0.05) * boneTwist.bonusMult).toFixed(2))
    },
    soulAptitude,
    soulAffinity: rolledSoulTrait
      ? {
          canAwakenSoul: true,
          soulExpMultiplier: 1.5,
          traitId: rolledSoulTrait.id,
          traitNameVi: rolledSoulTrait.nameVi,
          traitNameEn: rolledSoulTrait.nameEn,
          traitNameDe: rolledSoulTrait.nameDe
        }
      : undefined,
    startingArtifact: { ...artifact },
    startingOpportunity: { ...opportunity },
    startingCultivationArt: { ...cultArt },
    startingCombatArt: rank >= 1 || Math.random() < 0.7 ? { ...combatArt } : undefined
  };

  builtDestiny.soulAffinity = evaluateDestinySoulAffinity(builtDestiny);
  return builtDestiny;
}

export function getEmptyMortalDestiny(): CharacterDestiny {
  return {
    physiqueId: 'physique_mortal_none',
    physiqueName: 'Phàm Thân Sơ Khởi',
    physiqueTier: 'MORTAL',
    description: 'Thân thể phàm nhân thuần khiết, sẵn sàng đón nhận cơ duyên thiên đạo.',
    fatePattern: {
      name: 'Wandering Mortal',
      englishName: 'Wandering Mortal',
      vietnameseName: 'Phàm Nhân Vấn Đạo',
      archetypeName: 'Hành Giả Phàm Trần',
      corePhilosophy: 'Tích lũy từng bước nhỏ, lấy kiên trì bù thiên tư.',
      rarity: 'MORTAL',
      description: 'Mệnh cách bình ổn, tự tay nghịch thiên cải mệnh.'
    },
    providence: {
      score: 52,
      luck: 50,
      fortune: 52,
      comprehension: 50,
      karma: 10,
      willpower: 60,
      longevity: 55,
      affinity: 50,
      heavenlyAttention: 20,
      opportunityAffinity: 1.05,
      calamityAffinity: 0.95
    },
    spiritualRoot: {
      name: 'Five-Element Root',
      vietnameseName: 'Ngũ Hành Linh Căn',
      rarity: 'MORTAL',
      description: 'Tương thích với cả năm loại linh khí thiên địa.',
      bonusText: '+0.5 Tốc độ tụ khí',
      purity: 52,
      absorptionRateBonus: 0.15
    },
    bloodline: {
      name: 'Pure Human',
      vietnameseName: 'Nhân Tộc Thuần Huyết',
      rarity: 'MORTAL',
      description: 'Ý chí bền bỉ, không bị huyết mạch áp chế.',
      bonusText: '+5% Sinh Lực',
      purityPercentage: 45,
      bloodlinePressure: '30'
    },
    daoBone: {
      name: 'Clear Bone',
      vietnameseName: 'Thanh Minh Đạo Cốt',
      rarity: 'MORTAL',
      description: 'Tư chất cân bằng, dễ tiếp thu tâm pháp cơ bản.',
      bonusText: '+8% Tốc độ ngộ đạo',
      innateTechniqueName: 'Dẫn Khí Nhập Môn',
      comprehensionBonusPercent: 0.08
    },
    soulAptitude: {
      name: 'Calm Mind',
      vietnameseName: 'Tĩnh Tâm Linh Hồn',
      rarity: 'MORTAL',
      description: 'Thần thức vững vàng khi độ kiếp.',
      bonusText: '+15% Kháng Tâm Ma',
      divineSenseRangeMeters: 45,
      illusionResistancePercent: 15
    },
    soulAffinity: {
      canAwakenSoul: false,
      soulExpMultiplier: 0.1,
      traitNameVi: 'Phàm Hồn Phong Bế',
      traitNameEn: 'Sealed Mortal Soul',
      traitNameDe: 'Versiegelte Sterbliche Seele',
      reasonVi: 'Mệnh Cách thiếu Linh Hồn Đặc Tính hoặc Tư Chất Hồn bậc Thiên trở lên.',
      reasonEn: 'Destiny lacks an explicit Soul trait or Heaven+ Soul Aptitude.',
      reasonDe: 'Schicksal fehlt ein Seelenmerkmal oder Seelentalent ab Himmel.'
    },
    startingArtifact: {
      id: 'art_rust_mirror',
      name: 'Sealed Bronze Mirror',
      vietnameseName: 'Cổ Kính Rỉ Đồng Phong Ấn',
      rarity: 'EARTH',
      visibleRarity: 'MORTAL',
      isSealed: true,
      unsealCondition: 'Đột phá lên Trúc Cơ Đỉnh Phong',
      description: 'Tấm gương đồng cũ kỹ phủ rêu phong, tỏa ra nhiệt lượng âm ỉ kỳ lạ.'
    },
    startingOpportunity: {
      id: 'opp_herb_valley',
      name: 'Misty Herb Valley',
      vietnameseName: 'Vân Vụ Dược Cốc',
      rarity: 'EARTH',
      dangerLevel: 'LOW',
      locationHint: 'Đông Lĩnh Thanh Sơn',
      description: 'Thung lũng ẩn sau màn sương độc, nơi sinh trưởng nhiều linh thảo cổ.'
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

export function rollRandomDestiny(): CharacterDestiny {
  const all = getAllPhysiques();
  const tier = rollWeightedTier(0);
  const matching = all.filter(p => p.rarity === tier);
  const chosen = matching.length ? pick(matching) : pick(all);
  return buildDestinyFromPhysique(chosen);
}

/**
 * Generates a batch of unique destiny cards (default 3) with no duplicate
 * physiqueId, fate pattern, spiritual root, or bloodline within the same roll.
 * Slight upward weight on the 3rd slot helps ensure at least one compelling option.
 */
export function rollDestinyBatch(count = 3): CharacterDestiny[] {
  const all = getAllPhysiques();
  const usedIds = new Set<string>();
  const usedKeys = {
    fates: new Set<string>(),
    roots: new Set<string>(),
    bloods: new Set<string>()
  };
  const results: CharacterDestiny[] = [];

  for (let i = 0; i < count; i++) {
    const bias = i === count - 1 ? 3 : 0;
    const tier = rollWeightedTier(bias);
    let candidates = all.filter(p => p.rarity === tier && !usedIds.has(p.id));
    if (!candidates.length) {
      candidates = all.filter(p => !usedIds.has(p.id));
    }
    if (!candidates.length) {
      candidates = all;
    }
    const chosen = pick(candidates);
    usedIds.add(chosen.id);
    results.push(buildDestinyFromPhysique(chosen, usedKeys));
  }

  return results;
}
