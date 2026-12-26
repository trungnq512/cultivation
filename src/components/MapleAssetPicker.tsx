import React, { useMemo, useState, useEffect } from 'react';
import {
  Search,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Loader2,
  X
} from 'lucide-react';
import { AppLanguage, MapleSelectionState } from '../types/cultivation';
import {
  MapleCategory,
  MapleCatalogItem,
  MapleUnifiedCatalog,
  CreationSourceFilter,
  MAPLE_SKIN_SWATCHES,
  loadMapleCatalog,
  lookupMapleItem,
  groupItemsByStyle,
  inferMapleItemColor,
  getItemColorHex
} from '../utils/maple-catalog';
import { clearJavipenErrorCache } from '../utils/javipen-compositor';
import { MapleItemIcon } from './MapleItemIcon';

interface MapleAssetPickerProps {
  mode: 'FACE_HAIR' | 'OUTFIT';
  gender: 'MALE' | 'FEMALE';
  sourceFilter: CreationSourceFilter;
  onSourceFilterChange: (next: CreationSourceFilter) => void;
  selection: MapleSelectionState;
  onChange: (next: MapleSelectionState) => void;
  language?: AppLanguage;
  onCatalogReady?: (catalog: MapleUnifiedCatalog) => void;
}

const PAGE_SIZE = 20;

const COPY: Record<AppLanguage, {
  skin: string;
  hair: string;
  face: string;
  longcoat: string;
  coat: string;
  pants: string;
  shoes: string;
  filterAll: string;
  filterAnimated: string;
  filterClassic: string;
  searchPlaceholder: string;
  equipped: string;
  emptySlot: string;
  clear: string;
  noMatches: string;
  loading: string;
  retry: string;
  prev: string;
  next: string;
  variants: string;
  styles: string;
  items: string;
  outfitRuleLongcoat: string;
  outfitRuleSplit: string;
  outfitRuleShoes: string;
}> = {
  vi: {
    skin: 'Màu da',
    hair: 'Kiểu tóc',
    face: 'Gương mặt',
    longcoat: 'Trường bào',
    coat: 'Áo trên',
    pants: 'Quần',
    shoes: 'Giày',
    filterAll: 'Tất cả',
    filterAnimated: 'Động',
    filterClassic: 'Cổ điển',
    searchPlaceholder: 'Tìm theo tên hoặc mã...',
    equipped: 'Đang mặc',
    emptySlot: 'Trống',
    clear: 'Gỡ',
    noMatches: 'Không có mục phù hợp với bộ lọc.',
    loading: 'Đang tải kho diện mạo...',
    retry: 'Thử lại',
    prev: 'Trước',
    next: 'Sau',
    variants: 'Màu sắc',
    styles: 'kiểu',
    items: 'mục',
    outfitRuleLongcoat: 'Trường bào thay thế cả Áo trên và Quần.',
    outfitRuleSplit: 'Mặc Áo trên hoặc Quần sẽ tự gỡ Trường bào.',
    outfitRuleShoes: 'Giày dùng chung với mọi bộ trang phục.'
  },
  en: {
    skin: 'Skin tone',
    hair: 'Hair',
    face: 'Face',
    longcoat: 'Outfit',
    coat: 'Top',
    pants: 'Bottom',
    shoes: 'Shoes',
    filterAll: 'All',
    filterAnimated: 'Animated',
    filterClassic: 'Classic',
    searchPlaceholder: 'Search by name or ID...',
    equipped: 'Equipped',
    emptySlot: 'Empty',
    clear: 'Remove',
    noMatches: 'No items match your current filter.',
    loading: 'Loading appearance library...',
    retry: 'Retry',
    prev: 'Prev',
    next: 'Next',
    variants: 'Colors',
    styles: 'styles',
    items: 'items',
    outfitRuleLongcoat: 'Full outfits replace separate Top and Bottom slots.',
    outfitRuleSplit: 'Equipping Top or Bottom clears the full Outfit slot.',
    outfitRuleShoes: 'Shoes pair freely with any outfit.'
  },
  de: {
    skin: 'Hautton',
    hair: 'Frisur',
    face: 'Gesicht',
    longcoat: 'Gewand',
    coat: 'Oberteil',
    pants: 'Unterteil',
    shoes: 'Schuhe',
    filterAll: 'Alle',
    filterAnimated: 'Animiert',
    filterClassic: 'Klassisch',
    searchPlaceholder: 'Nach Name oder ID suchen...',
    equipped: 'Ausgerüstet',
    emptySlot: 'Leer',
    clear: 'Ablegen',
    noMatches: 'Keine passenden Einträge gefunden.',
    loading: 'Lade Aussehensbibliothek...',
    retry: 'Erneut',
    prev: 'Zurück',
    next: 'Weiter',
    variants: 'Farben',
    styles: 'Stile',
    items: 'Objekte',
    outfitRuleLongcoat: 'Ein Gewand ersetzt Oberteil und Unterteil.',
    outfitRuleSplit: 'Oberteil oder Unterteil legt das Gewand ab.',
    outfitRuleShoes: 'Schuhe passen zu jedem Outfit.'
  }
};

