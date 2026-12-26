import express, { Request, Response } from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Helper to get GoogleGenAI instance using either request-provided key or server environment key
function getGeminiClient(customApiKey?: string): GoogleGenAI | null {
  const key = customApiKey || process.env.GEMINI_API_KEY || '';
  if (!key) return null;
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'characterforge-studio',
      }
    }
  });
}

// ---------------------------------------------------------------------------
// 1. API Route: PerfectPixel Overview Generation with Gemini Provider
// ---------------------------------------------------------------------------
app.post('/api/gemini/generate-overview', async (req: Request, res: Response) => {
  try {
    const { character, apiKey, model = 'gemini-2.5-flash', customPrompt } = req.body;

    if (!character) {
      return res.status(400).json({ error: 'Missing character specification' });
    }

    const ai = getGeminiClient(apiKey);
    if (!ai) {
      return res.status(400).json({ 
        error: 'Gemini API key is not configured. Please provide your Gemini API key in Settings.',
        code: 'MISSING_API_KEY'
      });
    }

    const promptText = `You are the PerfectPixel Studio AI Character Overview Engine (gykim80 standard).
Generate a structured, pixel-perfect character appearance specification and prompt representation.
Character Details:
- Name: ${character.identity?.name || 'Unnamed'}
- Gender: ${character.identity?.gender || 'Unspecified'}
- Age: ${character.identity?.age || 'Unspecified'}
- Body Type: ${character.appearance?.bodyType || 'Balanced'}
- Skin Tone: ${character.appearance?.skinTone || '#ffdfc4'}
- Hair: ${character.appearance?.hair?.color || 'Black'} ${character.appearance?.hair?.style || 'Long'}
- Face/Eyes: ${character.appearance?.face?.eyes || 'Sharp'}
- Clothing: ${character.clothing?.name || 'Standard Outfit'} - ${character.clothing?.description || 'Classic robe'}
- Weapons/Equipment: ${(character.equipment?.weapons || []).join(', ') || 'None'}
${customPrompt ? `Additional User Request: ${customPrompt}` : ''}

Generate a comprehensive visual overview breakdown matching the exact PerfectPixel standard for 8-directional sprite sheets and visual novel portrait handoff.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: promptText,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            characterSummary: { type: Type.STRING },
            perfectPixelPrompt: { type: Type.STRING },
            vnccsConditioningPrompt: { type: Type.STRING },
            paletteColors: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            silhouetteFeatures: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            lockedDnaChecksum: { type: Type.STRING }
          },
          required: ['characterSummary', 'perfectPixelPrompt', 'vnccsConditioningPrompt', 'paletteColors', 'silhouetteFeatures', 'lockedDnaChecksum']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({
      success: true,
      data: parsed
    });
  } catch (error) {
    console.error('Error generating character overview with Gemini:', error);
    return res.status(500).json({
      error: 'Failed to generate character overview with Gemini',
      details: error instanceof Error ? error.message : String(error)
    });
  }
});

// ---------------------------------------------------------------------------
// 2. API Route: ComfyUI Connection Test & Resource Discovery Proxy
// ---------------------------------------------------------------------------
app.post('/api/comfy/test-connection', async (req: Request, res: Response) => {
  try {
    const { serverUrl = 'http://127.0.0.1:8188' } = req.body;
    const cleanUrl = serverUrl.replace(/\/+$/, '');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    // 1. Fetch system stats
    const statsResp = await fetch(`${cleanUrl}/system_stats`, { signal: controller.signal }).catch(() => null);
    clearTimeout(timeout);

    if (!statsResp || !statsResp.ok) {
      return res.json({
        connected: false,
        error: `Could not reach ComfyUI server at ${cleanUrl}. Ensure ComfyUI is running and CORS is permitted.`,
        hasVnccsNodes: false,
        models: [],
        loras: []
      });
    }

    const stats = await statsResp.json().catch(() => ({}));

    // 2. Fetch object_info to detect VNCCS custom nodes and available models
    let hasVnccsNodes = false;
    let models: string[] = [];
    let loras: string[] = [];
    const discoveredVnccsNodes: string[] = [];

    try {
      const objInfoResp = await fetch(`${cleanUrl}/object_info`, { signal: AbortSignal.timeout(3000) });
      if (objInfoResp.ok) {
        const objInfo = await objInfoResp.json();
        const nodeKeys = Object.keys(objInfo);

        // Check for VNCCS custom nodes
        const expectedVnccs = [
          'VNCCS_CharacterCloner',
          'VNCCS_PoseStudio',
          'VNCCS_EmotionStudio',
          'VNCCS_ClothesDesigner',
          'VNCCS_ControlCenter'
        ];

        expectedVnccs.forEach(nodeName => {
          if (nodeKeys.some(k => k.toLowerCase().includes(nodeName.toLowerCase()))) {
            discoveredVnccsNodes.push(nodeName);
          }
        });

        hasVnccsNodes = discoveredVnccsNodes.length > 0;

        // Discover models if CheckpointLoader exists
        if (objInfo.CheckpointLoaderSimple?.input?.required?.ckpt_name?.[0]) {
          models = objInfo.CheckpointLoaderSimple.input.required.ckpt_name[0];
        }
        if (objInfo.LoraLoader?.input?.required?.lora_name?.[0]) {
          loras = objInfo.LoraLoader.input.required.lora_name[0];
        }
      }
    } catch {
      // Ignore resource discovery error if system stats succeeded
    }

    return res.json({
      connected: true,
      serverUrl: cleanUrl,
      stats,
      hasVnccsNodes,
      discoveredVnccsNodes,
      models,
      loras
    });
  } catch (error) {
    return res.json({
      connected: false,
      error: error instanceof Error ? error.message : String(error),
      hasVnccsNodes: false,
      models: [],
      loras: []
    });
  }
});

// ---------------------------------------------------------------------------
// 3. API Route: Proxy ComfyUI Prompt Submission
// ---------------------------------------------------------------------------
app.post('/api/comfy/queue-prompt', async (req: Request, res: Response) => {
  try {
    const { serverUrl = 'http://127.0.0.1:8188', prompt, clientId } = req.body;
    const cleanUrl = serverUrl.replace(/\/+$/, '');

    const comfyResp = await fetch(`${cleanUrl}/prompt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, client_id: clientId })
    });

    if (!comfyResp.ok) {
      const errText = await comfyResp.text();
      return res.status(comfyResp.status).json({
        error: 'ComfyUI prompt execution error',
        details: errText
      });
    }

    const data = await comfyResp.json();
    return res.json(data);
  } catch (error) {
    return res.status(500).json({
      error: 'Failed to proxy prompt to ComfyUI',
      details: error instanceof Error ? error.message : String(error)
    });
  }
});

