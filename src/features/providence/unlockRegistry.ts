import { AppLanguage, CultivatorState, SecretRealm } from '../../types/cultivation';
import { MasterPhysiqueDefinition } from '../physique/types';
import { AptitudePillTierPercent, getAptitudeTierFromRarity } from './aptitudeSystem';

export type OuterRealmVolume = 'MOUNTAIN' | 'OVERSEAS' | 'WITHIN_SEAS' | 'WILDERNESS';

export type JourneyMapId =
  | 'map_mortal_wilderness'
  | 'map_celestial_jade_sea'
  | 'map_abyssal_starfield'
  | 'map_crimson_void_rift'
  | 'map_astral_tribulation';

export interface SyncedUnlockLocation {
  opportunityId: string;
  rarity: string;
  outerRealmVolume: OuterRealmVolume;
  outerRealmClassicId: string;
  outerRealmLabel: { vi: string; en: string; de: string };
  outerRealmPartHint: { vi: string; en: string; de: string };
  journeyMapId: JourneyMapId;
  journeyMapLabel: { vi: string; en: string; de: string };
  triggerCondition: { vi: string; en: string; de: string };
  rewardSummary: { vi: string; en: string; de: string };
}

export const SYNCED_OPPORTUNITY_DESTINATIONS: Record<string, SyncedUnlockLocation> = {
  opp_pine_cliff: {
    opportunityId: 'opp_pine_cliff',
    rarity: 'MORTAL',
    outerRealmVolume: 'MOUNTAIN',
    outerRealmClassicId: 'nam-son-kinh',
    outerRealmLabel: {
      vi: 'Sơn Vực · Nam Sơn Kinh (Nam Lĩnh)',
      en: 'Mountains · South Mountain Classic',
      de: 'Berge · Klassiker des Südbergs'
    },
    outerRealmPartHint: {
      vi: 'Phần 1–2 (Cấp thú 1–2)',
      en: 'Parts 1–2 (Beast Rank 1–2)',
      de: 'Teil 1–2 (Rang 1–2)'
    },
    journeyMapId: 'map_mortal_wilderness',
    journeyMapLabel: {
      vi: 'Phàm Trần Hoang Dã',
      en: 'Mortal Wilderness',
      de: 'Sterbliche Wildnis'
    },
    triggerCondition: {
      vi: 'Kích hoạt Kỳ Ngộ Vách Đá hoặc rớt từ Dị Thú Nam Sơn',
      en: 'Trigger Cliff Anomaly in Outer Realm Waves or Wilderness Journey',
      de: 'Klippen-Anomalie im Äußeren Reich oder der Wildnis-Reise'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+2%) · +150 Linh Thạch · +3 Phúc Duyên',
      en: 'Aptitude Pill (+2%) · +150 Spirit Stones · +3 Luck',
      de: 'Begabungspille (+2%) · +150 Geiststeine · +3 Glück'
    }
  },
  opp_abandoned_shrine: {
    opportunityId: 'opp_abandoned_shrine',
    rarity: 'MORTAL',
    outerRealmVolume: 'MOUNTAIN',
    outerRealmClassicId: 'dong-son-kinh',
    outerRealmLabel: {
      vi: 'Sơn Vực · Đông Sơn Kinh (Thanh Khâu)',
      en: 'Mountains · East Mountain Classic',
      de: 'Berge · Klassiker des Ostbergs'
    },
    outerRealmPartHint: {
      vi: 'Phần 1–2 (Cấp thú 1–3)',
      en: 'Parts 1–2 (Beast Rank 1–3)',
      de: 'Teil 1–2 (Rang 1–3)'
    },
    journeyMapId: 'map_mortal_wilderness',
    journeyMapLabel: {
      vi: 'Phàm Trần Hoang Dã',
      en: 'Mortal Wilderness',
      de: 'Sterbliche Wildnis'
    },
    triggerCondition: {
      vi: 'Khám phá Miếu Cổ trong Du Hành hoặc Thanh Khâu Ngoại Vực',
      en: 'Explore Ancient Shrine in Journey or East Mountain waves',
      de: 'Alten Schrein auf der Reise oder Ostberg erkunden'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+2%) · +200 Linh Thạch · +2 Nhân Quả',
      en: 'Aptitude Pill (+2%) · +200 Spirit Stones · +2 Karma',
      de: 'Begabungspille (+2%) · +200 Geiststeine · +2 Karma'
    }
  },
  opp_market_stall: {
    opportunityId: 'opp_market_stall',
    rarity: 'MORTAL',
    outerRealmVolume: 'MOUNTAIN',
    outerRealmClassicId: 'trung-son-kinh',
    outerRealmLabel: {
      vi: 'Sơn Vực · Trung Sơn Kinh',
      en: 'Mountains · Central Mountain Classic',
      de: 'Berge · Zentralberg-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 1–2 (Cấp thú 1–3)',
      en: 'Parts 1–2 (Beast Rank 1–3)',
      de: 'Teil 1–2 (Rang 1–3)'
    },
    journeyMapId: 'map_mortal_wilderness',
    journeyMapLabel: {
      vi: 'Phàm Trần Hoang Dã',
      en: 'Mortal Wilderness',
      de: 'Sterbliche Wildnis'
    },
    triggerCondition: {
      vi: 'Gặp Tán Tu Hành Thương trong Du Hành hoặc Trung Sơn Kinh',
      en: 'Meet Wandering Peddler in Journey or Central Mountain',
      de: 'Wanderhändler auf der Reise oder im Zentralberg treffen'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+2%) · +250 Đạo Điểm · Thảo Dược Cổ',
      en: 'Aptitude Pill (+2%) · +250 Dao Points · Ancient Herbs',
      de: 'Begabungspille (+2%) · +250 Dao-Punkte · Uralte Kräuter'
    }
  },
  opp_bamboo_spring: {
    opportunityId: 'opp_bamboo_spring',
    rarity: 'MORTAL',
    outerRealmVolume: 'MOUNTAIN',
    outerRealmClassicId: 'tay-son-kinh',
    outerRealmLabel: {
      vi: 'Sơn Vực · Tây Sơn Kinh',
      en: 'Mountains · West Mountain Classic',
      de: 'Berge · Westberg-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 1–2 (Cấp thú 1–3)',
      en: 'Parts 1–2 (Beast Rank 1–3)',
      de: 'Teil 1–2 (Rang 1–3)'
    },
    journeyMapId: 'map_mortal_wilderness',
    journeyMapLabel: {
      vi: 'Phàm Trần Hoang Dã',
      en: 'Mortal Wilderness',
      de: 'Sterbliche Wildnis'
    },
    triggerCondition: {
      vi: 'Thanh tẩy kinh mạch tại Suối Thanh Trúc ở Tây Sơn Kinh / Du Hành',
      en: 'Cleanse meridians at Bamboo Spring in West Mountain / Journey',
      de: 'Meridiane an der Bambusquelle im Westberg reinigen'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+2%) · +4 Phúc Duyên · +400 Thể Tu EXP',
      en: 'Aptitude Pill (+2%) · +4 Luck · +400 Body EXP',
      de: 'Begabungspille (+2%) · +4 Glück · +400 Körper-EXP'
    }
  },
  opp_herb_valley: {
    opportunityId: 'opp_herb_valley',
    rarity: 'EARTH',
    outerRealmVolume: 'WITHIN_SEAS',
    outerRealmClassicId: 'hai-noi-nam-kinh',
    outerRealmLabel: {
      vi: 'Hải Nội · Hải Nội Nam Kinh',
      en: 'Within Seas · Inner South Classic',
      de: 'Binnenmeer · Innerer Süd-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 1–3 (Cấp thú 2–4)',
      en: 'Parts 1–3 (Beast Rank 2–4)',
      de: 'Teil 1–3 (Rang 2–4)'
    },
    journeyMapId: 'map_celestial_jade_sea',
    journeyMapLabel: {
      vi: 'Bích Hải Tiên Đảo',
      en: 'Celestial Jade Sea',
      de: 'Himmlisches Jademeer'
    },
    triggerCondition: {
      vi: 'Kỳ Ngộ Dược Cốc tại Hải Nội Nam Kinh hoặc Bích Hải Tiên Đảo',
      en: 'Herb Valley Anomaly in Inner South Sea or Celestial Jade Sea',
      de: 'Kräutertal-Anomalie im Südmeer oder Jademeer'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+2%) · +10% Cơ Duyên · Linh Thảo Hiếm',
      en: 'Aptitude Pill (+2%) · +0.10 Opportunity · Rare Herbs',
      de: 'Begabungspille (+2%) · +0.10 Gelegenheit · Seltene Kräuter'
    }
  },
  opp_iron_mine: {
    opportunityId: 'opp_iron_mine',
    rarity: 'EARTH',
    outerRealmVolume: 'MOUNTAIN',
    outerRealmClassicId: 'bac-son-kinh',
    outerRealmLabel: {
      vi: 'Sơn Vực · Bắc Sơn Kinh',
      en: 'Mountains · North Mountain Classic',
      de: 'Berge · Nordberg-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 2–3 (Cấp thú 3–5)',
      en: 'Parts 2–3 (Beast Rank 3–5)',
      de: 'Teil 2–3 (Rang 3–5)'
    },
    journeyMapId: 'map_celestial_jade_sea',
    journeyMapLabel: {
      vi: 'Bích Hải Tiên Đảo',
      en: 'Celestial Jade Sea',
      de: 'Himmlisches Jademeer'
    },
    triggerCondition: {
      vi: 'Khai quật Khoáng Mạch tại Bắc Sơn Kinh hoặc Đảo Quặng Bích Hải',
      en: 'Excavate Spirit Ore in North Mountain or Celestial Jade Sea',
      de: 'Geistererz im Nordberg oder Jademeer abbauen'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+2%) · Huyền Thiết Tinh Quặng · +600 EXP',
      en: 'Aptitude Pill (+2%) · Spirit Iron Ore · +600 EXP',
      de: 'Begabungspille (+2%) · Geistererz · +600 EXP'
    }
  },
  opp_fox_cave: {
    opportunityId: 'opp_fox_cave',
    rarity: 'EARTH',
    outerRealmVolume: 'OVERSEAS',
    outerRealmClassicId: 'hai-ngoai-dong-kinh',
    outerRealmLabel: {
      vi: 'Hải Ngoại · Hải Ngoại Đông Kinh',
      en: 'Overseas · Overseas East Classic',
      de: 'Übersee · Übersee-Ost-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 1–3 (Cấp thú 2–4)',
      en: 'Parts 1–3 (Beast Rank 2–4)',
      de: 'Teil 1–3 (Rang 2–4)'
    },
    journeyMapId: 'map_celestial_jade_sea',
    journeyMapLabel: {
      vi: 'Bích Hải Tiên Đảo',
      en: 'Celestial Jade Sea',
      de: 'Himmlisches Jademeer'
    },
    triggerCondition: {
      vi: 'Kỳ Ngộ Cửu Vĩ Linh Hồ tại Hải Ngoại Đông Kinh / Bích Hải',
      en: 'Nine-Tail Spirit Fox Event in Overseas East or Jade Sea',
      de: 'Neunschwanzfuchs-Ereignis in Übersee-Ost oder Jademeer'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+2%) · +5 Phúc Duyên · Đan Phá Cảnh',
      en: 'Aptitude Pill (+2%) · +5 Luck · Breakthrough Pill',
      de: 'Begabungspille (+2%) · +5 Glück · Durchbruchpille'
    }
  },
  opp_sunken_boat: {
    opportunityId: 'opp_sunken_boat',
    rarity: 'EARTH',
    outerRealmVolume: 'WITHIN_SEAS',
    outerRealmClassicId: 'hai-noi-dong-kinh',
    outerRealmLabel: {
      vi: 'Hải Nội · Hải Nội Đông Kinh',
      en: 'Within Seas · Inner East Classic',
      de: 'Binnenmeer · Innerer Ost-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 2–3 (Cấp thú 3–5)',
      en: 'Parts 2–3 (Beast Rank 3–5)',
      de: 'Teil 2–3 (Rang 3–5)'
    },
    journeyMapId: 'map_celestial_jade_sea',
    journeyMapLabel: {
      vi: 'Bích Hải Tiên Đảo',
      en: 'Celestial Jade Sea',
      de: 'Himmlisches Jademeer'
    },
    triggerCondition: {
      vi: 'Trục vớt Linh Thuyền Đắm tại Hải Nội Đông Kinh / Bích Hải',
      en: 'Salvage Sunken Spirit Boat in Inner East Sea / Jade Sea',
      de: 'Gesunkenes Geisterschiff im Ost-Binnenmeer bergen'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+2%) · +450 Linh Thạch · +3 Nhân Quả',
      en: 'Aptitude Pill (+2%) · +450 Spirit Stones · +3 Karma',
      de: 'Begabungspille (+2%) · +450 Geiststeine · +3 Karma'
    }
  },
  opp_sword_tomb: {
    opportunityId: 'opp_sword_tomb',
    rarity: 'HEAVEN',
    outerRealmVolume: 'OVERSEAS',
    outerRealmClassicId: 'hai-ngoai-tay-kinh',
    outerRealmLabel: {
      vi: 'Hải Ngoại · Hải Ngoại Tây Kinh',
      en: 'Overseas · Overseas West Classic',
      de: 'Übersee · Übersee-West-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 2–4 (Cấp thú 4–7)',
      en: 'Parts 2–4 (Beast Rank 4–7)',
      de: 'Teil 2–4 (Rang 4–7)'
    },
    journeyMapId: 'map_abyssal_starfield',
    journeyMapLabel: {
      vi: 'Tinh Hải Thâm Uyên',
      en: 'Abyssal Starfield',
      de: 'Abgründiges Sternenfeld'
    },
    triggerCondition: {
      vi: 'Cảm ngộ Cổ Kiếm Bi tại Hải Ngoại Tây Kinh hoặc Tinh Hải Thâm Uyên',
      en: 'Comprehend Ancient Sword Stele in Overseas West or Starfield',
      de: 'Schwertstele in Übersee-West oder im Sternenfeld erforschen'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+6%) · +1,200 Khí Tu EXP · +6 Thiên Đạo Chú Ý',
      en: 'Aptitude Pill (+6%) · +1,200 Sword EXP · +6 Heaven Attention',
      de: 'Begabungspille (+6%) · +1.200 Schwert-EXP · +6 Himmelsblick'
    }
  },
  opp_hidden_grotto: {
    opportunityId: 'opp_hidden_grotto',
    rarity: 'HEAVEN',
    outerRealmVolume: 'WITHIN_SEAS',
    outerRealmClassicId: 'hai-noi-bac-kinh',
    outerRealmLabel: {
      vi: 'Hải Nội · Hải Nội Bắc Kinh',
      en: 'Within Seas · Inner North Classic',
      de: 'Binnenmeer · Innerer Nord-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 2–4 (Cấp thú 4–7)',
      en: 'Parts 2–4 (Beast Rank 4–7)',
      de: 'Teil 2–4 (Rang 4–7)'
    },
    journeyMapId: 'map_abyssal_starfield',
    journeyMapLabel: {
      vi: 'Tinh Hải Thâm Uyên',
      en: 'Abyssal Starfield',
      de: 'Abgründiges Sternenfeld'
    },
    triggerCondition: {
      vi: 'Phá giải cổ trận Vô Danh Động Phủ tại Hải Nội Bắc Kinh / Tinh Hải',
      en: 'Break seal of Immortal Grotto in Inner North Sea / Starfield',
      de: 'Siegel der Grotte im Nord-Binnenmeer brechen'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+6%) · +600 Đạo Điểm · +6 Phúc Duyên',
      en: 'Aptitude Pill (+6%) · +600 Dao Points · +6 Luck',
      de: 'Begabungspille (+6%) · +600 Dao-Punkte · +6 Glück'
    }
  },
  opp_flame_crater: {
    opportunityId: 'opp_flame_crater',
    rarity: 'HEAVEN',
    outerRealmVolume: 'WILDERNESS',
    outerRealmClassicId: 'dai-hoang-nam-kinh',
    outerRealmLabel: {
      vi: 'Đại Hoang · Đại Hoang Nam Kinh',
      en: 'Wilderness · Great Wilderness South',
      de: 'Wildnis · Große Süd-Wildnis'
    },
    outerRealmPartHint: {
      vi: 'Phần 1–3 (Cấp thú 4–8)',
      en: 'Parts 1–3 (Beast Rank 4–8)',
      de: 'Teil 1–3 (Rang 4–8)'
    },
    journeyMapId: 'map_crimson_void_rift',
    journeyMapLabel: {
      vi: 'Xích Hư Không Khe Nứt',
      en: 'Crimson Void Rift',
      de: 'Purpurroter Leerenriss'
    },
    triggerCondition: {
      vi: 'Thu nạp Dị Hỏa Tinh Hoa tại Đại Hoang Nam Kinh / Xích Hư Không',
      en: 'Harvest Flame Essence in Great South Wilderness / Void Rift',
      de: 'Flammenessenz in der Süd-Wildnis / Leerenriss sammeln'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+6%) · +1,500 Thể Tu EXP · Đan Phá Cảnh Cấp 3',
      en: 'Aptitude Pill (+6%) · +1,500 Body EXP · Tier 3 Breakthrough Pill',
      de: 'Begabungspille (+6%) · +1.500 Körper-EXP · Durchbruchpille'
    }
  },
  opp_ice_palace: {
    opportunityId: 'opp_ice_palace',
    rarity: 'HEAVEN',
    outerRealmVolume: 'OVERSEAS',
    outerRealmClassicId: 'hai-ngoai-bac-kinh',
    outerRealmLabel: {
      vi: 'Hải Ngoại · Hải Ngoại Bắc Kinh',
      en: 'Overseas · Overseas North Classic',
      de: 'Übersee · Übersee-Nord-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 2–4 (Cấp thú 4–7)',
      en: 'Parts 2–4 (Beast Rank 4–7)',
      de: 'Teil 2–4 (Rang 4–7)'
    },
    journeyMapId: 'map_abyssal_starfield',
    journeyMapLabel: {
      vi: 'Tinh Hải Thâm Uyên',
      en: 'Abyssal Starfield',
      de: 'Abgründiges Sternenfeld'
    },
    triggerCondition: {
      vi: 'Thám hiểm Băng Cung Di Tích tại Hải Ngoại Bắc Kinh / Tinh Hải',
      en: 'Enter Frozen Pavilion Ruins in Overseas North / Starfield',
      de: 'Frostpalast-Ruinen in Übersee-Nord / Sternenfeld erkunden'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+6%) · +1,400 Hồn Tu EXP · +5 Phúc Duyên',
      en: 'Aptitude Pill (+6%) · +1,400 Soul EXP · +5 Luck',
      de: 'Begabungspille (+6%) · +1.400 Seelen-EXP · +5 Glück'
    }
  },
  opp_thunder_pool: {
    opportunityId: 'opp_thunder_pool',
    rarity: 'SAINT',
    outerRealmVolume: 'WILDERNESS',
    outerRealmClassicId: 'dai-hoang-dong-kinh',
    outerRealmLabel: {
      vi: 'Đại Hoang · Đại Hoang Đông Kinh',
      en: 'Wilderness · Great Wilderness East',
      de: 'Wildnis · Große Ost-Wildnis'
    },
    outerRealmPartHint: {
      vi: 'Phần 2–5 (Cấp thú 6–10)',
      en: 'Parts 2–5 (Beast Rank 6–10)',
      de: 'Teil 2–5 (Rang 6–10)'
    },
    journeyMapId: 'map_astral_tribulation',
    journeyMapLabel: {
      vi: 'Thiên Kiếp Tinh Vực',
      en: 'Astral Tribulation Expanse',
      de: 'Astrale Trübsalweite'
    },
    triggerCondition: {
      vi: 'Tẩy tủy tại Tử Lôi Cổ Trì ở Đại Hoang Đông / Thiên Kiếp Tinh Vực',
      en: 'Temper in Purple Thunder Pool at Great East / Astral Expanse',
      de: 'Reinigung im Donnerteich der Ost-Wildnis / Trübsalweite'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+6%) · +8 Thiên Đạo Chú Ý · Kháng Lôi Kiếp',
      en: 'Aptitude Pill (+6%) · +8 Heaven Attention · Lightning Tempering',
      de: 'Begabungspille (+6%) · +8 Himmelsblick · Blitzhärtung'
    }
  },
  opp_dragon_bone_rift: {
    opportunityId: 'opp_dragon_bone_rift',
    rarity: 'SAINT',
    outerRealmVolume: 'WILDERNESS',
    outerRealmClassicId: 'dai-hoang-tay-kinh',
    outerRealmLabel: {
      vi: 'Đại Hoang · Đại Hoang Tây Kinh',
      en: 'Wilderness · Great Wilderness West',
      de: 'Wildnis · Große West-Wildnis'
    },
    outerRealmPartHint: {
      vi: 'Phần 2–5 (Cấp thú 6–10)',
      en: 'Parts 2–5 (Beast Rank 6–10)',
      de: 'Teil 2–5 (Rang 6–10)'
    },
    journeyMapId: 'map_crimson_void_rift',
    journeyMapLabel: {
      vi: 'Xích Hư Không Khe Nứt',
      en: 'Crimson Void Rift',
      de: 'Purpurroter Leerenriss'
    },
    triggerCondition: {
      vi: 'Tiếp nhận Long Uy tại Đại Hoang Tây Kinh hoặc Xích Hư Không',
      en: 'Absorb Dragon Aura in Great West Wilderness / Void Rift',
      de: 'Drachenaura in der West-Wildnis / Leerenriss aufnehmen'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+6%) · +3,200 Thể Tu EXP · Nội Đan Long Tộc',
      en: 'Aptitude Pill (+6%) · +3,200 Body EXP · Dragon Essence Orb',
      de: 'Begabungspille (+6%) · +3.200 Körper-EXP · Drachenessenz'
    }
  },
  opp_lotus_lake: {
    opportunityId: 'opp_lotus_lake',
    rarity: 'SAINT',
    outerRealmVolume: 'OVERSEAS',
    outerRealmClassicId: 'hai-ngoai-nam-kinh',
    outerRealmLabel: {
      vi: 'Hải Ngoại · Hải Ngoại Nam Kinh',
      en: 'Overseas · Overseas South Classic',
      de: 'Übersee · Übersee-Süd-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 2–4 (Cấp thú 5–9)',
      en: 'Parts 2–4 (Beast Rank 5–9)',
      de: 'Teil 2–4 (Rang 5–9)'
    },
    journeyMapId: 'map_celestial_jade_sea',
    journeyMapLabel: {
      vi: 'Bích Hải Tiên Đảo',
      en: 'Celestial Jade Sea',
      de: 'Himmlisches Jademeer'
    },
    triggerCondition: {
      vi: 'Hái Thánh Liên Thanh Tâm tại Hải Ngoại Nam Kinh / Bích Hải',
      en: 'Pluck Sacred Lotus in Overseas South or Celestial Jade Sea',
      de: 'Heiligen Lotus in Übersee-Süd oder Jademeer pflücken'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+6%) · +7 Phúc Duyên · +7 Nhân Quả',
      en: 'Aptitude Pill (+6%) · +7 Luck · +7 Karma',
      de: 'Begabungspille (+6%) · +7 Glück · +7 Karma'
    }
  },
  opp_ancient_library: {
    opportunityId: 'opp_ancient_library',
    rarity: 'SAINT',
    outerRealmVolume: 'WITHIN_SEAS',
    outerRealmClassicId: 'hai-noi-tay-kinh',
    outerRealmLabel: {
      vi: 'Hải Nội · Hải Nội Tây Kinh',
      en: 'Within Seas · Inner West Classic',
      de: 'Binnenmeer · Innerer West-Klassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 2–5 (Cấp thú 6–10)',
      en: 'Parts 2–5 (Beast Rank 6–10)',
      de: 'Teil 2–5 (Rang 6–10)'
    },
    journeyMapId: 'map_abyssal_starfield',
    journeyMapLabel: {
      vi: 'Tinh Hải Thâm Uyên',
      en: 'Abyssal Starfield',
      de: 'Abgründiges Sternenfeld'
    },
    triggerCondition: {
      vi: 'Giải mã Cổ Tịch tại Hải Nội Tây Kinh hoặc Tinh Hải Thâm Uyên',
      en: 'Decode Ancient Scripts in Inner West Sea or Starfield',
      de: 'Uralte Schriften im West-Binnenmeer oder Sternenfeld deuten'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+6%) · +1,600 Đạo Điểm · +3,000 Pháp Tu EXP',
      en: 'Aptitude Pill (+6%) · +1,600 Dao Points · +3,000 Magicka EXP',
      de: 'Begabungspille (+6%) · +1.600 Dao-Punkte · +3.000 Magicka-EXP'
    }
  },
  opp_star_altar: {
    opportunityId: 'opp_star_altar',
    rarity: 'IMMORTAL',
    outerRealmVolume: 'WILDERNESS',
    outerRealmClassicId: 'dai-hoang-bac-kinh',
    outerRealmLabel: {
      vi: 'Đại Hoang · Đại Hoang Bắc Kinh',
      en: 'Wilderness · Great Wilderness North',
      de: 'Wildnis · Große Nord-Wildnis'
    },
    outerRealmPartHint: {
      vi: 'Phần 3–6 (Cấp thú 8–12)',
      en: 'Parts 3–6 (Beast Rank 8–12)',
      de: 'Teil 3–6 (Rang 8–12)'
    },
    journeyMapId: 'map_abyssal_starfield',
    journeyMapLabel: {
      vi: 'Tinh Hải Thâm Uyên',
      en: 'Abyssal Starfield',
      de: 'Abgründiges Sternenfeld'
    },
    triggerCondition: {
      vi: 'Thắp sáng Tinh Thần Cổ Đàn tại Đại Hoang Bắc / Tinh Hải Thâm Uyên',
      en: 'Ignite Astral Ruin Altar in Great North / Abyssal Starfield',
      de: 'Astralaltar in der Nord-Wildnis / Sternenfeld entzünden'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+8%) · +10 Phúc Duyên · Đan Thiên Cấp',
      en: 'Aptitude Pill (+8%) · +10 Luck · Heaven-Tier Pill',
      de: 'Begabungspille (+8%) · +10 Glück · Himmelspille'
    }
  },
  opp_chaos_fissure: {
    opportunityId: 'opp_chaos_fissure',
    rarity: 'IMMORTAL',
    outerRealmVolume: 'WILDERNESS',
    outerRealmClassicId: 'son-hai-di-van',
    outerRealmLabel: {
      vi: 'Đại Hoang · Sơn Hải Di Văn (Thượng Cổ)',
      en: 'Wilderness · Lost Primordial Records',
      de: 'Wildnis · Verlorene Ur-Chroniken'
    },
    outerRealmPartHint: {
      vi: 'Phần 3–6 (Cấp thú 9–12)',
      en: 'Parts 3–6 (Beast Rank 9–12)',
      de: 'Teil 3–6 (Rang 9–12)'
    },
    journeyMapId: 'map_crimson_void_rift',
    journeyMapLabel: {
      vi: 'Xích Hư Không Khe Nứt',
      en: 'Crimson Void Rift',
      de: 'Purpurroter Leerenriss'
    },
    triggerCondition: {
      vi: 'Bước qua Khe Thiên Hỗn Độn tại Sơn Hải Di Văn / Xích Hư Không',
      en: 'Cross Chaos Border Rift in Lost Records / Crimson Void Rift',
      de: 'Chaosriss in Verlorenen Chroniken / Leerenriss durchqueren'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+8%) · +0.18 Cơ Duyên · +8,000 Toàn Tu Vi',
      en: 'Aptitude Pill (+8%) · +0.18 Opportunity · +8,000 Core EXP',
      de: 'Begabungspille (+8%) · +0.18 Gelegenheit · +8.000 Kern-EXP'
    }
  },
  opp_immortal_garden: {
    opportunityId: 'opp_immortal_garden',
    rarity: 'IMMORTAL',
    outerRealmVolume: 'WITHIN_SEAS',
    outerRealmClassicId: 'hai-noi-kinh-trung-nguyen',
    outerRealmLabel: {
      vi: 'Hải Nội · Hải Nội Trung Nguyên',
      en: 'Within Seas · Inner Central Classic',
      de: 'Binnenmeer · Zentral-Binnenklassiker'
    },
    outerRealmPartHint: {
      vi: 'Phần 3–6 (Cấp thú 8–12)',
      en: 'Parts 3–6 (Beast Rank 8–12)',
      de: 'Teil 3–6 (Rang 8–12)'
    },
    journeyMapId: 'map_celestial_jade_sea',
    journeyMapLabel: {
      vi: 'Bích Hải Tiên Đảo',
      en: 'Celestial Jade Sea',
      de: 'Himmlisches Jademeer'
    },
    triggerCondition: {
      vi: 'Thu hoạch Tiên Dược Cổ Viên tại Hải Nội hoặc Bích Hải Tiên Đảo',
      en: 'Harvest Forgotten Pill Garden in Within Seas / Celestial Jade Sea',
      de: 'Vergessenen Pillengarten im Binnenmeer / Jademeer ernten'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+8%) · Tiên Thảo Cực Phẩm · +10 Phúc Duyên',
      en: 'Aptitude Pill (+8%) · Immortal Herbs · +10 Luck',
      de: 'Begabungspille (+8%) · Unsterbliche Kräuter · +10 Glück'
    }
  },
  opp_time_pagoda: {
    opportunityId: 'opp_time_pagoda',
    rarity: 'IMMORTAL',
    outerRealmVolume: 'WILDERNESS',
    outerRealmClassicId: 'than-di-kinh',
    outerRealmLabel: {
      vi: 'Đại Hoang · Thần Dị Hoang Uyên',
      en: 'Wilderness · Wonders Fiend Abyss',
      de: 'Wildnis · Wunder-Abgrund'
    },
    outerRealmPartHint: {
      vi: 'Phần 4–6 (Cấp thú 10–12)',
      en: 'Parts 4–6 (Beast Rank 10–12)',
      de: 'Teil 4–6 (Rang 10–12)'
    },
    journeyMapId: 'map_astral_tribulation',
    journeyMapLabel: {
      vi: 'Thiên Kiếp Tinh Vực',
      en: 'Astral Tribulation Expanse',
      de: 'Astrale Trübsalweite'
    },
    triggerCondition: {
      vi: 'Vượt Nghịch Thời Cổ Tháp tại Thần Dị Hoang Uyên / Thiên Kiếp Tinh Vực',
      en: 'Ascend Time Pagoda in Wonders Fiend Abyss / Astral Expanse',
      de: 'Zeitpagode im Wunder-Abgrund / Trübsalweite bezwingen'
    },
    rewardSummary: {
      vi: 'Đan Tư Chất (+10%) · +15 Thiên Đạo Chú Ý · Ngộ Đạo Thần Tốc',
      en: 'Aptitude Pill (+10%) · +15 Heaven Attention · Supreme Epiphany',
      de: 'Begabungspille (+10%) · +15 Himmelsblick · Höchste Erleuchtung'
    }
  }
};

