# Changelog

All notable changes to the Overmortal Xianxia Cultivation application are documented in this file.

## [ver 01.0.0] - 2026-12-26 (Tổng Hợp Toàn Bộ Phiên Làm Việc)

### Added
- **Lục Đại Thuộc Tính & 18 Nguyên Tố Tu Tiên (`src/features/stats/types.ts`, `src/features/stats/elements.ts`, `src/features/stats/entity-stats.ts`, `src/components/EntityStatInspectModal.tsx`)**:
  - Thiết lập 6 chỉ số gốc (**Tinh Thần Lực**, **Phản Ứng Thần Kinh**, **Cường Độ Tế Bào**, **Khí Hải**, **Thông Tuệ**, **May Mắn**) dẫn xuất đầy đủ chỉ số phụ về công/thủ, xuyên kháng, sinh lực/chân nguyên, bạo kích, tốc độ, né tránh, phản đòn, kháng thiên kiếp, rơi đồ, tu luyện, ngộ đạo, luyện đan/rèn khí và linh thú.
  - Bổ sung hệ thống **18 nguyên tố Tu Tiên**:
    - 7 nguyên tố cơ bản: **Hỏa, Thủy, Thổ, Phong, Lôi, Âm, Dương**.
    - 11 nguyên tố dung hợp / cao cấp: **Mộc** (Thổ + Thủy), **Băng / Hàn** (Thủy + Phong), **Dung / Dung Nham** (Hỏa + Thổ), **Phí / Hơi Nóng** (Hỏa + Thủy), **Chước / Chước Nhiệt** (Hỏa + Phong), **Lam / Lôi Thủy** (Thủy + Lôi), **Bộc / Bộc Liệt** (Thổ + Lôi), **Từ / Từ Lực** (Phong + Thổ), **Viêm / Chân Hỏa** (Hỏa bậc cao), **Trần / Trần Độn** (Hỏa + Thổ + Phong), **Âm Dương** (Âm + Dương).
  - Bổ sung hộp thoại soi chi tiết bảng chỉ số (`EntityStatInspectModal.tsx`) dùng chung cho nhân vật, linh thú, yêu thú, NPC tông môn và thực thể du ngoạn.
- **Cân Bằng Hấp Thụ Linh Khí & Đường Cong Mỏi Vận Khí Chu Thiên (`src/features/cultivation/breath-balance.ts`)**:
  - Giảm **60%** tốc độ hấp thụ linh khí bị động (`0.40x`) đồng bộ trên Động Phủ, Bản Đồ, Offline và Bế Quan.
  - Thêm cơ chế giảm dần hiệu suất khi nhấp liên tục **Vận Khí Chu Thiên** (`10 → 50% | 50 → 25% | 100 → 12.5% | 150 → 6.25% | 200 → 3.125% | 500 → 1.5625% | 1000 → 0.78125% | 5000 → 0%`), tự động hồi lại **100%** sau **10 giây** ngưng nhấp.
- **Lĩnh Ngộ Công Pháp Từng Tầng & Giới Hạn Theo Lõi (`src/features/techniques/techniqueSystem.ts`, `src/features/techniques/techniqueQuizBank.ts`, `src/components/TechniqueLayerQuizModal.tsx`, `src/components/TechniqueForgetModal.tsx`)**:
  - Mỗi tầng công pháp phải tham ngộ riêng biệt qua ngân hàng câu hỏi động theo **Hệ, Loại và Tầng** công pháp (phản hồi tức thì).
  - Trả lời sai bị tạm chờ **10 giây** và mất **25% Đạo Điểm** của lượt tham ngộ đó.
  - Giới hạn số công pháp học được theo cảnh giới của **từng lõi riêng biệt** (Pháp / Thể / Khí / Hồn): công thức `2 + majorIndex` ô (tối đa **9 ô/lõi** ở cảnh giới cao nhất); lõi đang khóa không mở thêm ô mới.
  - Bổ sung hộp thoại chọn bỏ công pháp cũ (`TechniqueForgetModal.tsx`) — xóa vĩnh viễn không hoàn lại tài nguyên khi muốn học công pháp mới lúc đã đầy ô.
- **Đan Dược Tư Chất 5 Bậc & Quy Đổi Lượt Roll Thiên Mệnh (`src/features/providence/aptitudeSystem.ts`)**:
  - Ra mắt 5 bậc đan dược tăng tiến độ Tư Chất theo phần trăm: **Tẩy Tủy Lộ (+2%)**, **Khải Linh Đan (+4%)**, **Ngộ Căn Đan (+6%)**, **Tố Thể Tiên Đan (+8%)**, **Hỗn Độn Đạo Quả Đan (+10%)**; tích đủ **100%** tăng **+1 điểm Tư Chất**, trần tối đa **+5 điểm (500%)** (vẫn cho giữ đan dư trong túi nhưng chặn ăn vượt trần).
  - **Quy đổi 1 lần lượt roll Thiên Mệnh còn lại** ngay khi Thiên Mệnh bị khóa (đã bắt đầu tu luyện) thành vũ khí khởi đầu 6 bậc:
    - `> 100 lượt`: **Tiên Phẩm** — Hồng Mông Khai Thiên Kiếm
    - `81–100 lượt`: **Thiên Phẩm** — Cửu Tiêu Thiên Lôi Kiếm
    - `61–80 lượt`: **Địa Phẩm** — Trấn Nhạc Huyền Trọng Kiếm
    - `41–60 lượt`: **Huyền Phẩm** — Thanh Sương Huyền Thiết Kiếm
    - `21–40 lượt`: **Hoàng Phẩm** — Kim Phong Trường Kiếm
    - `1–20 lượt`: **Phàm Phẩm** — Tinh Cương Nhập Môn Kiếm
  - Bổ sung nguồn nhận/mua đan Tư Chất ở **Kỳ Trân Các**, **Phường Thị** và rơi tại **Du Ngoạn** thay thế lượt roll cũ sau khi đã khóa.
