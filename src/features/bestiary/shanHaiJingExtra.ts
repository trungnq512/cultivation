export interface ExtraCreatureSeed {
  id: string;
  vi: string;
  en: string;
  de: string;
  icon: string;
  color: string;
  rank: number;
  isElite?: boolean;
  isBoss?: boolean;
  isPoisonous?: boolean;
  hasSwordStele?: boolean;
  soulShatterSkill?: boolean;
  meatTrait?: 'VENOMOUS' | 'BERSERK' | 'DIVINE' | 'FROST' | 'FIERY' | 'CORRUPT';
}

export const EXTRA_CREATURES_BY_CHAPTER: Record<number, ExtraCreatureSeed[]> = {
  1: [
    { id: 'chien_duc', vi: 'Chiên Dực', en: 'Zhenyi Winged Bird', de: 'Zhenyi-Vogel', icon: '🕊️', color: '#38bdf8', rank: 1 }
  ],
  2: [
    { id: 'van_cu', vi: 'Văn Cừ', en: 'Wenqu Spirit Bird', de: 'Wenqu-Vogel', icon: '🐦', color: '#34d399', rank: 2 },
    { id: 'phi_mang', vi: 'Phì Mãng', en: 'Feiyou Horned Beetle-Beast', de: 'Feiyou-Bestie', icon: '🪲', color: '#a3e635', rank: 2, isPoisonous: true },
    { id: 'phien_nhu', vi: 'Phiên Như', en: 'Fanru Three-Legged Beast', de: 'Fanru-Wesen', icon: '🦊', color: '#f59e0b', rank: 2 },
    { id: 'thuan_dieu', vi: 'Thuần Điểu', en: 'Chun Golden Quail', de: 'Chun-Wachtel', icon: '🐦', color: '#fbbf24', rank: 2 },
    { id: 'khuat_tung', vi: 'Khuất Tụng', en: 'Quzhong Spirit Badger', de: 'Quzhong-Dachs', icon: '🦡', color: '#94a3b8', rank: 2 },
    { id: 'si_dieu', vi: 'Si Điểu', en: 'Chi Great Kite Owl', de: 'Chi-Habicht', icon: '🦉', color: '#78716c', rank: 2 },
    { id: 'ky_do', vi: 'Kỳ Đồ', en: 'Qitu Three-Headed Crow', de: 'Qitu-Dreikopfkrähe', icon: '🐦‍⬛', color: '#a855f7', rank: 3, isElite: true },
    { id: 'tranh_thu', vi: 'Tranh Thú', en: 'Zheng Five-Tailed Leopard', de: 'Zheng-Leopard', icon: '🐆', color: '#ef4444', rank: 3, isElite: true, meatTrait: 'BERSERK' },
    { id: 'ban_ngu', vi: 'Bân Ngư', en: 'Bin Horned Fish', de: 'Bin-Hornfisch', icon: '🐟', color: '#38bdf8', rank: 2 },
    { id: 'hao_ngu_tay', vi: 'Hào Ngư', en: 'Hao River Fish', de: 'Hao-Flussfisch', icon: '🐠', color: '#22d3ee', rank: 2 },
    { id: 'van_bi_ngu', vi: 'Văn Bì Ngư', en: 'Wenbi Spotted Fish', de: 'Wenbi-Fisch', icon: '🐡', color: '#06b6d4', rank: 2 }
  ],
  3: [
    { id: 'hoan_so', vi: 'Hoàn Sơ', en: 'Huanshu One-Horned Steed', de: 'Huanshu-Einhornpferd', icon: '🦄', color: '#e2e8f0', rank: 3, meatTrait: 'DIVINE' },
    { id: 'ky_suu', vi: 'Kỳ Sưu', en: 'Qishu Mountain Bird', de: 'Qishu-Bergvogel', icon: '🦅', color: '#94a3b8', rank: 2 },
    { id: 'manh_hoe', vi: 'Mạnh Hòe', en: 'Menghuai Crimson Badger', de: 'Menghuai-Dachs', icon: '🦡', color: '#ef4444', rank: 2 },
    { id: 'u_an', vi: 'U Án', en: 'Youyan Shadow Owl', de: 'Youyan-Eule', icon: '🦉', color: '#64748b', rank: 3 },
    { id: 'tuc_ti', vi: 'Túc Tí', en: 'Zuzi Crested Pheasant', de: 'Zuzi-Fasan', icon: '🐓', color: '#f59e0b', rank: 2 },
    { id: 'giao_dieu', vi: 'Giao Điểu', en: 'Jiao White-Beaked Crane', de: 'Jiao-Kranich', icon: '🕊️', color: '#cbd5e1', rank: 2 },
    { id: 'bach_da', vi: 'Bạch Dạ', en: 'Baiye White Pheasant', de: 'Baiye-Fasan', icon: '🕊️', color: '#f8fafc', rank: 3 },
    { id: 'na_phu', vi: 'Na Phụ', en: 'Nafu Ox-Horned Beast', de: 'Nafu-Rind', icon: '🐂', color: '#b45309', rank: 3 },
    { id: 'tung_tu', vi: 'Tủng Tư', en: 'Songsi Rock Pheasant', de: 'Songsi-Fasan', icon: '🐦', color: '#a3e635', rank: 2 },
    { id: 'son_huy', vi: 'Sơn Huy', en: 'Shanhui Mountain Hound', de: 'Shanhui-Berghund', icon: '🐕', color: '#78716c', rank: 3 },
    { id: 'do_thu', vi: 'Do Thú', en: 'You Striped Lynx', de: 'You-Streifenluchs', icon: '🐆', color: '#fbbf24', rank: 3 },
    { id: 'doc_coc', vi: 'Độc Cốc', en: 'Dugu Horned Wolf', de: 'Dugu-Hornwolf', icon: '🐺', color: '#a78bfa', rank: 3 },
    { id: 'hoc_thuoc', vi: 'Hộc Thước', en: 'Hushuo Magpie', de: 'Hushuo-Elster', icon: '🐦', color: '#60a5fa', rank: 2 },
    { id: 'dang_ma', vi: 'Đằng Mã', en: 'Teng Striped Pony', de: 'Teng-Pferd', icon: '🐎', color: '#fb923c', rank: 3 },
    { id: 'ty_dieu', vi: 'Tỳ Điểu', en: 'Bi Spirit Bird', de: 'Bi-Geistervogel', icon: '🐦', color: '#34d399', rank: 2 },
    { id: 'canh_cu', vi: 'Cảnh Cư', en: 'Jingju Hawk', de: 'Jingju-Falke', icon: '🦅', color: '#f43f5e', rank: 3 },
    { id: 'lanh_ho', vi: 'Lãnh Hồ', en: 'Linghu Cliff Owl', de: 'Linghu-Eule', icon: '🦉', color: '#cbd5e1', rank: 3 },
    { id: 'tuong_xa', vi: 'Tượng Xà', en: 'Xiangshe Horned Adder', de: 'Xiangshe-Natter', icon: '🐍', color: '#22c55e', rank: 3, isPoisonous: true },
    { id: 'co_du', vi: 'Cô Dữ', en: 'Guyu Frost Bird', de: 'Guyu-Frostvogel', icon: '🐦', color: '#38bdf8', rank: 3, meatTrait: 'FROST' },
    { id: 'hoang_dieu', vi: 'Hoàng Điểu', en: 'Golden Oriole Spirit', de: 'Goldpirol-Geist', icon: '🐤', color: '#facc15', rank: 3 },
    { id: 'linh_linh', vi: 'Linh Linh', en: 'Lingling Wild Sheep', de: 'Lingling-Schaf', icon: '🐑', color: '#e2e8f0', rank: 3 },
    { id: 'hoan_boar', vi: 'Hoàn Thú', en: 'Huan Mountain Boar', de: 'Huan-Bergeber', icon: '🐗', color: '#78716c', rank: 3 },
    { id: 'bi_bear', vi: 'Bi Hùng', en: 'Bi Giant Brown Bear', de: 'Bi-Braunbär', icon: '🐻', color: '#92400e', rank: 4, isElite: true, meatTrait: 'BERSERK' },
    { id: 'hoat_ngu', vi: 'Hoạt Ngư', en: 'Hua Eel-Fish', de: 'Hua-Aalfisch', icon: '🐟', color: '#38bdf8', rank: 3 },
    { id: 'thuc_ngu', vi: 'Thúc Ngư', en: 'Shu Swift Fish', de: 'Shu-Schnellfisch', icon: '🐠', color: '#22d3ee', rank: 3 },
    { id: 'bot_bot_ngu', vi: 'Bột Bột Ngư', en: 'Bobo River Fish', de: 'Bobo-Fisch', icon: '🐡', color: '#14b8a6', rank: 3 },
    { id: 'sao_ngu_bac', vi: 'Sao Ngư', en: 'Chao Spotted Fish', de: 'Chao-Fisch', icon: '🐟', color: '#60a5fa', rank: 3 },
    { id: 'ky_ngu_bac', vi: 'Kỳ Ngư', en: 'Qi Dog-Barking Fish', de: 'Qi-Bellfisch', icon: '🐟', color: '#a78bfa', rank: 3 },
    { id: 'bo_di_ngu', vi: 'Bồ Di Ngư', en: 'Puyi Armored Fish', de: 'Puyi-Panzerfisch', icon: '🐠', color: '#0ea5e9', rank: 3 }
  ],
  4: [
    { id: 'chi_thu', vi: 'Chi Thử', en: 'Zhishu Rabbit-Rat', de: 'Zhishu-Nager', icon: '🐀', color: '#94a3b8', rank: 3 },
    { id: 'dong_dong', vi: 'Đồng Đồng', en: 'Dongdong Spotted Swine', de: 'Dongdong-Schwein', icon: '🐗', color: '#f59e0b', rank: 3 },
    { id: 'hoan_hoan', vi: 'Hoạn Hoạn', en: 'Huanhuan Crestless Bird', de: 'Huanhuan-Vogel', icon: '🐦', color: '#fbbf24', rank: 3 },
    { id: 'te_te', vi: 'Tệ Tệ', en: 'Bibi Winged Fox', de: 'Bibi-Flügelfuchs', icon: '🦊', color: '#f472b6', rank: 4, isElite: true },
    { id: 'du_du', vi: 'Du Du', en: 'Youyou Horned Equine', de: 'Youyou-Ross', icon: '🐎', color: '#38bdf8', rank: 3 },
    { id: 'khiet_cau', vi: 'Khiết Câu', en: 'Jiegou Split-Tail Duck', de: 'Jiegou-Ente', icon: '🦆', color: '#22c55e', rank: 3 },
    { id: 'vien_ho', vi: 'Viên Hồ', en: 'Yuanhu Horned Owl', de: 'Yuanhu-Eule', icon: '🦉', color: '#a78bfa', rank: 4 },
    { id: 'dung_dung_ngu', vi: 'Dung Dung Ngư', en: 'Yongyong Ox-Cry Fish', de: 'Yongyong-Fisch', icon: '🐟', color: '#06b6d4', rank: 3 },
    { id: 'tinh_tinh_ngu', vi: 'Tinh Tinh', en: 'Jingjing Horned Bull', de: 'Jingjing-Stier', icon: '🐂', color: '#fb923c', rank: 4 },
    { id: 'yet_thu', vi: 'Yết Thư', en: 'Yezhu Crimson-Ear Hound', de: 'Yezhu-Hund', icon: '🐺', color: '#ef4444', rank: 4 },
    { id: 'ky_tuoc', vi: 'Kỳ Tước', en: 'Qique White-Beak Sparrow', de: 'Qique-Sperling', icon: '🐦', color: '#e2e8f0', rank: 3 },
    { id: 'kham_thu_dong', vi: 'Khâm Thú', en: 'Qin Horned Panther', de: 'Qin-Panther', icon: '🐆', color: '#f43f5e', rank: 4 },
    { id: 'dung_ngu_big', vi: 'Dung Ngư', en: 'Yong Bighead Spirit Fish', de: 'Yong-Großkopf', icon: '🐟', color: '#14b8a6', rank: 3 },
    { id: 'cam_ngu', vi: 'Cảm Ngư', en: 'Gan Yellow Carp', de: 'Gan-Gelbkarpfen', icon: '🐠', color: '#facc15', rank: 3 },
    { id: 'kham_tu_ngu', vi: 'Kham Tự Ngư', en: 'Kanxu Red-Fin Fish', de: 'Kanxu-Fisch', icon: '🐟', color: '#ef4444', rank: 4 },
    { id: 'mi_ngu', vi: 'Mị Ngư', en: 'Mei Dream Fish', de: 'Mei-Traumfisch', icon: '🐠', color: '#a855f7', rank: 4 },
    { id: 'thu_ngu', vi: 'Thu Ngư', en: 'Qiu Autumn Fish', de: 'Qiu-Herbstfisch', icon: '🐟', color: '#fbbf24', rank: 3 },
    { id: 'tu_ngu', vi: 'Tử Ngư', en: 'Zi Ten-Bodied Violet Fish', de: 'Zi-Purpurfisch', icon: '🐠', color: '#c084fc', rank: 4 },
    { id: 'bac_ngu', vi: 'Bạc Ngư', en: 'Bo One-Eyed Scale Fish', de: 'Bo-Fisch', icon: '🐟', color: '#64748b', rank: 4 }
  ],
  5: [
    { id: 'kham_thu_trung', vi: 'Khâm Thú Trung Sơn', en: 'Central Qin Beast', de: 'Zentraler Qin', icon: '🐆', color: '#f59e0b', rank: 4 },
    { id: 'long_diet_trung', vi: 'Long Điệt', en: 'Longzhi Nine-Tailed Beast', de: 'Longzhi-Bestie', icon: '🦊', color: '#f43f5e', rank: 5, isElite: true },
    { id: 'yeu_dieu', vi: 'Yểu Điểu', en: 'Yao Three-Eyed Owl', de: 'Yao-Eule', icon: '🦉', color: '#a855f7', rank: 4 },
    { id: 'that_dieu', vi: 'Thất Điểu', en: 'Qi Crested Mountain Bird', de: 'Qi-Bergvogel', icon: '🦅', color: '#38bdf8', rank: 4 },
    { id: 'hoa_thu', vi: 'Hoa Thú', en: 'Hua Four-Winged Wolf', de: 'Hua-Flügelwolf', icon: '🐺', color: '#fb923c', rank: 4 },
    { id: 'linh_tich', vi: 'Linh Tích', en: 'Lingqi Spirit Wagtail', de: 'Lingqi-Bachstelze', icon: '🐦', color: '#34d399', rank: 4 },
    { id: 'van_van', vi: 'Văn Văn', en: 'Wenwen Striped Hornet-Ape', de: 'Wenwen-Wesen', icon: '🐝', color: '#facc15', rank: 4 },
    { id: 'thiet_chi', vi: 'Thiết Chi', en: 'Qiezhi Hawfinch Bird', de: 'Qiezhi-Kernbeißer', icon: '🐦', color: '#60a5fa', rank: 4 },
    { id: 'lao_lang', vi: 'Lão Lang', en: 'Lao Crimson Mane Wolf', de: 'Lao-Mähnenwolf', icon: '🐺', color: '#dc2626', rank: 5 },
    { id: 'ky_chung', vi: 'Kỳ Chủng', en: 'Qizhong One-Legged Owl', de: 'Qizhong-Eule', icon: '🦉', color: '#f97316', rank: 4 },
    { id: 'anh_thuoc', vi: 'Anh Thược', en: 'Yingshao Crimson Spoonbill', de: 'Yingshao-Löffler', icon: '🦩', color: '#fb7185', rank: 4 },
    { id: 'lan_thu', vi: 'Lân Thú', en: 'Lin Horned Wolf', de: 'Lin-Hornwolf', icon: '🐺', color: '#94a3b8', rank: 4 },
    { id: 'san_thu', vi: 'Sán Thú', en: 'Shan White-Bellied Hound', de: 'Shan-Hund', icon: '🐕', color: '#cbd5e1', rank: 4 },
    { id: 'thu_nhu', vi: 'Thư Như', en: 'Juru Earth-Marmot', de: 'Juru-Murmeltier', icon: '🦫', color: '#b45309', rank: 4 },
    { id: 'te_tuc', vi: 'Tê Tức', en: 'Xiji Horned Stag', de: 'Xiji-Hirsch', icon: '🦌', color: '#22c55e', rank: 4 },
    { id: 'ky_do_trung', vi: 'Kỳ Đồ Trung Sơn', en: 'Central Qitu Crow', de: 'Zentraler Qitu', icon: '🐦‍⬛', color: '#8b5cf6', rank: 4 },
    { id: 'van_lan', vi: 'Văn Lân', en: 'Wenlin Striped Hog', de: 'Wenlin-Eber', icon: '🐗', color: '#f59e0b', rank: 4 },
    { id: 'quy_thu', vi: 'Quỹ Thú', en: 'Gui Twin-Headed Turtle', de: 'Gui-Schildkröte', icon: '🐢', color: '#14b8a6', rank: 5 },
    { id: 'hao_ngu_trung', vi: 'Hào Ngư Trung Sơn', en: 'Hao Winged Carp', de: 'Hao-Flügelkarpfen', icon: '🐟', color: '#f97316', rank: 4 },
    { id: 'tu_tich_ngu', vi: 'Tu Tịch Ngư', en: 'Xiubi White-Beaked Fish', de: 'Xiubi-Fisch', icon: '🐠', color: '#e2e8f0', rank: 4 },
    { id: 'luan_ngu', vi: 'Luân Ngư', en: 'Lun Striped Loach', de: 'Lun-Schmerle', icon: '🐟', color: '#38bdf8', rank: 4 },
    { id: 'dang_ngu', vi: 'Đằng Ngư', en: 'Teng Red-Wing Fish', de: 'Teng-Fisch', icon: '🐠', color: '#ef4444', rank: 4 },
    { id: 'de_ngu', vi: 'Đề Ngư', en: 'Ti Four-Legged Salamander Fish', de: 'Ti-Molchfisch', icon: '🦎', color: '#a3e635', rank: 4 },
    { id: 'man_ngu', vi: 'Mẫn Ngư', en: 'Min Swift River Fish', de: 'Min-Flussfisch', icon: '🐟', color: '#22d3ee', rank: 4 },
    { id: 'dai_ngu', vi: 'Đại Ngư', en: 'Giant Spirit Sturgeon', de: 'Riesen-Geisterstör', icon: '🐋', color: '#0284c7', rank: 5, isElite: true }
  ],
  6: [
    { id: 'de_dan', vi: 'Đê Dân', en: 'Die Two-Headed Folk', de: 'Die-Volk', icon: '👥', color: '#38bdf8', rank: 5 },
    { id: 'giao_hinh_dan', vi: 'Giao Hĩnh Dân', en: 'Cross-Legged Folk', de: 'Kreuzbein-Volk', icon: '🦵', color: '#94a3b8', rank: 5 },
    { id: 'phan_thiet_dan', vi: 'Phản Thiệt Dân', en: 'Inverted-Tongue Folk', de: 'Spiegelzungen-Volk', icon: '🗣️', color: '#a78bfa', rank: 5 },
    { id: 'chu_nhieu_dan', vi: 'Chu Nhiêu Dân', en: 'Zhourao Tiny Craftsmen', de: 'Zhourao-Kleinvolk', icon: '⚒️', color: '#fbbf24', rank: 5 },
    { id: 'truong_ti_dan', vi: 'Trường Tí Dân', en: 'Long-Armed Folk', de: 'Langarm-Volk', icon: '🫳', color: '#34d399', rank: 5 },
    { id: 'de_nghieu_anh', vi: 'Đế Nghiêu Linh Đài', en: 'Emperor Yao Altar Spirit', de: 'Kaiser-Yao-Geist', icon: '👑', color: '#facc15', rank: 6, isElite: true },
    { id: 'da_thu', vi: 'Dã Thú', en: 'Wild Wilderness Guardian', de: 'Wildnis-Wächter', icon: '🦁', color: '#f97316', rank: 5 },
    { id: 'tac_xi', vi: 'Tạc Xỉ', en: 'Zaochi Chisel-Tooth Giant', de: 'Zaochi-Meißelzahn', icon: '🦷', color: '#ef4444', rank: 6, isElite: true, hasSwordStele: true, meatTrait: 'BERSERK' }
  ],
  7: [
    { id: 'tuc_than_dan', vi: 'Túc Thận Dân', en: 'Sushen Ancient Archers', de: 'Sushen-Schützen', icon: '🏹', color: '#34d399', rank: 6 },
    { id: 'truong_co_dan', vi: 'Trường Cổ Dân', en: 'Long-Legged Folk', de: 'Langbein-Volk', icon: '🦩', color: '#38bdf8', rank: 6 },
    { id: 'chu_yeu_chi_da', vi: 'Chư Yêu Chi Dã', en: 'Zhuyao Spirit Plain Birds', de: 'Zhuyao-Vögel', icon: '🦚', color: '#f472b6', rank: 6 },
    { id: 'tam_than_quoc', vi: 'Tam Thân Quốc', en: 'Three-Bodied Tribe', de: 'Dreileib-Stamm', icon: '🔱', color: '#a855f7', rank: 6, isElite: true }
  ],
  8: [
    { id: 'vo_khai_dan', vi: 'Vô Khải Dân', en: 'Wuqi Undying Clan', de: 'Wuqi-Unsterbliche', icon: '🕳️', color: '#94a3b8', rank: 6 },
    { id: 'tham_muc_dan', vi: 'Thâm Mục Dân', en: 'Deep-Eyed Folk', de: 'Tiefaugen-Volk', icon: '👀', color: '#60a5fa', rank: 6 },
    { id: 'vo_truong_dan', vi: 'Vô Trường Dân', en: 'Gutless Folk', de: 'Gedärmloses Volk', icon: '🌬️', color: '#38bdf8', rank: 6 },
    { id: 'cau_anh_dan', vi: 'Câu Anh Dân', en: 'Juying Goiter Tribe', de: 'Juying-Stamm', icon: '🪨', color: '#a8a29e', rank: 6 },
    { id: 'chuyen_huc_linh', vi: 'Chuyên Húc Cổ Đế', en: 'Emperor Zhuanxu Echo', de: 'Kaiser-Zhuanxu-Geist', icon: '👑', color: '#fbbf24', rank: 7, isElite: true, hasSwordStele: true },
    { id: 'vu_cuong_bac', vi: 'Vũ Cường Hải Thần', en: 'Yuqiang Sea Sovereign', de: 'Yuqiang Meeresgott', icon: '🌊', color: '#0ea5e9', rank: 7, isElite: true }
  ],
  9: [
    { id: 'quan_tu_quoc', vi: 'Quân Tử Quốc', en: 'Gentleman Realm Tigers', de: 'Ehrenvolk-Tiger', icon: '🐯', color: '#fbbf24', rank: 7 },
    { id: 'hac_xi_dan', vi: 'Hắc Xỉ Dân', en: 'Black-Toothed Folk', de: 'Schwarzahn-Volk', icon: '🐍', color: '#475569', rank: 7 },
    { id: 'huyen_co_dan', vi: 'Huyền Cổ Dân', en: 'Black-Thighed Folk', de: 'Schwarzschenkel-Volk', icon: '🐟', color: '#38bdf8', rank: 7 },
    { id: 'mao_dan', vi: 'Mao Dân', en: 'Feathered-Pelt Folk', de: 'Fell-Volk', icon: '🦍', color: '#d97706', rank: 7 },
    { id: 'lao_dan', vi: 'Lao Dân', en: 'Toiling Black-Bird Clan', de: 'Laomin-Stamm', icon: '🦅', color: '#64748b', rank: 7 },
    { id: 'thu_hoi', vi: 'Thụ Hợi', en: 'Shuhai World-Measurer', de: 'Shuhai Weltvermesser', icon: '🧭', color: '#34d399', rank: 7, isElite: true },
    { id: 'ti_duc_dieu', vi: 'Tỉ Dực Điểu', en: 'Biyi Twin-Winged Birds', de: 'Biyi-Zwillingsvögel', icon: '🕊️', color: '#f472b6', rank: 7, isElite: true }
  ],
  10: [
    { id: 'cong_cu_nhan', vi: 'Cống Cự Nhân', en: 'Gan Giant Ogre', de: 'Gan-Riesenoger', icon: '👹', color: '#ef4444', rank: 8, isElite: true, meatTrait: 'BERSERK' },
    { id: 'dien_duy', vi: 'Diên Duy', en: 'Yanwei Twin-Headed Serpent', de: 'Yanwei-Doppelkopfschlange', icon: '🐍', color: '#a855f7', rank: 8, isElite: true, isPoisonous: true }
  ],
  11: [
    { id: 'luc_ngo_noi', vi: 'Lục Ngô Thiên Thần', en: 'Luwu Kunlun Celestial', de: 'Luwu Himmelswächter', icon: '🐅', color: '#f59e0b', rank: 8, isElite: true },
    { id: 'anh_chieu_noi', vi: 'Anh Chiêu Thần Mã', en: 'Yingzhao Garden Keeper', de: 'Yingzhao Gartenhüter', icon: '🦁', color: '#fbbf24', rank: 8, isElite: true }
  ],
  12: [
    { id: 'con_than', vi: 'Cổn (Hoàng Hùng)', en: 'Gun Yellow-Bear Spirit', de: 'Gun Gelbbär-Geist', icon: '🐻', color: '#eab308', rank: 9, isElite: true },
    { id: 'chich_quy', vi: 'Quỷ Đấu (Chích)', en: 'Chi One-Legged Goblin', de: 'Chi-Dämon', icon: '👺', color: '#ef4444', rank: 8 },
    { id: 'tuong_lieu_noi', vi: 'Tương Liễu Bắc Hải', en: 'Northern Xiangliu Remnant', de: 'Nördlicher Xiangliu', icon: '🐍', color: '#22c55e', rank: 9, isPoisonous: true },
    { id: 'ap_du_noi', vi: 'Áp Dũ Bắc Minh', en: 'Abyssal Yayu Beast', de: 'Abgrund-Yayu', icon: '🐉', color: '#a855f7', rank: 9, soulShatterSkill: true }
  ],
  13: [
    { id: 'ly_ngu', vi: 'Lý Ngư Linh Thú', en: 'Spirit Dragon Carp', de: 'Geister-Drachenkarpfen', icon: '🎏', color: '#f97316', rank: 9 },
    { id: 'than_long_dong', vi: 'Thần Long Đông Hải', en: 'Eastern Sea Azure Dragon', de: 'Ostmeer-Azurdrache', icon: '🐉', color: '#38bdf8', rank: 10, isBoss: true, hasSwordStele: true },
    { id: 'than_xa_dong', vi: 'Cự Xà Đông Hải', en: 'Eastern Sea Serpent', de: 'Ostmeer-Schlange', icon: '🐍', color: '#22c55e', rank: 9, isPoisonous: true },
    { id: 'huyen_quy_dong', vi: 'Huyền Quy Thái Cổ', en: 'Ancient Black Tortoise', de: 'Uralte Schwarze Schildkröte', icon: '🐢', color: '#0ea5e9', rank: 10, isElite: true },
    { id: 'thu_ngu_dong', vi: 'Thủ Ngư', en: 'Shou Horned Sea Fish', de: 'Shou-Meeresfisch', icon: '🐡', color: '#14b8a6', rank: 9 },
    { id: 'ke_mong', vi: 'Kế Mông', en: 'Jimeng Dragon-Headed Rain God', de: 'Jimeng Regengott', icon: '⛈️', color: '#60a5fa', rank: 10, isBoss: true, meatTrait: 'DIVINE' }
  ],
  14: [
    { id: 'de_tuan_dong', vi: 'Đế Tuấn Đông Hoang', en: 'Di Jun Eastern Sovereign', de: 'Di Jun Östlicher Herrscher', icon: '👑', color: '#facc15', rank: 11, isElite: true },
    { id: 'quy_thu_hoang', vi: 'Quỳ Thú Đại Hoang', en: 'Wei Horned Wilderness Beast', de: 'Wei-Wildnisbestie', icon: '🐃', color: '#a8a29e', rank: 10 },
    { id: 'ngo_toc', vi: 'Ngô Tộc', en: 'Wu Ancient Warrior Clan', de: 'Wu-Kriegerstamm', icon: '⚔️', color: '#38bdf8', rank: 10 },
    { id: 'vuong_hoi', vi: 'Vương Hợi', en: 'Wanghai Two-Bird Hero', de: 'Wanghai Vogel-Held', icon: '🦅', color: '#fbbf24', rank: 10 },
    { id: 'khuyen_nhung', vi: 'Khuyển Nhung', en: 'Quanrong White-Dog Tribe', de: 'Quanrong-Stamm', icon: '🐺', color: '#f8fafc', rank: 10 },
    { id: 'tam_than_dong', vi: 'Tam Thân Đại Hoang', en: 'Eastern Three-Bodied Giant', de: 'Östlicher Dreileib-Riese', icon: '🔱', color: '#a855f7', rank: 10 },
    { id: 'dai_nhan_dong', vi: 'Đại Nhân Đông Hoang', en: 'Eastern Colossal Giant', de: 'Östlicher Koloss', icon: '🗿', color: '#f97316', rank: 10 },
    { id: 'tieu_nhan_dong', vi: 'Tiểu Nhân (Tịnh Nhân)', en: 'Jingren Tiny Spirit Folk', de: 'Jingren-Kleinvolk', icon: '✨', color: '#34d399', rank: 10 },
    { id: 'le_ngu_thi', vi: 'Lê Ngư Chi Thi', en: 'Liyu Sea-Fish Corpse Deity', de: 'Liyu-Meeresgottheit', icon: '🐟', color: '#06b6d4', rank: 11, isElite: true, soulShatterSkill: true }
  ],
  15: [
    { id: 'du_than', vi: 'Dư Thần', en: 'Yu Southern Horizon Deity', de: 'Yu Südgottheit', icon: '☀️', color: '#fbbf24', rank: 10 },
    { id: 'phong_than', vi: 'Phong Thần', en: 'Feng Southern Gale Spirit', de: 'Feng Sturmgeist', icon: '🌪️', color: '#38bdf8', rank: 10 },
    { id: 'tam_than_nam', vi: 'Tam Thân Nam Hoang', en: 'Southern Three-Bodied Folk', de: 'Südlicher Dreileib-Stamm', icon: '🔱', color: '#a855f7', rank: 10 },
    { id: 'quy_ngu_quoc', vi: 'Quý Ngu Quốc', en: 'Jiyu Sacred Pheasant Clan', de: 'Jiyu-Stamm', icon: '🦚', color: '#f472b6', rank: 10 },
    { id: 'vu_dan_nam', vi: 'Vũ Dân Quốc', en: 'Southern Winged Nation', de: 'Südliches Geflügeltes Reich', icon: '🪽', color: '#60a5fa', rank: 10 },
    { id: 'doanh_dan', vi: 'Doanh Dân Quốc', en: 'Yingmin Bird-Beast Clan', de: 'Yingmin-Stamm', icon: '🐦', color: '#34d399', rank: 10 },
    { id: 'bat_tu_quoc', vi: 'Bất Tử Quốc', en: 'Immortals of the South', de: 'Unsterbliche des Südens', icon: '✨', color: '#22c55e', rank: 11, isElite: true },
    { id: 'de_dan_nam', vi: 'Đê Dân Nam Hoang', en: 'Southern Die Tribe', de: 'Südlicher Die-Stamm', icon: '👥', color: '#94a3b8', rank: 10 },
    { id: 'tieu_nghieu', vi: 'Tiêu Nghiêu Dân', en: 'Jiaoyao Winged Pygmies', de: 'Jiaoyao-Zwerge', icon: '🪶', color: '#fbbf24', rank: 10 },
    { id: 'hoan_dau_nam', vi: 'Hoan Đầu Nam Hoang', en: 'Southern Huantou Tribe', de: 'Südlicher Huantou', icon: '🦜', color: '#f97316', rank: 10 },
    { id: 'truong_ti_nam', vi: 'Trường Tí Nam Hoang', en: 'Southern Long-Armed Folk', de: 'Südliches Langarm-Volk', icon: '🫳', color: '#14b8a6', rank: 10 },
    { id: 'truong_hoang', vi: 'Trương Hoằng Quốc', en: 'Zhanghong Fish-Capture Clan', de: 'Zhanghong-Stamm', icon: '🎣', color: '#0ea5e9', rank: 10 }
  ],
  16: [
    { id: 'truong_hinh', vi: 'Trường Hĩnh Quốc', en: 'Long-Shinned Tribe', de: 'Langbein-Reich', icon: '🦩', color: '#38bdf8', rank: 11 },
    { id: 'tay_chu_quoc', vi: 'Tây Chu Quốc', en: 'Western Zhou Spirit Guardians', de: 'Westzhou-Wächter', icon: '🛡️', color: '#fbbf24', rank: 11 },
    { id: 'thien_dan', vi: 'Thiên Dân Quốc', en: 'Celestial Four-Bird Clan', de: 'Himmelsvolk', icon: '🦅', color: '#34d399', rank: 11 },
    { id: 'bac_dich', vi: 'Bắc Địch Quốc', en: 'Northern Di White-Tiger Riders', de: 'Beidi-Tigerreiter', icon: '🐯', color: '#e2e8f0', rank: 11 },
    { id: 'oc_dan', vi: 'Ốc Dân Quốc', en: 'Fertile Land Phoenix Keepers', de: 'Womin-Phönixhüter', icon: '🦚', color: '#f472b6', rank: 11 },
    { id: 'nu_tu_quoc', vi: 'Nữ Tử Quốc', en: 'Kingdom of Maidens', de: 'Reich der Frauen', icon: '🌸', color: '#fb7185', rank: 11 },
    { id: 'truong_phu_quoc', vi: 'Trượng Phu Quốc', en: 'Kingdom of Gentlemen Warriors', de: 'Reich der Männer', icon: '⚔️', color: '#60a5fa', rank: 11 },
    { id: 'hien_vien_quoc', vi: 'Hiên Viên Quốc', en: 'Xuanyuan Dragon-Tortoise Realm', de: 'Xuanyuan-Reich', icon: '🐉', color: '#facc15', rank: 11, isElite: true },
    { id: 'han_hoang', vi: 'Hàn Hoang Quốc', en: 'Frozen Wilderness Clan', de: 'Frostwildnis-Reich', icon: '❄️', color: '#38bdf8', rank: 11, meatTrait: 'FROST' },
    { id: 'tho_ma', vi: 'Thọ Ma Quốc', en: 'Shouma Serpent Tamers', de: 'Shouma-Stamm', icon: '🐍', color: '#22c55e', rank: 11, isPoisonous: true },
    { id: 'cai_son', vi: 'Cái Sơn Quốc', en: 'Gaishan Nine-Colored Bird Clan', de: 'Gaishan-Reich', icon: '🦜', color: '#a855f7', rank: 11 },
    { id: 'thi_nhan', vi: 'Thị Nhân Quốc', en: 'Diren Merfolk Kingdom', de: 'Diren-Meervolk', icon: '🧜', color: '#06b6d4', rank: 11 },
    { id: 'phuong_dieu_tay', vi: 'Phượng Điểu Tây Hoang', en: 'Western Sovereign Phoenix', de: 'Westlicher Phönix', icon: '🔥', color: '#f97316', rank: 12, isBoss: true, meatTrait: 'FIERY' }
  ],
  17: [
    { id: 'cuong_bac', vi: 'Cương Thần', en: 'Qiang Storm Spirit', de: 'Qiang-Sturmgeist', icon: '⚡', color: '#38bdf8', rank: 11 },
    { id: 'phuong_bac', vi: 'Phượng Bắc Hoang', en: 'Northern Frost Phoenix', de: 'Nördlicher Eisphönix', icon: '🦚', color: '#60a5fa', rank: 11 },
    { id: 'luong_bac', vi: 'Lương Thần', en: 'Liang Northern Deity', de: 'Liang-Gottheit', icon: '🛡️', color: '#fbbf24', rank: 11 },
    { id: 'nhung_bac', vi: 'Nhung Chiến Linh', en: 'Rong War Spirit', de: 'Rong-Kriegsgeist', icon: '⚔️', color: '#ef4444', rank: 11 },
    { id: 'vu_su_bac', vi: 'Vũ Sư', en: 'Yushi Master of Rain', de: 'Yushi Regengott', icon: '🌧️', color: '#0ea5e9', rank: 11, isElite: true },
    { id: 'huyen_xa_bac', vi: 'Huyền Xà', en: 'Black Primordial Serpent', de: 'Schwarze Urschlange', icon: '🐍', color: '#475569', rank: 11, isPoisonous: true },
    { id: 'huyen_ho_bac', vi: 'Huyền Hồ', en: 'Black Spirit Fox', de: 'Schwarzer Geisterfuchs', icon: '🦊', color: '#a855f7', rank: 11 },
    { id: 'huyen_dieu_bac', vi: 'Huyền Điểu', en: 'Black Swallow Ancestor', de: 'Schwarze Ahnschwalbe', icon: '🐦‍⬛', color: '#94a3b8', rank: 11 },
    { id: 'tuc_than_thi', vi: 'Túc Thận Thị', en: 'Sushen Northern Wardens', de: 'Sushen-Wächter', icon: '🏹', color: '#34d399', rank: 11 },
    { id: 'bac_te_quoc', vi: 'Bắc Tề Quốc', en: 'Northern Qi Horse-Trainers', de: 'Nord-Qi-Volk', icon: '🐎', color: '#fb923c', rank: 11 },
    { id: 'thuy_chau', vi: 'Thủy Châu Quốc', en: 'Shizhou Dawn Guardians', de: 'Shizhou-Volk', icon: '🌅', color: '#f59e0b', rank: 11 },
    { id: 'mao_dan_quoc', vi: 'Mao Dân Quốc', en: 'Northern Furred Nation', de: 'Nördliches Fellvolk', icon: '🦍', color: '#92400e', rank: 11 },
    { id: 'dam_nhi', vi: 'Đam Nhĩ Quốc', en: 'Daner Pierced-Ear Clan', de: 'Daner-Stamm', icon: '👂', color: '#a8a29e', rank: 11 },
    { id: 'vo_truong_quoc', vi: 'Vô Trường Quốc', en: 'Northern Gutless Nation', de: 'Nördliche Gedärmlose', icon: '🌬️', color: '#38bdf8', rank: 11 },
    { id: 'tham_muc_bac', vi: 'Thâm Mục Bắc Hoang', en: 'Northern Deep-Eyed Folk', de: 'Nördliches Tiefaugenvolk', icon: '👁️', color: '#60a5fa', rank: 11 },
    { id: 'khuyen_nhung_bac', vi: 'Khuyển Nhung Quốc', en: 'Northern Hound Warriors', de: 'Nord-Hundekrieger', icon: '🐺', color: '#e2e8f0', rank: 11 },
    { id: 'nguu_le', vi: 'Ngưu Lê Quốc', en: 'Niuli One-Legged Ox-Folk', de: 'Niuli-Volk', icon: '🐂', color: '#b45309', rank: 11 },
    { id: 'cuu_dau_dieu', vi: 'Cửu Đầu Điểu', en: 'Nine-Headed Demon Bird', de: 'Neunköpfiger Dämonenvogel', icon: '🦅', color: '#dc2626', rank: 12, isBoss: true, soulShatterSkill: true, meatTrait: 'CORRUPT' }
  ],
  18: [
    { id: 'thanh_thu', vi: 'Thanh Thú', en: 'Azure Guardian Beast', de: 'Azur-Wächterbestie', icon: '🦁', color: '#38bdf8', rank: 11 },
    { id: 'thuy_dieu', vi: 'Thúy Điểu', en: 'Emerald Kingfisher Spirit', de: 'Smaragdvogel', icon: '🐦', color: '#10b981', rank: 11 },
    { id: 'khong_dieu', vi: 'Khổng Điểu', en: 'Celestial Peacock', de: 'Himmelspfau', icon: '🦚', color: '#22d3ee', rank: 11 },
    { id: 'e_dieu', vi: 'Ế Điểu', en: 'Yi Five-Colored Plume Bird', de: 'Yi-Federvogel', icon: '🦜', color: '#f472b6', rank: 11 },
    { id: 'huyen_dieu_noi', vi: 'Huyền Điểu Hải Nội', en: 'Black Sacred Swallow', de: 'Schwarze Schwalbe', icon: '🐦‍⬛', color: '#64748b', rank: 11 },
    { id: 'huyen_xa_noi', vi: 'Huyền Xà Hải Nội', en: 'Inland Sea Black Serpent', de: 'Binnenmeer-Schlange', icon: '🐍', color: '#22c55e', rank: 11, isPoisonous: true },
    { id: 'huyen_ho_noi', vi: 'Huyền Hồ Hải Nội', en: 'Inland Sea Black Fox', de: 'Binnenmeer-Schwarzfuchs', icon: '🦊', color: '#a855f7', rank: 11 },
    { id: 'linh_duong', vi: 'Linh Dương', en: 'Lingyang Horned Spirit Ram', de: 'Lingyang-Geisterwidder', icon: '🐏', color: '#fbbf24', rank: 11 },
    { id: 'con_noi', vi: 'Cổn', en: 'Gun Stealer of Breath-Soil', de: 'Gun der Dammbauer', icon: '🪨', color: '#b45309', rank: 11 },
    { id: 'co_than', vi: 'Cổ Thần', en: 'Gu Zhongshan Dragon-Human', de: 'Gu-Drachenwesen', icon: '🐉', color: '#f97316', rank: 11 },
    { id: 'dien_than', vi: 'Diên Thần', en: 'Yan Inventor Spirit', de: 'Yan-Geist', icon: '🛠️', color: '#94a3b8', rank: 11 },
    { id: 'thu_than', vi: 'Thù Thần', en: 'Shu Halberd Deity', de: 'Shu-Hellebardengott', icon: '🔱', color: '#ef4444', rank: 11, hasSwordStele: true },
    { id: 'ngu_hao', vi: 'Ngu Hào', en: 'Yuhao Eastern Sea Guardian', de: 'Yuhao-Ostseehüter', icon: '🌊', color: '#0284c7', rank: 11 },
    { id: 'dam_luong', vi: 'Dâm Lương', en: 'Yinliang Abyss Spirit', de: 'Yinliang-Abgrundgeist', icon: '🌀', color: '#8b5cf6', rank: 11 },
    { id: 'phien_ngu', vi: 'Phiên Ngu', en: 'Panyu Boat-Maker Ancestor', de: 'Panyu-Ahnherr', icon: '⛵', color: '#14b8a6', rank: 11 },
    { id: 'he_trong', vi: 'Hề Trọng', en: 'Xizhong Chariot Ancestor', de: 'Xizhong-Wagenmeister', icon: '🛞', color: '#fbbf24', rank: 11 },
    { id: 'thieu_hao_noi', vi: 'Thiếu Hạo Hải Nội', en: 'Shaohao Azure Sovereign', de: 'Shaohao-Herrscher', icon: '👑', color: '#e2e8f0', rank: 11 },
    { id: 'ban_than', vi: 'Ban Thần', en: 'Ban Bow & Arrow Forger', de: 'Ban-Bogenschmied', icon: '🏹', color: '#fb923c', rank: 11 },
    { id: 'yen_long', vi: 'Yến Long', en: 'Yanlong Lyre Deity', de: 'Yanlong-Musikgott', icon: '🪕', color: '#f472b6', rank: 11 },
    { id: 'thuc_quan_noi', vi: 'Thúc Quân Hải Nội', en: 'Shujun Plough Sovereign', de: 'Shujun-Pflugmeister', icon: '🌾', color: '#22c55e', rank: 11 },
    { id: 'hau_tac', vi: 'Hậu Tắc', en: 'Houji Sovereign of Grain', de: 'Houji Korngott', icon: '🌾', color: '#facc15', rank: 12, isElite: true, meatTrait: 'DIVINE' }
  ]
};
