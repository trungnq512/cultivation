import { AppLanguage, CultivatorState, InventoryItem } from '../../types/cultivation';
import { CoreType } from '../cores/types';
import { JourneyMapId, resolveOpportunityDestination } from '../providence/unlockRegistry';
import { getAllPhysiques } from '../physique/registry';
import { calculateCultivatorStats } from '../physique/stat-engine';
import {
  AptitudePillTierPercent,
  createAptitudePillItem
} from '../providence/aptitudeSystem';
import arenaWildernessBg from '../../assets/images/arena_wilderness_bg_1798254073738.jpg';
import journeyJadeSeaBg from '../../assets/images/journey_celestial_jade_sea_1798261248080.jpg';
import journeyStarfieldBg from '../../assets/images/journey_abyssal_starfield_1798261245988.jpg';
import journeyVoidRiftBg from '../../assets/images/journey_crimson_void_rift_1798261249123.jpg';
import journeyAstralExpanseBg from '../../assets/images/journey_astral_expanse_1798261250427.jpg';

export type JourneyEncounterKind = 'EVENT' | 'BEAST' | 'NPC' | 'DESTINY_LUCKY';

export interface JourneyMapDef {
  id: JourneyMapId;
  nameVi: string;
  nameEn: string;
  nameDe: string;
  spaceZoneVi: string;
  spaceZoneEn: string;
  spaceZoneDe: string;
  descVi: string;
  descEn: string;
  descDe: string;
  backdropSrc: string;
  minHighestMajor: number;
  baseExpScale: number;
  baseStoneScale: number;
  rarityTier: 'MORTAL' | 'EARTH' | 'HEAVEN' | 'SAINT' | 'IMMORTAL';
  dominantAffinities: string;
  specialLootHintVi: string;
  specialLootHintEn: string;
  specialLootHintDe: string;
}

export const JOURNEY_MAPS: JourneyMapDef[] = [
  {
    id: 'map_mortal_wilderness',
    nameVi: 'Phàm Trần Hoang Dã',
    nameEn: 'Mortal Wilderness',
    nameDe: 'Sterbliche Wildnis',
    spaceZoneVi: 'Ngoại Vi Cửu Châu · Linh Mạch Sơ Khai',
    spaceZoneEn: 'Nine Provinces Fringe · Dormant Leylines',
    spaceZoneDe: 'Rand der Neun Provinzen · Erste Kraftlinien',
    descVi: 'Vùng sơn lâm giao thoa giữa phàm trần và tu tiên giới, thích hợp tìm tán tu truyền thừa, linh thảo dại và dấu tích cơ duyên nhập môn.',
    descEn: 'Borderland between mortal valleys and the Dao, rich in wandering hermits, wild herbs, and introductory destiny trails.',
    descDe: 'Grenzland zwischen sterblichen Tälern und dem Dao, reich an Einsiedlern und ersten Schicksalsspuren.',
    backdropSrc: arenaWildernessBg,
    minHighestMajor: 0,
    baseExpScale: 1.0,
    baseStoneScale: 1.0,
    rarityTier: 'MORTAL',
    dominantAffinities: 'Luck · Karma',
    specialLootHintVi: 'Mảnh Cổ Tịch, Thảo Dược, Cơ Duyên Nhập Môn',
    specialLootHintEn: 'Hermit Notes, Spirit Herbs, Mortal Opportunities',
    specialLootHintDe: 'Einsiedlernotizen, Kräuter, Sterbliche Gelegenheiten'
  },
  {
    id: 'map_celestial_jade_sea',
    nameVi: 'Bích Hải Tiên Đảo',
    nameEn: 'Celestial Jade Sea',
    nameDe: 'Himmlisches Jademeer',
    spaceZoneVi: 'Thiên Hải Quần Đảo · Vân Vụ Không Vực',
    spaceZoneEn: 'Sky Archipelago · Jade Mist Orbit',
    spaceZoneDe: 'Himmelsarchipel · Jadenebel-Orbit',
    descVi: 'Biển mây lơ lửng nơi các tiên đảo trôi dạt giữa tầng khí quyển, ẩn chứa dược viên cổ và long cung thất lạc.',
    descEn: 'Floating immortal isles suspended in luminous jade mist above calm celestial waters, hiding ancient pill gardens.',
    descDe: 'Schwebende Inseln im Jadenebel über himmlischen Wassern mit uralten Pillengärten.',
    backdropSrc: journeyJadeSeaBg,
    minHighestMajor: 1,
    baseExpScale: 2.2,
    baseStoneScale: 2.1,
    rarityTier: 'EARTH',
    dominantAffinities: 'Opportunity · Luck',
    specialLootHintVi: 'Đan Dược Địa Giai, Thức Tỉnh Thể Chất, +Lượt Thiên Mệnh',
    specialLootHintEn: 'Earth Elixirs, Physique Sparks, Destiny Rolls',
    specialLootHintDe: 'Erd-Elixiere, Körper-Funken, Schicksalswürfe'
  },
  {
    id: 'map_abyssal_starfield',
    nameVi: 'Tinh Hải Thâm Uyên',
    nameEn: 'Abyssal Starfield',
    nameDe: 'Abgründiges Sternenfeld',
    spaceZoneVi: 'Ngoại Vực Tinh Không · Ngân Hà Cổ Đạo',
    spaceZoneEn: 'Outer Space Starfield · Ancient Star-Bridge',
    spaceZoneDe: 'Weltraum-Sternenfeld · Uralte Sternenbrücke',
    descVi: 'Con đường đá cổ vắt ngang tinh vân ngoài vũ trụ, nơi các tinh quân thượng cổ để lại kiếm bi, cổ trận và Đàn Thiên Mệnh.',
    descEn: 'Ancient rune-carved stone bridges spanning deep cosmic nebulae, dotted with sword steles and Starlight Destiny Altars.',
    descDe: 'Runenbrücken durch kosmische Nebel mit Schwertstelen und Schicksalsaltären.',
    backdropSrc: journeyStarfieldBg,
    minHighestMajor: 2,
    baseExpScale: 4.5,
    baseStoneScale: 4.2,
    rarityTier: 'HEAVEN',
    dominantAffinities: 'Heaven Attention · Opportunity',
    specialLootHintVi: 'Tinh Quang Đàn (Thiên Mệnh), Cổ Kiếm Bi, Hồn Châu',
    specialLootHintEn: 'Starlight Destiny Altars, Sword Steles, Soul Orbs',
    specialLootHintDe: 'Sternen-Altäre, Schwertstelen, Seelenkugeln'
  },
  {
    id: 'map_crimson_void_rift',
    nameVi: 'Xích Hư Không Khe Nứt',
    nameEn: 'Crimson Void Rift',
    nameDe: 'Purpurroter Leerenriss',
    spaceZoneVi: 'Hư Không Ngoại Giới · Hỗn Độn Biên Giới',
    spaceZoneEn: 'Outer Void Rift · Chaotic Space Tear',
    spaceZoneDe: 'Äußerer Leerenriss · Chaotischer Raumspalt',
    descVi: 'Vết nứt không gian rực lửa giữa thái hư, quy tụ dị thú hư không, tà tu cổ đại và huyết tinh cô đọng của vạn tộc.',
    descEn: 'A blazing tear in deep space where void beasts, ancient rogues, and condensed bloodline crystals drift amid chaos.',
    descDe: 'Ein brennender Riss im tiefen Raum mit Leerenbestien und Blutlinien-Kristallen.',
    backdropSrc: journeyVoidRiftBg,
    minHighestMajor: 3,
    baseExpScale: 8.5,
    baseStoneScale: 7.5,
    rarityTier: 'SAINT',
    dominantAffinities: 'Karma · Calamity vs Opportunity',
    specialLootHintVi: 'Huyết Mạch Thức Tỉnh, Đan Thánh Cấp, +2 Thiên Mệnh',
    specialLootHintEn: 'Bloodline Awakenings, Saint Pills, +2 Destiny Rolls',
    specialLootHintDe: 'Blutlinien-Erwachen, Heiligenpillen, +2 Würfe'
  },
  {
    id: 'map_astral_tribulation',
    nameVi: 'Thiên Kiếp Tinh Vực',
    nameEn: 'Astral Tribulation Expanse',
    nameDe: 'Astrale Trübsalweite',
    spaceZoneVi: 'Cửu Trùng Tinh Khung · Thái Cổ Lôi Hải',
    spaceZoneEn: 'Ninefold Astral Dome · Primordial Storm Sea',
    spaceZoneDe: 'Neunfacher Astraldom · Urzeitliches Sturmmeer',
    descVi: 'Tầng không gian cao nhất tiếp giáp Thiên Đạo, sét tinh hà giáng xuống quanh những cổng vòm đổ nát. Thử thách cực hạn đổi lấy tiên duyên tối thượng.',
    descEn: 'The highest celestial stratum brushing against Heavenly Dao itself, where lightning-wreathed arches grant immortal providence.',
    descDe: 'Die höchste Himmelszone nahe dem Dao selbst, in der Blitzbögen unsterbliche Vorsehung verleihen.',
    backdropSrc: journeyAstralExpanseBg,
    minHighestMajor: 4,
    baseExpScale: 15.0,
    baseStoneScale: 13.0,
    rarityTier: 'IMMORTAL',
    dominantAffinities: 'Heaven Attention · Luck · Karma',
    specialLootHintVi: 'Thiên Mệnh Thần Đàn, Đan Phá Cảnh Cực Phẩm, Tiên Thể',
    specialLootHintEn: 'Supreme Destiny Altar, Apex Pills, Immortal Physiques',
    specialLootHintDe: 'Höchster Schicksalsaltar, Spitzenpillen, Unsterbliche Körper'
  }
];

