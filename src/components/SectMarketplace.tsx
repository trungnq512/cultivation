import React, { useState } from 'react';
import {
  ArrowLeft,
  ScrollText,
  Store,
  Coins,
  Award,
  BookOpen,
  CheckCircle2,
  ShoppingBag,
  Package
} from 'lucide-react';
import { CultivatorState, InventoryItem } from '../types/cultivation';
import { MARKET_ITEMS } from '../utils/cultivationData';
import { sounds } from '../utils/audio';

interface SectMarketplaceProps {
  cultivator: CultivatorState;
  onReturnToMap: () => void;
  onClaimMission: (missionId: string) => void;
  onBuyItem: (item: InventoryItem, price: number, currency: 'STONES' | 'CONTRIBUTION') => void;
  onSellItem: (itemId: string, count: number, pricePerUnit: number) => void;
}

export const SectMarketplace: React.FC<SectMarketplaceProps> = ({
  cultivator,
  onReturnToMap,
  onClaimMission,
  onBuyItem,
  onSellItem
}) => {
  const [activeTab, setActiveTab] = useState<'MISSIONS' | 'BUY' | 'SELL'>('MISSIONS');

  const missions = Array.isArray(cultivator.sectMissions) ? cultivator.sectMissions : [];
  const sellableItems = (Array.isArray(cultivator.inventory) ? cultivator.inventory : []).filter(
    i => i.count > 0
  );

  const getSellPrice = (item: InventoryItem) => {
    const matched = MARKET_ITEMS.find(m => m.item.id === item.id);
    if (matched) return matched.sellPrice;
    if (item.category === 'EQUIPMENT') return 60;
    if (item.category === 'PILL') return 25;
    if (item.category === 'HERB') return 15;
    return 10;
  };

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
            <h1 className="font-serif text-xl font-bold text-emerald-200">
              Tông Môn & Phường Thị
            </h1>
            <p className="text-xs text-slate-400">
              Hoàn thành nhiệm vụ lĩnh thưởng, giao dịch đan dược, hạt giống và pháp bảo.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono font-bold text-amber-300">{cultivator.spiritStones.toLocaleString()}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono font-bold text-emerald-300">{cultivator.sectContribution.toLocaleString()}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono font-bold text-cyan-300">{cultivator.daoPoints.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('MISSIONS')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'MISSIONS'
              ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
          }`}
        >
          <ScrollText className="w-4 h-4" />
          <span>Nhiệm Vụ Tông Môn</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('BUY')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'BUY'
              ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
          }`}
        >
          <Store className="w-4 h-4" />
          <span>Mua Vật Phẩm</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('SELL')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTab === 'SELL'
              ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40'
              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Bán Túi Đồ ({sellableItems.length})</span>
        </button>
      </div>

      {/* Missions Tab */}
      {activeTab === 'MISSIONS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {missions.length === 0 ? (
            <div className="col-span-full p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
              Hiện chưa có nhiệm vụ tông môn nào.
            </div>
          ) : (
            missions.map(mission => {
              const pct = Math.min(100, Math.round((mission.progress / Math.max(1, mission.target)) * 100));
              return (
                <div
                  key={mission.id}
                  className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif font-bold text-sm text-slate-100">
                        {mission.vietnameseTitle}
                      </h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Tiến độ: {mission.progress} / {mission.target}
                      </p>
                    </div>
                    {mission.claimed ? (
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-semibold">
                        Đã nhận
                      </span>
                    ) : mission.completed ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold">
                        Hoàn thành
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-semibold">
                        Đang làm
                      </span>
                    )}
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                    <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                      <span className="text-amber-300">+{mission.rewardStones} Linh Thạch</span>
                      <span className="text-emerald-300">+{mission.rewardContribution} Cống Hiến</span>
                      <span className="text-cyan-300">+{mission.rewardDaoPoints} Đạo Điểm</span>
                    </div>
                    <button
                      type="button"
                      disabled={!mission.completed || mission.claimed}
                      onClick={() => {
                        sounds.playSuccess();
                        onClaimMission(mission.id);
                      }}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{mission.claimed ? 'Đã Nhận' : 'Lĩnh Thưởng'}</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Buy Tab */}
      {activeTab === 'BUY' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MARKET_ITEMS.map(entry => {
            const canAfford = cultivator.spiritStones >= entry.buyPrice;
            return (
              <div
                key={entry.item.id}
                className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-serif font-bold text-sm text-amber-200">
                      {entry.item.vietnameseName}
                    </h3>
                    <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {entry.item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{entry.item.description}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-300">
                    <Coins className="w-3.5 h-3.5" />
                    <span>{entry.buyPrice}</span>
                  </div>
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => {
                      sounds.playSuccess();
                      onBuyItem({ ...entry.item, count: 1 }, entry.buyPrice, 'STONES');
                    }}
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Mua</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Sell Tab */}
      {activeTab === 'SELL' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sellableItems.length === 0 ? (
            <div className="col-span-full p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
              Túi đồ hiện đang trống. Hãy đi Bí Cảnh hoặc thu hoạch Dược Viên để kiếm vật phẩm.
            </div>
          ) : (
            sellableItems.map(item => {
              const price = getSellPrice(item);
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="font-serif font-bold text-sm text-slate-100 truncate">
                      {item.vietnameseName} <span className="font-mono text-xs text-cyan-300">x{item.count}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">{item.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      onSellItem(item.id, 1, price);
                    }}
                    className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-200 text-xs font-semibold cursor-pointer"
                  >
                    <Coins className="w-3.5 h-3.5 text-amber-300" />
                    <span>Bán 1 (+{price})</span>
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
