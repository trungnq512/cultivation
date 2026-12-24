import React from 'react';
import { Character, AppLanguage, BodyType } from '../../types/character';
import { computeDnaChecksum } from '../../services/storage';
import { getT } from '../../utils/i18n';
import { 
  Palette, 
  Scissors, 
  Eye, 
  Shirt, 
  Swords, 
  Sparkles,
  Compass
} from 'lucide-react';

interface AppearanceEditorViewProps {
  character: Character;
  language: AppLanguage;
  onUpdateCharacter: (updated: Character) => void;
  onGoToStageA: () => void;
}

const HAIRSTYLES = [
  'Wanderer Loose Bangs', 'Celestial Topknot', 'Flowing Long Locks',
  'Wild Thunder Mane', 'Daoist Sage Bun', 'Rugged Warrior Strands',
  'Braided Swordsman', 'High Ponytail Hero', 'Ethereal Cloud Mist', 'Gale Tempest Wave'
];

const EYE_COLORS = [
  { id: '#0284c7', name: 'Celestial Blue', bg: 'bg-sky-600' },
  { id: '#0f172a', name: 'Abyssal Black', bg: 'bg-slate-900' },
  { id: '#b45309', name: 'Amber Gold', bg: 'bg-amber-700' },
  { id: '#059669', name: 'Jade Emerald', bg: 'bg-emerald-600' },
  { id: '#9333ea', name: 'Amethyst Violet', bg: 'bg-purple-600' },
  { id: '#be123c', name: 'Crimson Scarlet', bg: 'bg-rose-700' }
];

const HAIR_COLORS = [
  { id: '#1e293b', name: 'Ink Obsidian', bg: 'bg-slate-800' },
  { id: '#e2e8f0', name: 'Snow Silver', bg: 'bg-slate-200' },
  { id: '#94a3b8', name: 'Ash Platinum', bg: 'bg-slate-400' },
  { id: '#991b1b', name: 'Blood Auburn', bg: 'bg-red-800' },
  { id: '#d97706', name: 'Golden Sun', bg: 'bg-amber-600' },
  { id: '#7e22ce', name: 'Void Violet', bg: 'bg-purple-700' }
];

const SKIN_TONES = [
  { id: '#fef08a', name: 'Fair Snow', bg: 'bg-yellow-200' },
  { id: '#fde68a', name: 'Warm Ivory', bg: 'bg-amber-200' },
  { id: '#d97706', name: 'Tanned Bronze', bg: 'bg-amber-600' },
  { id: '#92400e', name: 'Weathered Ochre', bg: 'bg-amber-800' }
];

const OUTFIT_STYLES = [
  { id: 'Daoist Robe', main: '#0f766e', trim: '#2dd4bf', desc: 'Flowing silk robes embroidered with cloud runes' },
  { id: 'Mortal Scholar', main: '#475569', trim: '#94a3b8', desc: 'Simple linen garments for earthly disciples' },
  { id: 'Blood Sect Mantle', main: '#18181b', trim: '#dc2626', desc: 'Dark ceremonial armor lined with crimson sigils' },
  { id: 'Swordsman Tunic', main: '#b45309', trim: '#fbbf24', desc: 'Form-fitting combat tunic with leather bracers' },
  { id: 'Imperial Court Brocade', main: '#6b21a8', trim: '#facc15', desc: 'Lavish silk brocade adorned with gold thread' }
];

const WEAPON_OPTIONS = [
  { id: 'NONE' as const, name: 'Unarmed / Hand Seals' },
  { id: 'SWORD' as const, name: 'Flying Sword (Thanh Phong)' },
  { id: 'BLADE' as const, name: 'Demonic Saber (Ma Đao)' },
  { id: 'SPEAR' as const, name: 'Dragon Spear (Long Thương)' },
  { id: 'TALISMAN' as const, name: 'Daoist Talismans (Phù Lục)' },
  { id: 'FAN' as const, name: 'Celestial Feather Fan (Tiêu Dao)' }
];

