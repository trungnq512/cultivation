import { AppLanguage } from '../types/character';

export interface Translations {
  appName: string;
  tagline: string;
  nav: {
    character: string;
    appearance: string;
    stageA: string;
    stageB: string;
    emotions: string;
    poses: string;
    assets: string;
    settings: string;
    jobs: string;
  };
  stageA: {
    title: string;
    subtitle: string;
    badge: string;
    directions: string;
    actions: string;
    weapons: string;
    generateOverview: string;
    generateDirections: string;
    exportSpriteSheet: string;
    turntable360: string;
    zoom: string;
    fps: string;
    grid: string;
    checkerboard: string;
    approvalBanner: string;
    approveCanonical: string;
    reject: string;
    canonicalBadge: string;
  };
  stageB: {
    title: string;
    subtitle: string;
    badge: string;
    conditionOnStageA: string;
    generatePortrait: string;
    emotionsTitle: string;
    exportEmotionSheet: string;
    cameraFraming: string;
    lightingMood: string;
    cameraAzimuth: string;
    dialoguePreview: string;
    comfyStatus: string;
    comfyDisconnectedWarning: string;
    approvalBanner: string;
    approveCanonical: string;
    reject: string;
  };
  settings: {
    title: string;
    geminiTitle: string;
    geminiDesc: string;
    apiKeyLabel: string;
    apiKeyPlaceholder: string;
    modelLabel: string;
    validateGemini: string;
    comfyTitle: string;
    comfyDesc: string;
    serverUrlLabel: string;
    wsUrlLabel: string;
    testComfy: string;
    discoveredNodes: string;
    availableModels: string;
    availableLoras: string;
    languageTitle: string;
    saveSettings: string;
    securityNotice: string;
  };
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    create: string;
    randomize: string;
    copy: string;
    copied: string;
    download: string;
    status: string;
    loading: string;
    refresh: string;
    connected: string;
    disconnected: string;
    verified: string;
    requiresBackend: string;
    male: string;
    female: string;
  };
}