// ---------------------------------------------------------------------------
// 4. API Route: Proxy ComfyUI Image View
// ---------------------------------------------------------------------------
app.get('/api/comfy/view', async (req: Request, res: Response) => {
  try {
    const { serverUrl = 'http://127.0.0.1:8188', filename, type = 'output', subfolder = '' } = req.query;
    const cleanUrl = String(serverUrl).replace(/\/+$/, '');
    const target = `${cleanUrl}/view?filename=${encodeURIComponent(String(filename))}&type=${encodeURIComponent(String(type))}&subfolder=${encodeURIComponent(String(subfolder))}`;

    const imgResp = await fetch(target);
    if (!imgResp.ok) {
      return res.status(imgResp.status).send('Image not found');
    }

    const contentType = imgResp.headers.get('content-type') || 'image/png';
    res.setHeader('Content-Type', contentType);
    const buffer = await imgResp.arrayBuffer();
    return res.send(Buffer.from(buffer));
  } catch (error) {
    return res.status(500).send('Error proxying image view');
  }
});

// ---------------------------------------------------------------------------
// 5. Vite Development Middlewares or Static Production Serving
// ---------------------------------------------------------------------------
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const httpServer = http.createServer(app);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const isHmrDisabled = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: isHmrDisabled ? false : { server: httpServer },
        ws: { server: httpServer },
        watch: isHmrDisabled ? null : {},
      },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[CharacterForge Server] Failed to start:', err);
  process.exit(1);
});
