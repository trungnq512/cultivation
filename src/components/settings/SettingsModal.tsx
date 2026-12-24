import React, { useState } from 'react';
import { AppSettings, AppLanguage } from '../../types/character';
import { testComfyConnection } from '../../services/comfyui-vnccs';
import { StorageService } from '../../services/storage';
import { getT } from '../../utils/i18n';
import { 
  Settings, 
  Cpu, 
  Server, 
  ShieldCheck, 
  Key, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  Lock, 
  X,
  Languages,
  Eye,
  EyeOff
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  settings: AppSettings;
  onUpdateSettings: (updated: AppSettings) => void;
  onClose: () => void;
}

const GEMINI_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-pro',
  'gemini-3-pro-image',
  'imagen-3.0-generate-002'
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  settings,
  onUpdateSettings,
  onClose
}) => {
  const t = getT(settings.language);

  const [formSettings, setFormSettings] = useState<AppSettings>(settings);
  const [showApiKey, setShowApiKey] = useState<boolean>(false);
  const [isTestingComfy, setIsTestingComfy] = useState<boolean>(false);
  const [comfyTestResult, setComfyTestResult] = useState<{ success: boolean; msg: string } | null>(null);

  if (!isOpen) return null;

  const handleTestComfy = async () => {
    setIsTestingComfy(true);
    setComfyTestResult(null);

    try {
      const report = await testComfyConnection(formSettings.comfyUrl);
      if (report.connected) {
        const updated = {
          ...formSettings,
          comfyConnected: true,
          comfyHasVnccsNodes: report.hasVnccsNodes,
          comfyDiscoveredVnccsNodes: report.discoveredVnccsNodes,
          comfyModels: report.models,
          comfyLoras: report.loras,
          selectedComfyModel: formSettings.selectedComfyModel || report.models[0] || '',
          selectedComfyLora: formSettings.selectedComfyLora || report.loras[0] || ''
        };
        setFormSettings(updated);
        setComfyTestResult({
          success: true,
          msg: `Connected! Discovered ${report.discoveredVnccsNodes.length} VNCCS nodes and ${report.models.length} checkpoints.`
        });
      } else {
        setFormSettings(prev => ({ ...prev, comfyConnected: false }));
        setComfyTestResult({
          success: false,
          msg: report.error || 'Connection failed'
        });
      }
    } catch (err) {
      setComfyTestResult({
        success: false,
        msg: err instanceof Error ? err.message : String(err)
      });
    } finally {
      setIsTestingComfy(false);
    }
  };

  const handleSave = () => {
    StorageService.saveSettings(formSettings);
    onUpdateSettings(formSettings);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-slate-950 border border-purple-500/40 rounded-3xl p-6 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-slate-100 text-base">
                {t.settings.title}
              </h3>
              <p className="text-xs text-slate-400">
                Configure API keys and ComfyUI server connections for both generation engines.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section 1: PerfectPixel Gemini Configuration */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-amber-500/30 space-y-3.5">
          <div className="flex items-center justify-between">
            <h4 className="font-serif font-bold text-amber-300 text-xs flex items-center gap-2">
              <Cpu className="w-4 h-4 text-amber-400" />
              <span>{t.settings.geminiTitle}</span>
            </h4>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
              PROVIDER ADAPTER
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            {t.settings.geminiDesc}
          </p>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300">
              {t.settings.apiKeyLabel}
            </label>
            <div className="relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={formSettings.geminiApiKey}
                onChange={(e) => setFormSettings(prev => ({ ...prev, geminiApiKey: e.target.value }))}
                placeholder={t.settings.apiKeyPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-amber-400 focus:outline-hidden pr-10"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(prev => !prev)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-200 cursor-pointer"
              >
                {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {t.settings.modelLabel}
            </label>
            <select
              value={formSettings.geminiModel}
              onChange={(e) => setFormSettings(prev => ({ ...prev, geminiModel: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-amber-400 focus:outline-hidden cursor-pointer"
            >
              {GEMINI_MODELS.map(m => (
                <option key={m} value={m} className="bg-slate-950">{m}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Section 2: ComfyUI VNCCS Backend Configuration */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-cyan-500/30 space-y-3.5">
          <div className="flex items-center justify-between">
            <h4 className="font-serif font-bold text-cyan-300 text-xs flex items-center gap-2">
              <Server className="w-4 h-4 text-cyan-400" />
              <span>{t.settings.comfyTitle}</span>
            </h4>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
              formSettings.comfyConnected 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
            }`}>
              {formSettings.comfyConnected ? 'ONLINE' : 'DISCONNECTED'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            {t.settings.comfyDesc}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {t.settings.serverUrlLabel}
              </label>
              <input
                type="text"
                value={formSettings.comfyUrl}
                onChange={(e) => setFormSettings(prev => ({ ...prev, comfyUrl: e.target.value }))}
                placeholder="http://127.0.0.1:8188"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-cyan-400 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {t.settings.wsUrlLabel}
              </label>
              <input
                type="text"
                value={formSettings.comfyWsUrl}
                onChange={(e) => setFormSettings(prev => ({ ...prev, comfyWsUrl: e.target.value }))}
                placeholder="ws://127.0.0.1:8188/ws"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-xs font-mono focus:border-cyan-400 focus:outline-hidden"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleTestComfy}
            disabled={isTestingComfy}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-cyan-500/50 text-cyan-300 font-mono text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isTestingComfy ? 'animate-spin' : ''}`} />
            <span>{isTestingComfy ? 'Testing Connection...' : t.settings.testComfy}</span>
          </button>

          {comfyTestResult && (
            <div className={`p-3 rounded-xl border text-xs font-mono flex items-start gap-2 ${
              comfyTestResult.success ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
            }`}>
              {comfyTestResult.success ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 shrink-0 mt-0.5" />}
              <span>{comfyTestResult.msg}</span>
            </div>
          )}

          {/* Discovered Resources */}
          {formSettings.comfyDiscoveredVnccsNodes.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-slate-800 text-xs">
              <span className="font-semibold text-slate-300">{t.settings.discoveredNodes}:</span>
              <div className="flex flex-wrap gap-1">
                {formSettings.comfyDiscoveredVnccsNodes.map(node => (
                  <span key={node} className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 font-mono text-[10px] border border-cyan-500/30">
                    {node}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Save Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <p className="text-[10px] text-slate-500 max-w-sm">
            {t.settings.securityNotice}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs hover:bg-slate-800 cursor-pointer"
            >
              {t.common.cancel}
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-amber-500 hover:from-purple-500 hover:to-amber-400 text-slate-950 font-serif font-bold text-xs shadow-lg shadow-purple-950/50 cursor-pointer"
            >
              {t.settings.saveSettings}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