- **Hệ Thống Phẩm Cấp Thống Nhất 6 Bậc × 4 Tiểu Phẩm (`src/features/stats/qualitySystem.ts`)**:
  - Chuẩn hóa toàn bộ đan dược, bản vẽ, vũ khí, trang bị, linh chủng, bí tịch và công pháp (trừ cảnh giới và cấp bậc yêu thú) theo 6 đại phẩm: **Phàm → Hoàng → Huyền → Địa → Thiên → Tiên**, mỗi bậc kèm 4 tiểu phẩm **Hạ · Trung · Thượng · Cực**.
  - Hỗ trợ quy đổi tương thích ngược từ hệ phẩm cấp 5 bậc cũ và 9 bậc công pháp cũ; đồng bộ màu sắc, nhãn phẩm cấp và giá bán lại trên `ItemArtwork.tsx`, `DongfuProfile.tsx`, `SectMarketplace.tsx`, `pavilionCatalog.ts` và `techniqueSystem.ts`.
- **Tàng Kinh Các & Tái Thiết Kế Tàng Bảo Các (`src/features/sects/scripturePavilion.ts`, `src/components/ScripturePavilion.tsx`, `src/components/SectMarketplace.tsx`)**:
  - Chia **Tàng Bảo Các** thành 2 khu vực rõ ràng: **Tàng Kinh Các** (mặc định mở) và **Tàng Bảo Các (Vật Phẩm)**.
  - **Số tầng động 2–6 tầng** tùy bậc tông môn (mỗi tầng ứng 1 đại phẩm từ Phàm đến Tiên); mỗi tầng yêu cầu **Thân phận đệ tử + Tư chất + Cảnh giới cao nhất** và hiển thị rõ điều kiện còn thiếu.
  - **Công pháp hấp thụ khí huyết cho đệ tử mới**: miễn phí **1 lần mỗi khi gia nhập tông môn mới** (`sectJoinInstanceId`), hoạt động theo nguyên tắc công pháp hô hấp kích hoạt hấp thụ linh khí; đa dạng nguyên tố mở rộng theo bậc tông môn, có gắn nhãn **Đề xuất** và **tự động ẩn ngay** sau khi nhận.
  - **Thư viện công pháp tông môn phân loại 4 nhóm**: **Công Kích**, **Phòng Ngự**, **Thân Pháp**, **Hỗ Trợ**; nhận bằng Điểm Cống Hiến + thân phận (có kiểm tra giới hạn ô theo lõi). Sau khi nhận sẽ hiện nhãn **Đã nhận** và vô hiệu hóa nút nhận.
  - **Cống hiến công pháp cá nhân**: chọn công pháp đã học để cống hiến (xóa vĩnh viễn khỏi bản thân kèm hộp thoại xác nhận và xem trước phần thưởng), đưa công pháp hiển thị trực tiếp bên trong Tàng Kinh Các và nhận **Điểm Cống Hiến + Linh Thạch + Uy Vọng tông môn**.

### Changed
- **Điểm Danh Hằng Ngày (`App.tsx`)**: Trước khi khóa Thiên Mệnh nhận **5 lượt quay Thiên Mệnh miễn phí/ngày**; sau khi khóa chuyển sang nhận **1 Tẩy Tủy Lộ (+2% Tư Chất)/ngày**.
- **Kỳ Trân Các (`PaymentShopModal.tsx`)**: Trước khi khóa Thiên Mệnh bán lượt roll Thiên Mệnh; sau khi khóa chuyển sang bán **gói đan Tư Chất** và hiển thị tiến độ cộng thêm (`+X/5 · Y/500%`).
- **Gia Nhập Tông Môn (`App.tsx`)**: Cấp mã đợt gia nhập mới (`sectJoinInstanceId`) thay vì tự tặng bí tịch hô hấp sẵn, chuyển luồng chọn công pháp hấp thụ khí huyết vào trực tiếp trong Tàng Kinh Các.
- **Động Phủ & Vật Phẩm (`DongfuProfile.tsx`, `ItemArtwork.tsx`, `pavilionCatalog.ts`)**: Tinh gọn giao diện Động Phủ, loại bỏ mô tả phẩm cấp kiểu cũ (Thường / Không Phổ Thông / Hiếm / Sử Thi / Truyền Thuyết) và chấm trang trí góc trên khung vật phẩm, đồng bộ nhãn phẩm cấp 6×4 và giá bán thống nhất.
- **Ngôn Ngữ & Bản Địa Hóa**: Đầy đủ tiếng Việt (`vi`), tiếng Anh (`en`) và tiếng Đức (`de`) cho toàn bộ tính năng mới, đảm bảo sạch hoàn toàn ký tự Hán tự trong phần cập nhật.