export function resolveOpportunityDestination(opportunityId?: string, rarity?: string): SyncedUnlockLocation {
  if (opportunityId && SYNCED_OPPORTUNITY_DESTINATIONS[opportunityId]) {
    return SYNCED_OPPORTUNITY_DESTINATIONS[opportunityId];
  }
  const all = Object.values(SYNCED_OPPORTUNITY_DESTINATIONS);
  const byRarity = all.find(d => d.rarity === (rarity || '').toUpperCase());
  return byRarity || SYNCED_OPPORTUNITY_DESTINATIONS.opp_pine_cliff;
}

export function resolvePhysiqueUnlockSource(
  physique: MasterPhysiqueDefinition
): {
  outerRealmVolume: OuterRealmVolume;
  outerRealmLabel: { vi: string; en: string; de: string };
  journeyMapId: JourneyMapId;
  journeyMapLabel: { vi: string; en: string; de: string };
  hint: { vi: string; en: string; de: string };
} {
  const r = (physique.rarity || 'EARTH').toUpperCase();
  if (r === 'IMMORTAL' || physique.potentialRank >= 88) {
    return {
      outerRealmVolume: 'WILDERNESS',
      outerRealmLabel: {
        vi: 'Ngoại Vực: Đại Hoang (Cấp thú 8–12)',
        en: 'Outer Realm: Great Wilderness (Rank 8–12)',
        de: 'Äußeres Reich: Große Wildnis (Rang 8–12)'
      },
      journeyMapId: 'map_astral_tribulation',
      journeyMapLabel: {
        vi: 'Du Hành: Thiên Kiếp Tinh Vực',
        en: 'Journey: Astral Tribulation Expanse',
        de: 'Reise: Astrale Trübsalweite'
      },
      hint: {
        vi: 'Gặp Kỳ Ngộ Tinh Bàn hoặc Đài Luận Mệnh để cảm ngộ thể chất Thượng Cổ',
        en: 'Encounter Astral Ruin Altars in Journey or High-Rank Wilderness waves to awaken',
        de: 'Begegne Astralaltären auf Reisen oder in der Großen Wildnis zum Erwecken'
      }
    };
  }
  if (r === 'SAINT' || physique.potentialRank >= 70) {
    return {
      outerRealmVolume: 'WITHIN_SEAS',
      outerRealmLabel: {
        vi: 'Ngoại Vực: Hải Nội (Cấp thú 5–9)',
        en: 'Outer Realm: Within Seas (Rank 5–9)',
        de: 'Äußeres Reich: Binnenmeer (Rang 5–9)'
      },
      journeyMapId: 'map_crimson_void_rift',
      journeyMapLabel: {
        vi: 'Du Hành: Xích Hư Không Khe Nứt',
        en: 'Journey: Crimson Void Rift',
        de: 'Reise: Purpurroter Leerenriss'
      },
      hint: {
        vi: 'Săn Kỳ Ngộ tại Xích Hư Không hoặc sóng quái Hải Nội để thu Huyết Tinh Thức Tỉnh',
        en: 'Hunt Void Rift anomalies or Within Seas waves for Physique Awakening Essence',
        de: 'Suche Leerenriss-Anomalien oder Binnenmeer-Wellen für Körperessenz'
      }
    };
  }
  if (r === 'HEAVEN' || physique.potentialRank >= 50) {
    return {
      outerRealmVolume: 'OVERSEAS',
      outerRealmLabel: {
        vi: 'Ngoại Vực: Hải Ngoại (Cấp thú 3–7)',
        en: 'Outer Realm: Overseas (Rank 3–7)',
        de: 'Äußeres Reich: Übersee (Rang 3–7)'
      },
      journeyMapId: 'map_abyssal_starfield',
      journeyMapLabel: {
        vi: 'Du Hành: Tinh Hải Thâm Uyên',
        en: 'Journey: Abyssal Starfield',
        de: 'Reise: Abgründiges Sternenfeld'
      },
      hint: {
        vi: 'Thám hiểm Hải Ngoại hoặc Tinh Hải Thâm Uyên với Phúc Duyên cao để mở truyền thừa',
        en: 'Explore Overseas waves or Abyssal Starfield nodes with high Luck to unlock legacy',
        de: 'Erkunde Übersee-Wellen oder das Sternenfeld mit hohem Glück'
      }
    };
  }
  if (r === 'EARTH' || physique.potentialRank >= 28) {
    return {
      outerRealmVolume: 'MOUNTAIN',
      outerRealmLabel: {
        vi: 'Ngoại Vực: Sơn Vực (Cấp thú 2–4)',
        en: 'Outer Realm: Mountains (Rank 2–4)',
        de: 'Äußeres Reich: Berge (Rang 2–4)'
      },
      journeyMapId: 'map_celestial_jade_sea',
      journeyMapLabel: {
        vi: 'Du Hành: Bích Hải Tiên Đảo',
        en: 'Journey: Celestial Jade Sea',
        de: 'Reise: Himmlisches Jademeer'
      },
      hint: {
        vi: 'Vượt Sơn Vực hoặc gặp Tiên Đảo Kỳ Ngộ để kích hoạt thể chất Địa Giai',
        en: 'Clear Mountain waves or Celestial Jade Sea encounters to awaken Earth-tier legacy',
        de: 'Schließe Berg-Wellen oder Jademeer-Begegnungen ab'
      }
    };
  }
  return {
    outerRealmVolume: 'MOUNTAIN',
    outerRealmLabel: {
      vi: 'Ngoại Vực: Nam Sơn / Tây Sơn (Cấp thú 1–2)',
      en: 'Outer Realm: South/West Mountain (Rank 1–2)',
      de: 'Äußeres Reich: Süd-/Westberg (Rang 1–2)'
    },
    journeyMapId: 'map_mortal_wilderness',
    journeyMapLabel: {
      vi: 'Du Hành: Phàm Trần Hoang Dã',
      en: 'Journey: Mortal Wilderness',
      de: 'Reise: Sterbliche Wildnis'
    },
    hint: {
      vi: 'Dễ dàng kích hoạt khi Du Hành Phàm Trần hoặc quay Thiên Mệnh',
      en: 'Readily awakened via Mortal Wilderness journeys or Destiny Altar rolls',
      de: 'Leicht über die Sterbliche Wildnis oder den Schicksalsaltar freischaltbar'
    }
  };
}

