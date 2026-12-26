export type LawOffenseTier = 'MINOR' | 'MODERATE' | 'SEVERE' | 'CAPITAL';

export interface LawEnforcementCase {
  id: string;
  tier: LawOffenseTier;
  caseNumber: number; // 1..50 within tier
  offenderName: string;
  titleVi: string;
  titleEn: string;
  titleDe: string;
  promptVi: string;
  promptEn: string;
  promptDe: string;
  punishmentVi: string;
  punishmentEn: string;
  punishmentDe: string;
  meritContribDelta: number;
  meritDaoDelta: number;
  meritStonesDelta: number;
  karmaMeritDelta: number;
}

export const LAW_TIER_META: Record<
  LawOffenseTier,
  {
    labelVi: string;
    labelEn: string;
    labelDe: string;
    colorClass: string;
    punishmentSummaryVi: string;
    punishmentSummaryEn: string;
    punishmentSummaryDe: string;
  }
> = {
  MINOR: {
    labelVi: 'Tội Nhẹ',
    labelEn: 'Minor Offenses',
    labelDe: 'Leichte Vergehen',
    colorClass: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    punishmentSummaryVi: 'Khấu trừ cống hiến / bổng lộc · Lao dịch khổ sai · Chép môn quy',
    punishmentSummaryEn: 'Contribution/Stipend deduction · Hard Labor · Copying Sect Rules',
    punishmentSummaryDe: 'Beitragsabzug · Zwangsarbeit · Sektenregeln abschreiben'
  },
  MODERATE: {
    labelVi: 'Tội Vừa',
    labelEn: 'Moderate Offenses',
    labelDe: 'Mittlere Vergehen',
    colorClass: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    punishmentSummaryVi: 'Tư Quá Nhai diện bích · Roi Đánh Hồn (Tiên Hình) · Giáng cấp đệ tử',
    punishmentSummaryEn: 'Wall-Facing Repentance · Soul-Whipping Lash · Rank Demotion',
    punishmentSummaryDe: 'Reueklippe · Seelenpeitsche · Rangrückstufung'
  },
  SEVERE: {
    labelVi: 'Tội Nặng',
    labelEn: 'Severe Offenses',
    labelDe: 'Schwere Vergehen',
    colorClass: 'border-orange-500/45 bg-orange-500/10 text-orange-300',
    punishmentSummaryVi: 'Phế bỏ tu vi · Thu hồi công pháp · Trục xuất tông môn · Giam cầm Hắc Lao',
    punishmentSummaryEn: 'Cripple Cultivation · Reclaim Techniques · Expulsion · Eternal Imprisonment',
    punishmentSummaryDe: 'Kultivierung brechen · Techniken einziehen · Ausschluss · Kerker'
  },
  CAPITAL: {
    labelVi: 'Tội Chết',
    labelEn: 'Capital Offenses',
    labelDe: 'Kapitalverbrechen',
    colorClass: 'border-rose-500/50 bg-rose-500/15 text-rose-300',
    punishmentSummaryVi: 'Hình thần câu diệt (Xử trảm) · Phát lệnh truy sát toàn tông môn',
    punishmentSummaryEn: 'Execution (Body & Soul Annihilation) · Sect-Wide Kill Order',
    punishmentSummaryDe: 'Hinrichtung (Körper & Seele) · Sektenweiter Tötungsbefehl'
  }
};

const SURNAMES = ['Trần', 'Lý', 'Lâm', 'Tô', 'Diệp', 'Cố', 'Tiêu', 'Hàn', 'Mạc', 'Tần', 'Bạch', 'Long', 'Thẩm', 'Nghiêm', 'La', 'Phong'];
const GIVEN_NAMES = ['Vô Kỵ', 'Thiên Minh', 'Thanh Phong', 'Tử Vân', 'Huyền Âm', 'Minh Nguyệt', 'Kiếm Tâm', 'Phi Vũ', 'Dịch Thần', 'Linh Nhi', 'Hạo Nhiên', 'Vinh Hoa', 'Minh Khải', 'Tùng Lâm', 'Tư Hằng', 'Vân Hải'];

