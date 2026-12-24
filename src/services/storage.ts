import { 
  Character, 
  AppSettings, 
  GenerationJob, 
  CharacterAsset, 
  LockedDNAInvariants,
  GenderType 
} from '../types/character';

const STORAGE_KEYS = {
  SETTINGS: 'characterforge_settings_v1',
  CHARACTERS: 'characterforge_characters_v1',
  ACTIVE_CHARACTER_ID: 'characterforge_active_char_id_v1',
  ASSETS: 'characterforge_assets_v1',
  JOBS: 'characterforge_jobs_v1'
};

export function computeDnaChecksum(
  gender: GenderType,
  skinTone: string,
  eyeColor: string,
  hairColor: string,
  primaryElement: string
): string {
  const payload = [gender, skinTone.toLowerCase(), eyeColor.toLowerCase(), hairColor.toLowerCase(), primaryElement].join('|');
  let hash = 0;
  for (let i = 0; i < payload.length; i++) {
    const char = payload.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return `DNA_${Math.abs(hash).toString(16).toUpperCase()}`;
}

export function createDefaultCharacter(): Character {
  const gender: GenderType = 'MALE';
  const skinTone = '#fde68a';
  const eyeColor = '#0284c7';
  const hairColor = '#1e293b';
  const primaryElement = 'THUNDER';

  return {
    id: `char_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    identity: {
      name: 'Li Xuanji',
      title: 'Azure Cloud Swordmaster',
      gender,
      age: '21',
      archetype: 'Xianxia Immortal Cultivator',
      backstory: 'A disciple of the Azure Cloud Sect seeking the Dao of lightning and heavenly ascension.',
      temperament: 'Calm, resolute, sharp sword intent',
      factionOrSect: 'Azure Cloud Sect'
    },
    appearance: {
      bodyType: 'BALANCED',
      height: '180 cm',
      skinTone,
      face: {
        shape: 0,
        eyes: 0,
        eyeColor,
        mouth: 1,
        nose: 0
      },
      hair: {
        style: 0,
        color: hairColor,
        highlightColor: '#38bdf8',
        accessory: 'Jade Hairpin'
      }
    },
    clothing: {
      name: 'Azure Cloud Daoist Mantle',
      style: 'Daoist Robe with Embroidered Lapels',
      mainColor: '#0f766e',
      trimColor: '#2dd4bf',
      collarColor: '#134e4a',
      accentColor: '#fef08a',
      description: 'Layered silk robes woven with celestial warding runes and a jade waist tassel.',
      layers: {
        innerGown: true,
        outerMantle: true,
        waistSash: true,
        shoulderCape: true,
        celestialRibbons: true
      }
    },
    equipment: {
      weapons: ['Azure Breeze Flying Sword', 'Spirit Talisman Pouch'],
      activeWeapon: 'SWORD',
      items: ['Storage Ring', 'Nine Yang Jade Pendant'],
      auraGlowColor: '#38bdf8'
    },
    visualReferences: {
      directionSprites: {},
      emotionPortraits: {}
    },
    lockedInvariants: {
      gender,
      skinTone,
      eyeColor,
      hairColor,
      primaryElement,
      checksum: computeDnaChecksum(gender, skinTone, eyeColor, hairColor, primaryElement)
    },
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
}

export function getDefaultSettings(): AppSettings {
  return {
    geminiApiKey: '',
    geminiModel: 'gemini-2.5-flash',
    comfyUrl: 'http://127.0.0.1:8188',
    comfyWsUrl: 'ws://127.0.0.1:8188/ws',
    comfyConnected: false,
    comfyHasVnccsNodes: false,
    comfyDiscoveredVnccsNodes: [],
    comfyModels: [],
    comfyLoras: [],
    selectedComfyModel: '',
    selectedComfyLora: '',
    language: 'vi',
    autoApproveGenerations: false
  };
}

// ---------------------------------------------------------------------------
// Storage Layer
// ---------------------------------------------------------------------------

export const StorageService = {
  loadSettings(): AppSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (data) {
        return { ...getDefaultSettings(), ...JSON.parse(data) };
      }
    } catch (e) {
      console.error('Failed to load settings from storage:', e);
    }
    return getDefaultSettings();
  },

  saveSettings(settings: AppSettings): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  },

  loadCharacters(): Character[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHARACTERS);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load characters:', e);
    }
    const initial = [createDefaultCharacter()];
    this.saveCharacters(initial);
    return initial;
  },

  saveCharacters(characters: Character[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.CHARACTERS, JSON.stringify(characters));
    } catch (e) {
      console.error('Failed to save characters:', e);
    }
  },

  loadActiveCharacterId(): string | null {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_CHARACTER_ID);
  },

  saveActiveCharacterId(id: string): void {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_CHARACTER_ID, id);
  },

  loadAssets(): CharacterAsset[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ASSETS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to load assets:', e);
    }
    return [];
  },

  saveAssets(assets: CharacterAsset[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ASSETS, JSON.stringify(assets));
    } catch (e) {
      console.error('Failed to save assets:', e);
    }
  },

  loadJobs(): GenerationJob[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.JOBS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Failed to load jobs:', e);
    }
    return [];
  },

  saveJobs(jobs: GenerationJob[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs));
    } catch (e) {
      console.error('Failed to save jobs:', e);
    }
  }
};
