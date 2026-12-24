import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Swords,
  Shield,
  Heart,
  Sparkles,
  Coins,
  Play,
  Pause,
  RotateCcw,
  ScrollText,
  Trophy
} from 'lucide-react';
import { CultivatorState, InventoryItem, SecretRealm } from '../types/cultivation';
import { SECRET_REALMS } from '../utils/cultivationData';
import { calculateCultivatorStats } from '../features/physique/stat-engine';
import { sounds } from '../utils/audio';

interface SecretRealmCanvasProps {
  cultivator: CultivatorState;
  onReturnToMap: () => void;
  onRewardExp: (amount: number, path: 'MAGICKA' | 'CORPORIA') => void;
  onAddSpiritStones: (amount: number) => void;
  onAddItem: (item: InventoryItem) => void;
  onIncrementMonsterSlain: () => void;
}

type MonsterDef = SecretRealm['monsters'][number];

export const SecretRealmCanvas: React.FC<SecretRealmCanvasProps> = ({
  cultivator,
  onReturnToMap,
  onRewardExp,
  onAddSpiritStones,
  onAddItem,
  onIncrementMonsterSlain
}) => {
  const stats = calculateCultivatorStats(cultivator);
  const maxHp = Math.max(100, stats.maxVitality);
  const playerAtk = Math.max(18, Math.round((stats.dharmaAtk + stats.physAtk) * 0.65));
  const playerDef = Math.round((stats.dharmaDef + stats.physDef) * 0.35);

  const [selectedRealmId, setSelectedRealmId] = useState<string>(SECRET_REALMS[0].id);
  const activeRealm = SECRET_REALMS.find(r => r.id === selectedRealmId) || SECRET_REALMS[0];

  const [currentMonster, setCurrentMonster] = useState<MonsterDef>(activeRealm.monsters[0]);
  const [monsterHp, setMonsterHp] = useState<number>(activeRealm.monsters[0].hp);
  const [playerHp, setPlayerHp] = useState<number>(maxHp);
  const [autoBattle, setAutoBattle] = useState<boolean>(false);
  const [attackPath, setAttackPath] = useState<'MAGICKA' | 'CORPORIA'>(
    cultivator.primaryPath === 'CORPORIA' ? 'CORPORIA' : 'MAGICKA'
  );
  const [sessionKills, setSessionKills] = useState<number>(0);
  const [sessionStones, setSessionStones] = useState<number>(0);
  const [battleLog, setBattleLog] = useState<string[]>([
    `Bước vào [${activeRealm.vietnameseName}], gặp [${activeRealm.monsters[0].vietnameseName}]!`
  ]);
  const [hitFlash, setHitFlash] = useState<'NONE' | 'MONSTER' | 'PLAYER'>('NONE');

  const autoRef = useRef<number | null>(null);

  const addLog = (msg: string) => {
    setBattleLog(prev => [msg, ...prev].slice(0, 8));
  };

  const spawnMonster = (realm: SecretRealm) => {
    const next = realm.monsters[Math.floor(Math.random() * realm.monsters.length)];
    setCurrentMonster(next);
    setMonsterHp(next.hp);
    addLog(`Một con [${next.vietnameseName}] lao ra từ sương mù!`);
  };

  const handleSelectRealm = (realm: SecretRealm) => {
    setSelectedRealmId(realm.id);
    setAutoBattle(false);
    const first = realm.monsters[0];
    setCurrentMonster(first);
    setMonsterHp(first.hp);
    setPlayerHp(maxHp);
    setBattleLog([`Tiến nhập [${realm.vietnameseName}], sẵn sàng trảm yêu trừ ma!`]);
  };

  const performAttack = () => {
    if (playerHp <= 0) {
      setPlayerHp(maxHp);
      addLog('Vận công hồi phục toàn bộ Sinh Lực.');
      return;
    }

    sounds.playSwordSlash();
    const isCrit = Math.random() < Math.min(0.5, stats.critRate || 0.1);
    const variance = 0.88 + Math.random() * 0.24;
    const dmg = Math.max(5, Math.round(playerAtk * variance * (isCrit ? 1.7 : 1)));

    const nextMonsterHp = Math.max(0, monsterHp - dmg);
    setMonsterHp(nextMonsterHp);
    setHitFlash('MONSTER');
    setTimeout(() => setHitFlash('NONE'), 180);

    addLog(
      isCrit
        ? `Bạo kích! Gây ${dmg} sát thương chí mạng lên [${currentMonster.vietnameseName}].`
        : `Xuất chiêu gây ${dmg} sát thương lên [${currentMonster.vietnameseName}].`
    );

    if (nextMonsterHp <= 0) {
      sounds.playSuccess();
      onRewardExp(currentMonster.exp, attackPath);
      onAddSpiritStones(currentMonster.spiritStones);
      onIncrementMonsterSlain();
      setSessionKills(k => k + 1);
      setSessionStones(s => s + currentMonster.spiritStones);

      let dropMsg = '';
      for (const drop of currentMonster.drops) {
        if (Math.random() <= drop.chance) {
          onAddItem({
            id: drop.itemId,
            name: drop.name,
            vietnameseName: drop.vietnameseName,
            category: 'HERB',
            quality: 'COMMON',
            count: 1,
            description: `Dược liệu rơi ra tại ${activeRealm.vietnameseName}.`
          });
          dropMsg = ` · Rơi [${drop.vietnameseName}] x1!`;
        }
      }

      addLog(
        `Trảm sát [${currentMonster.vietnameseName}]! +${currentMonster.exp} Tu Vi, +${currentMonster.spiritStones} Linh Thạch${dropMsg}`
      );
      setTimeout(() => spawnMonster(activeRealm), 350);
      return;
    }

    // Monster counter-attack
    const mDmg = Math.max(3, Math.round(currentMonster.atk * (0.85 + Math.random() * 0.3) - playerDef));
    const nextPlayerHp = Math.max(0, playerHp - mDmg);
    setPlayerHp(nextPlayerHp);

    if (nextPlayerHp <= 0) {
      setAutoBattle(false);
      sounds.playError();
      addLog(`Khí huyết cạn kiệt trước [${currentMonster.vietnameseName}]! Đã tự động rút lui hồi sức.`);
    }
  };

  useEffect(() => {
    if (!autoBattle) {
      if (autoRef.current) window.clearInterval(autoRef.current);
      return;
    }
    autoRef.current = window.setInterval(() => {
      performAttack();
    }, 1050);
    return () => {
      if (autoRef.current) window.clearInterval(autoRef.current);
    };
  });

  const monsterPercent = Math.max(0, Math.min(100, (monsterHp / currentMonster.hp) * 100));
  const playerPercent = Math.max(0, Math.min(100, (playerHp / maxHp) * 100));

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onReturnToMap}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Bản Đồ</span>
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-amber-200">
              Bí Cảnh Thám Hiểm
            </h1>
            <p className="text-xs text-slate-400">
              Trảm sát yêu thú nhận tu vi, linh thạch và dược liệu luyện đan.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-400">Đã trảm:</span>
            <span className="font-mono font-bold text-amber-200">{sessionKills}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
            <Coins className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono font-bold text-emerald-200">+{sessionStones}</span>
          </div>
        </div>
      </div>

      {/* Realm Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SECRET_REALMS.map(realm => {
          const isActive = realm.id === activeRealm.id;
          return (
            <button
              key={realm.id}
              type="button"
              onClick={() => handleSelectRealm(realm)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-900/20'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className={`font-serif font-bold text-sm ${isActive ? 'text-amber-200' : 'text-slate-200'}`}>
                  {realm.vietnameseName}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950/70 text-slate-300 border border-slate-700">
                  Lực chiến {realm.recommendedPower}
                </span>
              </div>
              <p className="text-xs text-slate-400">{realm.description}</p>
            </button>
          );
        })}
      </div>

      {/* Battle Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-2xl bg-gradient-to-b from-slate-900 to-[#070d14] border border-amber-500/30 p-5 flex flex-col gap-5">
          {/* Fighters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center py-4">
            {/* Player */}
            <div
              className={`p-4 rounded-2xl bg-slate-950/80 border transition-colors ${
                hitFlash === 'PLAYER' ? 'border-rose-500 bg-rose-950/30' : 'border-cyan-500/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-serif font-bold text-sm text-cyan-200">{cultivator.name}</span>
                <span className="text-[11px] font-mono text-slate-400">ATK {playerAtk} · DEF {playerDef}</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden mb-1">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-200"
                  style={{ width: `${playerPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-rose-400" /> {playerHp} / {maxHp}</span>
                <span>{Math.round(playerPercent)}%</span>
              </div>
            </div>

            {/* Monster */}
            <div
              className={`p-4 rounded-2xl bg-slate-950/80 border transition-transform duration-150 ${
                hitFlash === 'MONSTER' ? 'border-amber-400 scale-[0.98] bg-amber-950/20' : 'border-rose-500/30'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border border-white/10 shrink-0"
                  style={{ backgroundColor: `${currentMonster.color}22` }}
                >
                  {currentMonster.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-serif font-bold text-sm text-rose-200 truncate">
                    {currentMonster.vietnameseName}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    ATK {currentMonster.atk} · +{currentMonster.exp} EXP · +{currentMonster.spiritStones} Đá
                  </div>
                </div>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden mb-1">
                <div
                  className="h-full bg-gradient-to-r from-rose-600 to-amber-500 transition-all duration-200"
                  style={{ width: `${monsterPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                <span className="flex items-center gap-1"><Shield className="w-3 h-3 text-amber-400" /> {monsterHp} / {currentMonster.hp}</span>
                <span>{Math.round(monsterPercent)}%</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                type="button"
                onClick={() => setAttackPath('MAGICKA')}
                className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer transition-colors ${
                  attackPath === 'MAGICKA' ? 'bg-cyan-500/25 text-cyan-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Tu Vi Pháp Tu
              </button>
              <button
                type="button"
                onClick={() => setAttackPath('CORPORIA')}
                className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer transition-colors ${
                  attackPath === 'CORPORIA' ? 'bg-amber-500/25 text-amber-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Tu Vi Thể Tu
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPlayerHp(maxHp);
                  addLog('Đã vận chuyển đan điền hồi phục đầy Sinh Lực.');
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-emerald-300 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Hồi Phục</span>
              </button>
              <button
                type="button"
                onClick={() => setAutoBattle(a => !a)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                  autoBattle
                    ? 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                    : 'bg-cyan-500/15 border-cyan-500/40 text-cyan-200 hover:bg-cyan-500/25'
                }`}
              >
                {autoBattle ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{autoBattle ? 'Dừng Treo Máy' : 'Tự Động Đánh'}</span>
              </button>
              <button
                type="button"
                onClick={performAttack}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-bold shadow-lg shadow-amber-900/30 cursor-pointer"
              >
                <Swords className="w-4 h-4" />
                <span>Công Kích</span>
              </button>
            </div>
          </div>
        </div>

        {/* Battle Log */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-200 border-b border-slate-800 pb-2">
            <ScrollText className="w-4 h-4 text-amber-400" />
            <span>Chiến Báo Bí Cảnh</span>
          </div>
          <div className="flex flex-col gap-2 text-xs max-h-64 overflow-y-auto">
            {battleLog.map((line, idx) => (
              <div
                key={idx}
                className={`p-2 rounded-lg border ${
                  idx === 0
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-100'
                    : 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                }`}
              >
                {line}
              </div>
            ))}
          </div>
          <div className="mt-auto pt-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Mỗi yêu thú bị trảm sẽ cộng tiến độ nhiệm vụ Tông Môn.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