### Removed
- Xóa toàn bộ phần thưởng cộng lượt roll Thiên Mệnh sau khi nhân vật đã khóa Thiên Mệnh.
- Loại bỏ việc tự động phát bí tịch hô hấp cố định khi gia nhập tông môn để đệ tử tự chọn trong Tàng Kinh Các.

### Fixed
- Khắc phục lỗi kiểu dữ liệu `unknown` khi duyệt danh sách lõi trong luồng điểm danh hằng ngày (`App.tsx`).
- Sửa lỗi tham chiếu thuộc tính `minRealmRequired` không tồn tại trên bản đồ du ngoạn (`journeyData.ts` → `minHighestMajor`).
- Sửa lỗi khai báo thuộc tính vật phẩm khi tạo vũ khí khởi đầu quy đổi từ lượt roll (`aptitudeSystem.ts`: `bonus` → `stats`, bổ sung `weaponKind: 'SWORD'`).
- Sửa các lỗi TypeScript trong luồng Tàng Kinh Các: bổ sung import kiểu `Technique`, đồng bộ chữ ký hàm `getCoreTechniqueSlotsStatus` và trường `.capacity`, sửa cách suy luận nguyên tố đề xuất từ thông tin linh căn thay vì trường `.element` không tồn tại.

## [1.1.2] - 2026-10-06 (Fix Runtime TypeError on awakeningStages & LPC Catalog Lookups +0.0.1)

### Fixed
- **Resolved `TypeError: Cannot read properties of undefined (reading 'find')`**:
  - Added optional chaining and `Array.isArray()` guards to `awakeningStages.find()` in `DongfuProfile.tsx`.
  - Added null/undefined safety guards to `findLpcItem()`, `getCategoryItems()`, `cycleCategoryAsset()`, and `cycleCategoryVariant()` in `lpcCatalogHelper.ts` and `lpc-sprites-loader.ts`.

## [1.1.1] - 2026-10-06 (lpc-sprites-loader Utility & Page 1 Asset Cycling Controls +0.0.1)

### Added
- **`lpc-sprites-loader` Utility (`src/utils/lpc-sprites-loader.ts`)**:
  - Built dedicated utility module providing `LPC_PAGE1_CATEGORIES`, `LPC_ALL_CATEGORIES`, `cycleCategoryAsset()`, and `cycleCategoryVariant()`.
- **Page 1 Two-Column Layout & Asset Cyclers (`CharacterCreationScreen.tsx`)**:
  - Left column: Combined character preview with live Universal LPC 2D Canvas Engine.
  - Right column: Interactive asset cycling controls (Hair, Eyes, Eyebrows, Nose, Beards, Ears/Horns) with next/prev buttons for both asset styles and color variants.

## [1.1.0] - 2026-10-06 (Full LPC Spritesheets Asset Extraction & 3-Step Wizard Refactor +0.1.0)

### Added
- **Extracted All Universal LPC Spritesheets into `/assets`**:
  - Extracted all 600+ official sprite definitions and PNG spritesheets into `/assets` (`public/assets/spritesheets`, `public/assets/sheet_definitions`, and `public/assets/lpc_catalog.json`).
  - Cataloged 88 Hair styles, 58 Hats & Headwear, 49 Torso & Clothes, 44 Weapons & Shields, 31 Accessories, 22 Legs & Pants, 17 Capes & Back, 14 Ears & Horns, 13 Beard & Mustache styles, 12 Shoes & Boots, and all Skin Tones/Eye colors.
- **Unrestricted LPC Asset Selector Settings**:
  - Built comprehensive selectors based directly on available assets in `/assets` without artificial theme restrictions.
- **3-Step Character Creation Wizard**:
  - **Trang 1**: Đạo hiệu, Giới tính, Khuôn mặt (Tóc, Mắt, Lông mày, Mũi, Râu, Tai/Sừng) với Overview bên trái & Điều chỉnh bên phải.
  - **Trang 2**: Ngoại hình (Màu da, Thân hình, Y phục, Quần, Giày, Mũ, Vũ khí, Phụ kiện) với Overview bên trái & Điều chỉnh bên phải.
  - **Trang 3**: Định hướng tu lộ (Magicka, Body, Soul, Sword) & Trạng thái thiên mệnh (Four Core Panel & Destiny Roll).

## [1.0.1] - 2026-10-06 (Official Universal LPC Spritesheet Backend Integration +0.0.1)

### Changed
- **Official Universal LPC Spritesheet Backend Integration (`LpcAvatarPreview.tsx`)**:
  - Connected the 2D Canvas Compositor directly to official Universal LPC Spritesheet PNG assets (`https://sanderfrenken.github.io/Universal-LPC-Spritesheet-Character-Generator/spritesheets/` and raw GitHub CDN mirrors).
  - Dynamically fetches, preloads, and composite-renders standard 64x64 LPC asset PNG layers (*body, head, eyes, shirts/robes, pants, shoes, and hair*) with pixel-perfect smoothing disabled.
  - Slices standard LPC 64x64 frame coordinates across 4 directions (*Front, Left, Right, Back*) for live portrait and full-body previews.


