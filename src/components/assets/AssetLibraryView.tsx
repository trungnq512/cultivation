import React, { useState, useEffect } from 'react';
import { Character, CharacterAsset, AppLanguage } from '../../types/character';
import { Orchestrator } from '../../services/job-orchestrator';
import { getT } from '../../utils/i18n';
import { 
  FolderGit2, 
  CheckCircle2, 
  XCircle, 
  Download, 
  Sparkles, 
  Compass, 
  ShieldCheck, 
  Filter,
  Eye,
  Trash2
} from 'lucide-react';

interface AssetLibraryViewProps {
  character: Character;
  language: AppLanguage;
  onUpdateCharacter: (updated: Character) => void;
}

export const AssetLibraryView: React.FC<AssetLibraryViewProps> = ({
  character,
  language,
  onUpdateCharacter
}) => {
  const t = getT(language);
  const [assets, setAssets] = useState<CharacterAsset[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [inspectAsset, setInspectAsset] = useState<CharacterAsset | null>(null);

  useEffect(() => {
    const unsub = Orchestrator.subscribeAssets((allAssets) => {
      setAssets(allAssets.filter(a => a.characterId === character.id));
    });
    return unsub;
  }, [character.id]);

  const filteredAssets = assets.filter(a => {
    if (categoryFilter !== 'ALL' && a.category !== categoryFilter) return false;
    if (statusFilter !== 'ALL' && a.approvalStatus !== statusFilter) return false;
    return true;
  });

  const handleApprove = (assetId: string) => {
    Orchestrator.approveAsset(assetId, character, onUpdateCharacter);
  };

  const handleReject = (assetId: string) => {
    Orchestrator.rejectAsset(assetId);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-950 border border-purple-500/30 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40">
            <FolderGit2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-slate-100">
              Character Asset Registry & Approvals
            </h2>
            <p className="text-xs text-slate-400">
              Approved visual references conditioning downstream VNCCS pipelines and sprite libraries.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <span>Total Assets: {assets.length}</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/80 p-3 rounded-2xl border border-slate-800 text-xs">
        {/* Category Filters */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-slate-500 font-mono text-[11px] mr-1">Category:</span>
          {['ALL', 'overview', 'portrait', 'expression', 'spritesheet'].map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-2.5 py-1 rounded-xl uppercase font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-purple-500/20 border border-purple-500/40 text-purple-300'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-1.5">
          <span className="text-slate-500 font-mono text-[11px] mr-1">Status:</span>
          {['ALL', 'approved', 'pending', 'rejected'].map(st => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-2.5 py-1 rounded-xl uppercase font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                statusFilter === st
                  ? 'bg-amber-500/20 border border-amber-500/40 text-amber-300'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Asset Cards Grid */}
      {filteredAssets.length === 0 ? (
        <div className="p-12 text-center bg-slate-950/40 border border-dashed border-slate-800 rounded-2xl space-y-2">
          <FolderGit2 className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="font-serif font-bold text-slate-300 text-sm">No Assets Found</p>
          <p className="text-xs text-slate-500">
            Generate character overviews in Stage A or detailed portraits in Stage B to populate the asset library.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAssets.map(asset => {
            const isApproved = asset.approvalStatus === 'approved';
            const isPending = asset.approvalStatus === 'pending';

            return (
              <div
                key={asset.id}
                className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col gap-3 shadow-lg hover:border-slate-700 transition-colors"
              >
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase border ${
                    asset.engine === 'perfectpixel'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  }`}>
                    {asset.engine === 'perfectpixel' ? 'Stage A · PerfectPixel' : 'Stage B · VNCCS'}
                  </span>

                  <span className={`text-[9.5px] font-mono font-bold uppercase px-1.5 py-0.5 rounded ${
                    isApproved
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : isPending
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  }`}>
                    {asset.approvalStatus}
                  </span>
                </div>

                {/* Preview Thumbnail */}
                <div 
                  onClick={() => setInspectAsset(asset)}
                  className="w-full aspect-square bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden p-2 cursor-pointer hover:border-purple-500/40 transition-colors relative group"
                >
                  {asset.dataUrl ? (
                    <img 
                      src={asset.dataUrl} 
                      alt="Asset preview" 
                      className="w-full h-full object-contain drop-shadow-md" 
                    />
                  ) : (
                    <div className="text-center p-3 text-slate-500 text-xs">
                      <Sparkles className="w-5 h-5 mx-auto mb-1 text-cyan-400" />
                      <span>{asset.metadata.prompt || 'Generated Asset'}</span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Eye className="w-5 h-5 text-slate-100" />
                  </div>
                </div>

                {/* Metadata & Actions */}
                <div className="space-y-1 text-[11px] text-slate-400 font-mono">
                  <div className="flex justify-between">
                    <span>Category:</span>
                    <span className="text-slate-200 uppercase">{asset.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Resolution:</span>
                    <span className="text-slate-200">{asset.metadata.width}×{asset.metadata.height} px</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                  {isPending && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleReject(asset.id)}
                        className="flex-1 py-1 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-800 text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApprove(asset.id)}
                        className="flex-1 py-1 px-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>
                    </>
                  )}

                  {isApproved && asset.dataUrl && (
                    <a
                      href={asset.dataUrl}
                      download={`asset_${asset.id}.png`}
                      className="w-full py-1.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-mono flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-400" />
                      <span>Download PNG</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Asset Inspection Modal */}
      {inspectAsset && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-slate-950 border border-purple-500/40 rounded-2xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-serif font-bold text-slate-100 text-sm flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-purple-400" />
                <span>Asset Inspection · {inspectAsset.category.toUpperCase()}</span>
              </h3>
              <button
                type="button"
                onClick={() => setInspectAsset(null)}
                className="text-slate-400 hover:text-slate-200 text-xs font-mono cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center justify-center bg-slate-900 p-4 rounded-xl border border-slate-800">
              {inspectAsset.dataUrl ? (
                <img 
                  src={inspectAsset.dataUrl} 
                  alt="Full preview" 
                  className="max-h-80 w-auto object-contain drop-shadow-md" 
                />
              ) : (
                <p className="text-xs text-slate-400 font-mono">No direct raster URL available</p>
              )}
            </div>

            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
              <p>ID: {inspectAsset.id}</p>
              <p>Engine: {inspectAsset.engine.toUpperCase()}</p>
              {inspectAsset.metadata.prompt && (
                <p className="text-[11px] text-slate-400 font-sans mt-2">
                  <strong>Prompt:</strong> {inspectAsset.metadata.prompt}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setInspectAsset(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-300 text-xs hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