export interface JourneyChoiceOption {
  id: string;
  labelVi: string;
  labelEn: string;
  labelDe: string;
  hintVi: string;
  hintEn: string;
  hintDe: string;
  riskTag: 'SAFE' | 'BALANCED' | 'HIGH_RISK' | 'KARMA_GOOD' | 'KARMA_DARK';
  successChancePct: number;
}

export interface JourneyEncounter {
  id: string;
  kind: JourneyEncounterKind;
  titleVi: string;
  titleEn: string;
  titleDe: string;
  descVi: string;
  descEn: string;
  descDe: string;
  driverTagVi: string;
  driverTagEn: string;
  driverTagDe: string;
  syncedOpportunityId?: string;
  choices: JourneyChoiceOption[];
}

export interface JourneyResolutionResult {
  success: boolean;
  headlineVi: string;
  headlineEn: string;
  headlineDe: string;
  expGain: number;
  coreTarget: CoreType;
  stonesDelta: number;
  daoPointsDelta: number;
  luckDelta: number;
  karmaDelta: number;
  heavenAttentionDelta: number;
  opportunityDelta: number;
  destinyRollsAdded: number;
  aptitudePillPercent?: AptitudePillTierPercent;
  unlockedPhysiqueId?: string;
  unlockedPhysiqueName?: { vi: string; en: string };
  completedOpportunityId?: string;
  lootItem?: InventoryItem;
}

export function getCultivatorProvidenceNumbers(cultivator: CultivatorState) {
  const p = cultivator.destiny?.providence;
  return {
    luck: p?.luck ?? p?.fortune ?? 50,
    karma: p?.karma ?? 0,
    heavenlyAttention: p?.heavenlyAttention ?? 30,
    opportunityAffinity: p?.opportunityAffinity ?? 1.0,
    calamityAffinity: p?.calamityAffinity ?? 1.0
  };
}

/**
 * Generates a weighted Space/Realm Encounter for step 1..10 based on the selected map
 * and the player's Karma, Luck, Heavenly Attention, Opportunity, and Calamity affinities.
 */