### Added
- **3-Step Character Creation Wizard (`CharacterCreationScreen.tsx`)**:
  - **Trang 1 (Dung Mạo & Tướng Mạo - Identity & Facial Features)**:
    - Left Column: Live interactive **Universal LPC Avatar Preview** in Portrait mode with particle aura, zoom controls, and 4-direction rotation.
    - Right Column: Dao name input with randomizer, gender selection (Nam Tu / Nữ Tu), 6 Tiên Hiệp Hair Styles + 10 Hair Color swatches, 4 Eye Styles + 10 Eye Iris Color swatches, 4 Nose Contour styles, 4 Mouth & Expression styles.
  - **Trang 2 (Thể Trạng & Ngoại Hình - Body & Physique)**:
    - Left Column: Live **Universal LPC Avatar Preview** in Full Body mode with stature summary.
    - Right Column: 10 Cultivation Skin Tones (Bạch Ngọc, Tuyết Băng, Hoàng Thổ, Đồng Cổ, Cương Cốt, Hắc Lôi, Huyền Thiết, Tử Kim, Huyết Phách, Thanh Băng), 4 Body Builds (Tiêu Chuẩn, Thanh Mảnh, Cường Tráng, Vạm Vỡ), and 6 Starter Daoist Robe styles.
  - **Trang 3 (Tiên Duyên & Thiên Mệnh - Cultivation Path & Destiny)**:
    - Left Column: Final character dossier with custom avatar portrait and attributes.
    - Right Column: Four-Core Cultivation Path Selection (`Pháp Tu`, `Thể Tu`, `Khí Tu`, `Hồn Tu`), 10-Branch Initial Destiny Live Grid, 5-Rolls Luận Mệnh Đài Popup Modal trigger, and final Dao World entry submission.
- **Universal LPC Avatar Canvas Engine (`LpcAvatarPreview.tsx`)**:
  - Built-in layered 2D pixel-art renderer with crisp pixelated scaling, idle breathing animation, floating spiritual motes, 4-direction sprite rotation (Front, Left, Right, Back), and portrait/full-body zoom modes.
  - Integrated customized character appearance into `CultivatorState.appearance` and live rendering in `DongfuProfile.tsx`.

## [0.9.1] - 2026-10-06 (Fix Character Deletion & Elimination of Default Character Fallback +0.0.1)

### Fixed
- **Resolved Character Deletion & Main Map Redirection Loop (`App.tsx`, `CharacterCreationScreen.tsx`)**:
  - Eliminated hardcoded fallback cultivator state (`Lý Huyền Cơ`) that was persisting in state and rewriting into `localStorage` upon re-renders.
  - Added strict `null` state initialization for `cultivator` when no character profile exists in cloud Firestore or local storage.
  - Updated `handleConfirmDeleteCharacter` to cleanly wipe Cloud Firestore document, clear user-specific and global `localStorage` keys, nullify in-memory state, and switch directly to `CharacterCreationScreen`.
  - Guarded application routing so that uncreated/deleted characters strictly render `CharacterCreationScreen` without the option to cancel or navigate to the World Map (`Bản Đồ Tu Tiên`).
  - Decoupled `appLanguage` persistence from `cultivator` object into dedicated `overmortal_language` storage, ensuring language preference persists across character creations and deletions in Vietnamese, English, and German.


### Added
- **Full Tứ Đại Tu Lộ 4-Core Selection in Character Creation (`CharacterCreationScreen.tsx`)**:
  - Expanded character creation path selection from 2 paths to all **Tứ Đại Tu Lộ (4 Cores)**:
    1. **Pháp Tu (法修 - `PHAP_TU`)**: Chân Nguyên tụ khí, tiên pháp viễn trình.
    2. **Thể Tu (体修 - `THE_TU`)**: Tôi luyện gân cốt, sinh lực vô tận, cận chiến bá đạo.
    3. **Khí Tu (器修 - `KHI_TU`)**: Nuôi dưỡng bản mệnh pháp bảo, nhân khí hợp nhất.
    4. **Hồn Tu (魂修 - `HON_TU`)**: Tu luyện thần thức niệm lực, lĩnh ngộ ngộ tính.
  - Linked selected primary core directly to initial core engine initialization (`getInitialCoresState(primaryCore)`).

## [0.8.3] - 2026-10-05 (Fix Duplicate React Key in Technique List +0.0.1)

### Fixed
- **Duplicate React Key Resolution (`CharacterCreationScreen.tsx`, `DongfuProfile.tsx`, `App.tsx`)**:
  - Fixed duplicate key warning (`Encountered two children with the same key, art_nine_solar_scripture`) when both starting cultivation art and combat art mapped to the same technique ID during initial destiny roll.
  - Added duplicate ID checks before pushing technique items in `CharacterCreationScreen.tsx`.
  - Added automatic technique array deduplication (`sanitizeCultivator`) in `App.tsx` state loading and persistence.
  - Updated React list rendering in `DongfuProfile.tsx` to filter unique technique IDs and generate unique element keys (`${tech.id}-${index}`).

## [0.8.2] - 2026-10-05 (Fix Firestore Security Rules Permission Errors +0.0.1)

