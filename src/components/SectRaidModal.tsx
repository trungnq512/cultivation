import React, { useMemo, useState } from 'react';
import {
  Swords,
  Shield,
  Heart,
  Zap,
  Crown,
  Sparkles,
  X,
  Trophy,
  RotateCcw,
  Gem,
  Gauge,
  Check,
  Wind
} from 'lucide-react';
import { CultivatorState, InventoryItem } from '../types/cultivation';
import {
  ExtendedSectDef,
  SectMemberDefender,
  SectMemberTreasure,
  getLocalizedTreasureName
} from '../features/sects/sectPool';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import {
  CORE_TAB_META,
  CombatSkillDef,
  CoreTabId,
  buildOpponentComboStrategy,
  getSkillsByCore,
  resolveComboInitiative
} from '../features/sects/combatSkills';
import { sounds } from '../utils/audio';
import { EntityStatInspectModal } from './EntityStatInspectModal';
import {
  ELEMENT_REGISTRY,
  calculateElementalDamage,
  getLocalizedElementName,
  resolveAttackElementFromText
} from '../features/stats/elements';
import { buildSectNpcStatSheet } from '../features/stats/entity-stats';

interface SectRaidModalProps {
  cultivator: CultivatorState;
  mode: 'SECT_RAID' | 'TRIAL_TOWER' | 'ARENA';
  title: string;
  subtitle?: string;
  targetSect?: ExtendedSectDef | null;
  roster: SectMemberDefender[];
  onClose: () => void;
  onVictory: (reward: {
    stones: number;
    daoPoints: number;
    contribution: number;
    lootTreasure?: InventoryItem | null;
  }) => void;
  onDefeat: () => void;
}

function treasureToInventoryItem(tr: SectMemberTreasure): InventoryItem {
  return {
    id: `${tr.id}_loot_${Date.now()}`,
    name: tr.name,
    vietnameseName: tr.vietnameseName,
    germanName: tr.germanName,
    category: 'EQUIPMENT',
    quality: tr.quality,
    count: 1,
    equipSlot: tr.kind === 'MAGIC' && tr.weaponKind !== 'NONE' ? 'WEAPON' : 'TREASURE',
    weaponKind: tr.weaponKind !== 'NONE' ? tr.weaponKind : undefined,
    stats: {
      dharmaAtk: tr.kind === 'DHARMA' ? tr.bonusAtk : Math.round(tr.bonusAtk * 0.4),
      physAtk: tr.kind === 'MAGIC' ? tr.bonusAtk : Math.round(tr.bonusAtk * 0.4),
      defense: tr.bonusDef,
      vitality: tr.bonusHp
    },
    description: `${tr.kind === 'DHARMA' ? 'Pháp Bảo' : 'Linh Bảo'}: ${tr.skillLabelVi}.`,
    englishDescription: `${tr.kind === 'DHARMA' ? 'Dharma Treasure' : 'Magic Treasure'}: ${tr.skillLabelEn}.`,
    germanDescription: `${tr.kind === 'DHARMA' ? 'Dharma-Schatz' : 'Magischer Schatz'}: ${tr.skillLabelDe}.`
  };
}

function qualityTextClass(quality: SectMemberTreasure['quality']): string {
  switch (quality) {
    case 'LEGENDARY':
      return 'text-amber-300 border-amber-400/50 bg-amber-500/15';
    case 'EPIC':
      return 'text-purple-300 border-purple-400/50 bg-purple-500/15';
    case 'RARE':
      return 'text-cyan-300 border-cyan-400/50 bg-cyan-500/15';
    case 'UNCOMMON':
      return 'text-emerald-300 border-emerald-400/50 bg-emerald-500/15';
    default:
      return 'text-slate-300 border-slate-600 bg-slate-800/60';
  }
}

const ROLE_ORDER: Record<CombatSkillDef['role'], number> = {
  BUFF: 0,
  GUARD: 1,
  ATTACK: 2
};