export function generateJourneyEncounter(
  map: JourneyMapDef,
  cultivator: CultivatorState,
  stepIndex: number
): JourneyEncounter {
  const prov = getCultivatorProvidenceNumbers(cultivator);

  // Check if player's Starting Opportunity aligns with this map
  const startOpp = cultivator.destiny?.startingOpportunity;
  const syncedDest = startOpp ? resolveOpportunityDestination(startOpp.id, startOpp.rarity) : null;
  const completedOpps = cultivator.journeyState?.completedOpportunityIds || [];
  const canMeetStartOpp = Boolean(
    startOpp &&
      syncedDest &&
      syncedDest.journeyMapId === map.id &&
      !completedOpps.includes(startOpp.id) &&
      (stepIndex >= 6 || Math.random() < 0.25)
  );

  const stats = calculateCultivatorStats(cultivator);

  // Dynamic weights influenced by Providence + Unified Stats (Divine Sense & Fortune Drop)
  const destinyWeight = Math.max(
    8,
    Math.round(
      14 +
        (prov.luck - 50) * 0.25 +
        (prov.opportunityAffinity - 1) * 14 +
        (stats.fortuneDropPercent || 0) * 0.12 +
        Math.min(10, Math.round(((stats.divineSense || 40) - 40) * 0.02)) +
        (stepIndex === 10 ? 22 : 0)
    )
  );
  const beastWeight = Math.max(
    18,
    Math.round(32 + (prov.calamityAffinity - 1) * 18 + (prov.heavenlyAttention - 40) * 0.15)
  );
  const npcWeight = Math.max(15, Math.round(26 + Math.max(-10, prov.karma) * 0.18));
  const eventWeight = Math.max(18, 28 + Math.round((prov.luck - 50) * 0.1));

  let kind: JourneyEncounterKind;
  if (canMeetStartOpp) {
    kind = 'DESTINY_LUCKY';
  } else {
    const total = destinyWeight + beastWeight + npcWeight + eventWeight;
    let r = Math.random() * total;
    if (r < destinyWeight) kind = 'DESTINY_LUCKY';
    else if ((r -= destinyWeight) < beastWeight) kind = 'BEAST';
    else if ((r -= beastWeight) < npcWeight) kind = 'NPC';
    else kind = 'EVENT';
  }

  const luckBoost = Math.round(
    (prov.luck - 50) * 0.35 +
      (prov.opportunityAffinity - 1) * 12 +
      (stats.fortuneDropPercent || 0) * 0.14 +
      ((stats.comprehensionRatePercent || 100) - 100) * 0.08 +
      (stats.evasionPercent || 0) * 0.15
  );
  const karmaBoost = Math.round(Math.min(20, Math.max(-15, prov.karma * 0.22)));
  const heavenPenalty = Math.round(Math.max(0, (prov.heavenlyAttention - 55) * 0.15));

  const clampPct = (v: number) => Math.max(22, Math.min(97, Math.round(v)));

  if (kind === 'DESTINY_LUCKY') {
    if (canMeetStartOpp && startOpp) {
      return {
        id: `enc_opp_${startOpp.id}_${Date.now()}`,
        kind: 'DESTINY_LUCKY',
        syncedOpportunityId: startOpp.id,
        titleVi: `Tiên Duyên Tương Phùng: ${startOpp.vietnameseName}`,
        titleEn: `Fated Encounter: ${startOpp.name}`,
        titleDe: `Schicksalsbegegnung: ${startOpp.name}`,
        descVi: `Giữa tầng không gian [${map.nameVi}], thần thức bạn cộng hưởng mạnh mẽ với dấu ấn [${startOpp.vietnameseName}]. Phúc Duyên (${prov.luck}) và Cơ Duyên (${prov.opportunityAffinity}x) đã mở khóa lối vào bí ẩn!`,
        descEn: `Deep within [${map.nameEn}], your destiny resonance locks onto [${startOpp.name}]. Your Luck (${prov.luck}) and Opportunity (${prov.opportunityAffinity}x) reveal the hidden seal!`,
        descDe: `In [${map.nameDe}] resoniert dein Schicksal mit [${startOpp.name}]. Glück (${prov.luck}) öffnet das Siegel!`,
        driverTagVi: `Đồng Bộ Thiên Mệnh · Phúc Duyên ${prov.luck}`,
        driverTagEn: `Synced Opportunity · Luck ${prov.luck}`,
        driverTagDe: `Synchronisierte Gelegenheit · Glück ${prov.luck}`,
        choices: [
          {
            id: 'unlock_opp_altar',
            labelVi: 'Khai Mở Cơ Duyên Tối Thượng',
            labelEn: 'Unseal Supreme Opportunity',
            labelDe: 'Höchste Gelegenheit entsiegeln',
            hintVi: 'Nhận Lượt Thiên Mệnh, hoàn thành Tiên Duyên Khởi Điểm & đột phá cảm ngộ',
            hintEn: 'Claim Destiny Rolls, complete Starting Opportunity & gain huge EXP',
            hintDe: 'Erhalte Schicksalswürfe und schließe die Startgelegenheit ab',
            riskTag: 'KARMA_GOOD',
            successChancePct: clampPct(78 + luckBoost)
          },
          {
            id: 'refine_quietly',
            labelVi: 'Thu Nạp Tinh Hoa An Toàn',
            labelEn: 'Safely Absorb Residual Essence',
            labelDe: 'Restessenz sicher aufnehmen',
            hintVi: 'Chắc chắn thu thập Linh Thạch, Đạo Điểm và +3 Phúc Duyên',
            hintEn: 'Guaranteed Spirit Stones, Dao Points & +3 Luck',
            hintDe: 'Garantierte Geiststeine, Dao-Punkte & +3 Glück',
            riskTag: 'SAFE',
            successChancePct: 100
          }
        ]
      };
    }

    return {
      id: `enc_destiny_${stepIndex}_${Date.now()}`,
      kind: 'DESTINY_LUCKY',
      titleVi: 'Tinh Quang Thiên Mệnh Cổ Đàn',
      titleEn: 'Astral Destiny Resonance Altar',
      titleDe: 'Astraler Schicksalsaltar',
      descVi: `Một tòa cổ đàn trôi nổi giữa [${map.spaceZoneVi}] phát ra ánh sao ngũ sắc. Chỉ những tu sĩ có Phúc Duyên hoặc Thiên Đạo Chú Ý mới nhìn thấy ấn ký ẩn.`,
      descEn: `An ancient jade altar drifts silently through [${map.spaceZoneEn}], humming with primordial starlight visible only to high Luck & Heaven Attention.`,
      descDe: `Ein uralter Altar schwebt durch [${map.spaceZoneDe}] und strahlt nur für hohes Glück.`,
      driverTagVi: `Phúc Duyên ${prov.luck} · Cơ Duyên ${prov.opportunityAffinity}x`,
      driverTagEn: `Luck ${prov.luck} · Opportunity ${prov.opportunityAffinity}x`,
      driverTagDe: `Glück ${prov.luck} · Gelegenheit ${prov.opportunityAffinity}x`,
      choices: [
        {
          id: 'offer_karma_pray',
          labelVi: 'Khởi Động Đàn Thiên Mệnh',
          labelEn: 'Activate Destiny Altar',
          labelDe: 'Schicksalsaltar aktivieren',
          hintVi: 'Cơ hội nhận +1 Lượt Thiên Mệnh, Khai ngộ Thể Chất & Thưởng lớn',
          hintEn: 'Chance for +1 Destiny Roll, Physique spark & high Core EXP',
          hintDe: 'Chance auf +1 Schicksalswurf, Körperfunke & viel EXP',
          riskTag: 'HIGH_RISK',
          successChancePct: clampPct(58 + luckBoost + karmaBoost * 0.4)
        },
        {
          id: 'gather_stardust',
          labelVi: 'Nhặt Tinh Trần Quanh Đàn',
          labelEn: 'Collect Ambient Starlight Shards',
          labelDe: 'Sternenstaub einsammeln',
          hintVi: 'An toàn nhận Linh Thạch, Đan Dược & tăng nhẹ Phúc Duyên',
          hintEn: 'Safe Spirit Stones, Elixir & mild Luck boost',
          hintDe: 'Sicher Geiststeine, Elixier & etwas Glück',
          riskTag: 'SAFE',
          successChancePct: 100
        }
      ]
    };
  }

  if (kind === 'BEAST') {
    const beastNames =
      map.rarityTier === 'IMMORTAL'
        ? { vi: 'Thái Cổ Tinh Không Long Tướng', en: 'Primordial Astral Dragon Warden', de: 'Ur-Astraldrache' }
        : map.rarityTier === 'SAINT'
        ? { vi: 'Hư Không Phệ Tinh Thú', en: 'Void Star-Devourer', de: 'Leeren-Sternenfresser' }
        : map.rarityTier === 'HEAVEN'
        ? { vi: 'Ngân Hà Lôi Giao', en: 'Star-Bridge Thunder Wyrm', de: 'Sternenbrücken-Donnerwyrm' }
        : map.rarityTier === 'EARTH'
        ? { vi: 'Bích Hải Huyền Quy', en: 'Celestial Jade Tortoise', de: 'Himmlische Jadeschildkröte' }
        : { vi: 'Xích Lĩnh Yêu Hổ', en: 'Crimson Ridge Fiend Tiger', de: 'Purpurkamm-Dämonentiger' };

    return {
      id: `enc_beast_${stepIndex}_${Date.now()}`,
      kind: 'BEAST',
      titleVi: `Chạm Trán Dị Thú: ${beastNames.vi}`,
      titleEn: `Space Beast Ambush: ${beastNames.en}`,
      titleDe: `Raumbestien-Überfall: ${beastNames.de}`,
      descVi: `Kiếp Nạn (${prov.calamityAffinity}x) và Thiên Đạo Chú Ý (${prov.heavenlyAttention}) thu hút [${beastNames.vi}] lao ra từ tầng mây xoáy!`,
      descEn: `Your Calamity (${prov.calamityAffinity}x) and Heaven Attention (${prov.heavenlyAttention}) draw [${beastNames.en}] out from the cosmic mist!`,
      descDe: `Katastrophenwert (${prov.calamityAffinity}x) und Himmelsblick (${prov.heavenlyAttention}) locken [${beastNames.de}] an!`,
      driverTagVi: `Thiên Đạo Chú Ý ${prov.heavenlyAttention} · Kiếp Nạn ${prov.calamityAffinity}x`,
      driverTagEn: `Heaven Attention ${prov.heavenlyAttention} · Calamity ${prov.calamityAffinity}x`,
      driverTagDe: `Himmelsblick ${prov.heavenlyAttention} · Katastrophe ${prov.calamityAffinity}x`,
      choices: [
        {
          id: 'slay_beast',
          labelVi: 'Xuất Thủ Trảm Thú Đoạt Đan',
          labelEn: 'Strike Boldly for Beast Core',
          labelDe: 'Kühn für Bestienkern angreifen',
          hintVi: 'Thưởng lớn Thể Tu/Khí Tu EXP, Yêu Đan & Thịt Dị Thú',
          hintEn: 'High Body/Sword EXP, Soul Orb & Beast Meat',
          hintDe: 'Viel Körper-/Schwert-EXP, Seelenkugel & Fleisch',
          riskTag: 'HIGH_RISK',
          successChancePct: clampPct(62 + luckBoost - heavenPenalty)
        },
        {
          id: 'soothe_beast',
          labelVi: 'Vận Nhân Quả Cảm Hóa Rút Lui',
          labelEn: 'Pacify with Karma & Evade',
          labelDe: 'Mit Karma besänftigen',
          hintVi: 'Dùng Nhân Quả hóa giải xung đột, nhận +2 Nhân Quả & Hồn Tu EXP',
          hintEn: 'Harmonize aura via Karma (+2 Karma & Soul EXP)',
          hintDe: 'Konflikt durch Karma lösen (+2 Karma & Seelen-EXP)',
          riskTag: 'KARMA_GOOD',
          successChancePct: clampPct(74 + karmaBoost)
        }
      ]
    };
  }

  if (kind === 'NPC') {
    const isDarkNpc = prov.karma < 0 && Math.random() < 0.55;
    if (isDarkNpc) {
      return {
        id: `enc_npc_dark_${stepIndex}_${Date.now()}`,
        kind: 'NPC',
        titleVi: 'Gặp Gỡ Ma Tu Đoạt Bảo Ngoại Vực',
        titleEn: 'Rogue Void Cultivator Crossroad',
        titleDe: 'Abtrünniger Leeren-Kultivierer',
        descVi: `Một tán tu mang sát khí nồng đậm đang canh giữ túi trữ vật rách nát bên dòng tinh vân. Nhân Quả (${prov.karma}) của bạn khiến đối phương dè chừng.`,
        descEn: `A battle-scarred rogue cultivator guards a glowing storage pouch near the nebula edge, eyeing your Karma (${prov.karma}).`,
        descDe: `Ein gezeichneter Abtrünniger bewacht einen Leuchtbeutel und prüft dein Karma (${prov.karma}).`,
        driverTagVi: `Nhân Quả ${prov.karma} · Phúc Duyên ${prov.luck}`,
        driverTagEn: `Karma ${prov.karma} · Luck ${prov.luck}`,
        driverTagDe: `Karma ${prov.karma} · Glück ${prov.luck}`,
        choices: [
          {
            id: 'trade_fairly',
            labelVi: 'Bình Tâm Giao Dịch & Kết Thiện Duyên',
            labelEn: 'Trade Fairly & Form Bond',
            labelDe: 'Fair handeln & Bindung knüpfen',
            hintVi: 'Nhận Đạo Điểm, +3 Nhân Quả & giảm Thiên Đạo Chú Ý',
            hintEn: 'Gain Dao Points, +3 Karma & soothe Heaven Attention',
            hintDe: 'Dao-Punkte, +3 Karma & ruhiger Himmelsblick',
            riskTag: 'KARMA_GOOD',
            successChancePct: 100
          },
          {
            id: 'seize_pouch',
            labelVi: 'Ra Tay Đoạt Bảo Túi',
            labelEn: 'Ambush & Seize Spoils',
            labelDe: 'Überfallen & Beute greifen',
            hintVi: 'Linh Thạch cực lớn nhưng giảm Nhân Quả & tăng Thiên Đạo Chú Ý',
            hintEn: 'Massive Spirit Stones at cost of Karma & higher Heaven Attention',
            hintDe: 'Viele Geiststeine gegen Karma-Verlust & mehr Himmelsblick',
            riskTag: 'KARMA_DARK',
            successChancePct: clampPct(60 + luckBoost)
          }
        ]
      };
    }

    return {
      id: `enc_npc_sage_${stepIndex}_${Date.now()}`,
      kind: 'NPC',
      titleVi: 'Kỳ Ngộ Tán Tiên Lãng Du',
      titleEn: 'Wandering Star-Gazing Elder',
      titleDe: 'Wandernder Sternenweiser',
      descVi: `Một vị tiền bối áo bào tinh văn đang quan sát thiên cơ tại [${map.nameVi}]. Thiện duyên (${prov.karma}) khiến lão giả khẽ gật đầu.`,
      descEn: `An ancient robe-clad elder sits observing celestial currents in [${map.nameEn}], sensing your Karma (${prov.karma}).`,
      descDe: `Ein uralter Weiser beobachtet die Himmelsströme in [${map.nameDe}] und bemerkt dein Karma (${prov.karma}).`,
      driverTagVi: `Nhân Quả ${prov.karma} · Cơ Duyên ${prov.opportunityAffinity}x`,
      driverTagEn: `Karma ${prov.karma} · Opportunity ${prov.opportunityAffinity}x`,
      driverTagDe: `Karma ${prov.karma} · Gelegenheit ${prov.opportunityAffinity}x`,
      choices: [
        {
          id: 'ask_guidance',
          labelVi: 'Cung Kính Thỉnh Giáo Đạo Pháp',
          labelEn: 'Humbly Seek Dao Guidance',
          labelDe: 'Demütig um Dao-Rat bitten',
          hintVi: 'Thưởng cao Pháp Tu/Hồn Tu EXP, Đạo Điểm & +2 Nhân Quả',
          hintEn: 'High Magicka/Soul EXP, Dao Points & +2 Karma',
          hintDe: 'Viel Magicka/Seelen-EXP, Dao-Punkte & +2 Karma',
          riskTag: 'KARMA_GOOD',
          successChancePct: clampPct(75 + karmaBoost + luckBoost * 0.5)
        },
        {
          id: 'help_repair',
          labelVi: 'Giúp Tiền Bối Hộ Pháp Chốc Lát',
          labelEn: 'Stand Guard During Meditation',
          labelDe: 'Während Meditation Wache stehen',
          hintVi: 'Tăng +3 Phúc Duyên, +3 Nhân Quả & Cơ hội nhận Lượt Thiên Mệnh',
          hintEn: '+3 Luck, +3 Karma & chance at a Destiny Roll gift',
          hintDe: '+3 Glück, +3 Karma & Chance auf Schicksalswurf',
          riskTag: 'SAFE',
          successChancePct: clampPct(85 + karmaBoost * 0.4)
        }
      ]
    };
  }

  // Default: EVENT (Cosmic phenomenon / Relic / Spirit Vein)
  return {
    id: `enc_event_${stepIndex}_${Date.now()}`,
    kind: 'EVENT',
    titleVi: 'Thủy Triều Linh Khí Ngoại Giới',
    titleEn: 'Astral Spirit Tide Phenomenon',
    titleDe: 'Astrale Geistesflut',
    descVi: `Một dòng linh khí tinh thuần tràn qua [${map.nameVi}], mang theo thảo dược thiên địa và ấn ký cổ xưa.`,
    descEn: `A luminous surge of primordial Qi sweeps across [${map.nameEn}], carrying ancient herbs and resonant Dao runes.`,
    descDe: `Eine Welle Ur-Qi strömt über [${map.nameDe}], mit uralten Kräutern und Runen.`,
    driverTagVi: `Phúc Duyên ${prov.luck} · Thiên Đạo ${prov.heavenlyAttention}`,
    driverTagEn: `Luck ${prov.luck} · Heaven Attention ${prov.heavenlyAttention}`,
    driverTagDe: `Glück ${prov.luck} · Himmelsblick ${prov.heavenlyAttention}`,
    choices: [
      {
        id: 'absorb_tide',
        labelVi: 'Vận Chuyển Chu Thiên Hấp Thu',
        labelEn: 'Circulate Qi to Absorb Surge',
        labelDe: 'Qi zur Aufnahme zirkulieren',
        hintVi: 'Tăng vọt Pháp Tu & Thể Tu EXP, thêm Linh Thảo',
        hintEn: 'Boost Magicka/Body EXP plus rare Spirit Herbs',
        hintDe: 'Magicka-/Körper-EXP plus seltene Kräuter',
        riskTag: 'BALANCED',
        successChancePct: clampPct(72 + luckBoost)
      },
      {
        id: 'comprehend_runes',
        labelVi: 'Tham Ngộ Phù Văn Không Gian',
        labelEn: 'Comprehend Spatial Runes',
        labelDe: 'Raumrunen erforschen',
        hintVi: 'Nhận Đạo Điểm, +2 Cơ Duyên & +2 Phúc Duyên',
        hintEn: 'Gain Dao Points, +0.04 Opportunity & +2 Luck',
        hintDe: 'Dao-Punkte, +0.04 Gelegenheit & +2 Glück',
        riskTag: 'SAFE',
        successChancePct: 100
      }
    ]
  };
}