export interface OuterRealmLuckyAnomalyResult {
  triggered: boolean;
  isDestinyRollDrop: boolean;
  destinyRollsAdded: number;
  aptitudePillPercent?: AptitudePillTierPercent;
  stonesAdded: number;
  luckDelta: number;
  karmaDelta: number;
  completedOpportunityId?: string;
  titleVi: string;
  titleEn: string;
  titleDe: string;
}

/**
 * Evaluates whether clearing a wave / boss in the Outer Realm triggers a synced
 * Destiny & Lucky Opportunity anomaly scaled by Luck, Opportunity Affinity, and Karma.
 * Post-lock rewards grant Aptitude Pills instead of Destiny Rolls.
 */
export function rollOuterRealmLuckyAnomaly(
  cultivator: CultivatorState,
  realm: SecretRealm,
  wasBossWave: boolean
): OuterRealmLuckyAnomalyResult | null {
  const luck = cultivator.destiny?.providence?.luck ?? 50;
  const oppAff = cultivator.destiny?.providence?.opportunityAffinity ?? 1.0;
  const karma = cultivator.destiny?.providence?.karma ?? 0;

  const baseChance = wasBossWave ? 0.32 : 0.09;
  const luckBonus = Math.max(0, (luck - 40) * 0.0022);
  const oppBonus = Math.max(0, (oppAff - 1.0) * 0.08);
  const karmaBonus = karma > 0 ? Math.min(0.06, karma * 0.0005) : 0;
  const finalChance = Math.min(0.65, baseChance + luckBonus + oppBonus + karmaBonus);

  if (Math.random() > finalChance) return null;

  const startingOpp = cultivator.destiny?.startingOpportunity;
  const syncedOpp = startingOpp ? resolveOpportunityDestination(startingOpp.id, startingOpp.rarity) : null;
  const completedIds = cultivator.journeyState?.completedOpportunityIds || [];
  const matchesVolume = Boolean(
    syncedOpp &&
      realm.volume === syncedOpp.outerRealmVolume &&
      startingOpp &&
      !completedIds.includes(startingOpp.id)
  );

  const dropPillChance = matchesVolume ? 0.85 : wasBossWave ? 0.42 : 0.16;
  const isPillDrop = Math.random() < dropPillChance;
  const aptitudePillPercent: AptitudePillTierPercent | undefined = isPillDrop
    ? matchesVolume
      ? getAptitudeTierFromRarity(syncedOpp?.rarity)
      : wasBossWave
      ? Math.random() < 0.35
        ? 8
        : 6
      : Math.random() < 0.4
      ? 4
      : 2
    : undefined;
  const stonesAdded = Math.round(60 + (realm.minRealmRequired + 1) * 45 + luck * 1.4);
  const luckDelta = Math.random() < 0.45 ? 1 : 0;
  const karmaDelta = Math.random() < 0.35 ? 1 : 0;

  if (matchesVolume && startingOpp) {
    const oppPill = getAptitudeTierFromRarity(syncedOpp?.rarity);
    return {
      triggered: true,
      isDestinyRollDrop: false,
      destinyRollsAdded: 0,
      aptitudePillPercent: oppPill,
      stonesAdded: stonesAdded + 120,
      luckDelta: Math.max(2, luckDelta),
      karmaDelta: Math.max(1, karmaDelta),
      completedOpportunityId: startingOpp.id,
      titleVi: `Kỳ Duyên Xuất Thế: [${startingOpp.vietnameseName}] (Đan Tư Chất +${oppPill}%)`,
      titleEn: `Synced Destiny Triggered: [${startingOpp.name}] (Aptitude Pill +${oppPill}%)`,
      titleDe: `Schicksal ausgelöst: [${startingOpp.name}] (Begabungspille +${oppPill}%)`
    };
  }

  return {
    triggered: true,
    isDestinyRollDrop: false,
    destinyRollsAdded: 0,
    aptitudePillPercent,
    stonesAdded,
    luckDelta,
    karmaDelta,
    titleVi: aptitudePillPercent
      ? `Tinh Quang Cơ Duyên (Đan Tư Chất +${aptitudePillPercent}%)`
      : 'Phúc Duyên Bảo Tàng Ngoại Vực',
    titleEn: aptitudePillPercent
      ? `Lucky Starlight Anomaly (Aptitude Pill +${aptitudePillPercent}%)`
      : 'Outer Realm Lucky Cache',
    titleDe: aptitudePillPercent
      ? `Sternenlicht-Anomalie (Begabungspille +${aptitudePillPercent}%)`
      : 'Glücksfund im Äußeren Reich'
  };
}