const MINOR_VIOLATIONS: [string, string, string][] = [
  ['vắng mặt buổi điểm danh sớm', 'missing morning roll call', 'Fehlen beim Morgenappell'],
  ['bỏ bê giờ tu luyện tập thể', 'neglecting mandatory cultivation duties', 'Vernachlässigen der Kultivierungspflicht'],
  ['cãi vã gây náo loạn ở quảng trường', 'quarreling and disrupting courtyard order', 'Streit im Innenhof'],
  ['làm nứt bia đá ghi danh ngoại môn', 'damaging common sect property', 'Beschädigung von Sekteneigentum'],
  ['rời khu vực quy định quá thời hạn', 'leaving designated areas without permission', 'Unerlaubtes Verlassen des Bereichs'],
  ['ngủ gật trong giờ giảng kinh', 'sleeping through elder scripture lecture', 'Schlafen bei der Lehrstunde'],
  ['ăn vụng linh quả chưa chín ở vườn ngoài', 'snatching unripe outer-garden fruit', 'Naschen von unreifen Gartenfrüchten'],
  ['không lau dọn thạch thất đúng hẹn', 'failing to sweep meditation chamber', 'Vernachlässigte Reinigung'],
  ['nói chuyện lớn tiếng gần Tư Quá Nhai', 'shouting near Repentance Cliff', 'Lärmen an der Reueklippe'],
  ['quên nộp báo cáo tuần tra linh mạch', 'forgetting spirit-vein patrol log', 'Vergessener Patrouillenbericht']
];

const MINOR_PUNISHMENTS: [string, string, string][] = [
  ['Khấu trừ bổng lộc & điểm cống hiến tháng', 'Deduction of Contribution Points & monthly stipend', 'Abzug von Beitragspunkten & Monatslohn'],
  ['Lao dịch khổ sai quét sơn môn và gánh linh thủy', 'Hard labor sweeping the gate & carrying water', 'Zwangsarbeit am Tor und Wassertragen'],
  ['Chép lại 100 lần bản Môn Quy tông môn', 'Copying Sect Rules 100 times by hand', '100-maliges Abschreiben der Sektenregeln'],
  ['Phạt canh gác kho tạp dịch 15 ngày', '15 days guarding handyman depot', '15 Tage Depotwache'],
  ['Tự kiểm điểm và cắt nửa phần đan dược tháng', 'Self-critique & half monthly pill ration', 'Selbstkritik & halbe Pillenration']
];

const MODERATE_VIOLATIONS: [string, string, string][] = [
  ['tự ý tư đấu ngoài Diễn Võ Trường gây thương tích nhẹ', 'unauthorized private dueling causing minor injuries', 'Unerlaubtes Duell mit leichten Verletzungen'],
  ['lén hái trộm linh thảo hạ phẩm của đồng môn', 'stealing low-tier spirit herbs from fellow disciples', 'Diebstahl niederer Geisterkräuter'],
  ['tiết lộ lịch trình vận chuyển tạp vụ ra bên ngoài', 'leaking minor sect schedule information', 'Verrat kleiner Sekteninfos'],
  ['vô lễ cãi lời chấp sự và sư huynh nội môn', 'showing disrespect to senior disciples and deacons', 'Respektlosigkeit gegen Ältere'],
  ['cố tình phá hỏng lò luyện đan sơ cấp của bạn cùng phòng', 'recklessly ruining a peer alchemy cauldron', 'Beschädigung eines Alchemiekessels'],
  ['chiếm đoạt chỗ tu luyện linh mạch vượt cấp', 'usurping a higher-tier spirit-vein cushion', 'Besetzung eines höheren Meditationsplatzes'],
  ['mua bán lậu phù lục cấp thấp tại ngoại môn', 'smuggling low-tier talismans in outer sect', 'Schmuggel niederer Talismane'],
  ['dụ dỗ đệ tử mới đổi tài nguyên bất công', 'extorting newcomers in unfair resource trades', 'Ausbeutung neuer Schüler'],
  ['tự ý xông vào Dược Viên khi chưa có lệnh bài', 'trespassing in Herb Garden without token', 'Betreten des Kräutergartens ohne Marke'],
  ['che giấu hành vi tư đấu của đồng phạm', 'covering up an accomplice private duel', 'Vertuschung eines unerlaubten Duells']
];

