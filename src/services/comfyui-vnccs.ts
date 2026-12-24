import { 
  Character, 
  VnccsEmotion, 
  VnccsLightingMood, 
  VnccsCameraFraming, 
  VnccsCameraAngle 
} from '../types/character';

export interface ComfyConnectionReport {
  connected: boolean;
  serverUrl: string;
  hasVnccsNodes: boolean;
  discoveredVnccsNodes: string[];
  models: string[];
  loras: string[];
  error?: string;
}

export interface VnccsGenerationOptions {
  emotion?: VnccsEmotion;
  mood?: VnccsLightingMood;
  framing?: VnccsCameraFraming;
  angle?: VnccsCameraAngle;
  seed?: number;
  steps?: number;
  cfg?: number;
  checkpointName?: string;
  loraName?: string;
}

export interface VnccsGenerationResult {
  dataUrl: string;
  metadata: {
    promptId: string;
    seed: number;
    steps: number;
    cfg: number;
    emotion: VnccsEmotion;
    framing: VnccsCameraFraming;
    width: number;
    height: number;
    executionDurationMs: number;
  };
}

// ---------------------------------------------------------------------------
// 1. Connection Test & Resource Discovery
// ---------------------------------------------------------------------------

export async function testComfyConnection(serverUrl = 'http://127.0.0.1:8188'): Promise<ComfyConnectionReport> {
  try {
    const resp = await fetch('/api/comfy/test-connection', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ serverUrl })
    });

    if (resp.ok) {
      const data = await resp.json();
      return {
        connected: data.connected ?? false,
        serverUrl: data.serverUrl || serverUrl,
        hasVnccsNodes: data.hasVnccsNodes ?? false,
        discoveredVnccsNodes: data.discoveredVnccsNodes || [],
        models: data.models || [],
        loras: data.loras || [],
        error: data.error
      };
    }
  } catch (err) {
    return {
      connected: false,
      serverUrl,
      hasVnccsNodes: false,
      discoveredVnccsNodes: [],
      models: [],
      loras: [],
      error: err instanceof Error ? err.message : String(err)
    };
  }

  return {
    connected: false,
    serverUrl,
    hasVnccsNodes: false,
    discoveredVnccsNodes: [],
    models: [],
    loras: [],
    error: 'Failed to communicate with ComfyUI test endpoint'
  };
}

// ---------------------------------------------------------------------------
// 2. Build VNCCS Workflow Prompt Graph
// ---------------------------------------------------------------------------

export function buildVnccsComfyPromptGraph(
  character: Character,
  canonicalReferenceDataUrl?: string,
  options: VnccsGenerationOptions = {}
): Record<string, any> {
  const seed = options.seed ?? Math.floor(Math.random() * 1000000000);
  const steps = options.steps ?? 25;
  const cfg = options.cfg ?? 6.5;
  const emotion = options.emotion ?? 'NEUTRAL';
  const mood = options.mood ?? 'CELESTIAL_AZURE';
  const framing = options.framing ?? 'BUST';
  const angle = options.angle ?? 'FRONT_0';
  const ckpt = options.checkpointName || 'VNCCS-Illustrious-XL-v3.2.safetensors';

  const positivePrompt = [
    `masterpiece, highest quality, visual novel character sprite, AHEKOT ComfyUI_VNCCS 3.2 pipeline`,
    `1${character.identity.gender === 'FEMALE' ? 'girl, female' : 'boy, male'} immortal cultivator`,
    `emotion: ${emotion.toLowerCase()}, detailed expressive eyes (${character.appearance.face.eyeColor}), sharp catchlights`,
    `hair: ${character.appearance.hair.color}, style #${character.appearance.hair.style + 1}`,
    `clothing: ${character.clothing.name} (${character.clothing.mainColor} robe, ${character.clothing.trimColor} trim)`,
    `lighting: ${mood.toLowerCase()}, glowing spiritual aura`,
    `framing: ${framing.toLowerCase()} shot, angle: ${angle.toLowerCase()}`,
    `clean transparent background, crisp cel-shading, perfect lineart`
  ].join(', ');

  const negativePrompt = [
    `low quality, bad anatomy, distorted face, blurry, noisy, extra limbs, altered character DNA`,
    `3d uncanny valley, western cartoon, inconsistent hair color, inconsistent eyes`
  ].join(', ');

  // Standard ComfyUI prompt node graph format with VNCCS custom nodes
  return {
    "1": {
      "class_type": "CheckpointLoaderSimple",
      "inputs": {
        "ckpt_name": ckpt
      }
    },
    "2": {
      "class_type": "CLIPTextEncode",
      "inputs": {
        "clip": ["1", 1],
        "text": positivePrompt
      }
    },
    "3": {
      "class_type": "CLIPTextEncode",
      "inputs": {
        "clip": ["1", 1],
        "text": negativePrompt
      }
    },
    "4": {
      "class_type": "EmptyLatentImage",
      "inputs": {
        "width": framing === 'BUST' ? 768 : 832,
        "height": 1024,
        "batch_size": 1
      }
    },
    "5": {
      "class_type": "VNCCS_CharacterCloner",
      "inputs": {
        "model": ["1", 0],
        "clip": ["1", 1],
        "character_name": character.identity.name,
        "gender": character.identity.gender,
        "dna_checksum": character.lockedInvariants.checksum,
        "reference_image": canonicalReferenceDataUrl || ""
      }
    },
    "6": {
      "class_type": "VNCCS_EmotionStudio",
      "inputs": {
        "conditioning": ["2", 0],
        "target_emotion": emotion,
        "intensity": 1.0
      }
    },
    "7": {
      "class_type": "VNCCS_PoseStudio",
      "inputs": {
        "framing": framing,
        "azimuth": angle,
        "lighting_mood": mood
      }
    },
    "8": {
      "class_type": "KSampler",
      "inputs": {
        "model": ["5", 0],
        "positive": ["6", 0],
        "negative": ["3", 0],
        "latent_image": ["4", 0],
        "seed": seed,
        "steps": steps,
        "cfg": cfg,
        "sampler_name": "euler_ancestral",
        "scheduler": "karras",
        "denoise": 1.0
      }
    },
    "9": {
      "class_type": "VAEDecode",
      "inputs": {
        "samples": ["8", 0],
        "vae": ["1", 2]
      }
    },
    "10": {
      "class_type": "SaveImage",
      "inputs": {
        "images": ["9", 0],
        "filename_prefix": `VNCCS_${character.identity.name.replace(/\s+/g, '_')}`
      }
    }
  };
}

// ---------------------------------------------------------------------------
// 3. Queue Prompt to ComfyUI via Proxy
// ---------------------------------------------------------------------------

export async function queueComfyPrompt(
  serverUrl: string,
  promptGraph: Record<string, any>,
  clientId: string
): Promise<{ prompt_id: string; number: number }> {
  const resp = await fetch('/api/comfy/queue-prompt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      serverUrl,
      prompt: promptGraph,
      clientId
    })
  });

  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.details || err.error || `Failed to queue ComfyUI prompt (${resp.status})`);
  }

  return await resp.json();
}