export const DICTIONARY: Record<AppLanguage, Translations> = {
  en: {
    appName: 'CharacterForge Studio',
    tagline: 'AI Character Creation Engine · PerfectPixel + ComfyUI VNCCS',
    nav: {
      character: 'Character Identity',
      appearance: 'Appearance Spec',
      stageA: 'Stage A: PerfectPixel (Overview)',
      stageB: 'Stage B: VNCCS (Portrait)',
      emotions: '12-State Emotion Matrix',
      poses: '3D Poses & Lighting',
      assets: 'Asset Library & Approvals',
      settings: 'Engine Settings',
      jobs: 'Generation Jobs'
    },
    stageA: {
      title: 'Stage A — PerfectPixel Studio',
      subtitle: 'Character Appearance Overview Engine (Silhouette, 8-Direction Sprites, Props)',
      badge: 'OVERVIEW ENGINE',
      directions: '8-Direction Rosette',
      actions: 'Core Action Motions',
      weapons: 'Equipment & Props',
      generateOverview: 'Generate Character Overview (Gemini Provider)',
      generateDirections: 'Synthesize 8-Direction Set',
      exportSpriteSheet: 'Export 32-Frame Sprite Sheet',
      turntable360: '360° Auto Turntable',
      zoom: 'Zoom Level',
      fps: 'Animation Speed (FPS)',
      grid: 'Pixel Grid',
      checkerboard: 'Transparency Check',
      approvalBanner: 'Review Stage A Overview generation. Approve to lock as Canonical Character Reference.',
      approveCanonical: 'Approve as Canonical Reference',
      reject: 'Discard / Reject',
      canonicalBadge: 'CANONICAL REFERENCE'
    },
    stageB: {
      title: 'Stage B — ComfyUI VNCCS Studio',
      subtitle: 'Character Detail & Portrait Engine (1080p High-Fidelity, 12 Emotion States, Transparent Sprites)',
      badge: 'DETAIL & PORTRAIT ENGINE',
      conditionOnStageA: 'Conditioning on Stage A Canonical Overview',
      generatePortrait: 'Generate Detailed Portrait (ComfyUI VNCCS)',
      emotionsTitle: '12-State Emotion Studio',
      exportEmotionSheet: 'Export 4x3 Emotion Matrix',
      cameraFraming: 'Camera Framing',
      lightingMood: 'Aura & Lighting Mood',
      cameraAzimuth: 'Camera Azimuth Angle',
      dialoguePreview: 'Visual Novel Dialogue Card',
      comfyStatus: 'ComfyUI Backend Status',
      comfyDisconnectedWarning: 'ComfyUI server is disconnected. Start ComfyUI with VNCCS custom nodes or configure connection in Settings.',
      approvalBanner: 'Review Stage B Portrait generation. Approve to add to Character Asset Registry.',
      approveCanonical: 'Approve Portrait Asset',
      reject: 'Discard / Reject'
    },
    settings: {
      title: 'Studio Engine Configuration',
      geminiTitle: 'Stage A: PerfectPixel (Gemini API Provider)',
      geminiDesc: 'Configure your Google Gemini API key used by the PerfectPixel overview engine. Secrets are kept locally and never leaked.',
      apiKeyLabel: 'Gemini API Key',
      apiKeyPlaceholder: 'AIzaSy...',
      modelLabel: 'Target Gemini Model',
      validateGemini: 'Validate Gemini Key',
      comfyTitle: 'Stage B: ComfyUI VNCCS Backend',
      comfyDesc: 'Connect to your local or remote ComfyUI server executing VNCCS custom nodes and SDXL/Flux pipelines.',
      serverUrlLabel: 'ComfyUI HTTP URL',
      wsUrlLabel: 'WebSocket URL',
      testComfy: 'Test Connection & Discover Nodes',
      discoveredNodes: 'Discovered VNCCS Nodes',
      availableModels: 'Discovered Checkpoints',
      availableLoras: 'Discovered LoRAs',
      languageTitle: 'Application Language',
      saveSettings: 'Save Configurations',
      securityNotice: 'Security Notice: Keys are stored exclusively in your browser and used only for direct server proxy requests.'
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      create: 'Create New Character',
      randomize: 'Randomize',
      copy: 'Copy',
      copied: 'Copied!',
      download: 'Download PNG',
      status: 'Status',
      loading: 'Processing...',
      refresh: 'Refresh',
      connected: 'Connected',
      disconnected: 'Disconnected',
      verified: 'Verified',
      requiresBackend: 'Requires Backend',
      male: 'Male',
      female: 'Female'
    }
  },
  vi: {
    appName: 'CharacterForge Studio',
    tagline: 'Xưởng Tạo Hình Nhân Vật AI · PerfectPixel + ComfyUI VNCCS',
    nav: {
      character: 'Hồ Sơ & Danh Tính',
      appearance: 'Đặc Tả Ngoại Hình',
      stageA: 'Giai Đoạn A: PerfectPixel (Tổng Quan)',
      stageB: 'Giai Đoạn B: VNCCS (Chân Dung Chi Tiết)',
      emotions: 'Ma Trận 12 Biểu Cảm',
      poses: 'Tư Thế 3D & Ánh Sáng',
      assets: 'Thư Viện Tài Sản & Thẩm Định',
      settings: 'Cấu Hình Engine',
      jobs: 'Hàng Đợi Tạo Hình'
    },
    stageA: {
      title: 'Giai Đoạn A — PerfectPixel Studio',
      subtitle: 'Engine Kết Xuất Tổng Quan Ngoại Hình (Bóng Hình, Sprite 8 Hướng, Trang Bị)',
      badge: 'OVERVIEW ENGINE',
      directions: 'La Bàn 8 Hướng',
      actions: 'Động Tác Hoạt Ảnh',
      weapons: 'Pháp Khí & Vũ Khí',
      generateOverview: 'Tạo Ngoại Hình Tổng Quan (Gemini Provider)',
      generateDirections: 'Tổng Hợp Bộ 8 Hướng',
      exportSpriteSheet: 'Xuất Bảng Sprite Sheet 32 Khung',
      turntable360: 'Xoay 360° Tự Động',
      zoom: 'Mức Phóng Đại',
      fps: 'Tốc Độ Hoạt Họa (FPS)',
      grid: 'Lưới Pixel',
      checkerboard: 'Nền Bàn Cờ Trong Suốt',
      approvalBanner: 'Thẩm định kết quả Giai đoạn A. Phê duyệt để khóa làm Mẫu Tham Chiếu Chuẩn (Canonical Reference).',
      approveCanonical: 'Phê Duyệt Làm Mẫu Chuẩn',
      reject: 'Hủy / Từ Chối',
      canonicalBadge: 'MẪU CHUẨN ĐÃ DUYỆT'
    },
    stageB: {
      title: 'Giai Đoạn B — ComfyUI VNCCS Studio',
      subtitle: 'Engine Kết Xuất Chân Dung Chi Tiết (Độ Nét Cao 1080p, 12 Trạng Thái Biểu Cảm, Tách Nền Trong Suốt)',
      badge: 'DETAIL & PORTRAIT ENGINE',
      conditionOnStageA: 'Đang điều kiện hóa dựa trên Mẫu Chuẩn Giai đoạn A',
      generatePortrait: 'Tạo Chân Dung Chi Tiết (ComfyUI VNCCS)',
      emotionsTitle: 'Xưởng Thần Thái 12 Biểu Cảm',
      exportEmotionSheet: 'Xuất Ma Trận Thần Thái 4x3',
      cameraFraming: 'Góc Khung Hình',
      lightingMood: 'Phổ Ánh Sáng Tiên Khí',
      cameraAzimuth: 'Góc Xoay Camera',
      dialoguePreview: 'Khung Thoại Visual Novel',
      comfyStatus: 'Trạng Thái ComfyUI Backend',
      comfyDisconnectedWarning: 'Máy chủ ComfyUI chưa kết nối. Hãy khởi động ComfyUI kèm custom nodes VNCCS hoặc cấu hình URL trong Cài Đặt.',
      approvalBanner: 'Thẩm định chân dung Giai đoạn B. Phê duyệt để lưu trữ vào Hồ Sơ Tài Sản Nhân Vật.',
      approveCanonical: 'Phê Duyệt Chân Dung',
      reject: 'Hủy / Từ Chối'
    },
    settings: {
      title: 'Cấu Hình Hệ Thống Studio',
      geminiTitle: 'Giai Đoạn A: PerfectPixel (Gemini API Provider)',
      geminiDesc: 'Cấu hình khóa Google Gemini API cho engine tạo hình tổng quan PerfectPixel. Khóa được lưu cục bộ an toàn.',
      apiKeyLabel: 'Khóa Gemini API',
      apiKeyPlaceholder: 'AIzaSy...',
      modelLabel: 'Mô Hình Gemini Đích',
      validateGemini: 'Kiểm Tra Khóa Gemini',
      comfyTitle: 'Giai Đoạn B: ComfyUI VNCCS Backend',
      comfyDesc: 'Kết nối tới máy chủ ComfyUI cục bộ hoặc đám mây thực thi các custom node VNCCS và pipeline SDXL/Flux.',
      serverUrlLabel: 'Địa Chỉ ComfyUI HTTP',
      wsUrlLabel: 'Địa Chỉ WebSocket',
      testComfy: 'Kiểm Tra Kết Nối & Quét Node',
      discoveredNodes: 'Custom Node VNCCS Đã Phát Hiện',
      availableModels: 'Checkpoint Đã Phát Hiện',
      availableLoras: 'LoRA Đã Phát Hiện',
      languageTitle: 'Ngôn Ngữ Ứng Dụng',
      saveSettings: 'Lưu Cấu Hình',
      securityNotice: 'Lưu ý bảo mật: Khóa API được lưu độc quyền trên trình duyệt của bạn và chỉ chuyển qua proxy nội bộ an toàn.'
    },
    common: {
      save: 'Lưu',
      cancel: 'Hủy',
      delete: 'Xóa',
      edit: 'Sửa',
      create: 'Tạo Nhân Vật Mới',
      randomize: 'Ngẫu Nhiên',
      copy: 'Sao Chép',
      copied: 'Đã Sao Chép!',
      download: 'Tải Ảnh PNG',
      status: 'Trạng Thái',
      loading: 'Đang xử lý...',
      refresh: 'Làm Mới',
      connected: 'Đã Kết Nối',
      disconnected: 'Mất Kết Nối',
      verified: 'Đã Xác Minh',
      requiresBackend: 'Cần Backend Ngoài',
      male: 'Nam',
      female: 'Nữ'
    }
  },
  de: {
    appName: 'CharacterForge Studio',
    tagline: 'KI-Charaktererstellungs-Engine · PerfectPixel + ComfyUI VNCCS',
    nav: {
      character: 'Charakterprofil',
      appearance: 'Erscheinungsbild',
      stageA: 'Stufe A: PerfectPixel (Übersicht)',
      stageB: 'Stufe B: VNCCS (Porträt)',
      emotions: '12-Zustands-Emotionsmatrix',
      poses: '3D-Posen & Beleuchtung',
      assets: 'Asset-Bibliothek & Freigaben',
      settings: 'Engine-Einstellungen',
      jobs: 'Generierungsaufträge'
    },
    stageA: {
      title: 'Stufe A — PerfectPixel Studio',
      subtitle: 'Charakter-Erscheinungsbild-Übersichts-Engine (Silhouette, 8-Richtungs-Sprites, Ausrüstung)',
      badge: 'ÜBERSICHTS-ENGINE',
      directions: '8-Richtungs-Rosette',
      actions: 'Kernbewegungsabläufe',
      weapons: 'Ausrüstung & Requisiten',
      generateOverview: 'Charakterübersicht generieren (Gemini Provider)',
      generateDirections: '8-Richtungs-Set synthetisieren',
      exportSpriteSheet: '32-Frame-Spritesheet exportieren',
      turntable360: '360° Automatische Drehung',
      zoom: 'Zoomstufe',
      fps: 'Animationsgeschwindigkeit (FPS)',
      grid: 'Pixelraster',
      checkerboard: 'Transparenzprüfung',
      approvalBanner: 'Überprüfen Sie die Stufe-A-Generierung. Als kanonische Referenz freigeben.',
      approveCanonical: 'Als kanonische Referenz freigeben',
      reject: 'Verwerfen / Ablehnen',
      canonicalBadge: 'KANONISCHE REFERENZ'
    },
    stageB: {
      title: 'Stufe B — ComfyUI VNCCS Studio',
      subtitle: 'Detail- & Porträt-Engine (1080p High-Fidelity, 12 Emotionen, Transparente Sprites)',
      badge: 'DETAIL- & PORTRÄT-ENGINE',
      conditionOnStageA: 'Konditionierung auf Stufe A Kanonische Übersicht',
      generatePortrait: 'Detailliertes Porträt generieren (ComfyUI VNCCS)',
      emotionsTitle: '12-Zustands-Emotionsstudio',
      exportEmotionSheet: '4x3-Emotionsmatrix exportieren',
      cameraFraming: 'Kameraausschnitt',
      lightingMood: 'Aura & Lichtstimmung',
      cameraAzimuth: 'Kameradrehwinkel',
      dialoguePreview: 'Visual-Novel-Dialogfenster',
      comfyStatus: 'ComfyUI-Backend-Status',
      comfyDisconnectedWarning: 'ComfyUI-Server ist getrennt. Starten Sie ComfyUI mit VNCCS-Knoten oder konfigurieren Sie die Verbindung.',
      approvalBanner: 'Überprüfen Sie das Porträt. Freigeben zur Aufnahme in das Asset-Register.',
      approveCanonical: 'Porträt freigeben',
      reject: 'Verwerfen / Ablehnen'
    },
    settings: {
      title: 'Studio-Engine-Konfiguration',
      geminiTitle: 'Stufe A: PerfectPixel (Gemini API Provider)',
      geminiDesc: 'Konfigurieren Sie Ihren Google Gemini API-Schlüssel für die PerfectPixel-Engine.',
      apiKeyLabel: 'Gemini API-Schlüssel',
      apiKeyPlaceholder: 'AIzaSy...',
      modelLabel: 'Ziel-Gemini-Modell',
      validateGemini: 'Schlüssel validieren',
      comfyTitle: 'Stufe B: ComfyUI VNCCS Backend',
      comfyDesc: 'Verbinden Sie sich mit Ihrem lokalen oder Remote-ComfyUI-Server mit VNCCS-Knoten.',
      serverUrlLabel: 'ComfyUI HTTP-URL',
      wsUrlLabel: 'WebSocket-URL',
      testComfy: 'Verbindung testen & Knoten scannen',
      discoveredNodes: 'Gefundene VNCCS-Knoten',
      availableModels: 'Gefundene Checkpoints',
      availableLoras: 'Gefundene LoRAs',
      languageTitle: 'Anwendungssprache',
      saveSettings: 'Einstellungen speichern',
      securityNotice: 'Sicherheitshinweis: Schlüssel werden ausschließlich lokal in Ihrem Browser gespeichert.'
    },
    common: {
      save: 'Speichern',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      create: 'Neuen Charakter erstellen',
      randomize: 'Zufällig',
      copy: 'Kopieren',
      copied: 'Kopiert!',
      download: 'PNG herunterladen',
      status: 'Status',
      loading: 'Wird verarbeitet...',
      refresh: 'Aktualisieren',
      connected: 'Verbunden',
      disconnected: 'Getrennt',
      verified: 'Verifiziert',
      requiresBackend: 'Erfordert Backend',
      male: 'Männlich',
      female: 'Weiblich'
    }
  }
};

