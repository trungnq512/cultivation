export type CoreType = 'PHAP_TU' | 'THE_TU' | 'KHI_TU' | 'HON_TU';

export interface SingleCoreState {
  type: CoreType;
  vietnameseName: string;
  englishName: string;
  description: string;
  role: 'PRIMARY' | 'SECONDARY';
  state: 'ACTIVE' | 'DORMANT' | 'LOCKED';
  majorIndex: number;
  subLevel: number;
  masteryPercent: number;
  investmentPercent: number;
  color: string;
}

export interface CultivationCoresState {
  primaryCoreType: CoreType;
  cores: Record<CoreType, SingleCoreState>;
  overallEfficiencyPercent: number;
  activeSynergies: string[];
  activeConflicts: string[];
  foundationCapacity: number;
  currentBurden: number;
  foundationPressurePercent: number;
  coreSynchronizationPercent: number;
}
