export type CoreType = 'PHAP_TU' | 'THE_TU' | 'KHI_TU' | 'HON_TU';

export interface SingleCoreState {
  type: CoreType;
  vietnameseName: string;
  englishName: string;
  germanName?: string;
  description: string;
  englishDescription?: string;
  germanDescription?: string;
  role: 'PRIMARY' | 'SECONDARY';
  state: 'ACTIVE' | 'DORMANT' | 'LOCKED';
  majorIndex: number;
  subLevel: number;
  stage?: 'EARLY' | 'MID' | 'LATE' | 'PEAK';
  currentExp?: number;
  maxExp?: number;
  masteryPercent: number;
  investmentPercent: number;
  color: string;
  awakenedAt?: number;
}

export interface CultivationCoresState {
  primaryCoreType: CoreType;
  cores: Record<CoreType, SingleCoreState>;
  awakeningInitialized?: boolean;
  overallEfficiencyPercent: number;
  activeSynergies: string[];
  activeConflicts: string[];
  foundationCapacity: number;
  currentBurden: number;
  foundationPressurePercent: number;
  coreSynchronizationPercent: number;
}