export function getDestinySourceSummary(lang: AppLanguage): { label: string; desc: string; target: 'JOURNEY' | 'EXPEDITION' | 'SECT' }[] {
  const m = (vi: string, en: string, de: string) => (lang === 'en' ? en : lang === 'de' ? de : vi);
  return [
    {
      label: m('Du Hành Thiên Địa (Ngoại Không Gian)', 'Cultivation Journey (Outer Space)', 'Kultivierungsreise (Weltraum)'),
      desc: m(
        'Mỗi hành trình 10 chặng có xác suất cao mở Đàn Thiên Mệnh & Cổ Tịch dựa theo Phúc Duyên và Nhân Quả.',
        'Every 10-step voyage features Starlight Altars and Ancient Encounters scaled by Luck & Karma.',
        'Jede 10-Etappen-Reise bietet Sternenaltäre nach Glück & Karma.'
      ),
      target: 'JOURNEY'
    },
    {
      label: m('Ngoại Vực Thám Hiểm (Kỳ Duyên Sóng Quái)', 'Outer Realm Lucky Anomalies', 'Anomalien im Äußeren Reich'),
      desc: m(
        'Đánh bại sóng quái & Thủ Lĩnh tại Sơn Vực / Hải Ngoại / Hải Nội / Đại Hoang sẽ kích hoạt Cơ Duyên tương ứng Thiên Mệnh của bạn.',
        'Clearing Outer Realm waves & Bosses triggers Lucky Anomalies and completes your Starting Opportunity.',
        'Wellen und Bosse im Äußeren Reich lösen Glücks-Anomalien und Startgelegenheiten aus.'
      ),
      target: 'EXPEDITION'
    },
    {
      label: m('Kỳ Trân Các & Phường Thị Tông Môn', 'Treasure Pavilion & Sect Market', 'Schatzhaus & Sektenmarkt'),
      desc: m(
        'Nhận hoặc đổi 5 bậc Đan Tư Chất (+2% → +10%) để tăng tối đa +5 điểm Tư Chất cộng thêm (500%).',
        'Claim or buy 5 tiers of Aptitude Pills (+2% to +10%) to gain up to +5 bonus Aptitude (500%).',
        'Erhalte oder kaufe 5 Stufen Begabungspillen (+2% bis +10%) für bis zu +5 Bonus-Begabung (500%).'
      ),
      target: 'SECT'
    }
  ];
}
