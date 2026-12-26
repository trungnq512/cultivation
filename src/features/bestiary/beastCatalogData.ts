// Auto-generated zero-Han runtime catalog from public/assets/aistudio/beast_71daf423.txt (269 entries)
import { CoreType } from '../cores/types';
import { TechniqueArtKind, TechniqueGrade, TechniqueSubRank } from '../../types/cultivation';

export type CatalogDropKind = 'MEAT' | 'CORE' | 'EQUIPMENT' | 'MISC' | 'TECHNIQUE';

export interface CatalogDropEntry {
  name: string;
  kind: CatalogDropKind;
  chance: number;
  coreType?: CoreType;
  artKind?: TechniqueArtKind;
  grade?: TechniqueGrade;
  subRank?: TechniqueSubRank;
}

export interface BeastCatalogEntry {
  id: string;
  rank: number;
  rankLabel: string;
  name: string;
  description: string;
  elementAbility: string;
  locationLabel: string;
  chapterNumber: number;
  role: 'CREEP' | 'ELITE' | 'BOSS';
  isPoisonous: boolean;
  icon: string;
  drops: CatalogDropEntry[];
}

export const BEAST_CATALOG: BeastCatalogEntry[] = [
  {
    "id": "cat_001",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Khổng Điểu",
    "description": "Chim lớn bộ lông xanh biếc óng ánh, đuôi dài xòe như quạt có đốm tròn",
    "elementAbility": "Mộc / Lông vũ đẹp",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Khổng Điểu",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Đuôi công ngũ sắc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Mộc Linh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cầm Điểu Sơ Ký",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lông Khổng Điểu (55%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Đuôi công (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Khổng Điểu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Khổng Điểu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_002",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Tinh Tinh",
    "description": "Giống vượn nhỏ tai trắng, đi đứng thẳng bằng hai chân, mặt giống người",
    "elementAbility": "Thổ / Nhanh nhẹn, biết nói",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Thịt Tinh Tinh",
        "kind": "MEAT",
        "chance": 3
      },
      {
        "name": "Xương đùi khỉ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Khinh Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Nhập Môn Nhân Ngữ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Thịt (50%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Xương đùi (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Tinh Tinh",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_003",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Lệ Thử",
    "description": "Giống lợn con lông xám nhưng chân có cựa gà, kêu như tiếng chó sủa",
    "elementAbility": "Thổ / Đào bới đất đá",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Vuốt Lệ Thử",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Lông chuột đất",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Độ Thổ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thổ Linh Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Vuốt (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Lệ Thử",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Lệ Thử",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_004",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Toàn Quy",
    "description": "Rùa mai đen sẫm có đầu giống chim, đuôi dài giống đuôi rắn",
    "elementAbility": "Thủy / Giáp cứng, đuôi rắn",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐍",
    "drops": [
      {
        "name": "Mai Toàn Quy",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Đuôi rùa rắn",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hộ Thể",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Y Thư Trị Nhĩ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Mai rùa (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Đuôi rắn (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Toàn Quy",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Toàn Quy",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_005",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Bạch Viên",
    "description": "Vượn lớn lông trắng như tuyết, cánh tay dài quá đầu gối, mắt sáng",
    "elementAbility": "Kim / Leo trèo, nhanh nhẹn",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐒",
    "drops": [
      {
        "name": "Cốt Bạch Viên",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông vượn trắng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thân Pháp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Viên Hầu Quyền Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Cốt vượn (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông trắng (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạch Viên",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bạch Viên",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_006",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Châm Ngư",
    "description": "Thân cá nhỏ dài thuôn, miệng nhọn hoắt và cứng như cây kim khâu",
    "elementAbility": "Thủy / Mỏ nhọn như kim",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Mỏ Châm Ngư",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Vảy cá bạc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trừ Dịch",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngư Dược Chí",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Mỏ nhọn (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vảy bạc (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Châm Ngư",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Châm Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_007",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Du Thử",
    "description": "Thân cá chép dẹt nhưng có hai cánh mỏng, tiếng kêu ủn ỉn như lợn",
    "elementAbility": "Thủy / Kêu như lợn",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦌",
    "drops": [
      {
        "name": "Thịt Du Thử",
        "kind": "MEAT",
        "chance": 2
      },
      {
        "name": "Bong bóng cá",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phong Đăng",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Nông Gia Lịch",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Thịt (55%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bong bóng (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Du Thử",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_008",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Linh Dương",
    "description": "Dê núi thân thon gọn, lông nâu vàng, cặp sừng cong vút có ngấn tròn",
    "elementAbility": "Thổ / Sừng cong, leo núi",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐅",
    "drops": [
      {
        "name": "Sừng Linh Dương",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Da dê núi",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bền Bỉ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Sơn Hành Bộ Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Sừng (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da dê (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Linh Dương",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Linh Dương",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_009",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Tê Ngưu",
    "description": "Thân hình đồ sộ như trâu, da dày xám xịt xếp nếp, mũi có một sừng",
    "elementAbility": "Thổ – Kim / Da dày, một sừng",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Sừng Tê Ngưu",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Da Tê Giáp",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phá Giáp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Luyện Giáp Sơ Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Sừng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da Tê Giáp (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tê Ngưu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tê Ngưu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_010",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Tượng (Voi)",
    "description": "Thú khổng lồ mũi dài như vòi rồng, tai to như quạt, hai ngà trắng",
    "elementAbility": "Thổ / Sức mạnh thể chất",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Ngà Voi Cổ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Xương voi lớn",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Cự Lực",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Man Ngưu Kình",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Ngà Voi (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Xương voi (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tượng (Voi)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tượng (Voi)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_011",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Hổ",
    "description": "Mãnh thú lông vàng vằn đen, trán có chữ Vương, răng nanh sắc nhọn",
    "elementAbility": "Kim / Săn mồi, uy mãnh",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Nanh Hổ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Xương hổ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hổ Uy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hổ Hình Quyền",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Nanh Hổ (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Xương hổ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hổ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hổ",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_012",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Báo",
    "description": "Thân thon dài linh hoạt, lông vàng nhạt phủ đầy đốm đen hình đồng tiền",
    "elementAbility": "Kim – Phong / Tốc độ, ẩn nấp",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐅",
    "drops": [
      {
        "name": "Da Báo Đốm",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vuốt báo",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ẩn Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Liễm Tức Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Da Báo (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vuốt báo (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Báo",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Báo",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_013",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Bi (Gấu ngựa)",
    "description": "Gấu lớn lông đen tuyền pha vàng, cổ dài đầu nhọn, đứng thẳng cao như người",
    "elementAbility": "Thổ / Khỏe mạnh, chịu đòn",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Mật Gấu Bi",
        "kind": "MEAT",
        "chance": 2
      },
      {
        "name": "Tay gấu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Kiên Cố",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hoành Luyện Sơ Cấp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Mật Gấu (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Tay gấu (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Bi (Gấu ngựa)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_014",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Xạ (Hươu xạ)",
    "description": "Giống hươu nhỏ không sừng, lông nâu sẫm, răng nanh trên mọc dài chìa ra",
    "elementAbility": "Mộc / Tỏa hương thơm",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦌",
    "drops": [
      {
        "name": "Túi Xạ Hương",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông hươu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tĩnh Tâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hương Đạo Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Túi Xạ Hương (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông hươu (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Xạ (Hươu xạ)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Xạ (Hươu xạ)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_015",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Hoan (Lửng)",
    "description": "Giống chó nhỏ thân mập lùn, mõm nhọn, lông xám bạc xen sọc đen ở mặt",
    "elementAbility": "Thổ / Đào hang, ăn tạp",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Da Lửng",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Mỡ Hoan",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Hồi Phục",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thảo Dược Mỡ Trị Thương",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Da Lửng (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỡ Hoan (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Hoan (Lửng)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_016",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Thử Lang",
    "description": "Thân dài mềm dẻo như chuột lớn, lông vàng nâu mượt, đuôi xù dài",
    "elementAbility": "Mộc / Nhanh nhẹn, trộm cắp",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Đuôi Thử Lang",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Lông làm bút",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tốc Hành",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Chế Bút Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Đuôi (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thử Lang",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thử Lang",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_017",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Trư Bà Long",
    "description": "Thân trơn bóng như cá lớn nhưng đầu giống lợn, hay nhô lên mặt sông",
    "elementAbility": "Thủy / Cá heo sông, báo gió",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Mỡ Trư Bà Long",
        "kind": "MEAT",
        "chance": 2
      },
      {
        "name": "Da cá sông",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Dự Báo Mưa Gió",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Quan Thiên Tượng",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Mỡ cá (45%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Da cá (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Trư Bà Long",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_018",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Cưu Điểu",
    "description": "Chim nhỏ lông xám tro pha nâu, cổ có vòng lông đốm trắng đen",
    "elementAbility": "Phong / Chim gáy báo mùa",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Cưu Điểu",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Mỏ chim",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thuận Thời",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tiết Khí Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lông (55%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỏ chim (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cưu Điểu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Cưu Điểu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_019",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Oanh Điểu",
    "description": "Chim nhỏ lông vàng tươi óng mượt, cánh viền đen, mỏ nhỏ thanh mảnh",
    "elementAbility": "Mộc / Tiếng hót hay",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Oanh Vũ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Thanh Quản Điểu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Âm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Âm Luật Sơ Cấp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lông (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thanh Quản (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Oanh Điểu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Oanh Điểu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_020",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Yến (Chim én)",
    "description": "Chim nhỏ lưng đen bóng, bụng trắng, đuôi chẻ đôi như kéo cắt",
    "elementAbility": "Phong / Bay lượn linh hoạt",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Tổ Yến Vách Đá",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông đuôi én",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phi Hành Nhẹ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yến Tử Phi Bộ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Tổ Yến (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông đuôi (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Yến (Chim én)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Yến (Chim én)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_021",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Hạc (Thường)",
    "description": "Chim cao lớn chân dài mảnh khảnh, lông trắng muốt, đỉnh đầu có chỏm đỏ",
    "elementAbility": "Phong – Quang / Cao ráo, thanh tao",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Hạc Trắng",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Xương hạc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Tâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hạc Hình Bộ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lông Hạc (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Xương hạc (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hạc (Thường)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hạc (Thường)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_022",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Trĩ (Chim trĩ)",
    "description": "Chim gà rừng lông sặc sỡ đủ màu xanh đỏ vàng, đuôi rất dài có vằn",
    "elementAbility": "Hỏa / Lông sặc sỡ",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Trĩ Ngũ Sắc",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Móng chim trĩ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hỏa Tinh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Chế Tiễn Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lông Trĩ (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Móng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Trĩ (Chim trĩ)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Trĩ (Chim trĩ)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_023",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Ly Ngư (Cá chép)",
    "description": "Cá thân dày vảy lớn óng ánh vàng đỏ, khóe miệng có hai râu dài",
    "elementAbility": "Thủy / Bơi lội, nhảy thác",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Vảy Cá Chép",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Râu cá",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa May Mắn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngư Dược Long Môn Ký",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Vảy cá (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Râu cá (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Ly Ngư (Cá chép)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Ly Ngư (Cá chép)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_024",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Phù Ngư",
    "description": "Cá thân dẹt màu xanh xám, hai vây ngực xòe rộng như đôi cánh chim",
    "elementAbility": "Thủy / Cá chuồn bay trên nước",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Cánh Cá Phù Ngư",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Vảy trong suốt",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Lướt Nước",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Thượng Phiêu",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Cánh Cá (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vảy (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phù Ngư",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Phù Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_025",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Văn Diêu Ngư",
    "description": "Thân cá chép cánh chim, vằn trắng đầu đỏ mỏ vàng, bay thành đàn ban đêm",
    "elementAbility": "Thủy – Phong / Cá bay ban đêm",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐟",
    "drops": [
      {
        "name": "Vây Văn Diêu",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Thịt cá",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa No Bụng",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tích Cốc Sơ Thiên",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Vây cá (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thịt cá (40%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Văn Diêu Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_026",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Hoạt Ngư",
    "description": "Giống cá chạch thân tròn dài, da trơn nhẫy không vảy, lưng có gai",
    "elementAbility": "Thủy / Trơn trượt, không vảy",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Nhớt Hoạt Ngư",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Xương cá mềm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thoát Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Nhu Thân Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Nhớt cá (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Xương mềm (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hoạt Ngư",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hoạt Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_027",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Cầu Ngư",
    "description": "Giống cá trê đầu dẹt miệng rộng, thân trơn màu đen, kêu rống như bò",
    "elementAbility": "Thủy / Kêu như bò",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Da Cầu Ngư",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Thịt cá",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Thủy Tức",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bế Khí Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Da cá (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thịt cá (40%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Cầu Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_028",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Tử Ngư",
    "description": "Cá thân tròn đen thẫm đầu to, hay nổi lên mặt nước kêu như lợn con",
    "elementAbility": "Thủy / Kêu như lợn con",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Mật Tử Ngư",
        "kind": "MEAT",
        "chance": 2
      },
      {
        "name": "Vảy cá đen",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tịnh Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thanh Thủy Phù Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Mật cá (40%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Vảy đen (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Tử Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_029",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Thạch Ngư",
    "description": "Cá nhỏ mình dẹt màu xám loang lổ như đá cuội, vảy cứng như sỏi",
    "elementAbility": "Thổ – Thủy / Sống trong khe đá",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Vảy Đá",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Thịt Thạch Ngư",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Thổ Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thạch Bì Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Vảy Đá (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thịt cá (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Thạch Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_030",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Bàng Giải (Cua)",
    "description": "Giáp xác mai tròn dẹt cứng cáp, có tám chân bò ngang và hai càng lớn",
    "elementAbility": "Thủy / Càng cứng, vỏ dày",
    "locationLabel": "Hải Nội Bắc Kinh",
    "chapterNumber": 12,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Càng Cua Lớn",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Mai cua",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Kiên Cố",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Giáp Xác Luyện Thể",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Càng Cua (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mai cua (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bàng Giải (Cua)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bàng Giải (Cua)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_031",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Bối (Sò/Trai)",
    "description": "Hai mảnh vỏ cứng khép chặt, mặt ngoài sần sùi, mặt trong bóng loáng",
    "elementAbility": "Thủy / Vỏ cứng chứa ngọc",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐟",
    "drops": [
      {
        "name": "Vỏ Bối",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Ngọc Trai Thường",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tụ Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dưỡng Châu Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Vỏ Bối (55%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Ngọc Trai (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bối (Sò/Trai)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bối (Sò/Trai)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_032",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Quy (Rùa thường)",
    "description": "Bốn chân ngắn, đầu rụt được vào mai cứng hình vòm có vân lục giác",
    "elementAbility": "Thủy – Thổ / Sống lâu, mai cứng",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐢",
    "drops": [
      {
        "name": "Mai Rùa Cổ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Huyết rùa",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Hộ Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Quy Tức Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Mai Rùa (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Huyết rùa (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Quy (Rùa thường)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_033",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Miết (Ba ba)",
    "description": "Mai dẹt tròn màu xanh rêu phủ lớp da mềm, cổ dài, mũi nhọn",
    "elementAbility": "Thủy / Sống dưới bùn",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Mai Ba Ba",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Thịt ba ba",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Lặn Nước",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Hạ Hành",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Mai Ba Ba (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thịt (40%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Miết (Ba ba)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_034",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Thiềm Thừ (Cóc)",
    "description": "Thân mập lùn, da sần sùi đầy nốt mụn tiết nhựa trắng, chân sau khỏe",
    "elementAbility": "Thủy – Độc / Da sần, tiết nhựa",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Nhựa Thiềm Thừ",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Da cóc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Giải Độc Sơ Cấp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Độc Kinh Nhập Môn",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "SECRET_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Nhựa cóc (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da cóc (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thiềm Thừ (Cóc)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thiềm Thừ (Cóc)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_035",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Xà (Rắn thường)",
    "description": "Thân dài không chân phủ vảy trơn, lưỡi chẻ đôi thè thụt, răng có nọc nhẹ",
    "elementAbility": "Mộc – Độc / Trườn bò, nọc nhẹ",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐍",
    "drops": [
      {
        "name": "Da Rắn Lột",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Mật rắn",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Kháng Độc",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Xà Hành Bộ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Da Rắn (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mật rắn (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Xà (Rắn thường)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_036",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Ngô Công (Rết)",
    "description": "Thân dẹt chia nhiều đốt màu nâu đỏ, mỗi đốt có một đôi chân nhọn",
    "elementAbility": "Hỏa – Độc / Nhiều chân, kịch độc",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐒",
    "drops": [
      {
        "name": "Chân Rết",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Túi nọc rết",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hỏa Độc",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngũ Độc Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Chân Rết (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Túi nọc (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Ngô Công (Rết)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Ngô Công (Rết)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_037",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Hạt Tử (Bọ cạp)",
    "description": "Vỏ cứng màu đen nâu, hai càng trước như cua, đuôi cong vút có ngòi độc",
    "elementAbility": "Hỏa – Độc / Đuôi có ngòi độc",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Đuôi Bọ Cạp",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Vỏ cứng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Độc Châm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Luyện Độc Thủ Sách",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Đuôi Bọ Cạp (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vỏ cứng (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hạt Tử (Bọ cạp)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hạt Tử (Bọ cạp)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_038",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Thiền (Ve sầu)",
    "description": "Thân đen cánh mỏng trong suốt có gân, mắt lồi, bụng có màng phát tiếng kêu",
    "elementAbility": "Mộc / Lột xác, kêu vang",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Xác Ve Sầu",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Cánh ve",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Âm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Kim Thiền Thoát Xác Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Xác Ve Sầu (55%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Cánh ve (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thiền (Ve sầu)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thiền (Ve sầu)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_039",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Tàm (Tằm)",
    "description": "Sâu thân trắng mũm mĩm nhiều đốt, miệng nhả ra sợi tơ óng ánh quấn kén",
    "elementAbility": "Mộc / Nhả tơ",
    "locationLabel": "Hải Ngoại Bắc Kinh",
    "chapterNumber": 8,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Tơ Tằm",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Kén tằm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phược Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dưỡng Tàm Chức Bố",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Tơ Tằm (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Kén tằm (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tàm (Tằm)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tàm (Tằm)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_040",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Phong (Ong)",
    "description": "Thân nhỏ có vằn vàng đen, cánh mỏng bay nhanh, bụng có ngòi nhọn",
    "elementAbility": "Phong – Độc / Đốt, làm mật",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Mật Ong Rừng",
        "kind": "MEAT",
        "chance": 2
      },
      {
        "name": "Ngòi ong",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phi Châm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Phong Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Mật Ong (50%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Ngòi ong (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Phong (Ong)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_041",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Lộc Thục",
    "description": "Thân ngựa đầu trắng, vằn như hổ, đuôi đỏ, kêu như người hát",
    "elementAbility": "Mộc / Tốc độ, âm thanh",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Da Lông Lộc Thục",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Đuôi đỏ linh thú",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tử Tôn Hưng Vượng",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dục Nhi Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Da Lông (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Đuôi đỏ (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Lộc Thục",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Lộc Thục",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_042",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Bội Bội",
    "description": "Giống mèo rừng nhưng bờm trắng, có cả hai bộ phận sinh dục",
    "elementAbility": "Thổ / Giải sầu",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Lông Bờm Trắng",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Tinh Huyết Bội Bội",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Vong Ưu",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tĩnh Tâm Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Bờm (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (20%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Bội Bội",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_043",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Thừa Hoàng",
    "description": "Giống hồ ly nhưng trên lưng có sừng và cánh",
    "elementAbility": "Phong / Trường thọ",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Lông Cánh Thừa Hoàng",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Sừng lưng nhỏ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Diên Niên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Trường Sinh Dẫn",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Cánh (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Sừng lưng (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (12%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thừa Hoàng",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thừa Hoàng",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_044",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Đương Khang",
    "description": "Giống lợn rừng nhưng có bốn chiếc nanh dài chìa ra ngoài",
    "elementAbility": "Thổ / Báo mùa màng",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Nanh Đương Khang",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Da lợn linh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ngũ Cốc Phong Đăng",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thần Nông Điền Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Nanh (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đương Khang",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Đương Khang",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_045",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Phu Chư",
    "description": "Hươu trắng muốt thanh tao nhưng trên đầu có bốn chiếc sừng",
    "elementAbility": "Thủy / Gọi mưa nhẹ",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Sừng Hươu Bốn Nhánh",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông trắng tuyết",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hành Vũ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Linh Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Sừng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông trắng (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phu Chư",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Phu Chư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_046",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Tranh",
    "description": "Giống báo đỏ nhưng có năm cái đuôi và một chiếc sừng trên đầu",
    "elementAbility": "Kim / Âm thanh như đá va",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "💎",
    "drops": [
      {
        "name": "Độc Giác Tranh",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Năm đuôi báo đỏ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Kim Cang Chấn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Luyện Khí Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Độc Giác (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Đuôi báo (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tranh",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tranh",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_047",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Bạch Trạch",
    "description": "Thân sư tử tuyết trắng, đầu có sừng dê, mặt giống người biết nói",
    "elementAbility": "Quang / Thông hiểu vạn vật",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Lông Tuyết Bạch Trạch",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Sừng dê ngọc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tịch Tà",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bạch Trạch Tinh Quái Đồ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Tuyết (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Sừng ngọc (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạch Trạch",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bạch Trạch",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_048",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Ngạo Nhân",
    "description": "Giống trâu đực lông trắng, có bốn chiếc sừng và lông dài như áo tơi",
    "elementAbility": "Thổ / Sức mạnh, chịu đựng",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Tứ Giác Ngạo Nhân",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Da trâu giáp",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bất Động",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thổ Giáp Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Tứ Giác (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da trâu (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Ngạo Nhân",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Ngạo Nhân",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_049",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Bác (Tiểu)",
    "description": "Giống ngựa trắng nhưng đuôi đen, một sừng, răng và vuốt như hổ",
    "elementAbility": "Kim / Xua đuổi binh đao",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Sừng Ngựa Trắng",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vuốt hổ bạc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trấn Trạch",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Binh Pháp Sơ Lược",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Sừng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vuốt (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bác (Tiểu)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bác (Tiểu)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_050",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Huyên Thử",
    "description": "Giống chim ác là nhưng lông trắng đuôi đỏ, sáu chân",
    "elementAbility": "Phong / Phòng chống lửa",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Lông Đuôi Đỏ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lục Trảo Điểu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tị Hỏa",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Hỏa Tâm Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Đuôi (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lục Trảo (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Huyên Thử",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Huyên Thử",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_051",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Cù Như",
    "description": "Giống chim ưng lông trắng, mặt giống người, ba chân",
    "elementAbility": "Phong / Nhanh nhẹn",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Tam Túc Điểu Trảo",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Lông mặt nạ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phong Hành",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Khinh Công Tàn Quyển",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Tam Túc (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cù Như",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Cù Như",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_052",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Thanh Canh",
    "description": "Giống chim ác là thân xanh, mỏ trắng, mắt trắng, đuôi trắng",
    "elementAbility": "Mộc / Trừ dịch bệnh",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lông Vũ Thanh Canh",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Mỏ ngọc trắng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Khu Ôn Dịch",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bách Thảo Y Thư",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Vũ (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỏ ngọc (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thanh Canh",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thanh Canh",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_053",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Mông Tụng",
    "description": "Giống khỉ nhỏ lông tía, chuyên bắt và ăn thịt rồng nhỏ",
    "elementAbility": "Mộc / Khắc chế loài bò sát",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lông Tía Mông Tụng",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vuốt khỉ linh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phá Lân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Thú Yếu Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Tía (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vuốt (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Mông Tụng",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Mông Tụng",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_054",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Lý Lực (Linh)",
    "description": "Giống lợn con nhưng có cựa gà ở chân, kêu như chó sủa",
    "elementAbility": "Thổ / Khai phá địa mạch",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Cựa Gà Lệ Thử",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Móng vuốt đào đất",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tầm Long Điểm Huyệt",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Địa Mạch Đồ Chí",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Cựa Gà (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Móng vuốt (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Lý Lực (Linh)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Lý Lực (Linh)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_055",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Chúc Dư",
    "description": "Hình dáng giống chim cút nhưng đuôi dài phát sáng nhẹ",
    "elementAbility": "Hỏa – Mộc / Giảm cơn đói",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lông Phát Sáng",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Nội đan lửa nhỏ",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Tích Cốc",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tích Cốc Dưỡng Khí Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nội đan (20%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (20%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Chúc Dư",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_056",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Tất Cương",
    "description": "Giống chim sếu một chân, thân xanh có đốm đỏ, mỏ trắng",
    "elementAbility": "Hỏa / Báo hiệu lửa",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Lông Đốm Đỏ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Hỏa Linh Vũ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hỏa Diễm Hộ Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dẫn Hỏa Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Đốm Đỏ (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hỏa Linh Vũ (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tất Cương",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tất Cương",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_057",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Xích Nhụ (Linh)",
    "description": "Thân cá chép đỏ rực nhưng khuôn mặt giống hệt con người",
    "elementAbility": "Thủy / Chữa bệnh ngoài da",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Vảy Cá Đỏ Rực",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Thịt Xích Nhụ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Tịnh Hóa Cơ Thể",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Dược Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Vảy Cá (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thịt (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Xích Nhụ (Linh)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_058",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Đế Tức",
    "description": "Giống chim trĩ nhưng đầu trắng mỏ đỏ, chân vàng",
    "elementAbility": "Quang / Trừ tà khí",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Lông Trĩ Đầu Trắng",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Mỏ đỏ chu sa",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trừ Tà",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Chu Sa Phù Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Trĩ (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỏ đỏ (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đế Tức",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Đế Tức",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_059",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Huyền Quy",
    "description": "Rùa mai đen tuyền có hoa văn bát quái tự nhiên trên lưng",
    "elementAbility": "Thủy – Thổ / Bói toán, phòng ngự",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐢",
    "drops": [
      {
        "name": "Mai Rùa Bát Quái",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Huyết Huyền Quy",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Huyền Vũ Hộ Thể",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Quy Giáp Bốc Phệ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Mai Rùa (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Huyết (25%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Huyền Quy",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_060",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Tử Đề",
    "description": "Giống ngựa nhỏ nhưng bốn móng guốc màu tím phát quang",
    "elementAbility": "Lôi – Phong / Chạy trên nước",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Móng Guốc Tím",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông bờm lôi điện",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thần Hành",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Đạp Thủy Bộ Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Móng Guốc (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông bờm (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tử Đề",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tử Đề",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_061",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Hoàng Điểu",
    "description": "Chim nhỏ lông vàng óng ánh như tơ, mắt đen",
    "elementAbility": "Thổ – Quang / Chữa ghen tuông, tĩnh tâm",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Vàng Óng",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Tuyến lệ chim vàng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Tâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dưỡng Thần Thiên",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Vàng (55%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tuyến lệ (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hoàng Điểu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hoàng Điểu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_062",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Bạch Lộ",
    "description": "Cò trắng muốt đứng một chân, trên đầu có chỏm lông dài",
    "elementAbility": "Thủy – Phong / Báo hiệu bình an",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Chỏm Đầu",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Lông cánh tuyết",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bình An",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Phong Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Chỏm (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông cánh (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạch Lộ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bạch Lộ",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_063",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Thủy Mã",
    "description": "Giống ngựa vằn nhưng sống dưới nước, da trơn bóng không có lông",
    "elementAbility": "Thủy / Bơi lội dưới đáy sông",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Da Thủy Mã",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vảy bụng cá ngựa",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tị Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Hành Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Da (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vảy bụng (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thủy Mã",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thủy Mã",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_064",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Thiên Mã (Tiểu)",
    "description": "Giống chó trắng nhưng đầu đen, thấy người thì bay lên",
    "elementAbility": "Phong / Phi hành tầm thấp",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦌",
    "drops": [
      {
        "name": "Cánh Màng Thiên Mã",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông trắng đầu đen",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ngự Phong",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phi Hành Nhập Môn",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Cánh Màng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thiên Mã (Tiểu)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thiên Mã (Tiểu)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_065",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Linh Cưu",
    "description": "Chim bồ câu màu xanh ngọc, tiếng gáy vang vọng khắp núi",
    "elementAbility": "Mộc / Truyền tin, dẫn đường",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Xanh Ngọc",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Xương cánh rỗng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Truyền Âm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Mộc Linh Dẫn",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lông Xanh (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Xương cánh (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (20%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Linh Cưu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Linh Cưu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_066",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Cổ Điêu",
    "description": "Giống chim điêu lớn trên đầu mọc một chiếc sừng nhọn, tiếng kêu như trẻ sơ sinh khóc",
    "elementAbility": "Phong – Sát / Giả tiếng trẻ khóc",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Mỏ Cổ Điêu",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Sừng chim điêu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Nhiếp Hồn Âm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Huyễn Âm Đoạt Mệnh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "SECRET_ART",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Mỏ chim (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Sừng nhọn (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cổ Điêu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Cổ Điêu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_067",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Cửu Vĩ Hồ",
    "description": "Cáo đỏ rực có chín chiếc đuôi dài, tiếng kêu như trẻ con, chuyên ăn thịt người",
    "elementAbility": "Mộc – Mê hoặc / Ăn thịt người",
    "locationLabel": "Nam Sơn Kinh (Thanh Khâu)",
    "chapterNumber": 1,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Đuôi Cửu Vĩ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Yêu Đan Mê Hoặc",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Mị Tâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thanh Khâu Huyễn Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Đuôi Cửu Vĩ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Yêu Đan (20%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cửu Vĩ Hồ",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_068",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Phù Du",
    "description": "Giống dê núi nhưng có tới chín chiếc đuôi và bốn cái tai mọc trên lưng",
    "elementAbility": "Mộc / Trừ nỗi sợ",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Da Lông Phù Du",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Tứ Nhĩ Giác",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Vô Úy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bất Động Minh Tâm Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Da Lông (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tứ Nhĩ (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phù Du",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Phù Du",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_069",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Hoạt Khỏa",
    "description": "Thân giống vượn người lông bờm lởm chởm như lông nhím, kêu như tiếng chẻ củi",
    "elementAbility": "Thổ / Lông cứng như gai",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Gai Lông Hoạt Khỏa",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Da giáp vượn",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phản Chấn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thích Giáp Luyện Thể",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Gai Lông (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da giáp (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hoạt Khỏa",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hoạt Khỏa",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_070",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Cù Như (Yêu)",
    "description": "Chim lớn lông trắng mặt giống hệt người, ba chân, tiếng kêu tự gọi tên mình",
    "elementAbility": "Phong / Tốc độ, săn mồi",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Tam Túc Điểu Trảo",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông mặt nạ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phong Hành",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tật Phong Bộ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Tam Túc (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cù Như (Yêu)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Cù Như (Yêu)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_071",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Chu Yếm",
    "description": "Thân hình giống vượn lớn đầu trắng chân đỏ, xuất hiện là báo hiệu chiến tranh lớn",
    "elementAbility": "Hỏa – Sát / Gây binh đao đại loạn",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Cốt Chu Yếm",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông chân đỏ rực",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Cuồng Chiến",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Sát Phạt Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Cốt vượn (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông đỏ (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Chu Yếm",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Chu Yếm",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_072",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Cùng Lục (Ngạo Ngận)",
    "description": "Giống trâu đực lông trắng bốn sừng, bộ lông rậm dài như áo tơi, ăn thịt người",
    "elementAbility": "Thổ / Sức mạnh tàn bạo",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Tứ Giác Ngạo Ngận",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Nanh ăn thịt",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Cự Lực",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Man Ngưu Xung Kích",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Tứ Giác (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nanh (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Cùng Lục (Ngạo Ngận)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_073",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Sơ Nghiêu",
    "description": "Giống vượn lớn tay có vằn hổ, đuôi báo, chuyên ném đá khổng lồ tấn công",
    "elementAbility": "Thổ – Kim / Ném đá như đạn",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Cốt Tay Vằn Hổ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Đuôi báo đốm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phi Thạch",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Khai Sơn Chưởng",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Cốt Tay (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Đuôi báo (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Sơ Nghiêu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Sơ Nghiêu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_074",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Khê Biên",
    "description": "Giống chó dữ lông vằn vện như báo, ngồi trên da của nó sẽ trừ được cổ độc",
    "elementAbility": "Kim – Độc / Kháng cổ độc",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐾",
    "drops": [
      {
        "name": "Da Khê Biên",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Nanh chó vằn",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Giải Cổ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bách Cổ Bất Xâm",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Da (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nanh (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Khê Biên",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Khê Biên",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_075",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Giảo",
    "description": "Thân hình giống chó nhưng bộ lông lốm đốm như báo, trên đầu có cặp sừng trâu",
    "elementAbility": "Thổ / Báo hiệu mùa màng",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Sừng Trâu Giảo",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Da chó đốm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phong Niên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Địa Mạch Cảm Ứng",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Sừng (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Giảo",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Giảo",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_076",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Bác (Thành Niên)",
    "description": "Ngựa trắng đuôi đen, một sừng trên trán, răng nanh và vuốt sắc như hổ, ăn thịt hổ báo",
    "elementAbility": "Kim / Khắc chế mãnh thú",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦌",
    "drops": [
      {
        "name": "Độc Giác Bác",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vuốt hổ bạc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trấn Thú",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Thú Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Độc Giác (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vuốt (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bác (Thành Niên)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bác (Thành Niên)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_077",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Đế Giang (Tiểu / Độn Thú)",
    "description": "Thân hình tròn như túi vàng đỏ rực, sáu chân bốn cánh, không có mặt mũi",
    "elementAbility": "Hỗn Độn / Thích ca múa",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Lông Vàng Đỏ",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Màng cánh hỗn độn",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tụ Khí",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hỗn Độn Tức Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Lông (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Màng cánh (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đế Giang (Tiểu / Độn Thú)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Đế Giang (Tiểu / Độn Thú)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_078",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Nhĩ Thử",
    "description": "Đầu chuột thân thỏ, tiếng kêu như chó sủa, lấy đôi tai làm cánh để bay lượn",
    "elementAbility": "Phong – Độc / Bay lượn, giải bách độc",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐟",
    "drops": [
      {
        "name": "Màng Tai Nhĩ Thử",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Nội đan chuột",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Giải Bách Độc",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Phong Dược Điển",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Màng Tai (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nội đan (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Nhĩ Thử",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_079",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Túc Thử",
    "description": "Giống khỉ nhỏ nhưng đầu giống chim cú mèo, đuôi giống đuôi người, ăn thịt người",
    "elementAbility": "Âm – Phong / Săn đêm",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Mắt Cú Túc Thử",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vuốt khỉ đêm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Dạ Thị",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ám Ảnh Bộ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Mắt Cú (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vuốt (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Túc Thử",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Túc Thử",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_080",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Chư Hoài",
    "description": "Giống trâu nhưng có bốn sừng, mắt giống mắt người, tai lợn, kêu như ngỗng trời",
    "elementAbility": "Thổ – Sát / Hung dữ ăn thịt người",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Tứ Giác Chư Hoài",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Nhãn cầu người",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Cuồng Bạo",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bạo Ngưu Luyện Thể",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Tứ Giác (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nhãn cầu (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Chư Hoài",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Chư Hoài",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_081",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Bào Hiêu (Tiểu Thao Thiết)",
    "description": "Thân dê mặt người, mắt mọc ở dưới nách, răng hổ móng người, kêu như trẻ con",
    "elementAbility": "Thổ – Thôn Phệ / Tham ăn",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Nanh Hổ Bào Hiêu",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Da dê mặt quỷ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thôn Linh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thôn Phệ Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "SECRET_ART",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Nanh (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da dê (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bào Hiêu (Tiểu Thao Thiết)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bào Hiêu (Tiểu Thao Thiết)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_082",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Mạnh Cực",
    "description": "Giống báo nhưng bộ lông trắng muốt vằn đen, giỏi ẩn nấp phục kích",
    "elementAbility": "Kim – Âm / Ẩn nấp tuyệt đối",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Da Báo Trắng",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vuốt ẩn ảnh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ẩn Hình",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Vô Ảnh Sát Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Da Báo (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vuốt (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Mạnh Cực",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Mạnh Cực",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_083",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "U Ất",
    "description": "Giống khỉ mặt người, lông vằn vện, thấy người thì giả vờ nằm ngủ để lừa",
    "elementAbility": "Mộc / Ngụy trang, lừa gạt",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lông Vằn U Ất",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Tuyến mê hương",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thụy Miên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Mê Tâm Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Lông (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tuyến hương (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt U Ất",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch U Ất",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_084",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Hòa Tề",
    "description": "Giống cáo chín đuôi chín đầu, móng vuốt như hổ, tiếng kêu như trẻ sơ sinh",
    "elementAbility": "Hỏa – Sát / Ăn thịt người",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Cửu Đầu Cốt",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vuốt hổ lửa",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Nhiếp Hồn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cửu U Sát Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Cửu Đầu Cốt (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vuốt (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hòa Tề",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hòa Tề",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_085",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Tòng Tòng",
    "description": "Giống chó dữ nhưng có tới sáu cái chân, thấy người liền lao vào cắn xé",
    "elementAbility": "Phong – Kim / Chạy cực nhanh",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Lục Túc Cốt",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Nanh chó sắt",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thần Tốc",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tật Hành Bộ Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Lục Túc Cốt (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nanh (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tòng Tòng",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tòng Tòng",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_086",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Xích Nhụ (Yêu)",
    "description": "Thân cá chép đỏ rực nhưng khuôn mặt giống người, tiếng kêu như uyên ương",
    "elementAbility": "Thủy / Chữa bệnh ngoài da",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Vảy Cá Đỏ Rực",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Tinh huyết thủy yêu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Tịnh Hóa",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Dược Bí Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Vảy Cá (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh huyết (25%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Xích Nhụ (Yêu)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_087",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Hợp Du",
    "description": "Thân lợn mặt người, thân vàng đuôi đỏ, tiếng kêu như trẻ con, ăn thịt người",
    "elementAbility": "Thủy – Sát / Gây lũ lụt cục bộ",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Đuôi Đỏ Hợp Du",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Nanh lợn vàng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thủy Tai",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dẫn Thủy Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Đuôi Đỏ (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nanh (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hợp Du",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hợp Du",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_088",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Bạc Ngư",
    "description": "Thân cá chép một mắt, tiếng kêu như tiếng nôn mửa, xuất hiện gây hạn hán",
    "elementAbility": "Hỏa – Thủy / Gây hạn nhẹ",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Độc Nhãn Bạc Ngư",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vảy cá khô",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tán Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Khô Hạn Chú",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Độc Nhãn (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vảy (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạc Ngư",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bạc Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_089",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Chư Kiên",
    "description": "Giống báo đuôi dài, đầu người tai trâu một mắt, đi thì ngậm đuôi, nằm thì cuộn đuôi",
    "elementAbility": "Kim – Thổ / Sức mạnh lớn",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Đuôi Dài Chư Kiên",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Độc nhãn thạch",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Cự Lực",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bàn Thạch Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Đuôi Dài (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Độc nhãn (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Chư Kiên",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Chư Kiên",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_090",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Sơn Huy",
    "description": "Giống chó mặt người, giỏi ném đá, thấy người thì cười khanh khách, chạy nhanh như gió",
    "elementAbility": "Phong / Ném đá, tốc độ",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "💎",
    "drops": [
      {
        "name": "Cốt Chân Phong Hành",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông chó núi",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tật Phong",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phi Sa Tẩu Thạch",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Cốt Chân (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Sơn Huy",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Sơn Huy",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_091",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Văn Văn",
    "description": "Giống lợn rừng lông vàng vằn trắng, thấy người thì tự nhảy múa, báo hiệu thiên hạ đại phong",
    "elementAbility": "Phong / Gọi gió lớn",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Lông Vằn Trắng",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Nanh lợn gió",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Cuồng Phong",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hô Phong Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Lông (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nanh (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Văn Văn",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Văn Văn",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_092",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Thúy Tương",
    "description": "Giống dê nhưng đuôi giống đuôi ngựa, mỡ của nó bôi lên da chống nứt nẻ",
    "elementAbility": "Thổ / Chống khô hạn",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Mỡ Thúy Tương",
        "kind": "MEAT",
        "chance": 2
      },
      {
        "name": "Đuôi ngựa dê",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Nhuận Khí",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dưỡng Bì Y Phương",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Mỡ (45%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Đuôi (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Thúy Tương",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_093",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Yểm Khu",
    "description": "Đầu rồng thân hổ, móng vuốt sắc bén, chuyên ăn thịt người sống trong đầm lầy",
    "elementAbility": "Thủy – Kim / Săn mồi đầm lầy",
    "locationLabel": "Hải Nội Nam Kinh",
    "chapterNumber": 10,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐾",
    "drops": [
      {
        "name": "Vuốt Rồng Hổ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Vảy cổ Yểm Khu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phá Giáp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Long Hổ Trảo",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Vuốt (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vảy cổ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Yểm Khu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Yểm Khu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_094",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Phỉ",
    "description": "Giống trâu đầu trắng một mắt đuôi rắn, đi qua nước thì nước cạn, đi qua cỏ thì cỏ chết",
    "elementAbility": "Độc – Ôn Dịch / Gây bệnh dịch",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐾",
    "drops": [
      {
        "name": "Độc Nhãn Phỉ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Đuôi rắn độc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ôn Dịch",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dịch Bệnh Độc Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Độc Nhãn (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Đuôi rắn (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phỉ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Phỉ",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_095",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Kỳ Tước",
    "description": "Giống chim gà đầu trắng chân chuột vuốt hổ, chuyên ăn thịt người",
    "elementAbility": "Kim – Sát / Vuốt hổ sắc",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Vuốt Hổ Kỳ Tước",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông đầu trắng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Lợi Trảo",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ưng Trảo Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Vuốt Hổ (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Kỳ Tước",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Kỳ Tước",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_096",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Họa Đấu",
    "description": "Giống chó đen tuyền cỡ lớn, ăn lửa và bài tiết ra lửa, đi tới đâu gây hỏa hoạn tới đó",
    "elementAbility": "Hỏa / Phun lửa, nuốt hỏa",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Yêu Đan Họa Đấu",
        "kind": "CORE",
        "chance": 4
      },
      {
        "name": "Túi Lửa Hắc Khuyển",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thiên Hỏa",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Khống Hỏa Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Yêu Đan (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Túi Lửa (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Họa Đấu",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_097",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Tất Phương",
    "description": "Giống chim sếu nhưng chỉ có một chân, thân màu xanh có đốm đỏ rực, mỏ trắng, kêu tự gọi tên",
    "elementAbility": "Hỏa / Gọi lửa tự nhiên",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Lông Đốm Đỏ Tất Phương",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Hỏa Linh Vũ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hỏa Diễm Phần Thiên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tất Phương Luyện Hỏa Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Lông Đốm Đỏ (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hỏa Linh Vũ (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tất Phương",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tất Phương",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_098",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Thắng Ngộ",
    "description": "Giống chim trĩ lông đỏ rực, tiếng kêu như tiếng hươu, xuất hiện gây lũ lụt lớn một vùng",
    "elementAbility": "Thủy / Gây lũ lụt cục bộ",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Lông Đỏ Thắng Ngộ",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Yêu Đan Hệ Thủy",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Hồng Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Linh Triệu Hoán",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "SECRET_ART",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Lông Đỏ (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Yêu Đan (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thắng Ngộ",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_099",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Hỏa Thử",
    "description": "Chuột khổng lồ sống trong núi lửa phía Nam, bộ lông dài óng ánh như tơ trắng không bị lửa đốt cháy",
    "elementAbility": "Hỏa / Miễn nhiễm hỏa độc",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐾",
    "drops": [
      {
        "name": "Lông Hỏa Thử",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Da Hỏa Hoán Bố",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Kháng Hỏa",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Chức Hỏa Hoán Bố Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "SECRET_ART",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Lông Hỏa Thử (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hỏa Thử",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hỏa Thử",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_100",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Nhiễm Di Ngư",
    "description": "Thân cá nhưng có đầu rắn, sáu chân mọc dưới bụng và đôi mắt giống mắt ngựa",
    "elementAbility": "Thủy – Huyễn / Trừ ác mộng, chống tà",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Mắt Ngựa Nhiễm Di",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Lục Túc Ngư Cốt",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Thần",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Định Hồn Tâm Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Mắt Ngựa (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Ngư Cốt (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Nhiễm Di Ngư",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Nhiễm Di Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_101",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Hoành Công Ngư",
    "description": "Cá dài bảy tám thước màu đỏ rực sống ở đầm nước lạnh phương Bắc, ban đêm nhảy lên bờ hóa thành người",
    "elementAbility": "Thủy – Hỏa / Biến hóa hình người",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Vảy Đỏ Hoành Công",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Tinh Huyết Lưỡng Cực",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Hóa Hình",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Âm Dương Thối Thể Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Vảy Đỏ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Hoành Công Ngư",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_102",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Loan Điểu",
    "description": "Giống chim phượng hoàng nhưng lông chủ đạo màu xanh lục pha ngũ sắc, mang khí chất vương giả",
    "elementAbility": "Phong – Quang / Hát múa mang điềm lành",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Cánh Loan Điểu",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Thanh Loan Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Thụy Khí",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Loan Phượng Hòa Minh Khúc",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "SECRET_ART",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Lông Cánh (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thanh Loan Huyết (25%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Loan Điểu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_103",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Thương Canh",
    "description": "Chim lớn lông vàng óng ánh pha xanh, tiếng hót vang vọng làm tan băng tuyết mùa đông",
    "elementAbility": "Mộc – Quang / Gọi mùa xuân, tan băng",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lông Vàng Thương Canh",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Thanh Quản Ngọc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hồi Xuân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Mộc Linh Sinh Cơ Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Lông Vàng (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thanh Quản (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thương Canh",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thương Canh",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_104",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Huyên Viên",
    "description": "Giống lợn rừng nhưng có hai đầu trước sau, thân vàng sẫm, sức mạnh húc đổ núi đá",
    "elementAbility": "Thổ / Song đầu xung kích",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐅",
    "drops": [
      {
        "name": "Song Thủ Nanh",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Cốt Trụ Huyên Viên",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Khai Sơn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bàn Thạch Trùng Kích",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Song Thủ Nanh (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Cốt Trụ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Huyên Viên",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Huyên Viên",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_105",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Tử Cân",
    "description": "Giống báo đốm nhưng có chín cái đuôi dài và một sừng trên trán, tiếng kêu như tiếng chuông đồng",
    "elementAbility": "Kim – Lôi / Sóng âm phá giáp",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Cửu Vĩ Báo Đốm",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Độc Giác Kim Tinh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Chấn Hồn Âm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Sư Tử Hống Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Cửu Vĩ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Độc Giác (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tử Cân",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tử Cân",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_106",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Phi Ngư (Đại)",
    "description": "Thân cá chép dài hàng trượng, bốn cánh rộng như cánh chim ưng, bay lượn trên mây mưa",
    "elementAbility": "Thủy – Phong / Ngự phong phi hành",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐟",
    "drops": [
      {
        "name": "Tứ Dực Phi Ngư",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Vảy Bạc Ngự Phong",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Đằng Vân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Phong Phi Hành Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Tứ Dực (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vảy Bạc (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phi Ngư (Đại)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Phi Ngư (Đại)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_107",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Bàn Mộc",
    "description": "Giống vượn lớn lông xanh như rêu cổ thụ, tay dài chạm đất, điều khiển dây leo trói buộc kẻ thù",
    "elementAbility": "Mộc / Khống chế thảo mộc",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Mộc Linh Chi Tâm",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Dây Leo Cổ Thụ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Mộc Phược Thuật",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Vạn Mộc Triền Thân",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Mộc Linh (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Dây Leo (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bàn Mộc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bàn Mộc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_108",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Huyền Hồ",
    "description": "Cáo lông đen tuyền bóng mượt như mực, chín đuôi, hấp thụ nguyệt hoa ban đêm để tu luyện",
    "elementAbility": "Âm – Huyễn / Ảo ảnh bóng tối",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Đuôi Cáo Đen",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Nguyệt Hoa Yêu Đan",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Ám Ảnh Huyễn Cảnh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Huyền Âm Mị Ảnh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Đuôi Cáo (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Yêu Đan (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Huyền Hồ",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_109",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Xích Báo",
    "description": "Báo khổng lồ bộ lông đỏ rực như lửa cháy, vằn đen, tốc độ nhanh như tia chớp",
    "elementAbility": "Hỏa – Phong / Tốc độ cực hạn",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐅",
    "drops": [
      {
        "name": "Da Xích Báo",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Vuốt Hỏa Diễm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hỏa Độn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Lưu Tinh Bộ Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Da Xích Báo (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vuốt (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Xích Báo",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Xích Báo",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_110",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Bạch Tượng (Linh)",
    "description": "Voi khổng lồ toàn thân trắng muốt như ngọc, sáu ngà vàng óng, sức mạnh dời non lấp bể",
    "elementAbility": "Kim – Thổ / Lục nha thần lực",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Lục Nha Bạch Ngọc",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Cốt Tượng Khổng Lồ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Kim Cang Lực",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Lục Nha Thần Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Lục Nha (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Cốt Tượng (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạch Tượng (Linh)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bạch Tượng (Linh)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_111",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Thủy Tê",
    "description": "Tê giác màu xanh biếc sống dưới đáy vực sâu, sừng trên mũi có khả năng rẽ nước tạo lối đi",
    "elementAbility": "Thủy / Rẽ nước, khống thủy",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦌",
    "drops": [
      {
        "name": "Sừng Tê Rẽ Nước",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Giáp Xanh Thủy Tê",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tị Thủy Chân Quyết",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phân Thủy Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Sừng Tê (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Giáp Xanh (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thủy Tê",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thủy Tê",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_112",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Kim Ô (Tiểu / Tam Túc Ô)",
    "description": "Quạ đen ánh kim có ba chân, trên lông tỏa ra hơi nóng thiêu đốt cỏ cây xung quanh",
    "elementAbility": "Hỏa – Quang / Thái dương chân hỏa",
    "locationLabel": "Đại Hoang Đông Kinh",
    "chapterNumber": 14,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦌",
    "drops": [
      {
        "name": "Tam Túc Điểu Cốt",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Lông Ánh Kim",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Liệt Dương",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thái Dương Chân Hỏa Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Điểu Cốt (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông Ánh Kim (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Kim Ô (Tiểu / Tam Túc Ô)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Kim Ô (Tiểu / Tam Túc Ô)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_113",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Ngọc Thố (Linh)",
    "description": "Thỏ trắng muốt mắt đỏ như ngọc hồng lựu, hấp thụ tinh hoa mặt trăng để luyện dược",
    "elementAbility": "Âm – Mộc / Giã thuốc trường sinh",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lông Tuyết Ngọc Thố",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Nguyệt Quế Chi",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Tâm Hồi Phục",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Quảng Hàn Đan Phương",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Lông Tuyết (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nguyệt Quế (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Ngọc Thố (Linh)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Ngọc Thố (Linh)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_114",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Thương Long (Tiểu)",
    "description": "Giao long nhỏ màu xanh lục chưa mọc đủ sừng, ẩn mình trong mây mù gây mưa giông",
    "elementAbility": "Thủy – Lôi / Gọi mây làm mưa",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐉",
    "drops": [
      {
        "name": "Vảy Giao Long",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Giao Long Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Triệu Vũ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hóa Long Quyết Sơ Thiên",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Vảy Giao (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Giao Huyết (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Thương Long (Tiểu)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_115",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Hỏa Xà",
    "description": "Rắn khổng lồ thân đỏ rực vảy cứng như sắt nung, thở ra khói độc và tia lửa",
    "elementAbility": "Hỏa – Độc / Phun lửa độc",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐍",
    "drops": [
      {
        "name": "Vảy Rắn Lửa",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Túi Nọc Hỏa Độc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hỏa Độc Chú",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Xích Luyện Độc Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "SECRET_ART",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Vảy Rắn (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Túi Nọc (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hỏa Xà",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hỏa Xà",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_116",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Băng Tàm",
    "description": "Tằm khổng lồ màu trắng trong suốt như băng tuyết, nhả ra tơ hàn băng đóng băng kẻ thù",
    "elementAbility": "Thủy – Băng / Nhả tơ hàn băng",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐾",
    "drops": [
      {
        "name": "Tơ Băng Tàm",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Kén Hàn Băng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Băng Phong",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hàn Băng Chân Khí",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Tơ Băng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Kén (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Băng Tàm",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Băng Tàm",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_117",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Lôi Điểu",
    "description": "Chim ưng lớn lông tím sẫm, mỗi lần vỗ cánh lại phát ra tia chớp và tiếng sấm rền",
    "elementAbility": "Lôi – Phong / Phóng lôi điện",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Vũ Lôi Điện",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Mỏ Chim Sấm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ngũ Lôi Oanh Đỉnh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dẫn Lôi Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Lông Vũ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỏ Chim (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Lôi Điểu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Lôi Điểu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_118",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Thạch Sư (Yêu)",
    "description": "Sư tử đá khổng lồ thành tinh trên vách núi, thân thể cứng như kim cương bất hoại",
    "elementAbility": "Thổ – Kim / Phòng ngự tuyệt đối",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Thạch Tâm Tinh Hạch",
        "kind": "CORE",
        "chance": 4
      },
      {
        "name": "Móng Vuốt Đá",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Kim Cang Bất Hoại",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bàn Thạch Hộ Thể Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Thạch Tâm (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Móng Vuốt (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thạch Sư (Yêu)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_119",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Độc Giao",
    "description": "Giao long màu tím đen sống ở đầm lầy độc, hơi thở làm thối rữa cây cối trong mười dặm",
    "elementAbility": "Thủy – Độc / Phun sương độc",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐟",
    "drops": [
      {
        "name": "Nanh Độc Giao",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Mật Giao Long",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Vạn Độc Phệ Tâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Độc Long Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Nanh (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mật Giao (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Độc Giao",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_120",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Phong Li",
    "description": "Giống chồn nhỏ màu xanh xám, bay lượn trên không trung nhanh như gió, ăn nhện độc",
    "elementAbility": "Phong / Ngự phong, bất tử tạm thời",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Da Phong Li",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Nội Đan Phong Linh",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Tật Phong Độn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Phong Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Da (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nội Đan (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phong Li",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_121",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Anh Chiêu",
    "description": "Thân ngựa mặt người, trên lưng có vằn hổ và đôi cánh chim lớn, chuyên tuần du bốn bể",
    "elementAbility": "Phong / Thủ vệ vườn treo Thiên Đế",
    "locationLabel": "Tây Sơn Kinh (Hòe Giang Sơn)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "👑",
    "drops": [
      {
        "name": "Lông Cánh Anh Chiêu",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Hổ Văn Mã Bì",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tứ Hải Tuần Du",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Phong Thiên Hành",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Lông Cánh (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hổ Văn Mã Bì (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Anh Chiêu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Anh Chiêu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_122",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Lục Ngô",
    "description": "Thân hổ có chín cái đuôi dài, khuôn mặt giống người, móng vuốt sắc bén, cai quản chín bộ phận trời",
    "elementAbility": "Kim – Thổ / Chưởng quản Côn Lôn",
    "locationLabel": "Tây Sơn Kinh (Côn Lôn Khâu)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Cửu Vĩ Hổ Cốt",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Ấn Lệnh Côn Lôn",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trấn Sơn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cửu Thiên Luyện Thể Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Hổ Cốt (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Ấn Lệnh (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Lục Ngô",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Lục Ngô",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_123",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Khai Minh Thú",
    "description": "Thân hổ khổng lồ có chín cái đầu đều mang khuôn mặt người, đứng quay mặt về hướng Đông canh gác",
    "elementAbility": "Kim / Thủ vệ cổng Đông Côn Lôn",
    "locationLabel": "Hải Nội Tây Kinh",
    "chapterNumber": 11,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐒",
    "drops": [
      {
        "name": "Cửu Thủ Kim Tinh",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Nanh Hổ Khai Minh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phá Tà Minh Nhãn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Khai Minh Thiên Nhãn Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Kim Tinh (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nanh Hổ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Khai Minh Thú",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Khai Minh Thú",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_124",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Trường Hữu",
    "description": "Giống vượn khổng lồ lông xanh nhưng có bốn cái tai dài, tiếng kêu rền vang báo hiệu đại hồng thủy",
    "elementAbility": "Thủy / Triệu hồi lũ lụt cả quận",
    "locationLabel": "Nam Sơn Kinh (Trường Hữu Sơn)",
    "chapterNumber": 1,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Tứ Nhĩ Viên Cốt",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Yêu Đan Hệ Thủy",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Đại Hồng Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Triều Trận Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Viên Cốt (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Yêu Đan (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Trường Hữu",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_125",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Vũ Sư Thiếp",
    "description": "Thân hình cao lớn đen như mực, hai tay cầm hai con rắn độc, trên đầu đội một con rắn lớn",
    "elementAbility": "Thủy – Độc / Điều khiển mưa gió",
    "locationLabel": "Hải Ngoại Đông Kinh",
    "chapterNumber": 9,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🐾",
    "drops": [
      {
        "name": "Xà Vương Độc Nang",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Thủy Linh Châu",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Hô Phong Hoán Vũ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Vũ Sư Hành Vũ Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Độc Nang (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thủy Linh Châu (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Vũ Sư Thiếp",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_126",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Tạc Xỉ (Tướng)",
    "description": "Hình người khổng lồ cầm khiên và giáo, một chiếc răng cửa dài như cái đục nhô hẳn ra ngoài miệng",
    "elementAbility": "Kim / Răng phá giáp, thiện chiến",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Răng Đục Tạc Xỉ",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Mảnh Khiên Cổ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phá Giáp Xuyên Tâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Chiến Phủ Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Răng Đục (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mảnh Khiên (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tạc Xỉ (Tướng)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tạc Xỉ (Tướng)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_127",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Thiệp Ngao",
    "description": "Giống ba ba khổng lồ màu đen tuyền nhưng đầu giống chim ưng, tiếng kêu như tiếng trống đồng",
    "elementAbility": "Thủy – Thổ / Trấn giữ sông lớn",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Mai Đen Thiệp Ngao",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Mỏ Chim Ưng Đá",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Huyền Vũ Hộ Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Trấn Hà Đồ Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Mai Đen (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỏ Ưng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thiệp Ngao",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thiệp Ngao",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_128",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Lôi Trạch Long Thần",
    "description": "Thân rồng khổng lồ nhưng đầu giống hệt người, thường vỗ bụng tạo ra tiếng sấm rền vang trời",
    "elementAbility": "Lôi – Thủy / Vỗ bụng phát sấm sét",
    "locationLabel": "Hải Nội Đông Kinh",
    "chapterNumber": 13,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐉",
    "drops": [
      {
        "name": "Vảy Rồng Lôi Điện",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Lôi Cổ Tinh Hạch",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Ngũ Lôi Chính Pháp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Lôi Thần Cửu Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Vảy Rồng (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Hạch (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Lôi Trạch Long Thần",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_129",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Phì Di (Trùng)",
    "description": "Giống chim cút màu vàng nhưng mỏ đỏ rực, ăn thịt có khả năng chữa lành bệnh dịch hạch và ký sinh trùng",
    "elementAbility": "Hỏa – Mộc / Tiêu trừ ôn dịch",
    "locationLabel": "Tây Sơn Kinh (Anh Sơn)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lông Vàng Phì Di",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Mỏ Đỏ Chu Sa",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bách Bệnh Bất Xâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Khu Trùng Y Điển",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Lông Vàng (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỏ Đỏ (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phì Di (Trùng)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Phì Di (Trùng)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_130",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Thiên Cẩu",
    "description": "Giống chó rừng đầu trắng, tiếng kêu như tiếng mèo, có khả năng ngăn chặn hung khí và tai ương",
    "elementAbility": "Kim – Quang / Trấn trạch, trừ hung",
    "locationLabel": "Tây Sơn Kinh (Âm Sơn)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Nanh Bạc Thiên Cẩu",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Lông Đầu Trắng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trấn Trạch Trừ Hung",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thiên Cẩu Thực Nguyệt Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Nanh Bạc (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông Trắng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thiên Cẩu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thiên Cẩu",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_131",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Nhân Ngư (Cổ)",
    "description": "Thân cá chép khổng lồ bốn chân, tiếng kêu như trẻ sơ sinh khóc, mỡ đốt làm đèn không bao giờ tắt",
    "elementAbility": "Thủy – Hỏa / Mỡ cháy vĩnh cửu",
    "locationLabel": "Bắc Sơn Kinh (Long Hầu Sơn)",
    "chapterNumber": 3,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Mỡ Nhân Ngư Vĩnh Cửu",
        "kind": "MEAT",
        "chance": 4
      },
      {
        "name": "Vảy Cá Bốn Chân",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trường Minh Đăng",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Hỏa Lưỡng Tế",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Mỡ Vĩnh Cửu (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Vảy Cá (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Nhân Ngư (Cổ)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_132",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Tế Thần (Nam Sơn)",
    "description": "Thần cai quản dãy Nam Sơn, thân rồng đầu người, nhận lễ tế bằng ngọc bích và gạo nếp",
    "elementAbility": "Mộc – Thổ / Khống chế địa mạch Nam Sơn",
    "locationLabel": "Nam Sơn Kinh",
    "chapterNumber": 1,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Ngọc Bích Sơn Thần",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Vảy Rồng Địa Mạch",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Sơn Nhạc Hộ Thể",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Nam Sơn Địa Mạch Chí",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Ngọc Bích (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vảy Rồng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tế Thần (Nam Sơn)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tế Thần (Nam Sơn)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_133",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Tế Thần (Tây Sơn)",
    "description": "Thần cai quản dãy Tây Sơn, thân người mặt thú hoặc đầu dê thân rồng, nắm giữ khoáng mạch kim loại",
    "elementAbility": "Kim – Thổ / Khống chế kim thạch Tây Sơn",
    "locationLabel": "Tây Sơn Kinh",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Tinh Thạch Kim Mạch",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Sừng Dê Sơn Thần",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Kim Cang Bất Hoại",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Luyện Kim Thiên Thư",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Tinh Thạch (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Sừng Dê (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tế Thần (Tây Sơn)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tế Thần (Tây Sơn)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_134",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Tế Thần (Bắc Sơn)",
    "description": "Thần cai quản dãy Bắc Sơn, thân rắn mặt người, cai quản băng tuyết và nguồn nước phương Bắc",
    "elementAbility": "Thủy – Âm / Khống chế hàn băng Bắc Sơn",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Hàn Băng Long Lân",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Tinh Huyết Bắc Minh",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Băng Phong Vạn Lý",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Huyền Băng Tâm Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Long Lân (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Tế Thần (Bắc Sơn)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_135",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Tế Thần (Đông Sơn)",
    "description": "Thần cai quản dãy Đông Sơn, thân người đầu rồng, điều tiết gió biển và mưa giông phương Đông",
    "elementAbility": "Mộc – Phong / Khống chế phong lôi Đông Sơn",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🌿",
    "drops": [
      {
        "name": "Long Giác Đông Hải",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Phong Lôi Thần Phù",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bùa Cuồng Phong Bạo Vũ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Đông Hải Ngự Phong Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Long Giác (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thần Phù (35%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tế Thần (Đông Sơn)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tế Thần (Đông Sơn)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_136",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Tế Thần (Trung Sơn)",
    "description": "Thần cai quản dãy Trung Sơn, đầu lợn thân người hoặc đầu chim thân rồng, trấn giữ trung tâm đại địa",
    "elementAbility": "Thổ / Trấn áp ngũ hành Trung Sơn",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Hoàng Thổ Tinh Hạch",
        "kind": "CORE",
        "chance": 4
      },
      {
        "name": "Ấn Sơn Thần Trung Ương",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Đại Địa Trọng Lực",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hậu Thổ Trấn Nhạc Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Tinh Hạch (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Ấn Sơn Thần (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tế Thần (Trung Sơn)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_137",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Thần Cổ (Cổ Sơn)",
    "description": "Thần núi đầu người thân rồng, thân thể tỏa ánh sáng đỏ rực, xuất hiện làm khô cạn sông suối",
    "elementAbility": "Hỏa – Thổ / Hút cạn thủy mạch",
    "locationLabel": "Trung Sơn Kinh (Cổ Sơn)",
    "chapterNumber": 5,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Xích Long Lân",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Hỏa Tinh Thạch",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Xích Địa Thiên Lý",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phần Thủy Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Xích Long Lân (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hỏa Tinh Thạch (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thần Cổ (Cổ Sơn)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thần Cổ (Cổ Sơn)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_138",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Thần Huân",
    "description": "Thần sông nước cư ngụ ở vùng đầm lầy sâu, hình dáng giống quả cầu lửa đỏ rực lơ lửng trên mặt nước",
    "elementAbility": "Thủy – Hỏa / Thủy hỏa cộng sinh",
    "locationLabel": "Tây Sơn Kinh (Tây Bắc Hải)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Hỏa Châu Đáy Nước",
        "kind": "CORE",
        "chance": 4
      },
      {
        "name": "Thủy Hỏa Yêu Đan",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Thủy Hỏa Dung Hợp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Âm Dương Điều Hòa Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Hỏa Châu (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Yêu Đan (35%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thần Huân",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_139",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Vũ Sư (Cổ)",
    "description": "Thần mưa hình dáng giống con tằm khổng lồ màu trắng, phun ra mây mù làm mưa khắp thiên hạ",
    "elementAbility": "Thủy / Phun mây tạo mưa",
    "locationLabel": "Sơn Hải Kinh (di văn)",
    "chapterNumber": 18,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Tơ Mây Vũ Sư",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Thủy Linh Châu",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Cam Lâm Phổ Giáng",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hành Vũ Bí Điển",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Tơ Mây (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thủy Linh Châu (30%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Vũ Sư (Cổ)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_140",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Phong Bá (Phi Liêm)",
    "description": "Thần gió thân hươu đầu chim, có sừng, đuôi rắn và hoa văn báo đốm, điều khiển cuồng phong",
    "elementAbility": "Phong / Tạo bão tố, ngự phong",
    "locationLabel": "Sơn Hải Kinh (di văn)",
    "chapterNumber": 18,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Sừng Hươu Phong Bá",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Lông Cánh Phi Liêm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bát Phương Cuồng Phong",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phong Thần Cửu Biến",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Sừng Hươu (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông Cánh (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phong Bá (Phi Liêm)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Phong Bá (Phi Liêm)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_141",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Cửu Anh",
    "description": "Quái vật khổng lồ có chín cái đầu, tiếng kêu như trẻ con khóc, miệng có thể phun ra cả nước và lửa",
    "elementAbility": "Thủy – Hỏa / 9 đầu phun thủy hỏa",
    "locationLabel": "Hải Ngoại Bắc Kinh",
    "chapterNumber": 8,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Yêu Đan Cửu Anh",
        "kind": "CORE",
        "chance": 5
      },
      {
        "name": "Cửu Thủ Cốt",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thủy Hỏa Song Tuyệt",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cửu Anh Phần Hải Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Yêu Đan (25%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Cửu Thủ Cốt (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cửu Anh",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_142",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Đại Phong",
    "description": "Chim đại bàng khổng lồ cánh che kín bầu trời, mỗi lần vỗ cánh tạo ra cuồng phong nhổ bật cây cổ thụ",
    "elementAbility": "Phong / Tạo bão tố hủy diệt",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Lông Cánh Đại Phong",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Mỏ Chim Bão Tố",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Cửu Tiêu Cuồng Phong",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Phong Phá Thiên Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Lông Cánh (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỏ Chim (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đại Phong",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Đại Phong",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_143",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Tu Xà",
    "description": "Rắn khổng lồ thân dài trăm trượng sống ở hồ Động Đình, có thể nuốt chửng cả con voi lớn rồi phun xương",
    "elementAbility": "Mộc – Độc / Thôn phệ cự thú",
    "locationLabel": "Hải Nội Nam Kinh",
    "chapterNumber": 10,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🐍",
    "drops": [
      {
        "name": "Vảy Xà Vương",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Nanh Độc Tu Xà",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thôn Thiên Thực Địa",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Xà Thôn Tượng Công Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Vảy Xà Vương (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nanh Độc (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tu Xà",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Tu Xà",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_144",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Phong Hi",
    "description": "Lợn rừng khổng lồ sức mạnh vô song, da dày như sắt thép, răng nanh dài nhọn chuyên phá hoại đồng ruộng và thôn làng",
    "elementAbility": "Thổ – Kim / Xung kích phá hủy",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🐅",
    "drops": [
      {
        "name": "Nanh Ngà Phong Hi",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Da Giáp Huyền Thiết",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bạt Sơn Đảo Hải",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Man Hoang Xung Kích Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "SECRET_ART",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Nanh Ngà (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da Giáp (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phong Hi",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Phong Hi",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_145",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Khôi",
    "description": "Thú khổng lồ hình dáng giống trâu xanh không sừng, chỉ có một chân, ra vào nước là có mưa gió, phát sáng như nhật nguyệt",
    "elementAbility": "Lôi – Thủy / Tiếng rống như sấm rền",
    "locationLabel": "Đại Hoang Đông Kinh",
    "chapterNumber": 14,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Da Trâu Lôi Đình",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Xương Dùi Trống Khôi",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Chấn Thiên Lôi Âm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Lôi Cổ Chấn Hồn Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Da Trâu (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Xương Dùi (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Khôi",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Khôi",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_146",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Bạt (Hạn Bạt)",
    "description": "Nữ thần áo xanh đầu trọc, tỏa ra nhiệt lượng khủng khiếp hút cạn mọi hơi nước, đi tới đâu đại hạn tới đó",
    "elementAbility": "Hỏa / Hút cạn thủy mạch",
    "locationLabel": "Đại Hoang Bắc Kinh",
    "chapterNumber": 17,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Hạn Hồn Tinh Hạch",
        "kind": "CORE",
        "chance": 5
      },
      {
        "name": "Tàn Y Thanh Bạt",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Xích Địa Thiên Lý",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phần Thiên Hạn Địa Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Tinh Hạch (25%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Tàn Y (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạt (Hạn Bạt)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_147",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Tạc Xỉ (Vương)",
    "description": "Người khổng lồ hung dữ tay cầm khiên giáo, chiếc răng cửa dài như cái đục thép đâm xuyên mọi phòng ngự",
    "elementAbility": "Kim – Sát / Răng đục phá vạn pháp",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Thần Nha Tạc Xỉ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Mảnh Khiên Thép Cổ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phá Giáp Tuyệt Sát",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Xuyên Tâm Phá Giáp Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Thần Nha (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mảnh Khiên (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tạc Xỉ (Vương)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Tạc Xỉ (Vương)",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_148",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Vô Chi Kỳ",
    "description": "Vượn thần khổng lồ hình dáng như khỉ, đầu trắng thân xanh, mắt sáng như vàng, cổ vươn dài trăm thước, sức mạnh khuấy đảo sông Hoài",
    "elementAbility": "Thủy / Khống chế đại hà, sức mạnh vô biên",
    "locationLabel": "Sơn Hải Kinh (di văn)",
    "chapterNumber": 18,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Kim Nhãn Tinh Thạch",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Lông Xanh Thủy Viên",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trấn Hà Định Hải",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hoài Thủy Khuấy Đảo Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Tinh Thạch (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông Xanh (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Vô Chi Kỳ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Vô Chi Kỳ",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_149",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Hoành Công Ngư (Vương)",
    "description": "Cá thần màu đỏ rực dài tám thước sống ở đầm băng phương Bắc, đao thương bất nhập, ban đêm hóa hình người",
    "elementAbility": "Thủy – Hỏa / Đao thương bất nhập, hóa hình",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Xích Lân Bất Hoại",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Tinh Huyết Băng Hỏa",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Kim Cang Bất Diệt",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Hỏa Kim Thân Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Xích Lân (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (25%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Hoành Công Ngư (Vương)",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_150",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Thổ Lâu",
    "description": "Quái thú hình dáng giống dê núi nhưng có tới bốn chiếc sừng nhọn hoắt, tính tình cực kỳ hung bạo chuyên ăn thịt người",
    "elementAbility": "Thổ – Sát / Tứ giác xuyên thấu",
    "locationLabel": "Tây Sơn Kinh (Côn Lôn Khâu)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Tứ Giác Thổ Lâu",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Yêu Đan Sát Lục",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Tứ Giác Phá Thành",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Côn Lôn Sát Thú Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Tứ Giác (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Yêu Đan (25%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thổ Lâu",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_151",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Khâm Nguyên",
    "description": "Quái điểu hình dáng như con ong khổng lồ nhưng to bằng con uyên ương, nọc độc chích vào chim thú thì chết, chích vào cây thì héo",
    "elementAbility": "Độc – Phong / Kịch độc chí tử",
    "locationLabel": "Tây Sơn Kinh (Côn Lôn Khâu)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Độc Châm Khâm Nguyên",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Cánh Ong Tử Thần",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Vạn Độc Xuyên Tâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Côn Lôn Độc Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "SECRET_ART",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Độc Châm (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Cánh Ong (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Khâm Nguyên",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Khâm Nguyên",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_152",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Kê Mông",
    "description": "Yêu thần đầu rồng thân người, đi lại giữa tầng mây, mỗi lần xuất hiện đều kéo theo cuồng phong và mưa bão dữ dội",
    "elementAbility": "Thủy – Phong / Gọi bão tố sấm chớp",
    "locationLabel": "Trung Sơn Kinh (Quang Sơn)",
    "chapterNumber": 5,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Long Thủ Tinh Hạch",
        "kind": "CORE",
        "chance": 5
      },
      {
        "name": "Vảy Rồng Phong Vũ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bạo Vũ Cuồng Phong",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hành Vân Bố Vũ Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Tinh Hạch (25%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Vảy Rồng (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Kê Mông",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_153",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Phu Chư (Vương)",
    "description": "Thần lộc trắng muốt thanh tao có bốn chiếc sừng, nhưng mỗi lần hạ phàm là triệu hồi đại hồng thủy nhấn chìm cả vùng",
    "elementAbility": "Thủy / Triệu hồi đại hồng thủy",
    "locationLabel": "Trung Sơn Kinh (Ngao Sơn)",
    "chapterNumber": 5,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Tứ Giác Bạch Lộc",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Thủy Nguyên Châu",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Đại Hồng Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thao Thiên Cự Lãng Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Tứ Giác (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thủy Nguyên Châu (25%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phu Chư (Vương)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_154",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Trường Hữu (Vương)",
    "description": "Vượn yêu khổng lồ có bốn chiếc tai dài, tiếng rống vang vọng hàng trăm dặm gây ra lũ lụt kinh hoàng khắp quận huyện",
    "elementAbility": "Thủy – Âm / Sóng âm triệu thủy",
    "locationLabel": "Nam Sơn Kinh (Trường Hữu Sơn)",
    "chapterNumber": 1,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Tứ Nhĩ Yêu Cốt",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Thủy Âm Tinh Hạch",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Hồng Thủy Ngập Trời",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Sóng Âm Khống Thủy Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Yêu Cốt (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Hạch (25%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Trường Hữu (Vương)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_155",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Ba Xà (Xích Xà Vương)",
    "description": "Rắn khổng lồ thân màu xanh vàng đỏ đen xen kẽ, nuốt chửng voi lớn trong ba năm mới tiêu hóa hết xương",
    "elementAbility": "Mộc – Thổ / Nuốt chửng vạn vật",
    "locationLabel": "Hải Nội Nam Kinh",
    "chapterNumber": 10,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🐍",
    "drops": [
      {
        "name": "Ngũ Sắc Xà Lân",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Xà Cốt Trị Bách Bệnh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thôn Phệ Vạn Linh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ba Xà Luyện Cốt Phương",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Xà Lân (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Xà Cốt (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Ba Xà (Xích Xà Vương)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Ba Xà (Xích Xà Vương)",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_156",
    "rank": 6,
    "rankLabel": "06. Yêu Vương",
    "name": "Bào Hiêu (Thao Thiết Vương)",
    "description": "Quái thú thân dê mặt người, mắt mọc dưới nách, răng hổ móng người, tiếng kêu như trẻ sơ sinh, tham ăn vô độ",
    "elementAbility": "Thổ – Thôn Phệ / Hút cạn linh lực",
    "locationLabel": "Bắc Sơn Kinh (Câu Ngô Sơn)",
    "chapterNumber": 3,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Nanh Hổ Thôn Phệ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Mặt Quỷ Yêu Giáp",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phệ Linh Đoạt Khí",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thôn Phệ Ma Công Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "SECRET_ART",
        "grade": "EARTH",
        "subRank": "LOW"
      },
      {
        "name": "Nanh Hổ (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Yêu Giáp (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bào Hiêu (Thao Thiết Vương)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Bào Hiêu (Thao Thiết Vương)",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_157",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Phì Di (Rắn)",
    "description": "Rắn khổng lồ có sáu cái chân và bốn đôi cánh, mỗi lần xuất hiện là gây ra nạn đại hạn hán khắp thiên hạ",
    "elementAbility": "Hỏa / Gây đại hạn toàn cõi",
    "locationLabel": "Tây Sơn Kinh (Thái Hoa Sơn)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐍",
    "drops": [
      {
        "name": "Tứ Dực Xà Lân",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Hỏa Nguyên Tinh Hạch",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Xích Địa Vạn Lý",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phần Thiên Đại Hạn Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Xà Lân (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Hạch (25%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phì Di (Rắn)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_158",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Minh Xà",
    "description": "Rắn khổng lồ mọc bốn cánh trên lưng, tiếng kêu vang vọng như tiếng khánh đá, xuất hiện khiến vùng đất biến thành đầm lầy",
    "elementAbility": "Thủy / Biến đại địa thành đầm lầy",
    "locationLabel": "Trung Sơn Kinh (Tiên Sơn)",
    "chapterNumber": 5,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐍",
    "drops": [
      {
        "name": "Tứ Dực Minh Lân",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Thủy Trạch Tinh Châu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Đại Trạch Ngập Trời",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Trạch Đồ Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Minh Lân (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Châu (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Minh Xà",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Minh Xà",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_159",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Hóa Xà",
    "description": "Thân rắn khổng lồ nhưng mang khuôn mặt người, có cánh chim ưng và bước đi bằng chân sói, xuất hiện gây lũ lụt nhấn chìm thành trì",
    "elementAbility": "Thủy / Triệu hồi hồng thủy diệt thành",
    "locationLabel": "Trung Sơn Kinh (Dương Sơn)",
    "chapterNumber": 5,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐍",
    "drops": [
      {
        "name": "Nhân Diện Xà Cốt",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Cánh Ưng Thủy Linh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thao Thiên Đại Hồng Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hóa Long Hành Thủy Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Xà Cốt (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Cánh Ưng (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hóa Xà",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Hóa Xà",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_160",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Bạch Trạch",
    "description": "Thần thú thân sư tử tuyết trắng muốt, đầu có sừng dê ngọc, mặt giống người biết nói tiếng người, thông hiểu vạn vật quỷ thần",
    "elementAbility": "Quang – Trí tuệ / Thấu hiểu vạn yêu thiên hạ",
    "locationLabel": "Đông Vọng Sơn (Hải Nội Kinh)",
    "chapterNumber": 18,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Bạch Trạch Tinh Huyết",
        "kind": "MEAT",
        "chance": 5
      },
      {
        "name": "Sừng Ngọc Trí Tuệ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Vạn Yêu Thần Phục",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bạch Trạch Tinh Quái Đồ Toàn Tập",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Tinh Huyết (20%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Sừng Ngọc (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Bạch Trạch",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_161",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Cửu Phượng",
    "description": "Thần điểu khổng lồ có chín cái đầu đều mang khuôn mặt người, thân hình chim phượng hoàng rực lửa, cư ngụ ở vùng Bắc Cực",
    "elementAbility": "Phong – Hỏa / Lửa Niết Bàn cổ đại",
    "locationLabel": "Đại Hoang Bắc Kinh",
    "chapterNumber": 17,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Cửu Thủ Phượng Vũ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Hỏa Phượng Tinh Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Niết Bàn Trùng Sinh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cửu Phượng Phần Thiên Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Phượng Vũ (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (20%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Cửu Phượng",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_162",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Quỷ Xa (Cửu Đầu Điểu)",
    "description": "Quái điểu khổng lồ chín đầu chuyên hút hồn phách, ban ngày ẩn mình, ban đêm bay lượn phát ra tiếng kêu gieo rắc tai ương",
    "elementAbility": "Âm – Phong / Hút hồn phách, gieo tai ương",
    "locationLabel": "Đại Hoang Bắc Kinh",
    "chapterNumber": 17,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Hắc Vũ Quỷ Xa",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Hồn Phách Tinh Hạch",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Nhiếp Hồn Đoạt Phách",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cửu U Quỷ Điểu Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Hắc Vũ (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Hạch (25%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Quỷ Xa (Cửu Đầu Điểu)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_163",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Tất Phương (Hoàng)",
    "description": "Thần điểu một chân thân xanh đốm đỏ rực, mỏ trắng như ngọc, nơi nào hạ cánh nơi đó bùng phát thiên hỏa không thể dập tắt",
    "elementAbility": "Hỏa / Triệu hồi thiên hỏa",
    "locationLabel": "Tây Sơn Kinh (Chương Nga Sơn)",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Thiên Hỏa Điểu Vũ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Hỏa Linh Đan Hoàng Cấp",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thiên Hỏa Liêu Nguyên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tất Phương Ngự Hỏa Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Điểu Vũ (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hỏa Linh Đan (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tất Phương (Hoàng)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Tất Phương (Hoàng)",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_164",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Đằng Xà",
    "description": "Thần xà không chân nhưng có cánh mây, bay lượn tự do giữa tầng mây mù, hô phong hoán vũ điều khiển sấm chớp",
    "elementAbility": "Hỏa – Phong / Ngự mây bay lượn, hô phong",
    "locationLabel": "Trung Sơn Kinh (Sài Tang Sơn)",
    "chapterNumber": 5,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🐍",
    "drops": [
      {
        "name": "Đằng Xà Vân Lân",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Phong Hỏa Long Châu",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Đằng Vân Giá Vũ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Đằng Xà Thừa Vụ Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Vân Lân (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Long Châu (20%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đằng Xà",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_165",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Lục Ngô",
    "description": "Thần thú thân hổ khổng lồ có chín cái đuôi, mặt người oai nghiêm, móng vuốt sắc bén, thay Thiên Đế cai quản chín bộ phận trời ở Côn Lôn",
    "elementAbility": "Kim – Thổ / Chưởng quản thiên giới Côn Lôn",
    "locationLabel": "Tây Sơn Kinh (Côn Lôn Khâu)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Cửu Vĩ Thần Hổ Cốt",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Ấn Lệnh Thiên Giới",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Côn Lôn Trấn Áp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Côn Lôn Luyện Thể Bí Điển",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Hổ Cốt (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Ấn Lệnh (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Lục Ngô",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Lục Ngô",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_166",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Khai Minh Thú",
    "description": "Thần thú thân hổ to lớn như núi, mọc chín cái đầu người quay mặt về hướng Đông, ánh mắt nhìn thấu vạn vật canh giữ cổng Côn Lôn",
    "elementAbility": "Kim – Quang / Thiên nhãn nhìn thấu vạn pháp",
    "locationLabel": "Hải Nội Tây Kinh",
    "chapterNumber": 11,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Cửu Thủ Minh Nhãn Châu",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Kim Hổ Thần Trảo",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Khai Minh Phá Huyễn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cửu Thiên Thiên Nhãn Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Minh Nhãn Châu (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thần Trảo (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Khai Minh Thú",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Khai Minh Thú",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_167",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Anh Chiêu",
    "description": "Thần thú thân ngựa vằn hổ, khuôn mặt người uy nghi, lưng mọc đôi cánh lớn, tuần du bốn bể thay mặt Thiên Đế cai quản vườn treo",
    "elementAbility": "Phong / Tuần du tứ hải, ngự phong",
    "locationLabel": "Tây Sơn Kinh (Hòe Giang Sơn)",
    "chapterNumber": 2,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Thiên Dực Anh Chiêu",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Hổ Văn Thần Bì",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tứ Hải Tung Hoành",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thiên Giới Ngự Phong Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Thiên Dực (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hổ Văn Bì (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Anh Chiêu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Anh Chiêu",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_168",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Vũ Sư Thiếp",
    "description": "Yêu thần thân hình khổng lồ đen như mực, hai tay nắm chặt hai con rắn độc, trên đầu đội một con rắn lớn, điều khiển mưa gió toàn cõi",
    "elementAbility": "Thủy – Độc / Điều khiển mưa bão diện rộng",
    "locationLabel": "Hải Ngoại Đông Kinh",
    "chapterNumber": 9,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🐾",
    "drops": [
      {
        "name": "Hắc Thủy Xà Vương Nang",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Vũ Thần Tinh Châu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bạo Vũ Cuồng Phong",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Vũ Sư Hành Vũ Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Xà Vương Nang (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Châu (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Vũ Sư Thiếp",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Vũ Sư Thiếp",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_169",
    "rank": 7,
    "rankLabel": "07. Yêu Hoàng",
    "name": "Xi Vưu Kỳ",
    "description": "Dị thú hóa thân thành dải cờ lửa đỏ rực trên bầu trời như sao chổi, xuất hiện là báo hiệu chiến tranh đẫm máu khắp thiên hạ",
    "elementAbility": "Hỏa – Chiến ý / Dẫn phát chiến ý cuồng bạo",
    "locationLabel": "Đại Hoang Bắc Kinh",
    "chapterNumber": 17,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Chiến Hồn Tinh Hạch",
        "kind": "CORE",
        "chance": 5
      },
      {
        "name": "Xích Diễm Lưu Tinh Thạch",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Chiến Thần Cuồng Nộ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Binh Chủ Chiến Ý Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "EARTH",
        "subRank": "HIGH"
      },
      {
        "name": "Tinh Hạch (20%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Lưu Tinh Thạch (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Xi Vưu Kỳ",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_170",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Hình Thiên",
    "description": "Chiến thần khổng lồ không đầu, lấy hai bầu vú làm mắt, lấy rốn làm miệng, tay trái cầm khiên Can tay phải múa rìu Thích",
    "elementAbility": "Kim – Chiến ý / Bất tử chiến hồn, ý chí bất diệt",
    "locationLabel": "Hải Ngoại Tây Kinh (Thường Dương Sơn)",
    "chapterNumber": 7,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Rìu Thích Phá Thiên",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Khiên Can Bất Hoại",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bất Khuất Chiến Hồn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hình Thiên Vũ Phủ Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Rìu Thích (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Khiên Can (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hình Thiên",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Hình Thiên",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_171",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Xi Vưu",
    "description": "Binh chủ thượng cổ đầu đồng trán sắt, tám chân sáu tay, tai tóc cứng như kiếm kích, thống lĩnh tám mươi mốt anh em tạo mưa gió",
    "elementAbility": "Kim – Lôi / Khống chế ngũ binh, gọi sấm sét",
    "locationLabel": "Đại Hoang Bắc Kinh",
    "chapterNumber": 17,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Ma Binh Binh Chủ Ấn",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Đồng Đầu Thiết Ngạch Cốt",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Vạn Binh Triều Bái",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cửu Lê Ma Thần Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "INNER_ART",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Binh Chủ Ấn (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thiết Ngạch Cốt (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Xi Vưu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Xi Vưu",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_172",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Khoa Phụ",
    "description": "Người khổng lồ tai đeo hai con rắn vàng, tay cầm hai con rắn vàng, sức mạnh dời núi lấp sông, đuổi theo mặt trời tới tận Ngu Uyên",
    "elementAbility": "Mộc – Thổ / Thần lực dời núi, tốc độ truy nhật",
    "locationLabel": "Hải Ngoại Bắc Kinh (Thành Đô Tải Thiên Sơn)",
    "chapterNumber": 8,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Đào Lâm Thần Trượng",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Khoa Phụ Tinh Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Truy Nhật Thần Hành",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bạt Sơn Đảo Hải Lực",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Thần Trượng (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (20%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Khoa Phụ",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_173",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Thiên Ngô (Thủy Bá)",
    "description": "Thủy thần khổng lồ thân hổ có tám cái đầu mang khuôn mặt người, tám chân và tám cái đuôi xanh vàng, cai quản thủy mạch",
    "elementAbility": "Thủy / Khống chế thủy mạch đại dương",
    "locationLabel": "Hải Ngoại Đông Kinh (Triều Dương Cốc)",
    "chapterNumber": 9,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🦌",
    "drops": [
      {
        "name": "Bát Thủ Thủy Thần Ấn",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Thần Hổ Thủy Lân",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tứ Hải Thủy Triều",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Bá Khống Hải Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Thủy Thần Ấn (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thủy Lân (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thiên Ngô (Thủy Bá)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Thiên Ngô (Thủy Bá)",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_174",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Cường Lương",
    "description": "Cổ thần thân hổ khổng lồ mang khuôn mặt người, bốn móng vuốt sắc bén, miệng ngậm con rắn lớn, điều khiển sấm sét và bão tố",
    "elementAbility": "Lôi – Kim / Ngậm rắn điều khiển thiên lôi",
    "locationLabel": "Đại Hoang Bắc Kinh",
    "chapterNumber": 17,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐍",
    "drops": [
      {
        "name": "Lôi Hổ Thần Trảo",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Cửu Tiêu Lôi Châu",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Cửu Thiên Thần Lôi",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cường Lương Lôi Đình Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Thần Trảo (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lôi Châu (20%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cường Lương",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_175",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Xa Tỷ Thi",
    "description": "Cổ thần thân thú khổng lồ nhưng mang khuôn mặt người, đôi tai to lớn xỏ hai con rắn xanh, điều khiển âm khí và sinh tử",
    "elementAbility": "Âm – Lôi / Khống chế âm khí, tử vong",
    "locationLabel": "Hải Ngoại Đông Kinh",
    "chapterNumber": 9,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Thanh Xà Nhĩ Hoàn",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Âm Lôi Tinh Hạch",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa U Minh Chấn Nhiếp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cửu U Âm Thần Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "INNER_ART",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Nhĩ Hoàn (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Hạch (20%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Xa Tỷ Thi",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_176",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Nhị Phụ",
    "description": "Cổ thần đầu người thân rắn khổng lồ, từng cùng thuộc hạ giết chết thần Dụ Du nên bị Thiên Đế xiềng xích tại núi Sơ Chúc",
    "elementAbility": "Âm – Độc / Độc tố thượng cổ, sát phạt",
    "locationLabel": "Hải Nội Tây Kinh (Sơ Chúc Sơn)",
    "chapterNumber": 11,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🐾",
    "drops": [
      {
        "name": "Xiềng Xích Thượng Cổ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Nhị Phụ Độc Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Phệ Thần Độc Chú",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thái Cổ Độc Thần Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Xiềng Xích (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Độc Huyết (20%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Nhị Phụ",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_177",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Nguy",
    "description": "Mãnh tướng thân hình quái dị mang sát khí ngập trời, đồng mưu với Nhị Phụ sát hại thần linh, bị giam cầm tại vùng cực Bắc",
    "elementAbility": "Âm – Sát / Sát khí đoạt mệnh, gieo tai họa",
    "locationLabel": "Hải Nội Tây Kinh",
    "chapterNumber": 11,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Sát Thần Tinh Hạch",
        "kind": "CORE",
        "chance": 5
      },
      {
        "name": "Tàn Giáp Cổ Tướng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tuyệt Sát Hung Tinh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Sát Phạt Thiên Địa Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Tinh Hạch (20%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Tàn Giáp (25%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Nguy",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_178",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Thuật Lý",
    "description": "Cổ thần hình dáng khổng lồ tay phải chỉ trời tay trái chỉ đất, vâng lệnh Đại Vũ bước đi đo đạc từ cực Đông sang cực Tây",
    "elementAbility": "Thổ – Không Gian / Súc địa thành thốn",
    "locationLabel": "Hải Ngoại Đông Kinh",
    "chapterNumber": 9,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Thần Hành Trường Ngoa",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Địa Mạch La Bàn",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Súc Địa Thành Thốn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thiên Lý Chỉ Xích Bộ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Trường Ngoa (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "La Bàn (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thuật Lý",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Thuật Lý",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_179",
    "rank": 8,
    "rankLabel": "08. Yêu Đế",
    "name": "Đại Chương",
    "description": "Thần nhân thượng cổ mang huyết mạch đại địa, bước chân vang vọng sơn hà, chuyên đo đạc ranh giới không gian Đông Tây",
    "elementAbility": "Thổ – Không Gian / Định vị thiên địa, không gian",
    "locationLabel": "Hải Ngoại Đông Kinh",
    "chapterNumber": 9,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Không Gian Định Giới Thạch",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Đại Địa Tinh Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Định Vị Càn Khôn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Sơn Hải Trắc Lượng Đồ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "HEAVEN",
        "subRank": "MID"
      },
      {
        "name": "Định Giới Thạch (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (20%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Đại Chương",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_180",
    "rank": 9,
    "rankLabel": "09. Yêu Thánh",
    "name": "Cộng Công",
    "description": "Thủy thần khổng lồ đầu người thân rắn tóc đỏ rực, nổi giận húc gãy núi Bất Chu làm nghiêng trời lệch đất, gây đại hồng thủy",
    "elementAbility": "Thủy / Lật nghiêng trời đất, tạo đại hồng thủy",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Cộng Công Thủy Thần Ấn",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Mảnh Vỡ Núi Bất Chu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Nộ Hải Khuynh Thiên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cộng Công Khống Thủy Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "KING_EMPEROR",
        "subRank": "MID"
      },
      {
        "name": "Thủy Thần Ấn (18%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mảnh Vỡ (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cộng Công",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Cộng Công",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_181",
    "rank": 9,
    "rankLabel": "09. Yêu Thánh",
    "name": "Tướng Liễu",
    "description": "Đại xà khổng lồ có chín cái đầu đều mang khuôn mặt người, thân xanh biếc, ăn chín ngọn núi cùng lúc, máu phun ra làm đất đai thối rữa vạn năm",
    "elementAbility": "Thủy – Độc / Kịch độc hủy diệt địa mạch",
    "locationLabel": "Hải Ngoại Bắc Kinh",
    "chapterNumber": 8,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🐾",
    "drops": [
      {
        "name": "Cửu Thủ Độc Xà Đan",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Tướng Liễu Độc Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Vạn Độc Phệ Thiên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cửu U Độc Thần Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "KING_EMPEROR",
        "subRank": "MID"
      },
      {
        "name": "Độc Xà Đan (18%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Độc Huyết (20%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Tướng Liễu",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_182",
    "rank": 9,
    "rankLabel": "09. Yêu Thánh",
    "name": "Đế Tuấn",
    "description": "Cổ đế thượng cổ mang hình dáng chim thần rực rỡ ánh sáng, sinh ra mười mặt trời và mười hai mặt trăng, tổ tiên của loài chim muông",
    "elementAbility": "Quang – Hỏa / Sáng tạo nhật nguyệt, vạn điểu chi tổ",
    "locationLabel": "Đại Hoang Đông Kinh",
    "chapterNumber": 14,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Nhật Nguyệt Thần Vũ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Đế Tuấn Tinh Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Thái Dương Chân Quang",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Đế Tuấn Tạo Hóa Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "KING_EMPEROR",
        "subRank": "MID"
      },
      {
        "name": "Thần Vũ (18%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (18%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Đế Tuấn",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_183",
    "rank": 9,
    "rankLabel": "09. Yêu Thánh",
    "name": "Chuyên Húc",
    "description": "Thủy đế thượng cổ cai quản phương Bắc, từng ra lệnh cắt đứt đường thông giữa trời và đất, mang huyết mạch rồng thần và thủy tộc",
    "elementAbility": "Thủy – Âm / Tuyệt địa thiên thông, trấn áp phương Bắc",
    "locationLabel": "Đại Hoang Bắc Kinh",
    "chapterNumber": 17,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Huyền Minh Đế Ấn",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Bắc Cực Trọng Thủy Châu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tuyệt Địa Thiên Thông",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Chuyên Húc Trấn Hải Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "KING_EMPEROR",
        "subRank": "MID"
      },
      {
        "name": "Đế Ấn (18%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Trọng Thủy Châu (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Chuyên Húc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Chuyên Húc",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_184",
    "rank": 9,
    "rankLabel": "09. Yêu Thánh",
    "name": "Câu Mang",
    "description": "Thần mùa xuân thân chim mặt người vuông vức, mặc áo trắng cưỡi hai con rồng xanh, nắm giữ quyền năng sinh trưởng của vạn vật",
    "elementAbility": "Mộc / Ban phát sinh mệnh, kéo dài tuổi thọ",
    "locationLabel": "Hải Ngoại Đông Kinh",
    "chapterNumber": 9,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Thanh Long Song Giác",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Mộc Thần Sinh Mệnh Châu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Vạn Mộc Hồi Xuân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Câu Mang Trường Sinh Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "KING_EMPEROR",
        "subRank": "MID"
      },
      {
        "name": "Song Giác (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Sinh Mệnh Châu (18%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Câu Mang",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Câu Mang",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_185",
    "rank": 9,
    "rankLabel": "09. Yêu Thánh",
    "name": "Chúc Dung",
    "description": "Hỏa thần phương Nam thân thú mặt người, cưỡi hai con rồng lửa, điều khiển vạn hỏa thiên hạ và từng đánh bại Cộng Công",
    "elementAbility": "Hỏa / Chưởng quản thiên địa vạn hỏa",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Hỏa Long Thần Lân",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Chúc Dung Thiên Hỏa Chủng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phần Thiên Chử Hải",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Chúc Dung Luyện Hỏa Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "KING_EMPEROR",
        "subRank": "MID"
      },
      {
        "name": "Thần Lân (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thiên Hỏa Chủng (18%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Chúc Dung",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Chúc Dung",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_186",
    "rank": 9,
    "rankLabel": "09. Yêu Thánh",
    "name": "Nhục Thu",
    "description": "Thần mùa thu thân người mặt trắng có lông trắng, tai trái đeo con rắn xanh, cưỡi hai con rồng, cai quản hình phạt và sát khí mùa thu",
    "elementAbility": "Kim / Chưởng quản sát phạt và hình phạt trời đất",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Bạch Kim Hình Phạt Phủ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Thanh Xà Nhĩ Hoàn",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thu Sát Vạn Vật",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Nhục Thu Kim Sát Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "KING_EMPEROR",
        "subRank": "MID"
      },
      {
        "name": "Hình Phạt Phủ (18%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nhĩ Hoàn (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Nhục Thu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Nhục Thu",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_187",
    "rank": 9,
    "rankLabel": "09. Yêu Thánh",
    "name": "Huyền Minh (Ngu Cường)",
    "description": "Thần biển phương Bắc và thần gió, thân chim mặt người, tai đeo hai con rắn xanh, chân đạp hai con rắn xanh, khuấy đảo đại dương",
    "elementAbility": "Thủy – Phong / Chưởng quản Bắc Hải và cuồng phong",
    "locationLabel": "Đại Hoang Đông Kinh",
    "chapterNumber": 14,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🦂",
    "drops": [
      {
        "name": "Bắc Hải Huyền Băng Châu",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Phong Thần Thần Vũ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Băng Phong Hải Khiếu",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngu Cường Ngự Hải Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "KING_EMPEROR",
        "subRank": "MID"
      },
      {
        "name": "Huyền Băng Châu (18%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thần Vũ (20%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Huyền Minh (Ngu Cường)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Huyền Minh (Ngu Cường)",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_188",
    "rank": 9,
    "rankLabel": "09. Yêu Thánh",
    "name": "Hậu Thổ",
    "description": "Đại địa chi thần cai quản u minh và thổ địa, sinh ra Duyên Long và Cộng Công, nắm giữ quyền năng trấn áp địa mạch toàn cõi",
    "elementAbility": "Thổ / Khống chế đại địa, u minh chi chủ",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🐅",
    "drops": [
      {
        "name": "Hậu Thổ Hoàng Thiên Ấn",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Đại Địa Bản Nguyên Thạch",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Hậu Thổ Tải Vật",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hậu Thổ Trấn Địa Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "KING_EMPEROR",
        "subRank": "MID"
      },
      {
        "name": "Hoàng Thiên Ấn (18%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bản Nguyên Thạch (18%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hậu Thổ",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_189",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Thanh Long",
    "description": "Rồng thần khổng lồ màu xanh lục ánh ngọc, thân dài uốn lượn trong mây, trấn giữ phương Đông và mùa xuân, điều khiển sấm sét và sinh cơ",
    "elementAbility": "Mộc – Lôi / Trấn thủ Đông Phương, vạn vật sinh sôi",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🐉",
    "drops": [
      {
        "name": "Thanh Long Nghịch Lân",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Đông Hải Long Châu",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Long Sinh Cơ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thương Long Cửu Biến Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Nghịch Lân (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Long Châu (15%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thanh Long",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_190",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Bạch Hổ",
    "description": "Mãnh hổ khổng lồ bộ lông trắng muốt như tuyết, vằn đen uy nghiêm, trấn giữ phương Tây và mùa thu, nắm giữ quyền năng sát phạt và binh đao",
    "elementAbility": "Kim – Sát phạt / Trấn thủ Tây Phương, phá diệt vạn pháp",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Bạch Hổ Sát Phạt Nha",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Tây Phương Canh Kim Tinh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bạch Hổ Tru Tà",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bạch Hổ Sát Thần Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Sát Phạt Nha (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Canh Kim Tinh (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạch Hổ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Bạch Hổ",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_191",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Chu Tước",
    "description": "Thần điểu khổng lồ toàn thân rực cháy ngọn lửa đỏ thẫm, đuôi dài lộng lẫy, trấn giữ phương Nam và mùa hè, điều khiển chân hỏa thanh tẩy",
    "elementAbility": "Hỏa / Trấn thủ Nam Phương, Nam Minh Ly Hỏa",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Chu Tước Thần Vũ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Nam Minh Ly Hỏa Châu",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Chu Tước Phần Thiên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ly Hỏa Niết Bàn Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Thần Vũ (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Ly Hỏa Châu (15%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Chu Tước",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_192",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Huyền Vũ",
    "description": "Thần thú mang hình hài sự kết hợp giữa rùa đen khổng lồ và rắn thần quấn quanh, trấn giữ phương Bắc và mùa đông, phòng ngự tuyệt đối",
    "elementAbility": "Thủy – Thổ / Trấn thủ Bắc Phương, phòng ngự bất hoại",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐢",
    "drops": [
      {
        "name": "Huyền Vũ Thần Giáp",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Bắc Minh Nhâm Thủy Tinh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Huyền Vũ Tuyệt Đối Phòng Ngự",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Huyền Vũ Trấn Hải Công",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Thần Giáp (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nhâm Thủy Tinh (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Huyền Vũ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Huyền Vũ",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_193",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Ứng Long",
    "description": "Cự long thượng cổ có đôi cánh rộng lớn, từng giúp Hoàng Đế chém giết Xi Vưu và Khoa Phụ, sau dùng đuôi vẽ đất dẫn nước giúp Đại Vũ trị thủy",
    "elementAbility": "Thủy – Lôi / Rồng có cánh khống chế lôi thủy",
    "locationLabel": "Đại Hoang Đông Kinh",
    "chapterNumber": 14,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🐟",
    "drops": [
      {
        "name": "Ứng Long Thần Dực",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Thái Cổ Long Cốt",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ứng Long Hoán Vũ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ứng Long Ngự Thủy Lôi Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Thần Dực (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Long Cốt (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Ứng Long",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Ứng Long",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_194",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Kỳ Lân",
    "description": "Thụy thú đầu rồng có sừng bọc thịt, thân hươu, đuôi trâu, vảy cá chép, bước đi không giẫm lên cỏ non, biểu tượng của nhân từ và điềm lành",
    "elementAbility": "Thổ – Thụy khí / Nhân thú thanh tẩy tà ma, ban phúc",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Kỳ Lân Thụy Giác",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Ngũ Sắc Lân Phiến",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Kỳ Lân Tường Thụy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Kỳ Lân Đạp Vân Bộ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Thụy Giác (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lân Phiến (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Kỳ Lân",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Kỳ Lân",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_195",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Tây Vương Mẫu",
    "description": "Nữ thần hình người có đuôi báo, răng hổ, tóc xõa cài trâm ngọc, giỏi gầm vang, cai quản bệnh dịch, hình phạt và thuốc trường sinh bất lão",
    "elementAbility": "Kim – Bất Tử / Chưởng quản bất tử dược và hình phạt",
    "locationLabel": "Tây Sơn Kinh (Ngọc Sơn)",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Bất Tử Tiên Đan",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Ngọc Trâm Tây Vương Mẫu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trường Sinh Bất Lão",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dao Trì Trường Sinh Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Tiên Đan (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Ngọc Trâm (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tây Vương Mẫu",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Tây Vương Mẫu",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_196",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Thần Nông",
    "description": "Thần nhân đầu trâu thân người trong suốt thấy rõ lục phủ ngũ tạng, nếm thử trăm loài thảo mộc, khai sáng y dược và nông nghiệp",
    "elementAbility": "Mộc / Thấu hiểu vạn thảo, cải tử hoàn sinh",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🌿",
    "drops": [
      {
        "name": "Thần Nông Dược Đỉnh",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Bách Thảo Tinh Hoa",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Vạn Thảo Hồi Sinh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thần Nông Bản Thảo Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Dược Đỉnh (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Hoa (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thần Nông",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Thần Nông",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_197",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Phục Hy",
    "description": "Thủy tổ nhân loại đầu người thân rắn khổng lồ, quan sát thiên văn địa lý vạch ra Tiên Thiên Bát Quái, diễn dịch quy luật âm dương",
    "elementAbility": "Mộc – Lôi / Khai sáng Bát Quái, thấu hiểu thiên cơ",
    "locationLabel": "Hải Nội Đông Kinh",
    "chapterNumber": 13,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Tiên Thiên Bát Quái Bàn",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Phục Hy Long Lân",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Âm Dương Diễn Thiên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tiên Thiên Bát Quái Đồ Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Bát Quái Bàn (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Long Lân (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phục Hy",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Phục Hy",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_198",
    "rank": 10,
    "rankLabel": "10. Thần Thú",
    "name": "Nữ Oa",
    "description": "Đại thần đầu người thân rắn khổng lồ, dùng đất vàng nặn ra con người và luyện đá ngũ sắc vá bầu trời sụp đổ, cứu vớt vạn linh",
    "elementAbility": "Thổ – Tạo Hóa / Luyện thạch bổ thiên, tạo hóa sinh linh",
    "locationLabel": "Đại Hoang Tây Kinh",
    "chapterNumber": 16,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Ngũ Sắc Bổ Thiên Thạch",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Nữ Oa Tạo Hóa Châu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ngũ Sắc Bổ Thiên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Nữ Oa Tạo Hóa Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "SAINT_GOD",
        "subRank": "LOW"
      },
      {
        "name": "Bổ Thiên Thạch (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tạo Hóa Châu (15%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Nữ Oa",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Nữ Oa",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_199",
    "rank": 11,
    "rankLabel": "11. Thượng Cổ Thần Thú",
    "name": "Chúc Âm (Chúc Long)",
    "description": "Rồng thần khổng lồ màu đỏ rực mặt người, thân dài ngàn dặm, mở mắt là ban ngày, nhắm mắt là ban đêm, thổi ra là mùa đông, hít vào là mùa hè",
    "elementAbility": "Thời Gian – Quang / Khống chế nhật nguyệt, thời gian và bốn mùa",
    "locationLabel": "Hải Ngoại Bắc Kinh (Chung Sơn)",
    "chapterNumber": 8,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐉",
    "drops": [
      {
        "name": "Chúc Long Nghịch Lân",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Thời Gian Tinh Hạch",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Nhật Nguyệt Luân Chuyển",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Chúc Âm Tuế Nguyệt Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "SAINT_GOD",
        "subRank": "PEAK"
      },
      {
        "name": "Nghịch Lân (12%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Hạch (12%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Chúc Âm (Chúc Long)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_200",
    "rank": 11,
    "rankLabel": "11. Thượng Cổ Thần Thú",
    "name": "Đế Giang",
    "description": "Thần điểu khổng lồ hình dáng như cái túi màu vàng đỏ rực rỡ như lửa, sáu chân bốn cánh, không có mặt mũi tai mắt nhưng thông hiểu ca múa",
    "elementAbility": "Không Gian – Hỗn Độn / Thao túng không gian và bản nguyên hỗn độn",
    "locationLabel": "Tây Sơn Kinh (Thiên Sơn)",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Hỗn Độn Đế Giang Vũ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Không Gian Bản Nguyên Châu",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Hư Không Xuyên Toa",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Đế Giang Hỗn Độn Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SAINT_GOD",
        "subRank": "PEAK"
      },
      {
        "name": "Đế Giang Vũ (12%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bản Nguyên Châu (12%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đế Giang",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_201",
    "rank": 11,
    "rankLabel": "11. Thượng Cổ Thần Thú",
    "name": "Côn Bằng",
    "description": "Cá Côn khổng lồ ở biển Bắc dài không biết mấy ngàn dặm, hóa thành chim Bằng lưng rộng như núi Thái Sơn, vỗ cánh bay cao chín vạn dặm",
    "elementAbility": "Thủy – Phong / Cực đại hóa thân, tốc độ xuyên qua cửu thiên",
    "locationLabel": "Bắc Minh (Bắc Sơn Kinh / Nam Hoa Kinh)",
    "chapterNumber": 3,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🐒",
    "drops": [
      {
        "name": "Côn Bằng Thần Dực",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Bắc Minh Huyền Thủy Tinh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phù Dao Cửu Vạn Lý",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tiêu Dao Côn Bằng Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SAINT_GOD",
        "subRank": "PEAK"
      },
      {
        "name": "Thần Dực (12%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Huyền Thủy Tinh (12%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Côn Bằng",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Côn Bằng",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_202",
    "rank": 11,
    "rankLabel": "11. Thượng Cổ Thần Thú",
    "name": "Phượng Hoàng (Thủy Tổ)",
    "description": "Vua của các loài chim từ đan huyệt, thân mang hoa văn ngũ sắc tượng trưng cho ngũ đức, tắm trong lửa niết bàn trùng sinh bất tử",
    "elementAbility": "Hỏa – Thụy khí / Vạn điểu chi hoàng, niết bàn bất tử",
    "locationLabel": "Nam Sơn Kinh (Đan Huyệt Sơn)",
    "chapterNumber": 1,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Phượng Hoàng Niết Bàn Vũ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Ngũ Đức Chân Hỏa Châu",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa Phượng Hoàng Niết Bàn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phượng Hoàng Niết Bàn Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "INNER_ART",
        "grade": "SAINT_GOD",
        "subRank": "PEAK"
      },
      {
        "name": "Niết Bàn Vũ (12%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Chân Hỏa Châu (12%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Phượng Hoàng (Thủy Tổ)",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_203",
    "rank": 11,
    "rankLabel": "11. Thượng Cổ Thần Thú",
    "name": "Bàn Cổ",
    "description": "Cổ thần khai thiên lập địa sinh ra từ quả trứng hỗn độn, dùng rìu chém tan thanh trọc, chống trời đạp đất hàng vạn năm rồi hóa thành vạn vật",
    "elementAbility": "Khai Thiên – Tạo Hóa / Khai thiên tích địa, diễn hóa thế giới",
    "locationLabel": "Đại Hoang Kinh (Thần thoại mở rộng)",
    "chapterNumber": 14,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Khai Thiên Thần Phủ Mảnh",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Bàn Cổ Tinh Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Khai Thiên Tích Địa",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bàn Cổ Khai Thiên Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "SAINT_GOD",
        "subRank": "PEAK"
      },
      {
        "name": "Thần Phủ Mảnh (10%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (10%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Bàn Cổ",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_204",
    "rank": 12,
    "rankLabel": "12. Thái Cổ Hung Thú",
    "name": "Hỗn Độn",
    "description": "Quái thú khổng lồ hình dáng như con chó lông dài không có vuốt, có mắt nhưng không nhìn thấy, có tai không nghe thấy, bụng không có ngũ tạng",
    "elementAbility": "Hỗn Độn / Bản nguyên hỗn độn, đồng hóa mọi pháp tắc",
    "locationLabel": "Tây Sơn Kinh (Côn Lôn Khâu)",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "💎",
    "drops": [
      {
        "name": "Hỗn Độn Bản Nguyên Hạch",
        "kind": "CORE",
        "chance": 5
      },
      {
        "name": "Vô Tướng Thần Bì",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hỗn Độn Quy Nguyên",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thái Cổ Hỗn Độn Chân Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "IMMORTAL_CHAOS",
        "subRank": "HIGH"
      },
      {
        "name": "Bản Nguyên Hạch (10%)",
        "kind": "CORE",
        "chance": 35
      },
      {
        "name": "Vô Tướng Thần Bì (12%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hỗn Độn",
        "kind": "MEAT",
        "chance": 35
      }
    ]
  },
  {
    "id": "cat_205",
    "rank": 12,
    "rankLabel": "12. Thái Cổ Hung Thú",
    "name": "Cùng Kỳ",
    "description": "Mãnh thú khổng lồ hình dáng như con hổ lông nhím nhưng mọc đôi cánh lớn, chuyên ăn thịt người từ đầu xuống, cắn kẻ trung lương và thưởng cho kẻ gian ác",
    "elementAbility": "Phong – Tà Ác / Sát khí cổ đại, đảo lộn thiện ác",
    "locationLabel": "Hải Nội Bắc Kinh (Khuê Sơn)",
    "chapterNumber": 12,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Cùng Kỳ Hắc Dực",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Thái Cổ Sát Lục Nha",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Cùng Kỳ Đoạt Mệnh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cùng Kỳ Sát Thần Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "IMMORTAL_CHAOS",
        "subRank": "HIGH"
      },
      {
        "name": "Hắc Dực (12%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Sát Lục Nha (10%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cùng Kỳ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Cùng Kỳ",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_206",
    "rank": 12,
    "rankLabel": "12. Thái Cổ Hung Thú",
    "name": "Đào Ngột",
    "description": "Quái thú hình dáng như hổ lớn lông dài hai thước, mặt người chân hổ răng lợn, đuôi dài tới một trượng tám thước, tính tình ngang bướng không chịu khuất phục",
    "elementAbility": "Thổ – Bất Khuất / Thân thể bất hoại, ý chí phá hủy",
    "locationLabel": "Thần Dị Kinh / Sơn Hải Kinh",
    "chapterNumber": 18,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Đào Ngột Bất Hoại Cốt",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Thái Cổ Hoang Man Huyết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Bất Diệt Cuồng Thể",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Đào Ngột Luyện Thể Bí Điển",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "IMMORTAL_CHAOS",
        "subRank": "HIGH"
      },
      {
        "name": "Bất Hoại Cốt (10%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hoang Man Huyết (12%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Đào Ngột",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_207",
    "rank": 12,
    "rankLabel": "12. Thái Cổ Hung Thú",
    "name": "Thao Thiết",
    "description": "Hung thú thân dê mặt người, đôi mắt mọc ở dưới nách, răng hổ móng người, tiếng kêu như trẻ sơ sinh, tham ăn vô độ đến mức tự ăn cả thân mình",
    "elementAbility": "Thôn Phệ / Thôn phệ vạn vật chuyển hóa thành bản nguyên",
    "locationLabel": "Bắc Sơn Kinh (Câu Ngô Sơn)",
    "chapterNumber": 3,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Thao Thiết Thôn Thiên Đỉnh",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Phệ Linh Ma Nha",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thao Thiết Thôn Phệ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thái Cổ Thôn Phệ Ma Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "SECRET_ART",
        "grade": "IMMORTAL_CHAOS",
        "subRank": "HIGH"
      },
      {
        "name": "Thôn Thiên Đỉnh (10%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Phệ Linh Ma Nha (12%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thao Thiết",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Thao Thiết",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_208",
    "rank": 12,
    "rankLabel": "12. Thái Cổ Hung Thú",
    "name": "Cổ (Thần núi Chung Sơn)",
    "description": "Cổ thần mặt người thân rồng giết hại thần Bảo Giang nên bị Thiên Đế hành quyết, hồn phách hóa thành chim điêu lớn chân đỏ mỏ thẳng vằn trắng",
    "elementAbility": "Lôi – Tàn Sát / Sát khí thần linh đọa lạc gây đại hạn",
    "locationLabel": "Tây Sơn Kinh (Chung Sơn)",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Thần Điêu Đọa Lạc Vũ",
        "kind": "EQUIPMENT",
        "chance": 5
      },
      {
        "name": "Chung Sơn Sát Thần Tinh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thần Phạt Đại Hạn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cổ Thần Đoạt Mệnh Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "SECRET_ART",
        "grade": "IMMORTAL_CHAOS",
        "subRank": "HIGH"
      },
      {
        "name": "Đọa Lạc Vũ (12%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Sát Thần Tinh (10%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cổ (Thần núi Chung Sơn)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Yêu Đan Cổ (Thần núi Chung Sơn)",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_209",
    "rank": 12,
    "rankLabel": "12. Thái Cổ Hung Thú",
    "name": "Khâm Phi",
    "description": "Đại điêu hung ác hóa thân từ thần Bảo Giang sau khi bị Cổ sát hại, hình dáng như chim điêu lớn vằn đen đầu trắng mỏ đỏ móng hổ, tiếng kêu như chim thần cổ",
    "elementAbility": "Lôi – Hung Ác / Oán niệm thái cổ, tốc độ xé rách không gian",
    "locationLabel": "Tây Sơn Kinh (Côn Lôn Khâu)",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐾",
    "drops": [
      {
        "name": "Khâm Phi Huyết Trảo",
        "kind": "MEAT",
        "chance": 5
      },
      {
        "name": "Thái Cổ Oán Niệm Châu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Oán Linh Sát Trận",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Khâm Phi Phá Không Trảo",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "IMMORTAL_CHAOS",
        "subRank": "HIGH"
      },
      {
        "name": "Huyết Trảo (12%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Oán Niệm Châu (10%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yêu Đan Khâm Phi",
        "kind": "CORE",
        "chance": 22
      }
    ]
  },
  {
    "id": "cat_210",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Tiểu Nhân Quốc (Tĩnh Nhân)",
    "description": "Người tí hon cao chỉ chừng chín tấc, dáng vẻ thanh tú, hành động nhanh nhẹn nhưng thể lực yếu ớt",
    "elementAbility": "Mộc / Nhanh nhẹn, ẩn nấp",
    "locationLabel": "Đại Hoang Đông Kinh",
    "chapterNumber": 14,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Y Phục Tí Hon",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Hạt Giống Linh Thảo",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thu Nhỏ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tí Hon Dưỡng Sinh Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Y Phục (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hạt Giống (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tiểu Nhân Quốc (Tĩnh Nhân)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tiểu Nhân Quốc (Tĩnh Nhân)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_211",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Trường Cố Quốc",
    "description": "Người có đôi chân dài ngoằng như sào, chuyên cõng người bộ tộc Trường Tí lội xuống biển bắt cá",
    "elementAbility": "Thủy / Lội nước sâu, di chuyển nhanh",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Cốt Chân Dài",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Lưới Đánh Cá Biển Sâu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Đạp Thủy",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Trường Cố Thiệp Thủy Bộ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Cốt Chân (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lưới Cá (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Trường Cố Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Trường Cố Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_212",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Trường Tí Quốc",
    "description": "Người có đôi cánh tay dài thòng xuống chạm đất, thường cưỡi trên vai người Trường Cố để bắt cá dưới biển",
    "elementAbility": "Thủy / Tay dài linh hoạt, bắt thủy tộc",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Cốt Tay Dài",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Móc Câu Xương Cá",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Khống Thủ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Trường Tí Cầm Nã Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Cốt Tay (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Móc Câu (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Trường Tí Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Trường Tí Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_213",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Nhiếp Nhĩ Quốc",
    "description": "Người có đôi tai to và dài rủ xuống tận thắt lưng, khi đi phải dùng hai tay nâng tai lên, nuôi hổ báo làm thú cưng",
    "elementAbility": "Thổ / Thính giác siêu phàm",
    "locationLabel": "Hải Ngoại Bắc Kinh",
    "chapterNumber": 8,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Nhĩ Hoàn Xương Thú",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Da Hổ Thuần Hóa",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thuận Phong Nhĩ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thính Phong Biện Vị Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Nhĩ Hoàn (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Da Hổ (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Nhiếp Nhĩ Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Nhiếp Nhĩ Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_214",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Vô Tràng Quốc",
    "description": "Người cao lớn nhưng bên trong bụng rỗng tuếch không có ruột, ăn vào bao nhiêu liền đi thẳng ra bấy nhiêu",
    "elementAbility": "Thổ / Miễn nhiễm độc đường ruột",
    "locationLabel": "Hải Ngoại Bắc Kinh",
    "chapterNumber": 8,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐅",
    "drops": [
      {
        "name": "Tinh Huyết Vô Tràng",
        "kind": "MEAT",
        "chance": 2
      },
      {
        "name": "Đai Lưng Thổ Linh",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tích Cốc Sơ Cấp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thanh Tràng Dưỡng Khí Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Tinh Huyết (45%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Đai Lưng (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Vô Tràng Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_215",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Quân Tử Quốc",
    "description": "Người ăn mặc chỉnh tề, đội mũ đeo kiếm, tính tình nhã nhặn khiêm nhường, nuôi hai con hổ văn vện hiền lành bên cạnh",
    "elementAbility": "Quang – Mộc / Hào khí quân tử, thuần hóa mãnh thú",
    "locationLabel": "Hải Ngoại Đông Kinh",
    "chapterNumber": 9,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦌",
    "drops": [
      {
        "name": "Kiếm Bội Quân Tử",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông Hổ Thuần Lương",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Chính Khí Hộ Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Quân Tử Ngự Thú Luận",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Kiếm Bội (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông Hổ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Quân Tử Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Quân Tử Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_216",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Bạch Dân Quốc",
    "description": "Người toàn thân trắng muốt từ da thịt đến tóc tai, tuổi thọ rất cao, thường cưỡi thần thú Thừa Hoàng sống hai ngàn năm",
    "elementAbility": "Quang – Phong / Trường thọ, khí chất thanh cao",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "👑",
    "drops": [
      {
        "name": "Lụa Trắng Bạch Dân",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông Thừa Hoàng Nhỏ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Diên Niên Ích Thọ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bạch Dân Trường Sinh Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lụa Trắng (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông Thừa Hoàng (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạch Dân Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bạch Dân Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_217",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Bất Tử Dân",
    "description": "Người da đen tuyền trường sinh bất lão, sinh sống quanh cây bất tử và uống nước suối trường sinh ở núi Viên Khâu",
    "elementAbility": "Mộc – Thủy / Bất tử bất diệt, tuổi thọ vô tận",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lá Cây Bất Tử",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Nước Suối Viên Khâu",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trường Sinh Bất Lão",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Viên Khâu Trường Sinh Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Lá Cây (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Nước Suối (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bất Tử Dân",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bất Tử Dân",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_218",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Nữ Tử Quốc",
    "description": "Bộ tộc toàn phụ nữ sinh sống trên đảo, chỉ cần bước xuống tắm ở dòng suối Hoàng Trì là tự mang thai và sinh con",
    "elementAbility": "Thủy – Mộc / Âm nhu, tự sinh sôi nảy nở",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Nước Suối Hoàng Trì",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Trâm Ngọc Nữ Quốc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Âm Nhu Tịnh Tâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tố Nữ Dưỡng Sinh Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Nước Suối (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Trâm Ngọc (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Nữ Tử Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Nữ Tử Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_219",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Trượng Phu Quốc",
    "description": "Bộ tộc toàn đàn ông mặc áo mũ chỉnh tề, mang theo hai thanh kiếm báu bên mình, tinh thông kiếm thuật cổ đại",
    "elementAbility": "Kim / Kiếm khí sắc bén, võ nghệ cao cường",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Tàn Kiếm Trượng Phu",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Đá Mài Kiếm Cổ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Sắc Bén Kim Khí",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cổ Kiếm Thuật Nhập Môn",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Tàn Kiếm (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Đá Mài (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Trượng Phu Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Trượng Phu Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_220",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Huyền Cổ Quốc",
    "description": "Người mặc áo dệt từ vảy cá, từ phần đùi trở xuống đen tuyền như mực, giỏi lặn biển và thuần phục chim âu",
    "elementAbility": "Thủy / Lặn sâu dưới biển, ngự thủy cầm",
    "locationLabel": "Hải Ngoại Đông Kinh",
    "chapterNumber": 9,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Áo Vảy Cá Huyền Cổ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lông Chim Âu Biển",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thủy Tức Tiềm Hành",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hải Nhân Tiềm Thủy Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Áo Vảy Cá (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông Chim (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Huyền Cổ Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Huyền Cổ Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_221",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Vũ Dân Quốc",
    "description": "Người mọc đầy lông vũ khắp cơ thể, đầu dài má trắng, sau lưng có đôi cánh lớn giúp bay lượn nhưng không bay được quá cao",
    "elementAbility": "Phong / Bay lượn trên không trung",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "👑",
    "drops": [
      {
        "name": "Lông Cánh Vũ Dân",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Tinh Huyết Phi Hành",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Ngự Phong Khinh Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Vũ Hóa Phi Tiên Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Lông Cánh (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Vũ Dân Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_222",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Giao Nhân (Đê Nhân)",
    "description": "Nửa thân trên giống người xinh đẹp, nửa thân dưới là đuôi cá đầy vảy, nước mắt rơi xuống hóa thành ngọc trai lấp lánh",
    "elementAbility": "Thủy – Huyễn / Khống thủy, tiếng hát mê hoặc",
    "locationLabel": "Hải Nội Nam Kinh",
    "chapterNumber": 10,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Giao Nhân Lệ Châu",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Vảy Đuôi Giao Nhân",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Mị Âm Mê Hồn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Nam Hải Giao Nhân Ca",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Lệ Châu (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vảy Đuôi (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Giao Nhân (Đê Nhân)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Giao Nhân (Đê Nhân)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_223",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Nhất Mục Quốc",
    "description": "Người có khuôn mặt uy nghiêm nhưng giữa trán chỉ mọc duy nhất một con mắt lớn sáng rực nhìn thấu màn đêm",
    "elementAbility": "Quang – Hỏa / Nhãn lực xuyên thấu bóng tối",
    "locationLabel": "Hải Ngoại Bắc Kinh",
    "chapterNumber": 8,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Độc Nhãn Tinh Thạch",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Băng Đô Nhất Mục",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phá Vọng Minh Nhãn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Nhất Mục Thiên Nhãn Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Tinh Thạch (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Băng Đô (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Nhất Mục Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Nhất Mục Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_224",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Tam Thủ Quốc",
    "description": "Người có một thân hình vạm vỡ nhưng mọc tới ba cái đầu trên cổ, ba đôi mắt quan sát mọi hướng không có điểm mù",
    "elementAbility": "Kim / Quan sát đa hướng, phản xạ cực nhanh",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Tam Thủ Chiến Khôi",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Tinh Huyết Tam Tâm",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Bát Phương Cảnh Giác",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tam Tâm Nhị Ý Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Chiến Khôi (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Tam Thủ Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_225",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Xuyên Hung Quốc",
    "description": "Người có một lỗ thủng lớn xuyên thẳng qua lồng ngực từ trước ra sau, kẻ quyền quý thường xỏ cây tre qua ngực để người khác khiêng đi",
    "elementAbility": "Thổ – Kim / Bất tử tâm mạch, chịu đòn cực hạn",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Trúc Xuyên Tâm Cổ",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Giáp Ngực Hở Tâm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bất Tử Tâm Mạch",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Xuyên Hung Luyện Thể Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Trúc Cổ (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Giáp Ngực (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Xuyên Hung Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Xuyên Hung Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_226",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Kỳ Quăng Quốc",
    "description": "Người chỉ có một cánh tay nhưng có tới ba con mắt, cực kỳ khéo léo, từng chế tạo ra xe bay chạy bằng sức gió vượt vạn dặm",
    "elementAbility": "Phong – Kim / Chế tạo cơ quan, xe bay ngự phong",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "👑",
    "drops": [
      {
        "name": "Mảnh Xe Bay Cơ Quan",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Tam Nhãn Tinh Thạch",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thần Cơ Diệu Toán",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Kỳ Quăng Phi Xa Đồ Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Mảnh Xe Bay (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Thạch (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Kỳ Quăng Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Kỳ Quăng Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_227",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Tam Thân Quốc",
    "description": "Người có một cái đầu nhưng mọc ra tới ba thân thể dính liền nhau, sức mạnh thể chất gấp ba người thường",
    "elementAbility": "Thổ / Sức mạnh gấp ba, phối hợp đa thân",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Chiến Giáp Tam Thân",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Cốt Trụ Lực Sĩ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tam Đầu Lục Tí Sơ Giải",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phân Thân Hợp Kích Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Chiến Giáp (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Cốt Trụ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tam Thân Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tam Thân Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_228",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Nhất Tí Quốc",
    "description": "Người chỉ có một cánh tay, một con mắt và một lỗ mũi, dù khuyết thiếu nhưng hành động cực kỳ chuẩn xác và sắc bén",
    "elementAbility": "Kim / Tinh chuẩn tuyệt đối, nhất kích tất sát",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Độc Tí Chiến Đao",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Tinh Huyết Ngưng Tụ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Nhất Kích Tất Sát",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Độc Tí Đao Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Chiến Đao (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Nhất Tí Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_229",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Cẩu Quốc (Khuyển Nhung)",
    "description": "Bộ tộc đầu chó thân người, tính tình hung dữ thiện chiến, giọng sủa vang dội, chuyên săn bắn nơi hoang dã",
    "elementAbility": "Kim – Thổ / Khứu giác siêu phàm, săn đuổi",
    "locationLabel": "Hải Nội Bắc Kinh",
    "chapterNumber": 12,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Nanh Chiến Khuyển Nhân",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Giáp Da Thú Hoang",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Truy Tung Vạn Lý",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Khuyển Nhung Sát Phạt Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Nanh Chiến (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Giáp Da (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cẩu Quốc (Khuyển Nhung)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Cẩu Quốc (Khuyển Nhung)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_230",
    "rank": 3,
    "rankLabel": "03. Yêu Thú",
    "name": "Kiêu Dương Quốc",
    "description": "Người khổng lồ mặt người môi dài, toàn thân phủ lông đen, gót chân mọc ngược về phía trước, thấy người liền cười lớn rồi ăn thịt",
    "elementAbility": "Mộc – Sát / Sức mạnh man hoang, săn người",
    "locationLabel": "Hải Nội Nam Kinh",
    "chapterNumber": 10,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Lông Đen Kiêu Dương",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Cốt Gót Chân Ngược",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Cuồng Tiếu Nhiếp Hồn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Man Hoang Phệ Nhân Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "SECRET_ART",
        "grade": "YELLOW",
        "subRank": "HIGH"
      },
      {
        "name": "Lông Đen (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Cốt Chân (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Kiêu Dương Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Kiêu Dương Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_231",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Yểm Hỏa Quốc",
    "description": "Người thân hình đen như than, đôi mắt đỏ rực như máu, miệng có thể phun ra ngọn lửa dữ dội thiêu đốt kẻ thù",
    "elementAbility": "Hỏa / Phun lửa, miễn nhiễm nhiệt độ cao",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Hỏa Tinh Thạch Miệng",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Tinh Huyết Yểm Hỏa",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Phun Lửa Phần Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Yểm Hỏa Thổ Diễm Thuật",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Hỏa Tinh Thạch (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Huyết (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Yểm Hỏa Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_232",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Huyền Minh Quốc (Hắc Xỉ)",
    "description": "Người có hàm răng đen bóng như sơn mài, ăn thịt rắn độc và điều khiển rắn bốn cánh, miễn nhiễm với mọi loại độc tố",
    "elementAbility": "Độc – Thủy / Ngự xà, bách độc bất xâm",
    "locationLabel": "Hải Ngoại Đông Kinh",
    "chapterNumber": 9,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐍",
    "drops": [
      {
        "name": "Răng Đen Kháng Độc",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Mật Rắn Bốn Cánh",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Bách Độc Bất Xâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Hắc Xỉ Ngự Xà Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Răng Đen (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mật Rắn (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Huyền Minh Quốc (Hắc Xỉ)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_233",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Nhiễu Dân Quốc (Tam Miêu)",
    "description": "Bộ tộc cổ xưa mang huyết mạch thần linh phương Nam, mặt người cánh chim, tinh thông vu thuật và tà chú thượng cổ",
    "elementAbility": "Âm – Phong / Vu thuật cổ đại, nguyền rủa",
    "locationLabel": "Hải Ngoại Nam Kinh",
    "chapterNumber": 6,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "👑",
    "drops": [
      {
        "name": "Lông Vũ Vu Sư",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Trượng Tế Thần Cổ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tam Miêu Vu Chú",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thượng Cổ Vu Cổ Bí Điển",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Lông Vũ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Trượng Tế (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Nhiễu Dân Quốc (Tam Miêu)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Nhiễu Dân Quốc (Tam Miêu)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_234",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Đinh Linh Quốc",
    "description": "Người từ đầu gối trở xuống mọc đầy lông rậm và có móng guốt như ngựa, chạy nhanh như gió lốc không ngựa nào đuổi kịp",
    "elementAbility": "Phong / Tốc độ cực hạn trên đại địa",
    "locationLabel": "Hải Nội Kinh",
    "chapterNumber": 18,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "👑",
    "drops": [
      {
        "name": "Móng Guốc Đinh Linh",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Lông Chân Tật Phong",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thần Hành Thiên Lý",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Đinh Linh Tật Phong Bộ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Móng Guốc (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lông Chân (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đinh Linh Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Đinh Linh Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_235",
    "rank": 4,
    "rankLabel": "04. Đại Yêu",
    "name": "Nhu Lợi Quốc",
    "description": "Người một tay một chân, đầu gối uốn cong ngược về phía sau, cơ thể mềm dẻo như không xương hóa giải mọi đòn tấn công vật lý",
    "elementAbility": "Thủy – Mộc / Cơ thể vô cốt, hóa giải lực đánh",
    "locationLabel": "Hải Ngoại Bắc Kinh",
    "chapterNumber": 8,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐟",
    "drops": [
      {
        "name": "Tinh Huyết Nhu Cốt",
        "kind": "MEAT",
        "chance": 4
      },
      {
        "name": "Đai Lưng Mềm Dẻo",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Nhu Thủy Hóa Kình",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Vô Cốt Miên Chưởng",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MYSTERIOUS",
        "subRank": "MID"
      },
      {
        "name": "Tinh Huyết (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Đai Lưng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Nhu Lợi Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_236",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Vô Khải Quốc (Vô Kế)",
    "description": "Bộ tộc bất tử sinh sống trong hang động lòng đất, ăn đất và không khí, chết đi chôn xuống đất một trăm hai mươi năm sau lại sống dậy",
    "elementAbility": "Thổ – Âm / Bất tử trùng sinh từ lòng đất",
    "locationLabel": "Hải Ngoại Bắc Kinh",
    "chapterNumber": 8,
    "role": "ELITE",
    "isPoisonous": true,
    "icon": "🐅",
    "drops": [
      {
        "name": "Tức Nhưỡng Phục Sinh",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Tinh Phách Vô Khải",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thổ Độn Hoàn Sinh",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Vô Khải Bất Tử Luân Hồi Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Tức Nhưỡng (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Phách (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Vô Khải Quốc (Vô Kế)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Vô Khải Quốc (Vô Kế)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_237",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Hỗn Độn Thị (Đế Hồng Thị)",
    "description": "Hậu duệ trực hệ của thần Đế Hồng, hình dáng to lớn không có ngũ quan rõ ràng, mang bản nguyên hỗn độn bẩm sinh",
    "elementAbility": "Hỗn Độn / Hấp thụ và triệt tiêu linh lực",
    "locationLabel": "Đại Hoang Tây Kinh",
    "chapterNumber": 16,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Tinh Huyết Hỗn Độn",
        "kind": "MEAT",
        "chance": 4
      },
      {
        "name": "Mảnh Giáp Vô Tướng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hỗn Độn Hộ Thể",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Đế Hồng Hỗn Độn Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Tinh Huyết (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Mảnh Giáp (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Hỗn Độn Thị (Đế Hồng Thị)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_238",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Vu Hàm Quốc",
    "description": "Bộ tộc các đại vu sư tối cao đứng trên núi Đăng Bảo, tay trái nắm rắn xanh tay phải nắm rắn đỏ, giao tiếp trực tiếp với thiên giới",
    "elementAbility": "Quang – Âm / Thông linh thiên địa, bói toán vận mệnh",
    "locationLabel": "Hải Ngoại Tây Kinh",
    "chapterNumber": 7,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "👑",
    "drops": [
      {
        "name": "Linh Xà Vu Trượng",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Ngọc Bội Thông Thiên",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thông Linh Thiên Địa",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Vu Hàm Chiêm Bốc Thiên Thư",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Vu Trượng (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Ngọc Bội (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Vu Hàm Quốc",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Vu Hàm Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_239",
    "rank": 5,
    "rankLabel": "05. Yêu Tướng",
    "name": "Đại Nhân Quốc",
    "description": "Người khổng lồ cao hàng chục trượng sinh sống ở núi Đại Nhân, bước một bước vượt qua cả dãy núi, sức mạnh dời non lấp bể",
    "elementAbility": "Thổ / Cự nhân thần lực, thân thể khổng lồ",
    "locationLabel": "Đại Hoang Đông Kinh",
    "chapterNumber": 14,
    "role": "ELITE",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Cự Nhân Tinh Huyết",
        "kind": "MEAT",
        "chance": 4
      },
      {
        "name": "Xương Cốt Khổng Lồ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Pháp Thiên Tượng Địa Sơ Giải",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Đại Nhân Luyện Thể Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "SPIRIT",
        "subRank": "MID"
      },
      {
        "name": "Tinh Huyết (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Xương Cốt (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Đại Nhân Quốc",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_240",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Thục Thảo (Cỏ Thục)",
    "description": "Cỏ hình dáng giống cây hẹ nhưng hoa màu xanh lục, ăn vào sẽ không bao giờ cảm thấy đói",
    "elementAbility": "Mộc / Tích cốc, chống đói",
    "locationLabel": "Nam Sơn Kinh (Chiêu Diêu Sơn)",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lá Cỏ Thục Dư",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Hoa Xanh Linh Thảo",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tích Cốc Sơ Cấp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Bách Thảo Tích Cốc Phương",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lá Cỏ (55%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hoa Xanh (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thục Thảo (Cỏ Thục)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thục Thảo (Cỏ Thục)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_241",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Mê Cốc (Cây Mê Cốc)",
    "description": "Cây gỗ lớn hình dáng giống cây cốc, hoa màu đen bốn góc tỏa ánh sáng rực rỡ, đeo bên người không bao giờ lạc đường",
    "elementAbility": "Mộc – Quang / Dẫn đường, phá mê trận",
    "locationLabel": "Nam Sơn Kinh (Chiêu Diêu Sơn)",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Cành Cây Mê Cốc",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Hoa Đen Phát Quang",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phá Mê Chỉ Lộ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Sơn Hải Định Vị Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Cành Cây (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hoa Đen (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Mê Cốc (Cây Mê Cốc)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Mê Cốc (Cây Mê Cốc)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_242",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Bạch Trữ (Thảo)",
    "description": "Cỏ thân mảnh lá trắng, rễ tỏa hương thơm dịu, ăn vào giúp tinh thần tỉnh táo xua tan mệt mỏi",
    "elementAbility": "Mộc / Hồi phục tinh thần",
    "locationLabel": "Nam Sơn Kinh (Ngưu Dương Sơn)",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Rễ Bạch Trữ",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Lá Cỏ Trắng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Thần Tỉnh Não",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dưỡng Thần Thảo Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Rễ Cỏ (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lá Trắng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạch Trữ (Thảo)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bạch Trữ (Thảo)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_243",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Đỗ Hành (Thảo)",
    "description": "Cỏ thân bò sát đất hình dáng giống cây quỳ, hương thơm nồng nàn, ăn vào giúp chạy nhanh như ngựa phi",
    "elementAbility": "Mộc – Phong / Tăng tốc độ di chuyển",
    "locationLabel": "Tây Sơn Kinh (Thiên Đế Sơn)",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lá Đỗ Hành",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Tinh Dầu Thảo Mộc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thần Hành Nhập Môn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thảo Mộc Khinh Thân Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lá Cỏ (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Dầu (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đỗ Hành (Thảo)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Đỗ Hành (Thảo)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_244",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Hoàng Quán (Thảo)",
    "description": "Cỏ mọc trên vách đá cao, hình dáng giống cây lao, hoa màu vàng rực, dùng tắm hoặc uống trị dứt bệnh phù thũng",
    "elementAbility": "Mộc – Thủy / Tiêu sưng, trừ thủy độc",
    "locationLabel": "Tây Sơn Kinh (Cao Đồ Sơn)",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🌿",
    "drops": [
      {
        "name": "Hoa Vàng Hoàng Quán",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Thân Cỏ Lao",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trừ Thấp Giải Độc",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Thũng Y Điển",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Hoa Vàng (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thân Cỏ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hoàng Quán (Thảo)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hoàng Quán (Thảo)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_245",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Tuân Thảo",
    "description": "Cỏ thân vuông lá đối xứng, hoa vàng quả đỏ như trái anh đào, phụ nữ ăn vào sẽ tăng thêm vẻ đẹp rạng ngời",
    "elementAbility": "Mộc / Dưỡng nhan, tăng mị lực",
    "locationLabel": "Tây Sơn Kinh (Phù Sơn)",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Quả Đỏ Tuân Thảo",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Hoa Vàng Ngọc Diệp",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Trú Nhan",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tố Nữ Dưỡng Nhan Phương",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Quả Đỏ (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hoa Vàng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tuân Thảo",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tuân Thảo",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_246",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Vô Điều (Thảo)",
    "description": "Cỏ lá tròn màu xanh biếc không có gân lá, hoa đỏ không quả, ăn vào chữa khỏi bệnh u nhọt sưng tấy",
    "elementAbility": "Mộc – Hỏa / Tiêu viêm, trừ độc nhọt",
    "locationLabel": "Tây Sơn Kinh (Cao Đồ Sơn)",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🌿",
    "drops": [
      {
        "name": "Lá Tròn Không Gân",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Hoa Đỏ Vô Điều",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Nhiệt Giải Độc",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngoại Khoa Dược Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lá Tròn (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hoa Đỏ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Vô Điều (Thảo)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Vô Điều (Thảo)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_247",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Cốt Mễ (Thảo)",
    "description": "Cỏ lá giống cây quýt nhưng thân vuông, hoa đen kết quả trắng, ăn vào giúp tinh thần bình thản không ghen tuông",
    "elementAbility": "Mộc / Trấn an tâm trí",
    "locationLabel": "Trung Sơn Kinh (Thái Thất Sơn)",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Quả Trắng Cốt Mễ",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Lá Vuông Thảo Mộc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tĩnh Tâm Định Thần",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thanh Tâm Quả Dục Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Quả Trắng (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lá Vuông (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Cốt Mễ (Thảo)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Cốt Mễ (Thảo)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_248",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Văn Mộc (Cây Văn)",
    "description": "Cây cổ thụ vỏ có hoa văn vân mây tự nhiên, quả lớn màu vàng ruột ngọt như mật, ăn vào tăng cường sức mạnh cơ bắp",
    "elementAbility": "Mộc – Thổ / Tăng cường thể chất, cự lực",
    "locationLabel": "Tây Sơn Kinh (Lịch Nhi Sơn)",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Quả Vàng Văn Mộc",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Gỗ Vân Mây",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Cự Lực Hộ Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Mộc Linh Thối Thể Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Quả Vàng (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Gỗ Vân Mây (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Văn Mộc (Cây Văn)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Văn Mộc (Cây Văn)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_249",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Sa Đường (Cây Sa Đường)",
    "description": "Cây gỗ lớn hoa vàng quả đỏ không hạt, vị ngọt như mận, ăn quả này vào sẽ không bao giờ bị chết đuối",
    "elementAbility": "Mộc – Thủy / Miễn nhiễm chết đuối, ngự thủy",
    "locationLabel": "Tây Sơn Kinh (Côn Lôn Khâu)",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🌿",
    "drops": [
      {
        "name": "Quả Đỏ Sa Đường",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Cành Gỗ Nổi",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tị Thủy Chân Quyết",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Hành Bất Nịch Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Quả Đỏ (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Cành Gỗ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Sa Đường (Cây Sa Đường)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Sa Đường (Cây Sa Đường)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_250",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Tần Thảo (Cỏ Tần)",
    "description": "Cỏ lá như cây quỳ, hoa đỏ quả trắng như hạt ý dĩ, ăn vào có thể chữa khỏi hoàn toàn chứng điên loạn mất trí",
    "elementAbility": "Mộc – Quang / Trấn áp tâm ma, hồi phục thần trí",
    "locationLabel": "Tây Sơn Kinh (Côn Lôn Khâu)",
    "chapterNumber": 2,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦊",
    "drops": [
      {
        "name": "Hạt Trắng Cỏ Tần",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Hoa Đỏ Linh Thảo",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Tâm Trấn Ma",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Định Hồn An Thần Kinh",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Hạt Trắng (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hoa Đỏ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tần Thảo (Cỏ Tần)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tần Thảo (Cỏ Tần)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_251",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Đế Hưu (Cây Đế Hưu)",
    "description": "Cây thần cành lá xum xuê rợp bóng, hoa vàng quả đen, ăn vào giúp con người dứt bỏ mọi nỗi giận dữ oán hận",
    "elementAbility": "Mộc / Hóa giải phẫn nộ, tĩnh tâm",
    "locationLabel": "Trung Sơn Kinh (Thiếu Thất Sơn)",
    "chapterNumber": 5,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Quả Đen Đế Hưu",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Lá Thần Mộc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bình Tâm Tĩnh Khí",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Vong Ưu Tâm Pháp",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Quả Đen (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Lá Thần Mộc (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đế Hưu (Cây Đế Hưu)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Đế Hưu (Cây Đế Hưu)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_252",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Dao Thảo (Cỏ Dao)",
    "description": "Cỏ thần hóa thân từ con gái Viêm Đế, lá mọc đối xứng, hoa vàng quả như thỏ ty tử, phụ nữ ăn vào tăng sức hấp dẫn",
    "elementAbility": "Mộc – Huyễn / Tăng mị lực, quyến rũ",
    "locationLabel": "Trung Sơn Kinh (Cô Dao Sơn)",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Quả Dao Thảo",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Hoa Vàng Thần Nữ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Mị Tâm Dẫn",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thần Nữ Hương Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Quả Thảo (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Hoa Vàng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Dao Thảo (Cỏ Dao)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Dao Thảo (Cỏ Dao)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_253",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Bạch Ngọc (Khoáng)",
    "description": "Đá ngọc trắng muốt không tì vết ẩn sâu trong lòng núi, tỏa khí mát lành giúp điều hòa linh khí",
    "elementAbility": "Thổ – Kim / Luyện khí, dẫn linh",
    "locationLabel": "Nam Sơn Kinh (Chiêu Diêu Sơn)",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🐅",
    "drops": [
      {
        "name": "Phôi Bạch Ngọc",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Bột Ngọc Tinh Khiết",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tụ Linh Sơ Cấp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngọc Thạch Giám Định Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Phôi Ngọc (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bột Ngọc (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Bạch Ngọc (Khoáng)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Bạch Ngọc (Khoáng)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_254",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Xích Đồng (Khoáng)",
    "description": "Quặng đồng màu đỏ rực như lửa nằm lộ thiên trên sườn núi, độ cứng cao dùng đúc binh khí cấp thấp",
    "elementAbility": "Kim – Hỏa / Rèn đúc binh khí",
    "locationLabel": "Nam Sơn Kinh (Thanh Khâu Sơn)",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "💎",
    "drops": [
      {
        "name": "Quặng Xích Đồng",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Phôi Đồng Đỏ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Sắc Bén",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Rèn Đúc Nhập Môn",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Quặng Đồng (55%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Phôi Đồng (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Xích Đồng (Khoáng)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Xích Đồng (Khoáng)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_255",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Từ Thạch (Đá Nam Châm)",
    "description": "Đá màu đen sẫm có từ tính cực mạnh hút chặt mọi vật bằng sắt thép xung quanh",
    "elementAbility": "Kim – Thổ / Hút kim loại, nhiễu loạn binh khí",
    "locationLabel": "Bắc Sơn Kinh (Quán Đề Sơn)",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Đá Từ Thạch",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Bột Sắt Từ Tính",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Hấp Kim Thuật",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngự Kim Cơ Quan Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Đá Từ Thạch (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bột Sắt (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Từ Thạch (Đá Nam Châm)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Từ Thạch (Đá Nam Châm)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_256",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Hùng Hoàng (Khoáng)",
    "description": "Khoáng thạch màu vàng cam rực rỡ, mang tính dương cực mạnh, chuyên dùng xua đuổi rắn rết và giải độc",
    "elementAbility": "Thổ – Hỏa / Trừ xà độc, trừ tà khí",
    "locationLabel": "Tây Sơn Kinh (Cao Sơn)",
    "chapterNumber": 2,
    "role": "BOSS",
    "isPoisonous": true,
    "icon": "🐍",
    "drops": [
      {
        "name": "Đá Hùng Hoàng",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Bột Hùng Hoàng",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Khu Xà Trừ Độc",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Độc Kinh Giải Độc Thiên",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "SECRET_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Đá Hùng Hoàng (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bột (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hùng Hoàng (Khoáng)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hùng Hoàng (Khoáng)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_257",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Dục Thạch (Đá Dục)",
    "description": "Đá quý màu hổ phách trong suốt sinh ra ở vùng nước sâu, đeo bên người giúp tiêu trừ giun sán và cổ độc",
    "elementAbility": "Thủy – Thổ / Kháng cổ độc, thanh lọc cơ thể",
    "locationLabel": "Nam Sơn Kinh (Nữu Dương Sơn)",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Đá Dục Thạch",
        "kind": "EQUIPMENT",
        "chance": 3
      },
      {
        "name": "Tinh Hoa Hổ Phách",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Bách Cổ Bất Xâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thạch Dược Bí Điển",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Đá Dục Thạch (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Hoa (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Dục Thạch (Đá Dục)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Dục Thạch (Đá Dục)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_258",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Ngũ Sắc Thạch",
    "description": "Loại đá lấp lánh đủ năm màu xanh đỏ vàng trắng đen, mang ngũ hành cân bằng dùng luyện bảo vật",
    "elementAbility": "Ngũ Hành / Cân bằng ngũ hành, luyện khí",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Đá Ngũ Sắc",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Tinh Thạch Ngũ Hành",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ngũ Hành Hộ Thân",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngũ Hành Luyện Khí Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Đá Ngũ Sắc (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Tinh Thạch (30%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Ngũ Sắc Thạch",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Ngũ Sắc Thạch",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_259",
    "rank": 2,
    "rankLabel": "02. Linh Thú",
    "name": "Đế Đài Chi Kỳ",
    "description": "Những viên đá cuội ngũ sắc nhẵn bóng như quân cờ trên đỉnh núi, dùng làm vật tế lễ thỉnh cầu thần linh",
    "elementAbility": "Thổ – Quang / Thông linh, tế lễ",
    "locationLabel": "Trung Sơn Kinh (Cổ Chung Sơn)",
    "chapterNumber": 5,
    "role": "BOSS",
    "isPoisonous": false,
    "icon": "🐅",
    "drops": [
      {
        "name": "Quân Cờ Đá Đế Đài",
        "kind": "EQUIPMENT",
        "chance": 4
      },
      {
        "name": "Mảnh Đá Tế Thần",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thỉnh Thần Giáng Lâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tế Tự Kỳ Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "YELLOW",
        "subRank": "LOW"
      },
      {
        "name": "Quân Cờ Đá (40%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mảnh Đá (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (18%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Đế Đài Chi Kỳ",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Đế Đài Chi Kỳ",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_260",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Khuy Ngư (Cá Khuy)",
    "description": "Thân hình giống con bò nhưng sống dưới nước, đầu rắn có cánh, mùa đông ngủ đông mùa hè hoạt động, ăn vào hết sưng tấy",
    "elementAbility": "Thủy – Thổ / Tiêu sưng, trị bệnh phù",
    "locationLabel": "Nam Sơn Kinh (Chiêu Diêu Sơn)",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Vảy Cá Khuy",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Cánh Màng Thủy Thú",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Tiêu Thũng",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngư Dược Sơ Giải",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Vảy Cá (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Cánh Màng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Khuy Ngư (Cá Khuy)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Khuy Ngư (Cá Khuy)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_261",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Hổ Giao (Cá Hổ Giao)",
    "description": "Thân cá nhưng có đuôi rắn, tiếng kêu như chim uyên ương, ăn thịt chữa khỏi bệnh trĩ và sưng tấy",
    "elementAbility": "Thủy / Chữa bệnh nội thương nhẹ",
    "locationLabel": "Nam Sơn Kinh (Đảo Quá Sơn)",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Đuôi Rắn Hổ Giao",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Thịt Cá Giao",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Hồi Phục Nhẹ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thủy Tộc Thực Liệu",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Đuôi Rắn (45%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thịt Cá (40%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Hổ Giao (Cá Hổ Giao)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_262",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Quán Quán (Chim)",
    "description": "Giống chim gáy nhưng đuôi chia làm hai nhánh dài, tiếng kêu như người tự gọi tên mình, đeo lông không bị mê hoặc",
    "elementAbility": "Phong – Quang / Phá giải mê thuật",
    "locationLabel": "Nam Sơn Kinh (Thanh Khâu Sơn)",
    "chapterNumber": 1,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Đuôi Chẻ Đôi",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Mỏ Chim Quán Quán",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Phá Huyễn Thanh Tâm",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Tỉnh Thần Quyết",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "HON_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lông Đuôi (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỏ Chim (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Quán Quán (Chim)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Quán Quán (Chim)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_263",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Lệ Ngư (Cá Lệ)",
    "description": "Giống cá chép đầu lớn vảy đen, tiếng kêu như lợn con, ăn thịt chữa khỏi bệnh sưng hạch ở cổ",
    "elementAbility": "Thủy / Tiêu hạch, giải nhiệt",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🦅",
    "drops": [
      {
        "name": "Vảy Đen Cá Lệ",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Mật Cá Lớn",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Thanh Nhiệt",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngư Y Lục",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Vảy Đen (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mật Cá (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Lệ Ngư (Cá Lệ)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_264",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Bác Ngư (Cá Bác)",
    "description": "Cá thân dẹt nhiều vằn trắng đen, thịt thơm ngon, ăn vào giúp tránh được chứng đầy bụng khó tiêu",
    "elementAbility": "Thủy / Tiêu thực, dưỡng vị",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Vảy Vằn Cá Bác",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Thịt Cá Trắng",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Kiện Vị",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Dưỡng Sinh Thực Phổ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "THE_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Vảy Vằn (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thịt Cá (35%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Bác Ngư (Cá Bác)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_265",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Tử Đề (Chim)",
    "description": "Giống chim vịt trời nhưng lông màu tím sẫm, chân đỏ, bay thành đàn trên mặt hồ báo hiệu trời sắp mưa",
    "elementAbility": "Thủy – Phong / Báo hiệu mưa gió",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Tím Tử Đề",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Chân Đỏ Thủy Cầm",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Dự Báo Thời Tiết",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Quan Vân Thức Vũ",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lông Tím (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Chân Đỏ (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Tử Đề (Chim)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Tử Đề (Chim)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_266",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Thanh Giai (Chim)",
    "description": "Chim nhỏ lông xanh biếc như ngọc bích, mỏ trắng mắt trắng, nuôi trong nhà ngăn ngừa dịch bệnh lây lan",
    "elementAbility": "Mộc / Kháng ôn dịch",
    "locationLabel": "Trung Sơn Kinh (Cẩn Sơn)",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Xanh Ngọc",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Mỏ Trắng Thanh Giai",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Khu Ôn Dịch",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Phòng Dịch Bí Yếu",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lông Xanh (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Mỏ Trắng (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Thanh Giai (Chim)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Thanh Giai (Chim)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_267",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Tùng Ngư (Cá Tùng)",
    "description": "Cá nhỏ hình dáng giống con nòng nọc lớn màu đen, đuôi dài, tiếng kêu như tiếng dế mèn",
    "elementAbility": "Thủy / Sống ở suối cạn",
    "locationLabel": "Bắc Sơn Kinh",
    "chapterNumber": 3,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Da Đen Cá Tùng",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Thịt Cá Suối",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa Thủy Linh Nhỏ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Khê Lưu Ngư Chí",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Da Đen (55%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Thịt Cá (30%)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Linh Hạch Tùng Ngư (Cá Tùng)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_268",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Điêu Thử (Chim)",
    "description": "Chim nhỏ giống chim ưng nhưng chân dài như cò, lông vàng điểm đốm đen, hay đậu trên ngọn cây cao",
    "elementAbility": "Phong / Quan sát tầm xa",
    "locationLabel": "Trung Sơn Kinh",
    "chapterNumber": 5,
    "role": "CREEP",
    "isPoisonous": true,
    "icon": "🦅",
    "drops": [
      {
        "name": "Lông Đốm Điêu Thử",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Móng Chim Nhỏ",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Ưng Nhãn Sơ Cấp",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Cầm Kinh Sơ Lược",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "PHAP_TU",
        "artKind": "INNER_ART",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Lông Đốm (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Móng Chim (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Điêu Thử (Chim)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Điêu Thử (Chim)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  },
  {
    "id": "cat_269",
    "rank": 1,
    "rankLabel": "01. Phàm Thú",
    "name": "Hàm Ngư (Cá Hàm)",
    "description": "Cá thân tròn dài màu xám bạc, trên lưng có hàng gai cứng như kim, tiếng kêu như tiếng gõ mõ",
    "elementAbility": "Thủy – Kim / Phòng vệ bằng gai lưng",
    "locationLabel": "Đông Sơn Kinh",
    "chapterNumber": 4,
    "role": "CREEP",
    "isPoisonous": false,
    "icon": "🐟",
    "drops": [
      {
        "name": "Gai Lưng Cá Hàm",
        "kind": "EQUIPMENT",
        "chance": 2
      },
      {
        "name": "Vảy Xám Bạc",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa Thích Giáp Nhỏ",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Ngư Cốt Chế Khí",
        "kind": "TECHNIQUE",
        "chance": 3,
        "coreType": "KHI_TU",
        "artKind": "MARTIAL_SKILL",
        "grade": "MORTAL",
        "subRank": "MID"
      },
      {
        "name": "Gai Lưng (50%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Vảy Xám (35%)",
        "kind": "EQUIPMENT",
        "chance": 35
      },
      {
        "name": "Bùa (15%)",
        "kind": "MISC",
        "chance": 15
      },
      {
        "name": "Thịt Hàm Ngư (Cá Hàm)",
        "kind": "MEAT",
        "chance": 35
      },
      {
        "name": "Linh Hạch Hàm Ngư (Cá Hàm)",
        "kind": "CORE",
        "chance": 16
      }
    ]
  }
];