const MODERATE_PUNISHMENTS: [string, string, string][] = [
  ['Phạt diện bích tại Tư Quá Nhai 1 năm', 'Wall-facing repentance at Repentance Cliff', 'Reuezeit an der Reueklippe'],
  ['Chịu 30 roi Tụ Hồn Tiên đánh thẳng vào thần thức', '30 lashes with the Soul-Whipping Lash', '30 Hiebe mit der Seelenpeitsche'],
  ['Giáng bậc đệ tử từ Nội Môn xuống Ngoại Môn hoặc Tạp Dịch', 'Demotion in disciple rank', 'Rückstufung im Schülerrang'],
  ['Đóng băng quyền lĩnh bổng lộc 6 tháng và phạt roi', '6-month stipend freeze plus flogging', '6 Monate Lohnstopp plus Auspeitschung'],
  ['Giam lỏng diện bích và tước lệnh bài thi đấu', 'Confinement & tournament token revocation', 'Arrest & Entzug der Turniermarke']
];

const SEVERE_VIOLATIONS: [string, string, string][] = [
  ['lén truyền dạy bí tịch công pháp tông môn cho người ngoài', 'illegally teaching sect cultivation techniques to outsiders', 'Weitergabe geheimer Sektentechniken'],
  ['cấu kết mật đàm với thế lực thù địch biên giới', 'colluding with rival forces at the border', 'Verschwörung mit feindlichen Kräften'],
  ['ám toán sát hại đồng môn để cướp pháp bảo', 'murdering a fellow disciple for treasure', 'Mord an einem Mitschüler'],
  ['phá hoại trận nhãn nhiệm vụ trọng điểm của tông môn', 'sabotaging critical sect mission formations', 'Sabotage einer wichtigen Mission'],
  ['đầu độc linh tuyền dưỡng thương trong tông', 'poisoning the sect healing spirit spring', 'Vergiftung der Heilquelle'],
  ['đánh cắp bản đồ cấm địa trấn phái', 'stealing the sect forbidden-ground map', 'Diebstahl der Sperrgebietskarte'],
  ['cố tình dẫn yêu thú bậc cao phá hủy ngoại môn', 'luring high-rank beasts into the outer sect', 'Anlocken starker Bestien'],
  ['giả mạo ngọc giản mệnh lệnh của Thái Thượng Trưởng Lão', 'forging a Grand Elder jade decree', 'Fälschung eines Ältestenbefehls'],
  ['bán đứng tung tích đội đệ tử hạch tâm đi thám hiểm', 'betraying a core disciple expedition', 'Verrat einer Kernschüler-Expedition'],
  ['bí mật tu luyện tà công hút tinh huyết đồng môn', 'practicing forbidden blood-drain arts on peers', 'Verbotene Blutkünste an Mitschülern']
];

const SEVERE_PUNISHMENTS: [string, string, string][] = [
  ['Phế bỏ đan điền, chặt đứt kinh mạch biến thành phàm nhân', 'Cripple cultivation (shatter dantian & meridians)', 'Kultivierung zerstören (Dantian brechen)'],
  ['Dùng bí thuật tẩy sạch ký ức công pháp cốt lõi', 'Reclaim core techniques via memory-erasing art', 'Kerntechniken gewaltsam zurückfordern'],
  ['Gạch tên khỏi tông phổ, trục xuất vĩnh viễn khỏi tông môn', 'Permanent expulsion from the sect registry', 'Dauerhafter Ausschluss aus der Sekte'],
  ['Giam cầm vĩnh viễn dưới Hắc Lao Trấn Ma Tháp', 'Eternal imprisonment in Dark Dungeon / Demon Tower', 'Ewige Haft im Dunkelkerker'],
  ['Phế tu vi và thu hồi toàn bộ bí tịch đã truyền', 'Cripple cultivation & reclaim all sect scriptures', 'Kultivierung brechen & Schriften einziehen']
];