### Fixed
- **Firestore Security Rules Permissions (`firestore.rules`)**:
  - Fixed permission errors (`Missing or insufficient permissions`) on `get` and `delete` operations for `cultivators/{cultivatorId}` documents when non-existent or when checking user ownership (`cultivatorId == request.auth.uid`).
  - Added safe handling for `resource == null` and verified ownership matching `request.auth.uid` across `get`, `create`, `update`, and `delete` rules.
  - Redeployed updated security rules to Firebase Cloud Firestore.

## [0.8.1] - 2026-10-05 (Character Creation Initial 5-Rolls Destiny Popup +0.0.1)

### Added
- **Initial 5-Rolls Destiny Popup in Character Creation (`CharacterCreationScreen.tsx` & `DestinyRollModal.tsx`)**:
  - Added an interactive action button **"✨ Quay 5 Lượt Thiên Mệnh Ban Đầu (Mở Luận Mệnh Đài)"** directly under the "Trạng Thái 10 Nhánh Thiên Mệnh Ban Đầu" card.
  - Clicking opens the `DestinyRollModal` in `isCreationMode={true}` mode.
  - Restricted to exactly **5 initial rolls** during character creation — payment and pay-to-reroll are strictly disabled during character creation.
  - Accepting the popup result (`Chấp Nhận Kết Quả · Luyện Thiên Mệnh`) updates all 10 Destiny categories on the creation screen live with rarity color badges and exact item names.
  - Submitting character creation locks in the rolled destiny, syncing special physique, starting cultivation art, and combat techniques into the initial character profile.

## [0.8.0] - 2026-10-05 (Four-Core Cultivation Architecture: 法修 · 体修 · 器修 · 魂修 +0.1.0)

### Added
- **Four-Core Cultivation System (`PHAP_TU`, `THE_TU`, `KHI_TU`, `HON_TU`)**:
  - **Pháp Tu (法修)**: Spiritual energy, true essence, spells, elemental laws.
  - **Thể Tu (体修)**: Flesh, blood, bone forging, physical vitality, body defense.
  - **Khí Tu (器修)**: Bound Dao Artifact that evolves alongside the cultivator (Life Artifact, Human & Artifact as One).
  - **Hồn Tu (魂修)**: Divine Sense, soul strength, illusions, mental perception & attacks.
- **Nonlinear Opportunity Cost & Focus Efficiency Formula**:
  - Implemented $E(N) = \frac{1}{1 + \alpha (N - 1)^\beta}$:
    - 1 Active Core = **100% Efficiency** (Default optimal path)
    - 2 Active Cores = **~62% Efficiency** per Core
    - 3 Active Cores = **~35% Efficiency** per Core
    - 4 Active Cores = **~18% Efficiency** per Core
- **Foundation Capacity, Pressure & Synchronization Engine (`core-engine.ts`)**:
  - Dynamic **Foundation Capacity** (Sức Chứa Đạo Cơ) based on realms, spirit array, and special physiques.
  - **Foundation Pressure** (Áp Lực Đạo Cơ) gauge alerting on overload when total core burden exceeds capacity.
  - **Core Synchronization Score** (0-100%) tracking level harmony across active cores.
- **Cross-Core Synergy & Conflict Matrix (`synergy-matrix.ts`)**:
  - 6 2-Core Synergies (e.g. *Pháp Thể Ngô Đồng*, *Pháp Khí Dung Hợp*, *Thể Hồn Quy Nhất*).
  - 4 3-Core Synergies (e.g. *Tam Tài Vũ Trụ*, *Thái Cổ Thần Ma Thể*).
  - Legendary **Tứ Đại Hỗn Nguyên Đạo Quả (Fourfold Origin Unity)** 4-Core Convergence unlocking 50% penalty mitigation and doubled stat scaling.
- **Multi-Axis Worldbuilding Framework**:
  - Major Dao Specializations (Kiếm Đạo, Đao Đạo, Lôi, Hỏa, Băng, Hư Không, Thời Gian...).
  - Dao Occupations (Đan, Khí, Phù, Trận, Khôi Lỗi, Y Thuật).
  - Alignment Factions (Tiên Đạo Chính Thống, Ma Đạo, Phật Môn, Nho Gia, Yêu, Quỷ, Vu, Huyết, Cổ, Mộng, Vận Mệnh).
- **Động Phủ UI & Developer Balance Simulation Tool (`FourCorePanel.tsx` & `simulation-tool.ts`)**:
  - Dedicated **Tứ Đại Tu Lộ** panel in Động Phủ with core activation modals (`CoreActivationModal.tsx`), primary core toggles, and dormant state controls.
  - Built-in developer balance simulation tool projecting 10 to 10,000 year timeline outcomes comparing 1, 2, 3, and 4-Core builds.

## [0.7.0] - 2026-10-05 (Enhanced Cultivator Progression, 10-SubLevel Realm System & Dual Path Mechanics +0.1.0)

### Added
- **Phàm Nhân Entry & Initiation Protocol**:
  - New characters start at **Phàm Nhân (Mortal)** with unawakened dantian and 0 martial techniques.
  - Cultivators must acquire at least one martial technique or scripture manual (via Destiny Rolls, Providence Rerolls, or Sect Market) to enable **Thổ Nạp Tụ Khí (Breath Circulation)** and initiate the path of immortality (**Khai Mở Tiên Lộ** into Luyện Khí Kỳ or Thông Mạch Kỳ).
