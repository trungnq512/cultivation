import React, { useState, useEffect } from 'react';
import { GenerationJob, AppLanguage } from '../../types/character';
import { Orchestrator } from '../../services/job-orchestrator';
import { getT } from '../../utils/i18n';
import { 
  Activity, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  RotateCw, 
  X,
  AlertCircle
} from 'lucide-react';

interface JobQueueDrawerProps {
  isOpen: boolean;
  language: AppLanguage;
  onClose: () => void;
}

export const JobQueueDrawer: React.FC<JobQueueDrawerProps> = ({
  isOpen,
  language,
  onClose
}) => {
  const t = getT(language);
  const [jobs, setJobs] = useState<GenerationJob[]>([]);

  useEffect(() => {
    const unsub = Orchestrator.subscribeJobs((allJobs) => {
      setJobs(allJobs);
    });
    return unsub;
  }, []);

  if (!isOpen) return null;

  const handleCancel = (jobId: string) => {
    Orchestrator.cancelJob(jobId);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-slate-950/95 border-l border-slate-800 shadow-2xl p-4 flex flex-col gap-4 backdrop-blur-md animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 font-serif font-bold text-slate-100 text-sm">
          <Activity className="w-4 h-4 text-cyan-400" />
          <span>Generation Job Tracker</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Jobs List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {jobs.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs font-mono">
            No active or past generation jobs in queue.
          </div>
        ) : (
          jobs.map(job => {
            const isRunning = job.status === 'running' || job.status === 'queued';
            const isCompleted = job.status === 'completed';
            const isFailed = job.status === 'failed';

            return (
              <div
                key={job.id}
                className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-mono font-bold">
                    <span className={`w-2 h-2 rounded-full ${
                      isRunning ? 'bg-cyan-400 animate-ping' : isCompleted ? 'bg-emerald-400' : 'bg-rose-400'
                    }`} />
                    <span className="text-slate-200 uppercase">{job.engine} · {job.type}</span>
                  </div>

                  <span className={`text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                    isCompleted
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : isRunning
                      ? 'bg-cyan-500/20 text-cyan-300'
                      : 'bg-rose-500/20 text-rose-300'
                  }`}>
                    {job.status}
                  </span>
                </div>

                {/* Progress Bar */}
                {isRunning && (
                  <div className="space-y-1">
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-300"
                        style={{ width: `${job.progress}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono flex items-center justify-between">
                      <span>{job.currentStepDescription}</span>
                      <span>{job.progress}%</span>
                    </p>
                  </div>
                )}

                {/* Error Message */}
                {isFailed && job.error && (
                  <p className="text-[10.5px] text-rose-300 font-mono bg-rose-950/30 p-2 rounded-lg border border-rose-900">
                    {job.error}
                  </p>
                )}

                {/* Controls */}
                <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pt-1">
                  <span>{new Date(job.startedAt).toLocaleTimeString()}</span>
                  {isRunning && (
                    <button
                      type="button"
                      onClick={() => handleCancel(job.id)}
                      className="text-rose-400 hover:text-rose-300 font-bold cursor-pointer"
                    >
                      Cancel Job
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