const CAPITAL_VIOLATIONS: [string, string, string][] = [
  ['phản bội và ám sát sư tôn cùng trưởng lão hộ pháp', 'betraying and murdering master and sect elders', 'Verrat und Mord an Meister und Ältesten'],
  ['mở đại trận dẫn quân địch đồ sát đệ tử bản tông', 'opening the sect array for enemies to slaughter disciples', 'Öffnen der Formation für feindliches Massaker'],
  ['đánh cắp chí bảo trấn phái rồi mưu phản lập giáo riêng', 'stealing the sect supreme treasure in open rebellion', 'Diebstahl des höchsten Sektenschatzes'],
  ['phát động phản loạn lật đổ Chưởng Môn giữa đại điển', 'inciting armed rebellion against the Sect Leader', 'Aufstand gegen den Sektenführer'],
  ['tế sống hàng trăm đệ tử để luyện ma đan cấm kỵ', 'sacrificing hundreds of disciples to refine a demonic pill', 'Opferung hunderter Schüler für eine Dämonenpille'],
  ['phá hủy hoàn toàn linh mạch tổ sơn tông môn', 'permanently shattering the ancestral spirit vein', 'Zerstörung der Ahnen-Geisterader'],
  ['cấu kết ma tôn ngoại vực mưu diệt cả chín ngọn chủ phong', 'conspiring with foreign demons to annihilate all nine peaks', 'Pakt mit fremden Dämonen zur Vernichtung der Sekte'],
  ['trọng thương Chưởng Môn bằng cổ độc tuyệt mệnh', 'striking the Sect Leader with fatal ancient venom', 'Vergiftung des Sektenführers'],
  ['phóng thích ma đầu ngàn năm khỏi Trấn Ma Tháp', 'unsealing an ancient fiend beneath the Suppression Tower', 'Befreiung eines uralten Dämons'],
  ['đốt cháy Tàng Kinh Các thiêu rụi truyền thừa vạn năm', 'burning the Scripture Hall to erase ten-thousand-year heritage', 'Niederbrennen der Schriftenhalle']
];

const CAPITAL_PUNISHMENTS: [string, string, string][] = [
  ['Xử trảm hình thần câu diệt tại Đài Hành Hình', 'Public execution — complete body and soul annihilation', 'Hinrichtung — Vernichtung von Körper & Seele'],
  ['Phát lệnh truy sát toàn tông môn với tiền thưởng cực cao', 'Issue sect-wide Kill Order with high bounty', 'Sektenweiter Tötungsbefehl mit Kopfgeld'],
  ['Trói trên Cột Thiên Lôi chịu cửu lôi tru hồn đến tan biến', 'Bind to Heaven-Thunder Pillar until soul disperses', 'Hinrichtung an der Himmelssäule'],
  ['Diệt hồn phách và truy nã toàn bộ đồng đảng phản tông', 'Annihilate soul & hunt all traitorous accomplices', 'Seelenvernichtung & Jagd auf Komplizen'],
  ['Tước bỏ danh tính, hành quyết trước bia tổ sư và treo thưởng truy sát', 'Execute before ancestral stele & issue kill order', 'Hinrichtung vor Ahnenstele & Kopfgeld']
];

function buildTierCases(
  tier: LawOffenseTier,
  violations: [string, string, string][],
  punishments: [string, string, string][],
  rewards: { contrib: number; dao: number; stones: number; karma: number }
): LawEnforcementCase[] {
  const cases: LawEnforcementCase[] = [];
  for (let i = 0; i < 50; i++) {
    const v = violations[i % violations.length];
    const p = punishments[Math.floor(i / violations.length) % punishments.length];
    const s = SURNAMES[(i * 3 + tier.length) % SURNAMES.length];
    const g = GIVEN_NAMES[(i * 5 + Math.floor(i / 4) + tier.length) % GIVEN_NAMES.length];
    const offenderName = `${s} ${g}`;
    const caseNum = i + 1;
    const scale = 1 + (i % 5) * 0.08;
    const tierVi = LAW_TIER_META[tier].labelVi;
    const tierEn = LAW_TIER_META[tier].labelEn;
    const tierDe = LAW_TIER_META[tier].labelDe;

    cases.push({
      id: `law_${tier.toLowerCase()}_${caseNum}`,
      tier,
      caseNumber: caseNum,
      offenderName,
      titleVi: `Hồ Sơ #${caseNum}: ${offenderName}`,
      titleEn: `Case #${caseNum}: ${offenderName}`,
      titleDe: `Fall #${caseNum}: ${offenderName}`,
      promptVi: `Đệ tử ${offenderName} bị phát hiện ${v[0]} (Vụ án ${tierVi} #${caseNum}/50). Chấp Pháp Đường nên phán quyết ra sao?`,
      promptEn: `Disciple ${offenderName} was caught ${v[1]} (${tierEn} #${caseNum}/50). How should the Disciplinary Hall rule?`,
      promptDe: `Schüler ${offenderName} wurde ertappt: ${v[2]} (${tierDe} #${caseNum}/50). Wie soll die Disziplinarhalle urteilen?`,
      punishmentVi: p[0],
      punishmentEn: p[1],
      punishmentDe: p[2],
      meritContribDelta: Math.round(rewards.contrib * scale),
      meritDaoDelta: Math.round(rewards.dao * scale),
      meritStonesDelta: Math.round(rewards.stones * scale),
      karmaMeritDelta: rewards.karma
    });
  }
  return cases;
}