- **10-SubLevel Realm Progression Structure**:
  - Each major realm is divided into 10 sub-levels across 4 distinct stages:
    - **Sơ Kỳ (Early Stage)**: Sub-levels 1, 2, 3 (3 levels)
    - **Trung Kỳ (Middle Stage)**: Sub-levels 4, 5, 6 (3 levels)
    - **Hậu Kỳ (Late Stage)**: Sub-levels 7, 8, 9 (3 levels)
    - **Viên Mãn / Đỉnh Phong (Peak Stage)**: Sub-level 10 (1 level)
  - Sub-level progress track indicators and stage boundary breakthrough notifications (`🔥 Đột phá bình cảnh giai đoạn!`).
- **Pháp Thể Đồng Tu (Dual Path) & 2x Linh Khí Cost Mechanics**:
  - Cultivators can cultivate both **Pháp Tu (Magicka)** and **Thể Tu (Corporia)** simultaneously in **Pháp Thể Đồng Tu (DUAL)** mode.
  - DUAL path doubles the required Linh Khí (`maxExp` x2 via `getMaxExpForSubLevel`) to advance sub-levels in both paths, providing double stat growth at higher effort.
- **Strict Active Technique Requirement for Qi Absorption**:
  - Enforced active technique checks in the stat calculation engine (`stat-engine.ts`), active breath circulation (`handleCirculateBreath`), 1-second idle tick loop, and offline progress calculator (`qiRatePerSec` = 0 without an active technique).

## [0.6.4] - 2026-10-05 (Destiny High-Tier Good Roll Notification System +0.0.1)

### Added
- **10-Branch High-Tier Good Roll Detection & Alerts (`DestinyRollModal.tsx`)**:
  - Implemented `isGoodDestinyEntry` detecting rare tiers (`HEAVEN`, `SAINT`, `EMPEROR`, `IMMORTAL`, `PRIMORDIAL`, `HONGMENG`, `SUPREME`, `DAO`) or high potential score (>= 80/100) across all 10 Destiny categories.
  - Added a celebratory in-modal notification banner ("🎉 Thiên Cơ Hiển Thánh · Cơ Duyên Cực Phẩm Xuất Hiện!") listing newly rolled good attributes with icons, names, and score tags.
  - Added a one-click **"🔒 Khoá Ngay Cực Phẩm"** action button to swiftly lock all rolled high-tier slots before continuing to reroll.
  - Added radiant golden aura styling (`ring-1 ring-amber-400/30`, `✨ Cực Phẩm` badges) and lock reminder notices on newly rolled high-tier cards.
  - Triggered celebratory audio cues (`playBreakthrough`) and floating toast notifications upon landing any high-tier attribute.

## [0.6.3] - 2026-10-05 (Removed Arbitrary Physique Switching UI +0.0.1)

### Changed
- **Removed "Thư Viện Thể Chất Đại Đạo (Chuyển Đổi Trải Nghiệm)"**:
  - Removed the arbitrary archetype quick-select grid from Động Phủ to ensure special physiques are strictly acquired via canonical gameplay (Character Creation, Destiny Rolls / Luận Mệnh Đài, or bloodline awakening).
- **Restricted Codex to View-Only Reference**:
  - Replaced the free "Thức Tỉnh" buttons in the 100-Physique Codex (`Bách Thể Đồ Lục`) and its inspection modal with an informative status indicator ("Đang Mang" / "Xem Chi Tiết Đồ Lục"), preventing arbitrary physique changes.

## [0.6.2] - 2026-10-05 (Sandbox Modal Safety & Custom Xianxia Confirmation Modals +0.0.1)

### Changed
- **Replaced all `window.confirm()` and `alert()` calls**:
  - Eliminated browser modal invocations that get blocked by iframe sandbox restrictions (`allow-modals` not set).
  - Designed and implemented dedicated Xianxia-themed in-app modal components: `DeleteCharacterConfirmModal.tsx` and `ConfirmModal.tsx`.
- **Enhanced Character Deletion Experience**:
  - `DeleteCharacterConfirmModal` shows character name, realm, special physique, and an explicit notice regarding the 1-character-per-account rule.
  - Safe, asynchronous cloud Firestore document deletion and localStorage clearance with loading indicator and immediate transition into the character creation pavilion.
- **Enhanced Reincarnation Confirmation**:
  - `ConfirmModal` cleanly handles life reset/reincarnation with destructive action safeguards.

## [0.6.1] - 2026-10-05 (Single Character Enforcement & Character Deletion Mechanism +0.0.1)

### Changed
- **Single Character Constraint per Account**:
  - Enforced a strict 1-character limit per Google account across Cloud Firestore and local storage.
  - Dynamically switches the TopBar action from "+ Tạo Mới" to **"Xoá Nhân Vật" (Delete Character)** when an account already owns an active cultivator.
- **Permanent Character Deletion (`handleDeleteCharacter`)**:
  - Added `deleteCultivatorFromCloud` in Firebase service layer (`src/services/firebase.ts`) leveraging Firestore document deletion rules.
  - Deletes the cultivator cloud save document and local device storage upon confirmation, transitioning the user immediately to the Character Creation Screen to reincarnate anew.