const XIANXIA_KEYS: Record<AppLanguage, Record<string, string>> = {
  vi: {
    returnToMap: 'Về Bản Đồ',
    dongfu: 'Động Phủ',
    cultivatorProfile: 'Hồ Sơ Tu Sĩ',
    fourCoresTab: 'Cảnh Giới',
    realmTab: 'Cảnh Giới',
    techniquesTab: 'Công Pháp',
    physiqueTab: 'Thể Chất Đặc Thù',
    providenceTab: 'Thiên Mệnh & Khí Vận',
    herbGarden: 'Dược Viên',
    alchemy: 'Luyện Đan',
    equipment: 'Trang Bị',
    spiritBeast: 'Linh Thú',
    physique: 'Thể Chất',
    spiritStones: 'Linh Thạch',
    daoPoints: 'Điểm Đạo',
    sixAttributes: 'Lục Đại Thuộc Tính (6 Chỉ Số Chính)',
    mentalPower: 'Tinh Thần Lực',
    neuralReaction: 'Phản Ứng Thần Kinh',
    cellularIntensity: 'Cường Độ Tế Bào',
    qiSea: 'Khí Hải',
    wisdom: 'Thông Tuệ',
    luckStat: 'May Mắn',
    vitality: 'Sinh Lực',
    qi: 'Chân Nguyên',
    dharmaAtk: 'Pháp Công',
    physAtk: 'Thể Công',
    dharmaDef: 'Pháp Phòng',
    physDef: 'Thể Phòng',
    gatherSpeed: 'Tốc Độ Tụ Khí',
    breathDao: 'Thổ Nạp Tụ Khí',
    martialTechniques: 'Công Pháp & Tuyệt Kỹ',
    mastered: 'Đã Viên Mãn'
  },
  en: {
    returnToMap: 'World Map',
    dongfu: 'Cave Abode',
    cultivatorProfile: 'Profile',
    fourCoresTab: 'Realm',
    realmTab: 'Realm',
    techniquesTab: 'Techniques',
    physiqueTab: 'Physique Hub',
    providenceTab: 'Destiny & Luck',
    herbGarden: 'Herb Garden',
    alchemy: 'Alchemy',
    equipment: 'Equipment',
    spiritBeast: 'Spirit Beast',
    physique: 'Physique',
    spiritStones: 'Spirit Stones',
    daoPoints: 'Dao Points',
    sixAttributes: 'Six Primary Attributes',
    mentalPower: 'Mental Power',
    neuralReaction: 'Neural Reaction',
    cellularIntensity: 'Cellular Intensity',
    qiSea: 'Qi Sea',
    wisdom: 'Wisdom',
    luckStat: 'Luck',
    vitality: 'Vitality',
    qi: 'Qi Energy',
    dharmaAtk: 'Dharma ATK',
    physAtk: 'Phys ATK',
    dharmaDef: 'Dharma DEF',
    physDef: 'Phys DEF',
    gatherSpeed: 'Qi Rate',
    breathDao: 'Circulate Qi',
    martialTechniques: 'Cultivation Techniques',
    mastered: 'Mastered'
  },
  de: {
    returnToMap: 'Weltkarte',
    dongfu: 'Höhlenwohnsitz',
    cultivatorProfile: 'Profil',
    fourCoresTab: 'Reich',
    realmTab: 'Reich',
    techniquesTab: 'Techniken',
    physiqueTab: 'Körperkonstitution',
    providenceTab: 'Schicksal & Glück',
    herbGarden: 'Kräutergarten',
    alchemy: 'Alchemie',
    equipment: 'Ausrüstung',
    spiritBeast: 'Geisttier',
    physique: 'Körper',
    spiritStones: 'Geiststeine',
    daoPoints: 'Dao-Punkte',
    sixAttributes: 'Sechs Hauptattribute',
    mentalPower: 'Geisteskraft',
    neuralReaction: 'Nervenreaktion',
    cellularIntensity: 'Zellstärke',
    qiSea: 'Qi-Meer',
    wisdom: 'Weisheit',
    luckStat: 'Glück',
    vitality: 'Lebenskraft',
    qi: 'Qi-Energie',
    dharmaAtk: 'Dharma-ANG',
    physAtk: 'Phys-ANG',
    dharmaDef: 'Dharma-VER',
    physDef: 'Phys-VER',
    gatherSpeed: 'Qi-Rate',
    breathDao: 'Qi zirkulieren',
    martialTechniques: 'Techniken',
    mastered: 'Gemeistert'
  }
};

export function getT(lang: AppLanguage): Translations & Record<string, any> {
  const base = DICTIONARY[lang] || DICTIONARY.vi || DICTIONARY.en;
  const extras = XIANXIA_KEYS[lang] || XIANXIA_KEYS.vi;
  return { ...base, ...extras };
}