export const LAW_CASES_BY_TIER: Record<LawOffenseTier, LawEnforcementCase[]> = {
  MINOR: buildTierCases('MINOR', MINOR_VIOLATIONS, MINOR_PUNISHMENTS, { contrib: 80, dao: 45, stones: 90, karma: 2 }),
  MODERATE: buildTierCases('MODERATE', MODERATE_VIOLATIONS, MODERATE_PUNISHMENTS, { contrib: 180, dao: 110, stones: 240, karma: 5 }),
  SEVERE: buildTierCases('SEVERE', SEVERE_VIOLATIONS, SEVERE_PUNISHMENTS, { contrib: 420, dao: 260, stones: 620, karma: 10 }),
  CAPITAL: buildTierCases('CAPITAL', CAPITAL_VIOLATIONS, CAPITAL_PUNISHMENTS, { contrib: 950, dao: 580, stones: 1500, karma: 20 })
};

export const ALL_LAW_CASES: LawEnforcementCase[] = [
  ...LAW_CASES_BY_TIER.MINOR,
  ...LAW_CASES_BY_TIER.MODERATE,
  ...LAW_CASES_BY_TIER.SEVERE,
  ...LAW_CASES_BY_TIER.CAPITAL
];

export interface LawVerdictOption {
  id: string;
  labelVi: string;
  labelEn: string;
  labelDe: string;
  isCorrect: boolean;
}

const PUNISHMENTS_BY_TIER: Record<LawOffenseTier, [string, string, string][]> = {
  MINOR: MINOR_PUNISHMENTS,
  MODERATE: MODERATE_PUNISHMENTS,
  SEVERE: SEVERE_PUNISHMENTS,
  CAPITAL: CAPITAL_PUNISHMENTS
};

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generates 4 deterministic verdict options (1 correct punishment for this case
 * + 3 plausible distractors sampled from the other 3 offense tiers).
 */
export function getLawCaseOptions(lawCase: LawEnforcementCase): LawVerdictOption[] {
  const seed = hashSeed(lawCase.id);
  const correct: LawVerdictOption = {
    id: `${lawCase.id}_opt_correct`,
    labelVi: lawCase.punishmentVi,
    labelEn: lawCase.punishmentEn,
    labelDe: lawCase.punishmentDe,
    isCorrect: true
  };

  const otherTiers = (['MINOR', 'MODERATE', 'SEVERE', 'CAPITAL'] as LawOffenseTier[]).filter(
    t => t !== lawCase.tier
  );

  const distractors: LawVerdictOption[] = otherTiers.map((t, idx) => {
    const pool = PUNISHMENTS_BY_TIER[t];
    const picked = pool[(seed + idx * 7 + lawCase.caseNumber) % pool.length];
    return {
      id: `${lawCase.id}_opt_d_${t.toLowerCase()}`,
      labelVi: picked[0],
      labelEn: picked[1],
      labelDe: picked[2],
      isCorrect: false
    };
  });

  const all = [correct, ...distractors];
  // Deterministic Fisher-Yates shuffle based on case id hash
  let s = seed;
  for (let i = all.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = all[i];
    all[i] = all[j];
    all[j] = tmp;
  }
  return all;
}

export function getLawWrongPenalty(lawCase: LawEnforcementCase): {
  contribPenalty: number;
  karmaPenalty: number;
} {
  return {
    contribPenalty: Math.max(10, Math.round(lawCase.meritContribDelta * 0.35)),
    karmaPenalty: Math.max(1, Math.round(lawCase.karmaMeritDelta * 0.5))
  };
}

export function pickRandomLawCaseForTier(
  tier: LawOffenseTier,
  excludeId?: string
): LawEnforcementCase {
  const pool = LAW_CASES_BY_TIER[tier];
  const filtered = excludeId ? pool.filter(c => c.id !== excludeId) : pool;
  const source = filtered.length > 0 ? filtered : pool;
  return source[Math.floor(Math.random() * source.length)];
}