export function resolveJourneyChoice(
  map: JourneyMapDef,
  encounter: JourneyEncounter,
  choice: JourneyChoiceOption,
  cultivator: CultivatorState,
  lang: AppLanguage
): JourneyResolutionResult {
  const m = (vi: string, en: string, de: string) => (lang === 'en' ? en : lang === 'de' ? de : vi);
  const prov = getCultivatorProvidenceNumbers(cultivator);
  const stats = calculateCultivatorStats(cultivator);
  const success = Math.random() * 100 <= choice.successChancePct;
  const effScale = Math.max(0.9, (stats.cultivationEfficiencyPercent || 100) / 100);
  const compScale = Math.max(0.9, (stats.comprehensionRatePercent || 100) / 100);
  const fortuneScale = 1 + (stats.fortuneDropPercent || 0) / 160;
  const scaleExp = Math.round(240 * map.baseExpScale * effScale * (1 + Math.max(0, prov.luck - 50) * 0.008));
  const scaleStones = Math.round(85 * map.baseStoneScale * fortuneScale * (1 + Math.max(0, prov.opportunityAffinity - 1) * 0.25));
  void compScale;

  const createPill = (): InventoryItem => ({
    id: `journey_pill_${map.rarityTier.toLowerCase()}`,
    name: map.rarityTier === 'IMMORTAL' ? 'Astral Destiny Pill' : map.rarityTier === 'SAINT' ? 'Void Tempering Elixir' : 'Spirit Gathering Pill',
    vietnameseName: map.rarityTier === 'IMMORTAL' ? 'Tinh Khung Tạo Hóa Đan' : map.rarityTier === 'SAINT' ? 'Hư Không Tẩy Tủy Đan' : 'Tụ Linh Du Hành Đan',
    germanName: map.rarityTier === 'IMMORTAL' ? 'Astral-Schicksalspille' : 'Geistsammel-Pille',
    category: 'PILL',
    quality: map.rarityTier === 'IMMORTAL' ? 'LEGENDARY' : map.rarityTier === 'SAINT' ? 'EPIC' : map.rarityTier === 'HEAVEN' ? 'RARE' : 'UNCOMMON',
    count: 1,
    description: 'Đan dược thu được trong chuyến Du Hành Ngoại Giới, hồi phục 45% Khí Huyết & Chân Nguyên.',
    englishDescription: 'Elixir obtained during Cultivation Journey, restoring 45% Vitality & Qi.',
    effect: { healHpPercent: 45, restoreQiPercent: 45, expMagicka: Math.round(scaleExp * 0.5) }
  });

  const createHerb = (): InventoryItem => ({
    id: `journey_herb_${map.rarityTier.toLowerCase()}`,
    name: map.rarityTier === 'IMMORTAL' ? 'Nine-Star Astral Lotus' : 'Starlight Spirit Grass',
    vietnameseName: map.rarityTier === 'IMMORTAL' ? 'Cửu Tinh Tiên Liên' : 'Tinh Quang Linh Thảo',
    germanName: map.rarityTier === 'IMMORTAL' ? 'Neunstern-Lotus' : 'Sternenlichtgras',
    category: 'HERB',
    quality: map.rarityTier === 'IMMORTAL' ? 'LEGENDARY' : map.rarityTier === 'HEAVEN' || map.rarityTier === 'SAINT' ? 'RARE' : 'UNCOMMON',
    count: 1,
    description: 'Linh thảo hái từ Ngoại Không Gian, dùng luyện đan hoặc ngâm Dược Đỉnh.',
    englishDescription: 'Cosmic spirit herb used for alchemy or medicinal bath cauldron.'
  });

  // Chance to unlock an undiscovered Physique matching map rarity
  const maybeDiscoverPhysique = (): { id: string; vi: string; en: string } | undefined => {
    const owned = new Set([
      cultivator.specialPhysique?.id,
      ...(cultivator.unlockedPhysiqueIds || [])
    ]);
    const pool = getAllPhysiques().filter(
      p => p.rarity === map.rarityTier && !owned.has(p.id)
    );
    if (pool.length === 0) return undefined;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    return { id: picked.id, vi: picked.vietnameseName, en: picked.englishName };
  };

  if (encounter.kind === 'DESTINY_LUCKY') {
    if (encounter.syncedOpportunityId && choice.id === 'unlock_opp_altar') {
      if (success) {
        const phySpark = Math.random() < 0.55 ? maybeDiscoverPhysique() : undefined;
        const pillTier: AptitudePillTierPercent =
          map.minHighestMajor >= 4 ? 10 : map.minHighestMajor >= 2 ? 8 : 6;
        return {
          success: true,
          headlineVi: `Khai mở thành công [${encounter.titleVi}]! Nhận Đan Tư Chất +${pillTier}% và hoàn thành Tiên Duyên Khởi Điểm.`,
          headlineEn: `Unsealed [${encounter.titleEn}]! Claimed an Aptitude Pill (+${pillTier}%) and completed your Starting Opportunity.`,
          headlineDe: `[${encounter.titleDe}] entsiegelt! Begabungspille +${pillTier}% erhalten.`,
          expGain: Math.round(scaleExp * 2.1),
          coreTarget: 'PHAP_TU',
          stonesDelta: scaleStones * 2,
          daoPointsDelta: Math.round(90 * map.baseStoneScale),
          luckDelta: 4,
          karmaDelta: 3,
          heavenAttentionDelta: 4,
          opportunityDelta: 0.08,
          destinyRollsAdded: 0,
          aptitudePillPercent: pillTier,
          completedOpportunityId: encounter.syncedOpportunityId,
          unlockedPhysiqueId: phySpark?.id,
          unlockedPhysiqueName: phySpark,
          lootItem: createAptitudePillItem(pillTier, 1)
        };
      }
      return {
        success: false,
        headlineVi: 'Phong ấn cổ đàn phản phệ nhẹ, bạn kịp thu lại một phần tinh hoa.',
        headlineEn: 'The ancient seal flickered back, though you still salvaged residual stardust.',
        headlineDe: 'Das Siegel flackerte zurück, doch du rettetest Sternenstaub.',
        expGain: Math.round(scaleExp * 0.7),
        coreTarget: 'HON_TU',
        stonesDelta: Math.round(scaleStones * 0.6),
        daoPointsDelta: 25,
        luckDelta: 1,
        karmaDelta: 0,
        heavenAttentionDelta: 1,
        opportunityDelta: 0,
        destinyRollsAdded: 0
      };
    }

    if (choice.id === 'offer_karma_pray') {
      if (success) {
        const phySpark = Math.random() < 0.38 ? maybeDiscoverPhysique() : undefined;
        const pillTier: AptitudePillTierPercent =
          map.minHighestMajor >= 3 ? 6 : map.minHighestMajor >= 1 ? 4 : 2;
        return {
          success: true,
          headlineVi: `Cổ đàn Tinh Quang chiếu rọi! Cơ duyên ban tặng Đan Tư Chất +${pillTier}%.`,
          headlineEn: `Astral Altar illuminated! Providence granted an Aptitude Pill (+${pillTier}%).`,
          headlineDe: `Astralaltar leuchtet auf! Begabungspille +${pillTier}% erhalten.`,
          expGain: Math.round(scaleExp * 1.8),
          coreTarget: 'HON_TU',
          stonesDelta: Math.round(scaleStones * 1.5),
          daoPointsDelta: Math.round(70 * map.baseStoneScale),
          luckDelta: 3,
          karmaDelta: 2,
          heavenAttentionDelta: 3,
          opportunityDelta: 0.05,
          destinyRollsAdded: 0,
          aptitudePillPercent: pillTier,
          unlockedPhysiqueId: phySpark?.id,
          unlockedPhysiqueName: phySpark,
          lootItem: createAptitudePillItem(pillTier, 1)
        };
      }
      return {
        success: false,
        headlineVi: 'Thiên cơ thoáng vụt qua tay, nhưng thần thức vẫn được tôi luyện thêm.',
        headlineEn: 'The omen slipped past, yet your Divine Sense grew sharper.',
        headlineDe: 'Das Omen entglitt, doch dein Geistsinn wurde schärfer.',
        expGain: Math.round(scaleExp * 0.6),
        coreTarget: 'HON_TU',
        stonesDelta: 30,
        daoPointsDelta: 20,
        luckDelta: 0,
        karmaDelta: 0,
        heavenAttentionDelta: 2,
        opportunityDelta: 0,
        destinyRollsAdded: 0
      };
    }

    return {
      success: true,
      headlineVi: 'Thu thập tinh trần quanh cổ đàn an toàn, phúc duyên tăng tiến.',
      headlineEn: 'Safely gathered stardust around the altar, subtly lifting your Luck.',
      headlineDe: 'Sternenstaub sicher gesammelt (+Glück).',
      expGain: scaleExp,
      coreTarget: 'PHAP_TU',
      stonesDelta: scaleStones,
      daoPointsDelta: Math.round(45 * map.baseStoneScale),
      luckDelta: 2,
      karmaDelta: 1,
      heavenAttentionDelta: 0,
      opportunityDelta: 0.02,
      destinyRollsAdded: 0,
      lootItem: createHerb()
    };
  }

  if (encounter.kind === 'BEAST') {
    if (choice.id === 'slay_beast') {
      if (success) {
        const droppedPillTier: AptitudePillTierPercent | undefined =
          Math.random() < 0.28 ? (map.minHighestMajor >= 3 ? 6 : map.minHighestMajor >= 1 ? 4 : 2) : undefined;
        return {
          success: true,
          headlineVi: droppedPillTier
            ? `Trảm sát Dị Thú thành công! Rơi Đan Tư Chất +${droppedPillTier}%.`
            : m('Trảm sát Dị Thú thành công! Thu hoạch tu vi dồi dào và tinh hoa.', 'Slain the Space Beast cleanly! Harvested immense EXP and essence.', 'Raumbestie besiegt! Reichlich EXP geerntet.'),
          headlineEn: droppedPillTier
            ? `Slain the Space Beast! Dropped an Aptitude Pill (+${droppedPillTier}%).`
            : 'Slain the Space Beast cleanly! Harvested immense EXP and essence.',
          headlineDe: droppedPillTier
            ? `Raumbestie besiegt! Begabungspille +${droppedPillTier}% erhalten.`
            : 'Raumbestie besiegt! Reichlich EXP geerntet.',
          expGain: Math.round(scaleExp * 1.9),
          coreTarget: 'THE_TU',
          stonesDelta: Math.round(scaleStones * 1.6),
          daoPointsDelta: Math.round(40 * map.baseStoneScale),
          luckDelta: 1,
          karmaDelta: -1,
          heavenAttentionDelta: 3,
          opportunityDelta: 0.02,
          destinyRollsAdded: 0,
          aptitudePillPercent: droppedPillTier,
          lootItem: droppedPillTier ? createAptitudePillItem(droppedPillTier, 1) : createPill()
        };
      }
      return {
        success: false,
        headlineVi: 'Dị thú quá hung hãn, bạn buộc phải phá vòng vây lui về giữ sức.',
        headlineEn: 'The beast proved fierce; you broke out of the encirclement with minor gains.',
        headlineDe: 'Die Bestie war zu stark; du brachst aus der Umzingelung aus.',
        expGain: Math.round(scaleExp * 0.45),
        coreTarget: 'KHI_TU',
        stonesDelta: 15,
        daoPointsDelta: 10,
        luckDelta: 0,
        karmaDelta: 0,
        heavenAttentionDelta: 2,
        opportunityDelta: 0,
        destinyRollsAdded: 0
      };
    }

    return {
      success: true,
      headlineVi: 'Dùng đạo tâm hòa nhã cảm hóa dị thú, đôi bên bình an tách lối.',
      headlineEn: 'Harmonized aura and calmed the Space Beast cleanly (+Karma & Soul EXP).',
      headlineDe: 'Raumbestie besänftigt (+Karma & Seelen-EXP).',
      expGain: Math.round(scaleExp * 1.15),
      coreTarget: 'HON_TU',
      stonesDelta: Math.round(scaleStones * 0.7),
      daoPointsDelta: Math.round(35 * map.baseStoneScale),
      luckDelta: 1,
      karmaDelta: 3,
      heavenAttentionDelta: -1,
      opportunityDelta: 0.02,
      destinyRollsAdded: 0
    };
  }

  if (encounter.kind === 'NPC') {
    if (choice.id === 'seize_pouch') {
      if (success) {
        return {
          success: true,
          headlineVi: 'Ra tay chớp nhoáng đoạt được túi trữ vật! Linh thạch đầy ắp nhưng Thiên Đạo ghi nhận sát khí.',
          headlineEn: 'Seized the storage pouch! Heavy Spirit Stones at the cost of Karma & Heaven Attention.',
          headlineDe: 'Beutel erbeutet! Viele Steine gegen Karma-Verlust.',
          expGain: Math.round(scaleExp * 1.2),
          coreTarget: 'KHI_TU',
          stonesDelta: Math.round(scaleStones * 2.8),
          daoPointsDelta: 20,
          luckDelta: -1,
          karmaDelta: -5,
          heavenAttentionDelta: 6,
          opportunityDelta: 0,
          destinyRollsAdded: 0
        };
      }
      return {
        success: false,
        headlineVi: 'Đối phương phòng bị cực gắt, bạn đành rút lui tay trắng và tổn hao nhân quả.',
        headlineEn: 'Your ambush failed; the rogue vanished cleanly, leaving karmic dissonance.',
        headlineDe: 'Der Hinterhalt scheiterte und hinterließ schlechtes Karma.',
        expGain: Math.round(scaleExp * 0.3),
        coreTarget: 'KHI_TU',
        stonesDelta: 0,
        daoPointsDelta: 0,
        luckDelta: -1,
        karmaDelta: -3,
        heavenAttentionDelta: 3,
        opportunityDelta: 0,
        destinyRollsAdded: 0
      };
    }

    if (choice.id === 'help_repair' || choice.id === 'trade_fairly') {
      const giftedPillTier: AptitudePillTierPercent | undefined =
        Math.random() < 0.25 + (prov.karma > 20 ? 0.12 : 0)
          ? map.minHighestMajor >= 3
            ? 6
            : map.minHighestMajor >= 1
            ? 4
            : 2
          : undefined;
      return {
        success: true,
        headlineVi: giftedPillTier
          ? `Thiện duyên sâu dày! Vị cao nhân mỉm cười trao tặng Đan Tư Chất +${giftedPillTier}%.`
          : 'Kết giao thiện duyên, nhận được chỉ điểm đạo tâm quý báu.',
        headlineEn: giftedPillTier
          ? `Deep karmic goodwill! The elder gifted an Aptitude Pill (+${giftedPillTier}%) before vanishing.`
          : 'Forged a virtuous bond and gained priceless Dao insight.',
        headlineDe: giftedPillTier
          ? `Gutes Karma belohnt! Begabungspille +${giftedPillTier}% erhalten.`
          : 'Tugendhafte Bindung geknüpft und Dao-Einsicht gewonnen.',
        expGain: Math.round(scaleExp * 1.25),
        coreTarget: 'PHAP_TU',
        stonesDelta: Math.round(scaleStones * 0.9),
        daoPointsDelta: Math.round(65 * map.baseStoneScale),
        luckDelta: 2,
        karmaDelta: 3,
        heavenAttentionDelta: -2,
        opportunityDelta: 0.03,
        destinyRollsAdded: 0,
        aptitudePillPercent: giftedPillTier,
        lootItem: giftedPillTier ? createAptitudePillItem(giftedPillTier, 1) : createHerb()
      };
    }

    return {
      success: true,
      headlineVi: 'Tiền bối giảng giải huyền cơ không gian, đan điền thông suốt vượt bậc!',
      headlineEn: 'The elder imparted celestial Dao wisdom, surging your cultivation!',
      headlineDe: 'Der Weise teilte himmlisches Dao-Wissen!',
      expGain: Math.round(scaleExp * 1.65),
      coreTarget: 'PHAP_TU',
      stonesDelta: scaleStones,
      daoPointsDelta: Math.round(80 * map.baseStoneScale),
      luckDelta: 2,
      karmaDelta: 2,
      heavenAttentionDelta: 0,
      opportunityDelta: 0.03,
      destinyRollsAdded: 0
    };
  }

  // EVENT
  if (choice.id === 'absorb_tide') {
    return {
      success,
      headlineVi: success
        ? 'Hấp thu trọn vẹn thủy triều linh khí và hái được tiên thảo!'
        : 'Linh khí cuồng bạo khiến kinh mạch hơi rung chuyển, vẫn thu được phần lớn tu vi.',
      headlineEn: success
        ? 'Absorbed the primordial Qi tide completely and harvested rare spirit herbs!'
        : 'The fierce Qi surge jarred your meridians, though you retained solid gains.',
      headlineDe: success
        ? 'Ur-Qi-Flut vollständig aufgenommen!'
        : 'Die Qi-Flut war wild, brachte aber dennoch Fortschritt.',
      expGain: success ? Math.round(scaleExp * 1.5) : Math.round(scaleExp * 0.75),
      coreTarget: 'PHAP_TU',
      stonesDelta: scaleStones,
      daoPointsDelta: Math.round(35 * map.baseStoneScale),
      luckDelta: success ? 1 : 0,
      karmaDelta: 0,
      heavenAttentionDelta: 1,
      opportunityDelta: 0.01,
      destinyRollsAdded: 0,
      lootItem: success ? createHerb() : undefined
    };
  }

  return {
    success: true,
    headlineVi: 'Tham ngộ phù văn tinh không thành công, ngộ tính và cơ duyên đều tăng!',
    headlineEn: 'Decoded the spatial runes smoothly, boosting Opportunity & Dao Points!',
    headlineDe: 'Raumrunen erfolgreich entschlüsselt!',
    expGain: scaleExp,
    coreTarget: 'HON_TU',
    stonesDelta: Math.round(scaleStones * 0.8),
    daoPointsDelta: Math.round(75 * map.baseStoneScale),
    luckDelta: 2,
    karmaDelta: 1,
    heavenAttentionDelta: 1,
    opportunityDelta: 0.04,
    destinyRollsAdded: 0
  };
}
