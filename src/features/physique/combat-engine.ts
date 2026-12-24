import { MasterPhysiqueDefinition } from './types';

export interface CombatMatchupReport {
  score: number;
  advantages: string[];
  disadvantages: string[];
  winChancePercent: number;
  summary: string;
  verdict: 'ATTACKER_FAVORED' | 'DEFENDER_FAVORED' | 'BALANCED';
  attackerAdvantagePercent: number;
  defenderAdvantagePercent: number;
  tacticalAnalysis: string;
  countersApplied: string[];
}

export function calculateCombatEffects() {
  return {};
}

export function evaluatePhysiqueMatchup(
  primary?: string | MasterPhysiqueDefinition,
  opponent?: string | MasterPhysiqueDefinition,
  _extra?: unknown
): CombatMatchupReport {
  const pId = typeof primary === 'string' ? primary : primary?.id;
  const oId = typeof opponent === 'string' ? opponent : opponent?.id;
  const same = Boolean(pId && oId && pId === oId);
  return {
    score: same ? 50 : 62,
    advantages: ['Tâm pháp tương sinh', 'Khí huyết dồi dào'],
    disadvantages: ['Cần chú ý pháp phòng'],
    winChancePercent: same ? 50 : 62,
    summary: same
      ? 'Hai bên có thể chất tương đồng, thắng bại phụ thuộc vào cảnh giới và công pháp.'
      : 'Thể chất hiện tại nắm lợi thế nhỏ trong giao tranh đường dài.',
    verdict: same ? 'BALANCED' : 'ATTACKER_FAVORED',
    attackerAdvantagePercent: same ? 0 : 12,
    defenderAdvantagePercent: same ? 0 : -12,
    tacticalAnalysis: same
      ? 'Cần dựa vào trang bị và đột phá cảnh giới để tạo đột biến.'
      : 'Phát huy ưu thế lĩnh vực thể chất và công pháp khắc chế để áp đảo đối thủ.',
    countersApplied: same ? [] : ['Khắc chế nhẹ thuộc tính']
  };
}