## [0.6.0] - 2026-10-05 (Google Auth Gateway, Mortal Character Creation, Payment & Temporary Access System +0.1)

### Added
- **Google Login Gateway Gate (`GoogleAuthGateway.tsx`)**:
  - Mandates Google authentication before entering the Xianxia world, protecting cloud character progression and Firestore ABAC security.
  - Multilingual support (Tiếng Việt, English, Deutsch) available directly on the login gateway portal.
- **Mortal Character Creation (`CharacterCreationScreen.tsx`)**:
  - Creates a fresh cultivator starting from pure Mortal (`Phàm Nhân Nhập Đạo`), with all 10 Destiny categories (Linh Căn, Thể Chất, Huyết Mạch, Đạo Cốt, Thần Hồn, Mệnh Cách, Khí Vận, Công Pháp, Pháp Bảo, Cơ Duyên) initialized to `NONE / Phàm Nhân`.
  - Grants 5 free initial Destiny Rolls (`availableDestinyRolls = 5`) for immediate awakening at the Luận Mệnh Đài.
- **Multi-Channel Payment & Top-up System (`PaymentShopModal.tsx`)**:
  - Implemented 4 tiers: 5 Rolls ($0.99 / 25,000 ₫), 10 Rolls ($1.99 / 50,000 ₫), 50 Rolls ($8.99 / 220,000 ₫), and 100 Rolls ($15.99 / 390,000 ₫).
  - Integrated 4 payment channels: **PayPal Express**, **MasterCard/Visa** (with 3D Secure verification simulation), **Bank Transfer (Ngân Hàng Chuyển Khoản)** with automatic transaction memo formatting (`TUVI [UID]`), and **VietQR / QR Code Scan** with instant verification.
  - Purchasing any package credits rolls and permanently unlocks Full World Access (`hasPurchasedWorldAccess: true`).
- **Temporary Access & Daily Free Rolls Mechanism (`WorldAccessLimitModal.tsx`)**:
  - Free Tier cultivators receive 5 free Destiny Rolls daily (tracked by `lastDailyFreeRollDate`).
  - Temporary Access restricts map exploration to **Động Phủ (Immortal Abode)** for cultivation, herb farming, pill alchemy, beast feeding, and destiny rolling; accessing outside maps (Secret Realm Expedition, Sect & Market) triggers the access restriction modal with options to upgrade or return to Động Phủ.

## [0.5.0] - 2026-10-05 (Providence & Destiny Engine Architecture +0.1)

### Added
- **Providence & Destiny System (Hệ Thống Thiên Mệnh & Luận Mệnh Đài)**:
  - **Deterministic Roll Engine (`DestinyRollEngine`)**: Implemented high-performance, seed-based PRNG (Mulberry32) supporting category pools, weighted probabilities, soft luck protection, individual slot locking (`ItemLockState`), and configurable daily reroll reset cycles.
  - **Providence Dynamics & World Probability**: Formulated canonical multi-dimensional metrics (`score`, `luck`, `karma`, `heavenlyAttention`, `opportunityAffinity`, `calamityAffinity`), separating world-probability weighting from direct combat stats.
  - **Comprehensive 10-Tier Modular Categories**: Spiritual Roots (`Linh Căn`), Special Physiques (`Thể Chất`), Bloodlines (`Huyết Mạch`), Dao Bones (`Đạo Cốt`), Soul Aptitude (`Thần Hồn`), Innate Traits (`Tiên Thiên Mệnh Cách`), Fate Patterns (`Khí Vận Cách Cục`), Starting Arts (`Khởi Nguyên Công Pháp`), Starting Artifacts (`Bản Mệnh Pháp Bảo Phong Ấn`), and Starting Opportunities (`Tiên Duyên Khởi Điểm`).
  - **Synergy & Conflict Analysis Engine (`synergy-detector.ts`)**: Real-time detection of elemental resonances (e.g. Pure Yang Resonance, Dragon Titan Synergy) and soft/hard conflicts (e.g. Yin-Yang collision with mutation/reconciliation advice).
  - **10-Dimensional Build Evaluator (`build-evaluator.ts`)**: Evaluates Overall Potential, Combat, Cultivation, Survival, Opportunity, Enlightenment, Early/Mid/Late Game curves, Stability, and Heavenly Attention with tactical guidance.
  - **Interactive Destiny Reroll Pavilion UI (`DestinyRollModal.tsx`)**: Dedicated life-creation and reroll interface with lock/keep controls, real-time potential appraisal, and animated rarity tiers.
  - **Động Phủ Integration (`DongfuProfile.tsx`)**: Added dedicated "Thiên Mệnh & Khí Vận" section showcasing full innate aptitudes, bloodline purity, dao bone arts, and sealed artifacts.
  - **Unit & Integration Test Suite (`providence.test.ts`)**: Verification tests for PRNG determinism, slot locking invariants, synergy detection, and read-only narrative context exports.

## [0.4.0] - 2026-10-05 (Firebase Cloud Integration +0.1)