export const AppearanceEditorView: React.FC<AppearanceEditorViewProps> = ({
  character,
  language,
  onUpdateCharacter,
  onGoToStageA
}) => {
  const t = getT(language);

  const updateAppearance = (updater: (prev: Character) => Character) => {
    const updated = updater(character);
    // Recalculate locked DNA Checksum
    const checksum = computeDnaChecksum(
      updated.identity.gender,
      updated.appearance.skinTone,
      updated.appearance.face.eyeColor,
      updated.appearance.hair.color,
      updated.lockedInvariants.primaryElement
    );
    updated.lockedInvariants.checksum = checksum;
    updated.updatedAt = Date.now();
    onUpdateCharacter(updated);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-amber-950/40 border border-emerald-500/20 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <Palette className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-serif font-bold text-slate-100">
              Appearance & Silhouette Specification
            </h2>
            <p className="text-xs text-slate-400">
              Configure baseline body, hair, facial features, apparel palette, and equipment.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToStageA}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-serif font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-950/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Compass className="w-4 h-4" />
          <span>Stage A: Sprite Overview</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* 1. Body & Silhouette */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
          <h3 className="text-xs font-semibold text-emerald-300 flex items-center gap-2">
            <Shirt className="w-4 h-4 text-emerald-400" />
            <span>Body & Silhouette</span>
          </h3>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Body Build Category</label>
            <div className="grid grid-cols-3 gap-1.5">
              {(['SLENDER', 'BALANCED', 'ROBUST'] as const).map(bt => (
                <button
                  key={bt}
                  type="button"
                  onClick={() => updateAppearance(c => ({ ...c, appearance: { ...c.appearance, bodyType: bt } }))}
                  className={`py-1.5 px-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    character.appearance.bodyType === bt
                      ? 'bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 font-bold'
                      : 'bg-slate-900 border border-slate-800 text-slate-400'
                  }`}
                >
                  {bt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Skin Tone (Locked DNA Invariant)</label>
            <div className="flex items-center gap-2">
              {SKIN_TONES.map(s => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => updateAppearance(c => ({ ...c, appearance: { ...c.appearance, skinTone: s.id } }))}
                  title={s.name}
                  className={`w-7 h-7 rounded-full ${s.bg} border-2 transition-transform cursor-pointer ${
                    character.appearance.skinTone === s.id ? 'border-amber-400 scale-110 shadow-md shadow-amber-400/40' : 'border-slate-800'
                  }`}
                />
              ))}
              <span className="text-[11px] font-mono text-slate-400 ml-2">{character.appearance.skinTone}</span>
            </div>
          </div>
        </div>

        {/* 2. Hairstyle & Hair Color */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
          <h3 className="text-xs font-semibold text-emerald-300 flex items-center gap-2">
            <Scissors className="w-4 h-4 text-emerald-400" />
            <span>Hairstyle & Color</span>
          </h3>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Hairstyle Preset</label>
            <select
              value={character.appearance.hair.style}
              onChange={(e) => updateAppearance(c => ({
                ...c,
                appearance: {
                  ...c.appearance,
                  hair: { ...c.appearance.hair, style: Number(e.target.value) }
                }
              }))}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:border-emerald-400 focus:outline-hidden cursor-pointer"
            >
              {HAIRSTYLES.map((h, idx) => (
                <option key={idx} value={idx} className="bg-slate-900">
                  #{idx + 1} - {h}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Hair Color (Locked DNA Invariant)</label>
            <div className="flex items-center gap-2">
              {HAIR_COLORS.map(h => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => updateAppearance(c => ({
                    ...c,
                    appearance: {
                      ...c.appearance,
                      hair: { ...c.appearance.hair, color: h.id }
                    }
                  }))}
                  title={h.name}
                  className={`w-7 h-7 rounded-full ${h.bg} border-2 transition-transform cursor-pointer ${
                    character.appearance.hair.color === h.id ? 'border-amber-400 scale-110 shadow-md shadow-amber-400/40' : 'border-slate-800'
                  }`}
                />
              ))}
              <span className="text-[11px] font-mono text-slate-400 ml-2">{character.appearance.hair.color}</span>
            </div>
          </div>
        </div>

        {/* 3. Eyes & Facial Features */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
          <h3 className="text-xs font-semibold text-emerald-300 flex items-center gap-2">
            <Eye className="w-4 h-4 text-emerald-400" />
            <span>Facial Features & Eye Color</span>
          </h3>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Eye Color (Locked DNA Invariant)</label>
            <div className="flex items-center gap-2">
              {EYE_COLORS.map(e => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => updateAppearance(c => ({
                    ...c,
                    appearance: {
                      ...c.appearance,
                      face: { ...c.appearance.face, eyeColor: e.id }
                    }
                  }))}
                  title={e.name}
                  className={`w-7 h-7 rounded-full ${e.bg} border-2 transition-transform cursor-pointer ${
                    character.appearance.face.eyeColor === e.id ? 'border-amber-400 scale-110 shadow-md shadow-amber-400/40' : 'border-slate-800'
                  }`}
                />
              ))}
              <span className="text-[11px] font-mono text-slate-400 ml-2">{character.appearance.face.eyeColor}</span>
            </div>
          </div>
        </div>

        {/* 4. Equipment & Active Weapon */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
          <h3 className="text-xs font-semibold text-emerald-300 flex items-center gap-2">
            <Swords className="w-4 h-4 text-emerald-400" />
            <span>Weapons & Equipment</span>
          </h3>

          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Equipped Weapon for Stage A Sprites</label>
            <select
              value={character.equipment.activeWeapon}
              onChange={(e) => updateAppearance(c => ({
                ...c,
                equipment: { ...c.equipment, activeWeapon: e.target.value as any }
              }))}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:border-emerald-400 focus:outline-hidden cursor-pointer"
            >
              {WEAPON_OPTIONS.map(w => (
                <option key={w.id} value={w.id} className="bg-slate-900">{w.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 5. Outfit Preset Selector */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
        <h3 className="text-xs font-semibold text-emerald-300 flex items-center gap-2">
          <Shirt className="w-4 h-4 text-emerald-400" />
          <span>Clothing Presets & Palettes</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {OUTFIT_STYLES.map(outfit => {
            const isSelected = character.clothing.style === outfit.id;
            return (
              <button
                key={outfit.id}
                type="button"
                onClick={() => updateAppearance(c => ({
                  ...c,
                  clothing: {
                    ...c.clothing,
                    name: `${outfit.id} Attire`,
                    style: outfit.id,
                    mainColor: outfit.main,
                    trimColor: outfit.trim,
                    description: outfit.desc
                  }
                }))}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1.5 ${
                  isSelected
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-slate-100 shadow-md shadow-emerald-950/40'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-xs text-slate-200">{outfit.id}</span>
                  <div className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full border border-slate-700" style={{ backgroundColor: outfit.main }} />
                    <span className="w-3 h-3 rounded-full border border-slate-700" style={{ backgroundColor: outfit.trim }} />
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                  {outfit.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