export const MapleAssetPicker: React.FC<MapleAssetPickerProps> = ({
  mode,
  gender,
  sourceFilter,
  onSourceFilterChange,
  selection,
  onChange,
  language = 'vi',
  onCatalogReady
}) => {
  const t = COPY[language] || COPY.en;
  const [catalog, setCatalog] = useState<MapleUnifiedCatalog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const [step1Tab, setStep1Tab] = useState<'HAIR' | 'FACE'>('HAIR');
  const [step2Tab, setStep2Tab] = useState<'LONGCOAT' | 'COAT' | 'PANTS' | 'SHOES'>('LONGCOAT');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);

  const fetchCat = async (force = false) => {
    if (force) setRefreshing(true);
    else setLoading(true);
    setError(null);
    try {
      const data = await loadMapleCatalog(force);
      setCatalog(data);
      onCatalogReady?.(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Catalog unavailable');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchCat(false);
  }, []);

  useEffect(() => {
    setPage(0);
  }, [step1Tab, step2Tab, search, gender, sourceFilter, mode]);

  const activeCategory: MapleCategory = mode === 'FACE_HAIR' ? step1Tab : step2Tab;
  const targetGender = gender === 'MALE' ? 'M' : 'F';

  const filteredItems = useMemo(() => {
    if (!catalog) return [];
    const q = search.trim().toLowerCase();
    return catalog.items.filter(item => {
      if (item.cat !== activeCategory) return false;
      if (/^missing name$/i.test(item.name)) return false;
      if (item.g !== 'U' && item.g !== targetGender) return false;
      if (sourceFilter === 'javipen' && !item.src.includes('javipen')) return false;
      if (sourceFilter === 'gms83' && !item.src.includes('gms83')) return false;
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.id.includes(q) ||
          (item.base && item.base.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [catalog, activeCategory, targetGender, sourceFilter, search]);

  const skinOptions = useMemo(() => {
    if (!catalog) return [];
    const seen = new Set<number>();
    return catalog.items.filter(item => {
      if (item.cat !== 'SKIN') return false;
      const idx = item.sIdx ?? -1;
      if (idx < 0 || seen.has(idx)) return false;
      seen.add(idx);
      return true;
    }).sort((a, b) => (a.sIdx ?? 0) - (b.sIdx ?? 0));
  }, [catalog]);

  const styleGroups = useMemo(() => {
    if (mode !== 'FACE_HAIR') return [];
    return groupItemsByStyle(filteredItems);
  }, [mode, filteredItems]);

  const totalCount = mode === 'FACE_HAIR' ? styleGroups.length : filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);

  const pagedGroups = styleGroups.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);
  const pagedItems = filteredItems.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  const currentEquippedId =
    activeCategory === 'HAIR'
      ? selection.hairId
      : activeCategory === 'FACE'
      ? selection.faceId
      : activeCategory === 'LONGCOAT'
      ? selection.longcoatId
      : activeCategory === 'COAT'
      ? selection.coatId
      : activeCategory === 'PANTS'
      ? selection.pantsId
      : selection.shoesId;

  const activeGroup = useMemo(() => {
    if (mode !== 'FACE_HAIR') return null;
    return styleGroups.find(g => g.variants.some(v => v.id === currentEquippedId)) || null;
  }, [mode, styleGroups, currentEquippedId]);

  const handleSelectItem = (item: MapleCatalogItem) => {
    if (item.cat === 'SKIN') {
      onChange({ ...selection, skinId: item.id, skinIndex: item.sIdx ?? 0 });
      return;
    }
    if (item.cat === 'HAIR') {
      onChange({ ...selection, hairId: item.id });
      return;
    }
    if (item.cat === 'FACE') {
      onChange({ ...selection, faceId: item.id });
      return;
    }
    if (item.cat === 'LONGCOAT') {
      onChange({ ...selection, longcoatId: item.id, coatId: null, pantsId: null });
      return;
    }
    if (item.cat === 'COAT') {
      onChange({ ...selection, coatId: item.id, longcoatId: null });
      return;
    }
    if (item.cat === 'PANTS') {
      onChange({ ...selection, pantsId: item.id, longcoatId: null });
      return;
    }
    if (item.cat === 'SHOES') {
      onChange({ ...selection, shoesId: item.id });
    }
  };

  const handleClearSlot = (slot: 'LONGCOAT' | 'COAT' | 'PANTS' | 'SHOES') => {
    if (slot === 'LONGCOAT') onChange({ ...selection, longcoatId: null });
    if (slot === 'COAT') onChange({ ...selection, coatId: null });
    if (slot === 'PANTS') onChange({ ...selection, pantsId: null });
    if (slot === 'SHOES') onChange({ ...selection, shoesId: null });
  };

  const handleCycleStyle = (dir: -1 | 1) => {
    if (!styleGroups.length) return;
    const idx = styleGroups.findIndex(g => g.variants.some(v => v.id === currentEquippedId));
    const nextIdx = idx < 0 ? 0 : (idx + dir + styleGroups.length) % styleGroups.length;
    handleSelectItem(styleGroups[nextIdx].primaryItem);
  };

  if (loading) {
    return (
      <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-300 text-xs">
        <Loader2 className="w-5 h-5 animate-spin text-amber-300" />
        <span>{t.loading}</span>
      </div>
    );
  }

  if (error || !catalog) {
    return (
      <div className="py-8 flex flex-col items-center gap-3 text-center">
        <span className="text-xs text-rose-300">{error || 'Catalog unavailable'}</span>
        <button
          type="button"
          onClick={() => fetchCat(true)}
          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-100 cursor-pointer"
        >
          {t.retry}
        </button>
      </div>
    );
  }

  const equippedSlots: {
    slot: 'LONGCOAT' | 'COAT' | 'PANTS' | 'SHOES';
    label: string;
    id: string | null;
  }[] = [
    { slot: 'LONGCOAT', label: t.longcoat, id: selection.longcoatId },
    { slot: 'COAT', label: t.coat, id: selection.coatId },
    { slot: 'PANTS', label: t.pants, id: selection.pantsId },
    { slot: 'SHOES', label: t.shoes, id: selection.shoesId }
  ];

  return (
    <div className="flex flex-col gap-3.5">
      {/* Skin Tone Swatches (Face & Hair Tab) */}
      {mode === 'FACE_HAIR' && skinOptions.length > 0 && (
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
          <span className="text-xs font-medium text-slate-300 shrink-0">{t.skin}</span>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            {skinOptions.map(skin => {
              const sw = MAPLE_SKIN_SWATCHES[skin.sIdx ?? 0] || { hex: '#f8e0c8', label: skin.name };
              const isSelected = selection.skinIndex === (skin.sIdx ?? 0);
              return (
                <button
                  key={skin.id}
                  type="button"
                  onClick={() => handleSelectItem(skin)}
                  title={sw.label}
                  aria-label={sw.label}
                  className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                    isSelected
                      ? 'border-amber-300 scale-110 ring-2 ring-amber-400/40'
                      : 'border-white/25 hover:scale-105'
                  }`}
                  style={{ backgroundColor: sw.hex }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Equipped Outfit Slot Strip (Wardrobe Tab) */}
      {mode === 'OUTFIT' && (
        <div className="grid grid-cols-4 gap-2 pb-3 border-b border-white/10">
          {equippedSlots.map(({ slot, label, id }) => {
            const item = id ? lookupMapleItem(id, slot) : undefined;
            const isTabActive = step2Tab === slot;
            return (
              <div
                key={slot}
                onClick={() => setStep2Tab(slot)}
                role="button"
                tabIndex={0}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') setStep2Tab(slot);
                }}
                className={`relative rounded-xl p-2 flex flex-col items-center gap-1 transition-colors cursor-pointer border ${
                  isTabActive
                    ? 'bg-amber-500/15 border-amber-400/60'
                    : 'bg-slate-950/50 border-white/10 hover:border-white/25'
                }`}
              >
                {id && (
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      handleClearSlot(slot);
                    }}
                    title={t.clear}
                    className="absolute top-1 right-1 w-4 h-4 rounded-full bg-slate-900/90 text-slate-400 hover:text-rose-300 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                )}
                <div className="w-8 h-8 flex items-center justify-center">
                  {item ? (
                    <MapleItemIcon item={item} className="w-8 h-8" />
                  ) : (
                    <span className="text-[10px] text-slate-500">—</span>
                  )}
                </div>
                <span className="text-[10px] font-medium text-slate-300 whitespace-nowrap truncate max-w-full">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Category Tabs + Style Filter */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-950/70 border border-white/10">
          {mode === 'FACE_HAIR' ? (
            <>
              <button
                type="button"
                onClick={() => setStep1Tab('HAIR')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  step1Tab === 'HAIR'
                    ? 'bg-amber-400/20 text-amber-200'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {t.hair}
              </button>
              <button
                type="button"
                onClick={() => setStep1Tab('FACE')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  step1Tab === 'FACE'
                    ? 'bg-amber-400/20 text-amber-200'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {t.face}
              </button>
            </>
          ) : (
            <>
              {([
                { id: 'LONGCOAT', label: t.longcoat },
                { id: 'COAT', label: t.coat },
                { id: 'PANTS', label: t.pants },
                { id: 'SHOES', label: t.shoes }
              ] as const).map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStep2Tab(tab.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    step2Tab === tab.id
                      ? 'bg-amber-400/20 text-amber-200'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </>
          )}
        </div>

        {/* Neutral Quality / Motion Filter (zero brand or repo names) */}
        <div className="flex items-center gap-0.5 p-1 rounded-xl bg-slate-950/60 border border-white/10">
          {([
            { id: 'ALL', label: t.filterAll },
            { id: 'javipen', label: t.filterAnimated },
            { id: 'gms83', label: t.filterClassic }
          ] as { id: CreationSourceFilter; label: string }[]).map(opt => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSourceFilterChange(opt.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                sourceFilter === opt.id
                  ? 'bg-white/15 text-amber-100'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Subtle Slot Rule Hint (Outfit mode) */}
      {mode === 'OUTFIT' && (
        <p className="text-[11px] text-slate-400 leading-snug">
          {step2Tab === 'LONGCOAT'
            ? t.outfitRuleLongcoat
            : step2Tab === 'COAT' || step2Tab === 'PANTS'
            ? t.outfitRuleSplit
            : t.outfitRuleShoes}
        </p>
      )}

      {/* Search + Quick Style Stepper */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-950/75 border border-white/10 focus:border-amber-400/60 focus:outline-none text-xs text-slate-100 placeholder:text-slate-500"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        {mode === 'FACE_HAIR' && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => handleCycleStyle(-1)}
              className="p-2 rounded-xl bg-slate-950/75 hover:bg-slate-800 border border-white/10 text-slate-200 cursor-pointer"
              title={t.prev}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleCycleStyle(1)}
              className="p-2 rounded-xl bg-slate-950/75 hover:bg-slate-800 border border-white/10 text-slate-200 cursor-pointer"
              title={t.next}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Inline Color Variant Swatches for Active Style */}
      {mode === 'FACE_HAIR' && activeGroup && activeGroup.variants.length > 1 && (
        <div className="flex items-center gap-2.5 py-2 border-y border-white/10">
          <span className="text-[11px] text-slate-300 shrink-0 truncate max-w-[140px]">
            {activeGroup.baseName}
          </span>
          <div className="flex items-center gap-1.5 flex-wrap flex-1 justify-end">
            {activeGroup.variants.map(variant => {
              const isSelected = variant.id === currentEquippedId;
              const colorLabel = inferMapleItemColor(variant) || variant.name;
              const hex = getItemColorHex(variant);
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => handleSelectItem(variant)}
                  title={colorLabel}
                  aria-label={colorLabel}
                  className={`w-5 h-5 rounded-full border-2 transition-transform cursor-pointer ${
                    isSelected
                      ? 'border-amber-300 scale-115 ring-2 ring-amber-400/30'
                      : 'border-white/25 hover:scale-110'
                  }`}
                  style={{ backgroundColor: hex }}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Visual Icon Tile Grid */}
      {totalCount === 0 ? (
        <div className="py-10 text-center text-xs text-slate-400">{t.noMatches}</div>
      ) : (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-[290px] overflow-y-auto pr-1">
          {mode === 'FACE_HAIR'
            ? pagedGroups.map(group => {
                const isSelected = group.variants.some(v => v.id === currentEquippedId);
                return (
                  <button
                    key={group.key}
                    type="button"
                    onClick={() => handleSelectItem(group.primaryItem)}
                    title={group.baseName}
                    className={`group p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-400/20 border-amber-300/80 shadow-inner'
                        : 'bg-slate-950/55 border-white/10 hover:bg-slate-900/80 hover:border-white/25'
                    }`}
                  >
                    <MapleItemIcon item={group.primaryItem} className="w-10 h-10" />
                    <span className="w-full text-[10px] font-medium text-slate-200 truncate text-center">
                      {group.baseName}
                    </span>
                  </button>
                );
              })
            : pagedItems.map(item => {
                const isSelected = item.id === currentEquippedId;
                return (
                  <button
                    key={`${item.cat}:${item.id}`}
                    type="button"
                    onClick={() => handleSelectItem(item)}
                    title={item.name}
                    className={`group p-2 rounded-xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-400/20 border-amber-300/80 shadow-inner'
                        : 'bg-slate-950/55 border-white/10 hover:bg-slate-900/80 hover:border-white/25'
                    }`}
                  >
                    <MapleItemIcon item={item} className="w-10 h-10" />
                    <span className="w-full text-[10px] font-medium text-slate-200 truncate text-center">
                      {item.name}
                    </span>
                  </button>
                );
              })}
        </div>
      )}

      {/* Compact Pagination + Refresh */}
      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] text-slate-400">
        <div className="flex items-center gap-2 tabular-nums">
          <span>
            {totalCount.toLocaleString()} {mode === 'FACE_HAIR' ? t.styles : t.items}
          </span>
          <button
            type="button"
            disabled={refreshing}
            onClick={() => {
              clearJavipenErrorCache();
              fetchCat(true);
            }}
            className="p-1 rounded-md text-slate-400 hover:text-amber-200 cursor-pointer disabled:opacity-40"
            title="Reload library"
          >
            <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage === 0}
              onClick={() => setPage(p => Math.max(0, p - 1))}
              className="flex items-center gap-0.5 px-2.5 py-1 rounded-lg bg-slate-950/70 hover:bg-slate-800 border border-white/10 disabled:opacity-35 text-slate-200 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{t.prev}</span>
            </button>
            <span className="px-1.5 tabular-nums text-slate-300">
              {safePage + 1} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages - 1}
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              className="flex items-center gap-0.5 px-2.5 py-1 rounded-lg bg-slate-950/70 hover:bg-slate-800 border border-white/10 disabled:opacity-35 text-slate-200 cursor-pointer disabled:cursor-not-allowed"
            >
              <span>{t.next}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