### Added
- **Firebase Firestore Database & Authentication Provisioning**:
  - Provisioned Google Cloud Firebase Firestore database (`ai-studio-overmortalxianxi-a00ef576-dc10-4219-892a-9247cd0e0d62`) and Google Authentication.
  - Implemented zero-trust ABAC Firestore security rules (`firestore.rules`) with document ownership enforcement and validation logic.
  - Deployed Firestore security rules directly via `DeployRules` RPC action.
  - Integrated startup connection validation via `testFirestoreConnection` (`getDocFromServer`).
  - Added Google Sign-In and Sign-Out controls directly to the navigation header.
  - Implemented Cloud Save (`Lưu Lên Mây`) and Cloud Load (`Tải Từ Mây`) with user feedback and error handling conforming to `FirestoreErrorInfo`.
  - Added multi-language translations for cloud storage and authentication in Vietnamese (`vi`), English (`en`), and German (`de`).

## [0.3.0] - 2026-10-04 (Major Architecture Upgrade +0.1)

### Added
- **Special Physique System Architecture (Hệ Thống Thể Chất Đặc Thù)**:
  - **Data-Driven 100-Physique Master Codex (`Bách Thể Đồ Lục`)**: Factory-driven, SOLID architecture capable of supporting 100+ distinct cultivation physiques across 6 archetypes (Ngũ Hành/Nguyên Tố, Thể Phách, Đạo Thể, Thần Thú, Thời Không, Hồng Hoang/Hỗn Độn) without conditional branching.
  - **Potential Rank vs Real Combat Power Separation**: Established that Potential Rank (1-100) measures innate ceiling rather than absolute combat outcome; implemented independent `Effective Combat Power (Lực Chiến Thực Tế)` computed from realms, techniques, gear, passives, and current awakening stage.
  - **Đài Luận Đạo Tương Khắc (Interactive Combat Matchup Simulator)**: Tactical engine calculating elemental and archetype counters (e.g. Earth grounding Thunder, Body Temper suppressing spellcaster chanting, Ice quenching Fire), proving that a Rank 62 physique can overcome a Rank 82 physique through matchup advantage.
  - **Gender Affinity & Harmony Engine**: Non-restrictive gender mechanics supporting Male, Female, Neutral, and Dual affinities. Characters of opposite gender can cultivate any physique with dynamic harmony scaling and Yin-Yang reconciliation guidelines.
  - **Lĩnh Vực Thể Chất (Domain Power & Aura)**: Interactive combat domain abilities with active radius, enemy slow/defense reduction, self-buffs, and visual aura pulsation.
  - **Thư Viện Tra Cứu & Bộ Lọc Nâng Cao**: Search, filter by archetype, rarity, gender affinity, and rank ranges with detailed inspection modals.
  - **Nhân Vật Giới Tính (Character Gender)**: Added interactive cultivator gender switching (`Nam Tu` / `Nữ Tu`) directly in Động Phủ.

## [0.2.0] - 2026-10-04 (Major Refactor +0.1)

### Changed
- **Navigation Architecture**: Removed persistent top tabs completely. Replaced with an interactive, immersive Xianxia World Map (`Bản Đồ Thế Giới`) serving as the central hub of the cultivation world.
- **Main World Map**:
  - **Động Phủ (Immortal Abode)**: Primary cultivator residence containing full personal profile:
    - 6 Core Attributes: Sinh Lực (Vitality), Chân Nguyên (Qi Pool), Pháp Công (Dharma Attack), Thể Công (Physical Attack), Pháp Phòng (Dharma Defense), Thể Phòng (Physical Defense).
    - Tuyệt Kĩ Võ Học (Martial arts & combat techniques mastered).
    - Trạng Thái (Cultivation realm status, idle gather rate, mindset stability, spiritual vein aura).
    - Thể Chất Đặc Thù (Innate Special Physiques, e.g. Cửu Dương Thần Thể, Hỗn Độn Tiên Thể, Vô Cực Thánh Thể with passive modifiers).
    - Thanh Kinh Nghiệm (Cultivation EXP progress bar with breath circulation and breakthrough triggers).
    - Facilities: Dược Viên (Herb Garden), Lò Luyện Đan (Alchemy Cauldron), Linh Thú (Spirit Beast Pen), and Trang Bị (Artifact Equipment).
  - **Bãi Săn (Hunting Grounds)**: Displayed as Under Construction (`Đang xây dựng`) with locked non-clickable state.
  - **Linh Mạch Động Thiên (Bãi Tu Luyện / Celestial Spirit Vein Grounds)**: Suggested enhanced name, displayed as Under Construction (`Đang xây dựng`) with locked non-clickable state.
  - **Bí Cảnh Thám Hiểm (Secret Realm Expedition)**: Direct embarkation node on the world map leading into the 2D pixel-art exploration and combat world.
  - **Tông Môn & Phường Thị (Sect Pavilion & Market)**: Dedicated destination for sect assignments and spiritual item trading.
- **Linguistic Purge**: Completely removed all Chinese characters across all interfaces, data models, combat logs, realm titles, and scriptures.
- **Multilingual Support**: Built-in support for Vietnamese (`vi`), English (`en`), and German (`de`).

## [0.1.0] - 2026-10-04 (Initial Release)
- Initial foundation of Xianxia Cultivation RPG inspired by Overmortal.
- Dual-path progression (Magicka and Corporia).
- Interactive 2D pixel-art secret realm canvas.
- Web Audio API sound synthesis and alchemy cauldron.
