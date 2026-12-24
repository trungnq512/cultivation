import { 
  GenerationJob, 
  CharacterAsset, 
  Character, 
  JobStatus, 
  AssetApprovalStatus 
} from '../types/character';
import { StorageService } from './storage';

type JobListener = (jobs: GenerationJob[]) => void;
type AssetListener = (assets: CharacterAsset[]) => void;

class JobOrchestrator {
  private jobs: GenerationJob[] = [];
  private assets: CharacterAsset[] = [];
  private jobListeners: JobListener[] = [];
  private assetListeners: AssetListener[] = [];

  constructor() {
    this.jobs = StorageService.loadJobs();
    this.assets = StorageService.loadAssets();
  }

  // -------------------------------------------------------------------------
  // Subscriptions
  // -------------------------------------------------------------------------

  public subscribeJobs(listener: JobListener): () => void {
    this.jobListeners.push(listener);
    listener(this.jobs);
    return () => {
      this.jobListeners = this.jobListeners.filter(l => l !== listener);
    };
  }

  public subscribeAssets(listener: AssetListener): () => void {
    this.assetListeners.push(listener);
    listener(this.assets);
    return () => {
      this.assetListeners = this.assetListeners.filter(l => l !== listener);
    };
  }

  private notifyJobs(): void {
    StorageService.saveJobs(this.jobs);
    this.jobListeners.forEach(l => l(this.jobs));
  }

  private notifyAssets(): void {
    StorageService.saveAssets(this.assets);
    this.assetListeners.forEach(l => l(this.assets));
  }

  // -------------------------------------------------------------------------
  // Job Lifecycle
  // -------------------------------------------------------------------------

  public createJob(
    characterId: string,
    engine: 'perfectpixel' | 'vnccs',
    type: 'overview' | 'directions' | 'spritesheet' | 'portrait' | 'emotions' | 'poses',
    promptSent?: string
  ): GenerationJob {
    const job: GenerationJob = {
      id: `job_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      characterId,
      engine,
      type,
      status: 'queued',
      progress: 0,
      currentStepDescription: 'Queued in orchestrator',
      resultAssetIds: [],
      promptSent,
      startedAt: Date.now()
    };

    this.jobs.unshift(job);
    this.notifyJobs();
    return job;
  }

  public updateJobProgress(
    jobId: string,
    progress: number,
    status: JobStatus = 'running',
    stepDesc?: string
  ): void {
    const job = this.jobs.find(j => j.id === jobId);
    if (!job) return;

    job.progress = Math.min(100, Math.max(0, progress));
    job.status = status;
    if (stepDesc) job.currentStepDescription = stepDesc;
    this.notifyJobs();
  }

  public finishJobSuccess(
    jobId: string,
    assets: CharacterAsset[]
  ): void {
    const job = this.jobs.find(j => j.id === jobId);
    if (!job) return;

    job.status = 'completed';
    job.progress = 100;
    job.currentStepDescription = 'Generation completed. Awaiting user review.';
    job.resultAssetIds = assets.map(a => a.id);
    job.finishedAt = Date.now();

    // Add assets to memory
    this.assets.unshift(...assets);
    this.notifyAssets();
    this.notifyJobs();
  }

  public finishJobFailure(
    jobId: string,
    error: string
  ): void {
    const job = this.jobs.find(j => j.id === jobId);
    if (!job) return;

    job.status = 'failed';
    job.error = error;
    job.currentStepDescription = `Failed: ${error}`;
    job.finishedAt = Date.now();
    this.notifyJobs();
  }

  public cancelJob(jobId: string): void {
    const job = this.jobs.find(j => j.id === jobId);
    if (!job || job.status === 'completed' || job.status === 'failed') return;

    job.status = 'cancelled';
    job.currentStepDescription = 'Cancelled by user';
    job.finishedAt = Date.now();
    this.notifyJobs();
  }

  // -------------------------------------------------------------------------
  // Asset Management & Approval Workflow
  // -------------------------------------------------------------------------

  public approveAsset(
    assetId: string,
    character: Character,
    onCharacterUpdated: (updated: Character) => void
  ): void {
    const asset = this.assets.find(a => a.id === assetId);
    if (!asset) return;

    asset.approvalStatus = 'approved';
    this.notifyAssets();

    // Lock as canonical reference on the character
    const updated = { ...character };
    if (asset.category === 'overview' || asset.engine === 'perfectpixel') {
      updated.visualReferences.canonicalOverviewAssetId = asset.id;
      if (asset.metadata.prompt) {
        updated.visualReferences.overviewPrompt = asset.metadata.prompt;
      }
      if (asset.metadata.direction) {
        updated.visualReferences.directionSprites[asset.metadata.direction] = asset.dataUrl;
      }
    } else if (asset.category === 'portrait' || asset.engine === 'vnccs') {
      updated.visualReferences.canonicalPortraitAssetId = asset.id;
      if (asset.metadata.emotion) {
        updated.visualReferences.emotionPortraits[asset.metadata.emotion] = asset.dataUrl;
      }
    }

    updated.updatedAt = Date.now();
    onCharacterUpdated(updated);
  }

  public rejectAsset(assetId: string): void {
    const asset = this.assets.find(a => a.id === assetId);
    if (!asset) return;

    asset.approvalStatus = 'rejected';
    this.notifyAssets();
  }

  public getAssetsForCharacter(characterId: string): CharacterAsset[] {
    return this.assets.filter(a => a.characterId === characterId);
  }
}

export const Orchestrator = new JobOrchestrator();