export const SectRaidModal: React.FC<SectRaidModalProps> = ({
  cultivator,
  mode,
  title,
  subtitle,
  targetSect,
  roster,
  onClose,
  onVictory,
  onDefeat
}) => {
  const lang = cultivator.language || 'vi';
  const msg = (vi: string, en: string, de: string) =>
    lang === 'en' ? en : lang === 'de' ? de : vi;

  const stats = useMemo(() => calculateCultivatorStats(cultivator), [cultivator]);
  const poolBuffActive = (cultivator.sectWorldState?.poolBuffUntil || 0) > Date.now();
  const buffMult = poolBuffActive ? 1.15 : 1.0;

  const playerMaxHp = Math.max(200, Math.round(stats.maxVitality * buffMult));
  const playerMaxQi = Math.max(80, Math.round(stats.maxQi));
  const playerBaseAtk = Math.max(20, Math.round((stats.dharmaAtk + stats.physAtk) * 0.65 * buffMult));
  const playerBaseDef = Math.max(10, Math.round((stats.dharmaDef + stats.physDef) * 0.55 * buffMult));
  const basePlayerSpeed = stats.speed || 60;
  const basePlayerReflection = stats.reflection || 55;
  const basePlayerReaction = stats.reaction || 58;

  const [stageIdx, setStageIdx] = useState(0);
  const [turnIndex, setTurnIndex] = useState(1);
  const [playerHp, setPlayerHp] = useState(playerMaxHp);
  const [playerQi, setPlayerQi] = useState(playerMaxQi);
  const [playerShield, setPlayerShield] = useState(0);
  const [playerAtkBuff, setPlayerAtkBuff] = useState<{ pct: number; turns: number }>({ pct: 0, turns: 0 });
  const [playerDefBuff, setPlayerDefBuff] = useState<{ pct: number; turns: number }>({ pct: 0, turns: 0 });
  const [playerSpeedBuff, setPlayerSpeedBuff] = useState<{ pct: number; turns: number }>({ pct: 0, turns: 0 });
  const [playerDmgRed, setPlayerDmgRed] = useState<{ pct: number; turns: number }>({ pct: 0, turns: 0 });

  const currentEnemy = roster[stageIdx];
  const [enemyHp, setEnemyHp] = useState(currentEnemy?.maxHp || 300);
  const [enemyShield, setEnemyShield] = useState(0);
  const [enemyAtkBuffPct, setEnemyAtkBuffPct] = useState(0);

  const [activeCore, setActiveCore] = useState<CoreTabId>('PHAP_TU');
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>(['sk_phap_atk_1']);
  const [phase, setPhase] = useState<'FIGHTING' | 'STAGE_CLEARED' | 'VICTORY' | 'DEFEAT'>('FIGHTING');
  const [inspectEnemyOpen, setInspectEnemyOpen] = useState(false);

  const enemySheet = useMemo(() => {
    if (!currentEnemy) return null;
    if (currentEnemy.statSheet) return currentEnemy.statSheet;
    return buildSectNpcStatSheet(
      {
        id: currentEnemy.id,
        name: currentEnemy.name,
        rankIndex: currentEnemy.rankIndex,
        rankTitleVi: currentEnemy.rankTitleVi,
        rankTitleEn: currentEnemy.rankTitleEn,
        rankTitleDe: currentEnemy.rankTitleDe,
        power: currentEnemy.power,
        maxHp: currentEnemy.maxHp,
        atk: currentEnemy.atk,
        def: currentEnemy.def,
        speed: currentEnemy.speed,
        reaction: currentEnemy.reaction,
        reflection: currentEnemy.reflection,
        isLeader: currentEnemy.isLeader,
        isBeastClone: currentEnemy.isBeastClone,
        treasureName: currentEnemy.treasure?.vietnameseName,
        treasureSkill: currentEnemy.treasure?.skillLabelVi,
        sectName: targetSect?.vietnameseName,
        sectSpecialtyCore: targetSect?.specialtyCore || null
      },
      lang
    );
  }, [currentEnemy, targetSect, lang]);
  const [combatLog, setCombatLog] = useState<string[]>([
    msg(
      'Chọn 1 hoặc nhiều chiêu thức (Tăng ích / Hộ thể / Công kích) ở các hệ rồi bấm Xác Nhận Xuất Chiêu.',
      'Select one or more Buff / Guard / Attack skills across cores, then confirm your combo.',
      'Wähle einen oder mehrere Skills (Buff / Schutz / Angriff) und bestätige.'
    )
  ]);

  const allSkillsByCore = useMemo(() => {
    return {
      PHAP_TU: getSkillsByCore(cultivator, 'PHAP_TU'),
      THE_TU: getSkillsByCore(cultivator, 'THE_TU'),
      KHI_TU: getSkillsByCore(cultivator, 'KHI_TU'),
      HON_TU: getSkillsByCore(cultivator, 'HON_TU')
    };
  }, [cultivator]);

  const skillMap = useMemo(() => {
    const map = new Map<string, CombatSkillDef>();
    Object.values(allSkillsByCore).forEach(list => list.forEach(s => map.set(s.id, s)));
    return map;
  }, [allSkillsByCore]);

  const selectedSkillsOrdered = useMemo(() => {
    return selectedSkillIds
      .map(id => skillMap.get(id))
      .filter((s): s is CombatSkillDef => Boolean(s))
      .sort((a, b) => ROLE_ORDER[a.role] - ROLE_ORDER[b.role]);
  }, [selectedSkillIds, skillMap]);

  const totalSelectedQi = useMemo(
    () => selectedSkillsOrdered.reduce((acc, s) => acc + s.qiCost, 0),
    [selectedSkillsOrdered]
  );

  const currentPlayerSpeed = Math.round(basePlayerSpeed * (1 + playerSpeedBuff.pct / 100));
  const enemySpeed = currentEnemy?.speed || Math.round(48 + (currentEnemy?.rankIndex || 0) * 24);
  const enemyReflection = currentEnemy?.reflection || Math.round(44 + (currentEnemy?.rankIndex || 0) * 22);
  const enemyReaction = currentEnemy?.reaction || Math.round(46 + (currentEnemy?.rankIndex || 0) * 23);

  const previewInitiative = useMemo(
    () =>
      resolveComboInitiative(
        currentPlayerSpeed,
        basePlayerReflection,
        basePlayerReaction,
        enemySpeed,
        enemyReflection,
        enemyReaction,
        Math.max(1, selectedSkillsOrdered.length),
        2
      ),
    [
      currentPlayerSpeed,
      basePlayerReflection,
      basePlayerReaction,
      enemySpeed,
      enemyReflection,
      enemyReaction,
      selectedSkillsOrdered.length
    ]
  );

  const toggleSkill = (id: string) => {
    setSelectedSkillIds(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 4) return prev; // cap combo at 4 skills per turn for clarity
      return [...prev, id];
    });
  };

  const pushLogs = (entries: string[]) => {
    setCombatLog(prev => [...entries.reverse(), ...prev].slice(0, 12));
  };

  const skillName = (s: CombatSkillDef) =>
    lang === 'en' ? s.nameEn : lang === 'de' ? s.nameDe : s.nameVi;

  const skillDesc = (s: CombatSkillDef) =>
    lang === 'en' ? s.descEn : lang === 'de' ? s.descDe : s.descVi;

  const roleLabel = (role: CombatSkillDef['role']) => {
    if (role === 'BUFF') return msg('Tăng Ích', 'Buff', 'Buff');
    if (role === 'GUARD') return msg('Hộ Thể', 'Guard', 'Schutz');
    return msg('Công Kích', 'Attack', 'Angriff');
  };

  const roleClass = (role: CombatSkillDef['role']) => {
    if (role === 'BUFF') return 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10';
    if (role === 'GUARD') return 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10';
    return 'text-rose-300 border-rose-500/40 bg-rose-500/10';
  };

  const calcReward = (wonAll: boolean) => {
    const basePower = targetSect?.power || currentEnemy?.power || 500;
    const rankFactor = wonAll ? 1 : Math.max(0.2, stageIdx / Math.max(1, roster.length));
    const scale = Math.min(18, Math.max(1, Math.sqrt(basePower / 1200)));
    if (mode === 'TRIAL_TOWER') {
      return {
        stones: Math.round(220 * scale * rankFactor),
        daoPoints: Math.round(140 * scale * rankFactor),
        contribution: Math.round(110 * scale * rankFactor),
        lootTreasure: wonAll && currentEnemy?.treasure ? treasureToInventoryItem(currentEnemy.treasure) : null
      };
    }
    if (mode === 'ARENA') {
      return {
        stones: Math.round(180 * scale * rankFactor),
        daoPoints: Math.round(90 * scale * rankFactor),
        contribution: Math.round(150 * scale * rankFactor),
        lootTreasure: null
      };
    }
    return {
      stones: Math.round(480 * scale * rankFactor),
      daoPoints: Math.round(240 * scale * rankFactor),
      contribution: Math.round(320 * scale * rankFactor),
      lootTreasure: wonAll && roster[roster.length - 1]?.treasure ? treasureToInventoryItem(roster[roster.length - 1].treasure) : null
    };
  };

  const decayBuffs = () => {
    setPlayerAtkBuff(b => (b.turns > 1 ? { ...b, turns: b.turns - 1 } : { pct: 0, turns: 0 }));
    setPlayerDefBuff(b => (b.turns > 1 ? { ...b, turns: b.turns - 1 } : { pct: 0, turns: 0 }));
    setPlayerSpeedBuff(b => (b.turns > 1 ? { ...b, turns: b.turns - 1 } : { pct: 0, turns: 0 }));
    setPlayerDmgRed(b => (b.turns > 1 ? { ...b, turns: b.turns - 1 } : { pct: 0, turns: 0 }));
  };

  const runOpponentTurn = (
    curPlayerHp: number,
    curPlayerShield: number,
    curEnemyHp: number,
    curEnemyShield: number,
    curEnemyAtkPct: number,
    enemyDefEff: number,
    enemyMaxMoves: number,
    activeDefBuffPct: number,
    activeDmgRedPct: number,
    logs: string[]
  ) => {
    let nextPHp = curPlayerHp;
    let nextPShield = curPlayerShield;
    let nextEShield = curEnemyShield;
    let nextEAtkPct = curEnemyAtkPct;

    const moves = buildOpponentComboStrategy(currentEnemy, curEnemyHp / Math.max(1, currentEnemy.maxHp), turnIndex);
    const allowedMoves = moves.slice(0, Math.max(1, enemyMaxMoves));
    if (allowedMoves.length < moves.length) {
      logs.push(
        msg(
          `Tốc độ của ngươi áp đảo, cắt đứt ${moves.length - allowedMoves.length} chiêu sau của đối thủ!`,
          `Your superior speed interrupted ${moves.length - allowedMoves.length} of the opponent's trailing skills!`,
          `Dein Tempo unterbrach ${moves.length - allowedMoves.length} gegnerische Züge!`
        )
      );
    }

    const effPlayerDef = Math.round(playerBaseDef * (1 + activeDefBuffPct / 100));

    for (const move of allowedMoves) {
      const mName = lang === 'en' ? move.nameEn : lang === 'de' ? move.nameDe : move.nameVi;
      if (move.role === 'GUARD') {
        const gain = Math.round(currentEnemy.maxHp * move.powerMult * enemyDefEff);
        nextEShield += gain;
        logs.push(
          msg(
            `${currentEnemy.name} thi triển [${mName}], tạo ${gain.toLocaleString()} hộ thuẫn.`,
            `${currentEnemy.name} casts [${mName}] for ${gain.toLocaleString()} shield.`,
            `${currentEnemy.name} wirkt [${mName}] (+${gain.toLocaleString()} Schild).`
          )
        );
      } else if (move.role === 'BUFF') {
        const boost = Math.round(move.powerMult * 100 * enemyDefEff);
        nextEAtkPct = Math.min(80, nextEAtkPct + boost);
        logs.push(
          msg(
            `${currentEnemy.name} vận [${mName}], tăng +${boost}% uy lực!`,
            `${currentEnemy.name} uses [${mName}], gaining +${boost}% ATK!`,
            `${currentEnemy.name} nutzt [${mName}] (+${boost}% ANG).`
          )
        );
      } else {
        const rawDmg = currentEnemy.atk * (1 + nextEAtkPct / 100) * move.powerMult * enemyDefEff;
        const baseAfterDef = Math.max(12, rawDmg - effPlayerDef * 0.42);
        const enemyAtkEl = enemySheet
          ? resolveAttackElementFromText(mName, enemySheet.elements.primaryElement)
          : 'FIRE';
        const elemRes = calculateElementalDamage({
          baseDamage: baseAfterDef,
          attackElement: enemyAtkEl,
          attackerAmpMap: enemySheet?.elements.amplification,
          defenderElement: stats.elements.primaryElement,
          defenderResMap: stats.elements.resistance
        });
        const afterRed = Math.max(8, Math.round(elemRes.finalDamage * (1 - Math.min(0.65, activeDmgRedPct / 100))));
        let rem = afterRed;
        if (nextPShield > 0) {
          const absorbed = Math.min(nextPShield, rem);
          nextPShield -= absorbed;
          rem -= absorbed;
        }
        nextPHp = Math.max(0, nextPHp - rem);
        const relTag =
          elemRes.relation === 'ADVANTAGE'
            ? msg(' [Khắc Chế +25%]', ' [Counter +25%]', ' [Konter +25%]')
            : elemRes.relation === 'DISADVANTAGE'
            ? msg(' [Bị Khắc -20%]', ' [Resisted -20%]', ' [Widerst. -20%]')
            : '';
        logs.push(
          msg(
            `${currentEnemy.name} đánh [${mName}] (${getLocalizedElementName(enemyAtkEl, lang)}) gây ${afterRed.toLocaleString()} sát thương${relTag}${afterRed > rem ? ` (hộ thuẫn hấp thụ ${(afterRed - rem).toLocaleString()})` : ''}!`,
            `${currentEnemy.name} strikes with [${mName}] (${getLocalizedElementName(enemyAtkEl, lang)}) for ${afterRed.toLocaleString()} damage${relTag}!`,
            `${currentEnemy.name} trifft mit [${mName}] für ${afterRed.toLocaleString()} Schaden${relTag}!`
          )
        );
      }
      if (nextPHp <= 0) break;
    }

    return { nextPHp, nextPShield, nextEShield, nextEAtkPct };
  };

  const executeComboTurn = () => {
    if (!currentEnemy || phase !== 'FIGHTING' || selectedSkillsOrdered.length === 0) return;
    sounds.playSwordSlash();

    const logs: string[] = [];
    const enemyMoves = buildOpponentComboStrategy(currentEnemy, enemyHp / Math.max(1, currentEnemy.maxHp), turnIndex);
    const init = resolveComboInitiative(
      currentPlayerSpeed,
      basePlayerReflection,
      basePlayerReaction,
      enemySpeed,
      enemyReflection,
      enemyReaction,
      selectedSkillsOrdered.length,
      enemyMoves.length
    );

    let nextPHp = playerHp;
    let nextPQi = playerQi;
    let nextPShield = playerShield;
    let nextEHp = enemyHp;
    let nextEShield = enemyShield;
    let nextEAtkPct = enemyAtkBuffPct;

    let atkBuffPct = playerAtkBuff.pct;
    let defBuffPct = playerDefBuff.pct;
    let speedBuffPct = playerSpeedBuff.pct;
    let dmgRedPct = playerDmgRed.pct;
    let nextAtkTurns = playerAtkBuff.turns;
    let nextDefTurns = playerDefBuff.turns;
    let nextSpeedTurns = playerSpeedBuff.turns;
    let nextRedTurns = playerDmgRed.turns;

    const runPlayerCombo = () => {
      const allowedSkills = selectedSkillsOrdered.slice(0, init.playerMaxSkills);
      if (allowedSkills.length < selectedSkillsOrdered.length) {
        logs.push(
          msg(
            `Phản xạ/tốc độ thấp hơn đối thủ — bị ngắt mất ${selectedSkillsOrdered.length - allowedSkills.length} chiêu cuối trong chuỗi!`,
            `Lower speed/reaction — ${selectedSkillsOrdered.length - allowedSkills.length} trailing combo skill(s) interrupted!`,
            `Niedrigeres Tempo — ${selectedSkillsOrdered.length - allowedSkills.length} Skill(s) unterbrochen!`
          )
        );
      } else if (init.playerEffectiveness < 1) {
        logs.push(
          msg(
            `Bị đối thủ ép nhịp nên uy lực chiêu thức còn ${Math.round(init.playerEffectiveness * 100)}%.`,
            `Outpaced by opponent — skill effectiveness reduced to ${Math.round(init.playerEffectiveness * 100)}%.`,
            `Effektivität auf ${Math.round(init.playerEffectiveness * 100)}% reduziert.`
          )
        );
      }

      for (const sk of allowedSkills) {
        if (nextPQi < sk.qiCost) {
          logs.push(
            msg(
              `Không đủ Linh Lực để thi triển [${skillName(sk)}] (cần ${sk.qiCost}).`,
              `Not enough Qi for [${skillName(sk)}] (need ${sk.qiCost}).`,
              `Nicht genug Qi für [${skillName(sk)}].`
            )
          );
          continue;
        }
        nextPQi = Math.max(0, nextPQi - sk.qiCost);
        const eff = init.playerEffectiveness;

        if (sk.role === 'BUFF') {
          if (sk.atkBuffPercent) {
            atkBuffPct = Math.max(atkBuffPct, Math.round(sk.atkBuffPercent * eff));
            nextAtkTurns = Math.max(nextAtkTurns, sk.turns || 2);
          }
          if (sk.defBuffPercent) {
            defBuffPct = Math.max(defBuffPct, Math.round(sk.defBuffPercent * eff));
            nextDefTurns = Math.max(nextDefTurns, sk.turns || 2);
          }
          if (sk.speedBuffPercent) {
            speedBuffPct = Math.max(speedBuffPct, Math.round(sk.speedBuffPercent * eff));
            nextSpeedTurns = Math.max(nextSpeedTurns, sk.turns || 2);
          }
          if (sk.healHpPercent) {
            const heal = Math.round(playerMaxHp * (sk.healHpPercent / 100) * eff);
            nextPHp = Math.min(playerMaxHp, nextPHp + heal);
          }
          logs.push(
            msg(
              `Bạn kích hoạt [${skillName(sk)}] (Tăng ích · hiệu suất ${Math.round(eff * 100)}%).`,
              `You activate [${skillName(sk)}] (Buff · ${Math.round(eff * 100)}% power).`,
              `Du aktivierst [${skillName(sk)}] (Buff).`
            )
          );
        } else if (sk.role === 'GUARD') {
          let shieldGain = 0;
          if (sk.shieldPercentMaxHp) {
            shieldGain = Math.round(playerMaxHp * (sk.shieldPercentMaxHp / 100) * eff);
            nextPShield += shieldGain;
          }
          if (sk.damageReductionPercent) {
            dmgRedPct = Math.max(dmgRedPct, Math.round(sk.damageReductionPercent * eff));
            nextRedTurns = Math.max(nextRedTurns, sk.turns || 2);
          }
          if (sk.defBuffPercent) {
            defBuffPct = Math.max(defBuffPct, Math.round(sk.defBuffPercent * eff));
            nextDefTurns = Math.max(nextDefTurns, sk.turns || 2);
          }
          logs.push(
            msg(
              `Bạn vận [${skillName(sk)}]${shieldGain > 0 ? ` (+${shieldGain.toLocaleString()} hộ thuẫn)` : ''}${sk.damageReductionPercent ? ` (-${Math.round(sk.damageReductionPercent * eff)}% sát thương)` : ''}.`,
              `You cast [${skillName(sk)}]${shieldGain > 0 ? ` (+${shieldGain.toLocaleString()} shield)` : ''}.`,
              `Du wirkst [${skillName(sk)}] (Schutz).`
            )
          );
        } else {
          const isCrit = Math.random() < stats.critRate;
          const critMult = isCrit ? Math.max(1.5, stats.critDamagePercent / 100) : 1;
          const rawAtk = playerBaseAtk * (1 + atkBuffPct / 100) * sk.damageMultiplier * eff * critMult;
          const baseDmg = Math.max(15, Math.round(rawAtk - currentEnemy.def * 0.4));
          const atkEl = resolveAttackElementFromText(skillName(sk), stats.elements.primaryElement);
          const elemRes = calculateElementalDamage({
            baseDamage: baseDmg,
            attackElement: atkEl,
            attackerAmpMap: stats.elements.amplification,
            defenderElement: enemySheet?.elements.primaryElement || 'EARTH',
            defenderResMap: enemySheet?.elements.resistance
          });
          const dmg = elemRes.finalDamage;
          let rem = dmg;
          if (nextEShield > 0) {
            const absorbed = Math.min(nextEShield, rem);
            nextEShield -= absorbed;
            rem -= absorbed;
          }
          nextEHp = Math.max(0, nextEHp - rem);
          const relTag =
            elemRes.relation === 'ADVANTAGE'
              ? msg(' · Khắc Chế', ' · Counter', ' · Konter')
              : elemRes.relation === 'DISADVANTAGE'
              ? msg(' · Bị Khắc', ' · Resisted', ' · Widerst.')
              : '';
          logs.push(
            msg(
              `Bạn xuất [${skillName(sk)}] (${getLocalizedElementName(atkEl, lang)}) gây ${dmg.toLocaleString()} sát thương${isCrit ? ' (BẠO KÍCH!)' : ''}${relTag}!`,
              `You unleash [${skillName(sk)}] (${getLocalizedElementName(atkEl, lang)}) for ${dmg.toLocaleString()} damage${isCrit ? ' (CRIT!)' : ''}${relTag}!`,
              `[${skillName(sk)}] verursacht ${dmg.toLocaleString()} Schaden${relTag}!`
            )
          );
        }

        if (nextEHp <= 0) break;
      }
    };

    if (init.playerFirst) {
      logs.push(
        msg(
          `Lượt ${turnIndex}: Bạn tiên thủ (Nhịp độ ${init.playerScore} > ${init.enemyScore}).`,
          `Turn ${turnIndex}: You strike first (Initiative ${init.playerScore} > ${init.enemyScore}).`,
          `Zug ${turnIndex}: Du beginnst (${init.playerScore} > ${init.enemyScore}).`
        )
      );
      runPlayerCombo();
      if (nextEHp > 0) {
        const res = runOpponentTurn(
          nextPHp,
          nextPShield,
          nextEHp,
          nextEShield,
          nextEAtkPct,
          init.enemyEffectiveness,
          init.enemyMaxSkills,
          defBuffPct,
          dmgRedPct,
          logs
        );
        nextPHp = res.nextPHp;
        nextPShield = res.nextPShield;
        nextEShield = res.nextEShield;
        nextEAtkPct = res.nextEAtkPct;
      }
    } else {
      logs.push(
        msg(
          `Lượt ${turnIndex}: Đối thủ tiên thủ (Nhịp độ ${init.enemyScore} > ${init.playerScore}).`,
          `Turn ${turnIndex}: Opponent strikes first (Initiative ${init.enemyScore} > ${init.playerScore}).`,
          `Zug ${turnIndex}: Gegner beginnt (${init.enemyScore} > ${init.playerScore}).`
        )
      );
      const res = runOpponentTurn(
        nextPHp,
        nextPShield,
        nextEHp,
        nextEShield,
        nextEAtkPct,
        init.enemyEffectiveness,
        init.enemyMaxSkills,
        defBuffPct,
        dmgRedPct,
        logs
      );
      nextPHp = res.nextPHp;
      nextPShield = res.nextPShield;
      nextEShield = res.nextEShield;
      nextEAtkPct = res.nextEAtkPct;
      if (nextPHp > 0) {
        runPlayerCombo();
      }
    }

    // Gentle per-turn passive Qi recovery
    nextPQi = Math.min(playerMaxQi, nextPQi + Math.max(8, Math.round(playerMaxQi * 0.08)));

    setPlayerHp(nextPHp);
    setPlayerQi(nextPQi);
    setPlayerShield(nextPShield);
    setEnemyHp(nextEHp);
    setEnemyShield(nextEShield);
    setEnemyAtkBuffPct(nextEAtkPct);
    setPlayerAtkBuff({ pct: atkBuffPct, turns: nextAtkTurns });
    setPlayerDefBuff({ pct: defBuffPct, turns: nextDefTurns });
    setPlayerSpeedBuff({ pct: speedBuffPct, turns: nextSpeedTurns });
    setPlayerDmgRed({ pct: dmgRedPct, turns: nextRedTurns });
    decayBuffs();
    setTurnIndex(t => t + 1);
    pushLogs(logs);

    if (nextEHp <= 0) {
      sounds.playSuccess();
      if (stageIdx >= roster.length - 1) {
        setPhase('VICTORY');
      } else {
        setPhase('STAGE_CLEARED');
      }
    } else if (nextPHp <= 0) {
      sounds.playError();
      setPhase('DEFEAT');
      onDefeat();
    }
  };

  const handleRestMeditate = () => {
    if (!currentEnemy || phase !== 'FIGHTING') return;
    sounds.playMeditationGong();
    const healHp = Math.round(playerMaxHp * 0.24);
    const restoreQi = Math.round(playerMaxQi * 0.42);
    const logs: string[] = [
      msg(
        `Bạn tĩnh tọa điều tức: hồi +${healHp.toLocaleString()} Sinh Lực và +${restoreQi.toLocaleString()} Linh Lực.`,
        `You meditate to recover: +${healHp.toLocaleString()} HP and +${restoreQi.toLocaleString()} Qi.`,
        `Meditation: +${healHp.toLocaleString()} LP und +${restoreQi.toLocaleString()} Qi.`
      )
    ];

    const res = runOpponentTurn(
      Math.min(playerMaxHp, playerHp + healHp),
      playerShield,
      enemyHp,
      enemyShield,
      enemyAtkBuffPct,
      previewInitiative.enemyEffectiveness * 0.85,
      1,
      playerDefBuff.pct,
      Math.max(playerDmgRed.pct, 20),
      logs
    );

    setPlayerHp(res.nextPHp);
    setPlayerQi(Math.min(playerMaxQi, playerQi + restoreQi));
    setPlayerShield(res.nextPShield);
    setEnemyShield(res.nextEShield);
    setEnemyAtkBuffPct(res.nextEAtkPct);
    decayBuffs();
    setTurnIndex(t => t + 1);
    pushLogs(logs);

    if (res.nextPHp <= 0) {
      sounds.playError();
      setPhase('DEFEAT');
      onDefeat();
    }
  };

  const handleNextStage = () => {
    const nextIdx = stageIdx + 1;
    const nextEnemy = roster[nextIdx];
    if (!nextEnemy) return;
    setStageIdx(nextIdx);
    setTurnIndex(1);
    setEnemyHp(nextEnemy.maxHp);
    setEnemyShield(0);
    setEnemyAtkBuffPct(0);
    setPlayerHp(prev => Math.min(playerMaxHp, prev + Math.round(playerMaxHp * 0.25)));
    setPlayerQi(prev => Math.min(playerMaxQi, prev + Math.round(playerMaxQi * 0.35)));
    setPhase('FIGHTING');
  };

  const handleClaimVictory = () => {
    onVictory(calcReward(true));
    onClose();
  };

  if (!currentEnemy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-3 sm:p-4">
      <div className="w-full max-w-4xl max-h-[94vh] overflow-y-auto rounded-2xl bg-slate-900 border border-amber-500/40 shadow-2xl p-4 sm:p-5 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              {mode === 'SECT_RAID' ? (
                <Crown className="w-5 h-5 text-amber-400" />
              ) : (
                <Swords className="w-5 h-5 text-cyan-400" />
              )}
              <h2 className="font-serif text-lg sm:text-xl font-bold text-amber-200">{title}</h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {subtitle ||
                msg(
                  `Ải ${stageIdx + 1}/${roster.length} · Lượt ${turnIndex}`,
                  `Stage ${stageIdx + 1}/${roster.length} · Turn ${turnIndex}`,
                  `Stufe ${stageIdx + 1}/${roster.length} · Zug ${turnIndex}`
                )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Fighters + Speed/Reflection/Reaction Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Player Panel */}
          <div className="rounded-xl bg-slate-950/80 border border-cyan-500/30 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-cyan-200">{cultivator.name}</span>
              <span className="text-slate-400 font-mono">{stats.effectiveCombatPower.toLocaleString()}</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-rose-300">
                <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {msg('Sinh Lực', 'HP', 'LP')}</span>
                <span className="font-mono">{playerHp.toLocaleString()} / {playerMaxHp.toLocaleString()}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all" style={{ width: `${Math.max(0, Math.min(100, (playerHp / playerMaxHp) * 100))}%` }} />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-cyan-300">
                <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> {msg('Linh Lực', 'Qi', 'Qi')}</span>
                <span className="font-mono">{playerQi.toLocaleString()} / {playerMaxQi.toLocaleString()}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-600 to-sky-400 transition-all" style={{ width: `${Math.max(0, Math.min(100, (playerQi / playerMaxQi) * 100))}%` }} />
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 text-[10px]">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300 flex items-center gap-1">
                <Wind className="w-3 h-3" /> {msg('Tốc', 'SPD', 'TMP')}: {currentPlayerSpeed}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                {msg('Phản Đòn', 'RFL', 'RFL')}: {basePlayerReflection}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-purple-300">
                {msg('Phản Ứng', 'RCT', 'RKT')}: {basePlayerReaction}
              </span>
              {playerShield > 0 && (
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 flex items-center gap-1">
                  <Shield className="w-3 h-3" /> {playerShield.toLocaleString()}
                </span>
              )}
              {playerAtkBuff.pct > 0 && (
                <span className="px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/40 text-rose-300">
                  +{playerAtkBuff.pct}% {msg('Công', 'ATK', 'ANG')} ({playerAtkBuff.turns})
                </span>
              )}
              {playerDmgRed.pct > 0 && (
                <span className="px-2 py-0.5 rounded bg-indigo-500/15 border border-indigo-500/40 text-indigo-300">
                  -{playerDmgRed.pct}% {msg('Sát Thương', 'DMG', 'SCH')} ({playerDmgRed.turns})
                </span>
              )}
            </div>
          </div>

          {/* Enemy Panel */}
          <div className="rounded-xl bg-slate-950/80 border border-rose-500/30 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-rose-200 truncate">{currentEnemy.name}</span>
              <span className="text-amber-300 font-mono">{currentEnemy.power.toLocaleString()}</span>
            </div>
            <div className="text-[11px] text-slate-400">
              {lang === 'en' ? currentEnemy.rankTitleEn : lang === 'de' ? currentEnemy.rankTitleDe : currentEnemy.rankTitleVi}
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-rose-300">
                <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {msg('Sinh Lực', 'HP', 'LP')}</span>
                <span className="font-mono">{enemyHp.toLocaleString()} / {currentEnemy.maxHp.toLocaleString()}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-600 to-rose-500 transition-all" style={{ width: `${Math.max(0, Math.min(100, (enemyHp / currentEnemy.maxHp) * 100))}%` }} />
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 text-[10px]">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300">
                {msg('Tốc', 'SPD', 'TMP')}: {enemySpeed}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                {msg('Phản Đòn', 'RFL', 'RFL')}: {enemyReflection}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-purple-300">
                {msg('Phản Ứng', 'RCT', 'RKT')}: {enemyReaction}
              </span>
              {enemyShield > 0 && (
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
                  {msg('Hộ Thuẫn', 'Shield', 'Schild')}: {enemyShield.toLocaleString()}
                </span>
              )}
              {enemyAtkBuffPct > 0 && (
                <span className="px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/40 text-rose-300">
                  +{enemyAtkBuffPct}% {msg('Công', 'ATK', 'ANG')}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              {enemySheet && (
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="text-slate-400">{msg('Hệ:', 'El:', 'El:')}</span>
                  <span className={`font-semibold ${ELEMENT_REGISTRY[enemySheet.elements.primaryElement].textColorClass}`}>
                    {getLocalizedElementName(enemySheet.elements.primaryElement, lang)}
                  </span>
                  <span className="text-slate-600">·</span>
                  <button
                    type="button"
                    onClick={() => setInspectEnemyOpen(true)}
                    className="text-cyan-300 hover:text-cyan-200 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                  >
                    {msg('Xem chi tiết', 'Inspect', 'Details')}
                  </button>
                </div>
              )}
              {currentEnemy.treasure && (
                <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] ${qualityTextClass(currentEnemy.treasure.quality)}`}>
                  <Gem className="w-3 h-3" />
                  <span>{getLocalizedTreasureName(currentEnemy.treasure, lang)}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        {inspectEnemyOpen && enemySheet && (
          <EntityStatInspectModal
            sheet={enemySheet}
            lang={lang}
            onClose={() => setInspectEnemyOpen(false)}
          />
        )}

        {/* Initiative Banner */}
        <div className="rounded-lg bg-slate-950/70 border border-slate-800 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="flex items-center gap-1.5 text-slate-300">
            <Gauge className="w-3.5 h-3.5 text-amber-400" />
            {previewInitiative.playerFirst
              ? msg(
                  `Ưu thế tiên thủ thuộc về BẠN (${previewInitiative.playerScore} vs ${previewInitiative.enemyScore}) — thi triển trọn chuỗi chiêu!`,
                  `You hold initiative (${previewInitiative.playerScore} vs ${previewInitiative.enemyScore}) — full combo executes!`,
                  `Du hast Initiative (${previewInitiative.playerScore} vs ${previewInitiative.enemyScore}).`
                )
              : msg(
                  `Đối thủ nhanh hơn (${previewInitiative.enemyScore} vs ${previewInitiative.playerScore}) — chuỗi chiêu có thể bị ngắt hoặc giảm còn ${Math.round(previewInitiative.playerEffectiveness * 100)}%!`,
                  `Opponent is faster (${previewInitiative.enemyScore} vs ${previewInitiative.playerScore}) — combo may be interrupted (${Math.round(previewInitiative.playerEffectiveness * 100)}% power).`,
                  `Gegner ist schneller (${previewInitiative.enemyScore} vs ${previewInitiative.playerScore}).`
                )}
          </span>
          <span className="font-mono text-cyan-300">
            {msg('Tổng Linh Lực chọn', 'Total Qi Cost', 'Qi-Kosten')}: {totalSelectedQi}
          </span>
        </div>

        {/* Phase Body */}
        {phase === 'FIGHTING' && (
          <div className="space-y-3">
            {/* Core Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CORE_TAB_META.map(tab => {
                const countSelected = selectedSkillsOrdered.filter(s => s.core === tab.id).length;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCore(tab.id)}
                    className={`px-3 py-2 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      activeCore === tab.id
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>{lang === 'en' ? tab.labelEn : lang === 'de' ? tab.labelDe : tab.labelVi}</span>
                    {countSelected > 0 && (
                      <span className="px-1.5 py-0.5 rounded bg-cyan-500/25 text-cyan-200 font-mono text-[10px]">
                        {countSelected}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Skill Multi-Select Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {allSkillsByCore[activeCore].map(sk => {
                const selected = selectedSkillIds.includes(sk.id);
                return (
                  <button
                    key={sk.id}
                    type="button"
                    onClick={() => toggleSkill(sk.id)}
                    className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer space-y-1 ${
                      selected
                        ? 'bg-cyan-500/15 border-cyan-400 shadow-lg shadow-cyan-950/50'
                        : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-slate-100 leading-tight">{skillName(sk)}</span>
                      <span className={`px-1.5 py-0.5 rounded border text-[9px] font-bold shrink-0 ${roleClass(sk.role)}`}>
                        {roleLabel(sk.role)}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-snug">{skillDesc(sk)}</p>
                    <div className="flex items-center justify-between text-[10px] pt-0.5">
                      <span className="font-mono text-cyan-300">{msg('Tốn', 'Cost', 'Kosten')}: {sk.qiCost} {msg('Linh Lực', 'Qi', 'Qi')}</span>
                      {selected && (
                        <span className="inline-flex items-center gap-0.5 text-emerald-300 font-bold">
                          <Check className="w-3 h-3" /> {msg('Đã Chọn', 'Selected', 'Gewählt')}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Combo Sequence + Action Buttons */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-[11px] font-semibold text-slate-300">
                  {msg('Thứ tự thi triển (Tăng Ích → Hộ Thể → Công Kích):', 'Combo Order (Buff → Guard → Attack):', 'Reihenfolge (Buff → Schutz → Angriff):')}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSkillsOrdered.length === 0 ? (
                    <span className="text-[11px] text-slate-500">{msg('Chưa chọn chiêu thức nào (tối đa 4 chiêu).', 'No skills selected (up to 4).', 'Keine Skills gewählt.')}</span>
                  ) : (
                    selectedSkillsOrdered.map((s, idx) => (
                      <span key={s.id} className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${roleClass(s.role)}`}>
                        {idx + 1}. {skillName(s)}
                      </span>
                    ))
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleRestMeditate}
                  className="px-3.5 py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{msg('Điều Tức / Hồi Phục', 'Rest / Meditate', 'Meditation')}</span>
                </button>
                <button
                  type="button"
                  disabled={selectedSkillsOrdered.length === 0}
                  onClick={executeComboTurn}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 disabled:opacity-40 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <Swords className="w-3.5 h-3.5" />
                  <span>{msg('Xác Nhận Xuất Chiêu', 'Confirm & Fight', 'Angriff bestätigen')}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {phase === 'STAGE_CLEARED' && (
          <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/40 p-4 text-center space-y-3">
            <Trophy className="w-8 h-8 text-amber-300 mx-auto" />
            <p className="text-sm font-bold text-emerald-200">
              {msg(`Đã đánh bại ${currentEnemy.name}!`, `Defeated ${currentEnemy.name}!`, `${currentEnemy.name} besiegt!`)}
            </p>
            <button
              type="button"
              onClick={handleNextStage}
              className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              {msg('Khiêu Chiến Ải Tiếp Theo', 'Next Opponent', 'Nächster Gegner')}
            </button>
          </div>
        )}

        {phase === 'VICTORY' && (
          <div className="rounded-xl bg-amber-950/35 border border-amber-500/45 p-4 text-center space-y-3">
            <Trophy className="w-9 h-9 text-amber-300 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-amber-200">
              {msg('Toàn Thắng Khải Hoàn!', 'Grand Victory!', 'Großer Sieg!')}
            </h3>
            <p className="text-xs text-slate-300">
              {msg(
                `Thưởng: +${calcReward(true).stones.toLocaleString()} Linh Thạch · +${calcReward(true).daoPoints.toLocaleString()} Đạo Điểm · +${calcReward(true).contribution.toLocaleString()} Cống Hiến.`,
                `Rewards: +${calcReward(true).stones.toLocaleString()} Stones · +${calcReward(true).daoPoints.toLocaleString()} Dao · +${calcReward(true).contribution.toLocaleString()} Contribution.`,
                `Belohnung: +${calcReward(true).stones.toLocaleString()} Steine.`
              )}
            </p>
            <button
              type="button"
              onClick={handleClaimVictory}
              className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              {msg('Nhận Thưởng & Quay Lại', 'Claim Rewards & Return', 'Belohnung abholen')}
            </button>
          </div>
        )}

        {phase === 'DEFEAT' && (
          <div className="rounded-xl bg-rose-950/35 border border-rose-500/45 p-4 text-center space-y-3">
            <RotateCcw className="w-8 h-8 text-rose-300 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-rose-200">
              {msg('Thất Bại', 'Defeated', 'Niederlage')}
            </h3>
            <p className="text-xs text-slate-300">
              {mode === 'TRIAL_TOWER'
                ? msg(
                    'Trong Tháp Thí Luyện chỉ là huyễn ảnh nên KHÔNG tử vong vĩnh viễn. Cần hồi phục 1 giờ thực tế trước khi khiêu chiến lại.',
                    'Trial Tower challengers are clones — NO permanent death! A 1-hour real-time cooldown has been applied.',
                    'Kein permanenter Tod! 1 Stunde Abklingzeit aktiviert.'
                  )
                : msg(
                    'Đạo hữu trọng thương rút lui để điều tức.',
                    'You withdraw to recover your strength.',
                    'Du ziehst dich zur Erholung zurück.'
                  )}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 text-xs font-bold cursor-pointer"
            >
              {msg('Đóng', 'Close', 'Schließen')}
            </button>
          </div>
        )}

        {/* Combat Log */}
        <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 max-h-36 overflow-y-auto space-y-1">
          {combatLog.map((line, i) => (
            <div key={i} className={`text-[11px] leading-snug ${i === 0 ? 'text-amber-200 font-semibold' : 'text-slate-400'}`}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
