import React from 'react';
import { Character, AppLanguage, GenderType } from '../../types/character';
import { computeDnaChecksum } from '../../services/storage';
import { getT } from '../../utils/i18n';
import { 
  User, 
  BookOpen, 
  ShieldCheck, 
  Sparkles, 
  Shuffle, 
  Lock, 
  Tag,
  Save,
  Compass
} from 'lucide-react';

interface CharacterProfileViewProps {
  character: Character;
  language: AppLanguage;
  onUpdateCharacter: (updated: Character) => void;
  onGoToStageA: () => void;
}

const SAMPLE_NAMES = [
  'Li Xuanji', 'Han Li', 'Ye Fan', 'Xiao Yan', 'Bai Xiaochun', 'Lin Dong',
  'Luo Shenxue', 'Nangong Wan', 'Yun Ji', 'Liu Ruyan', 'Shen Ruobing'
];

const ARCHETYPES = [
  'Xianxia Immortal Cultivator',
  'Daoist Sword Saint',
  'Elemental Qi Master',
  'Arcane Battle Mage',
  'Celestial Beast Tamer',
  'Cyberpunk Daoist Samurai'
];

export const CharacterProfileView: React.FC<CharacterProfileViewProps> = ({
  character,
  language,
  onUpdateCharacter,
  onGoToStageA
}) => {
  const t = getT(language);

  const handleChangeIdentity = (field: string, value: any) => {
    const updated: Character = {
      ...character,
      identity: {
        ...character.identity,
        [field]: value
      },
      updatedAt: Date.now()
    };

    // If gender changed, re-compute locked DNA invariants checksum
    if (field === 'gender') {
      const checksum = computeDnaChecksum(
        value as GenderType,
        character.appearance.skinTone,
        character.appearance.face.eyeColor,
        character.appearance.hair.color,
        character.lockedInvariants.primaryElement
      );
      updated.lockedInvariants = {
        ...character.lockedInvariants,
        gender: value,
        checksum
      };
    }

    onUpdateCharacter(updated);
  };

  const handleRandomizeName = () => {
    const rand = SAMPLE_NAMES[Math.floor(Math.random() * SAMPLE_NAMES.length)];
    handleChangeIdentity('name', rand);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900 to-purple-950/40 border border-blue-500/20 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-500/30">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-serif font-bold text-slate-100 flex items-center gap-2">
              <span>{character.identity.name}</span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-500/30 font-mono">
                {character.identity.gender}
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              {character.identity.title} · {character.identity.archetype}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToStageA}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-serif font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-950/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Compass className="w-4 h-4" />
          <span>Stage A: Render Overview</span>
        </button>
      </div>

      {/* Identity Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Name & Title */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
          <label className="block text-xs font-semibold text-slate-300 flex items-center justify-between">
            <span>Character Name</span>
            <button
              type="button"
              onClick={handleRandomizeName}
              className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer font-sans"
            >
              <Shuffle className="w-3 h-3" /> Randomize
            </button>
          </label>
          <input
            type="text"
            value={character.identity.name}
            onChange={(e) => handleChangeIdentity('name', e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:border-blue-400 focus:outline-hidden"
            placeholder="e.g. Li Xuanji"
          />

          <label className="block text-xs font-semibold text-slate-300">
            Daoist Title / Epithet
          </label>
          <input
            type="text"
            value={character.identity.title}
            onChange={(e) => handleChangeIdentity('title', e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:border-blue-400 focus:outline-hidden"
            placeholder="e.g. Azure Cloud Swordmaster"
          />
        </div>

        {/* Gender & Age & Archetype */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
          <label className="block text-xs font-semibold text-slate-300">
            Gender
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleChangeIdentity('gender', 'MALE')}
              className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                character.identity.gender === 'MALE'
                  ? 'bg-blue-500/20 border-blue-500/50 text-blue-300 font-bold'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400'
              }`}
            >
              <User className="w-3.5 h-3.5 text-blue-400" />
              <span>Male</span>
            </button>
            <button
              type="button"
              onClick={() => handleChangeIdentity('gender', 'FEMALE')}
              className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                character.identity.gender === 'FEMALE'
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-300 font-bold'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400'
              }`}
            >
              <User className="w-3.5 h-3.5 text-rose-400" />
              <span>Female</span>
            </button>
          </div>

          <label className="block text-xs font-semibold text-slate-300">
            Archetype / Class
          </label>
          <select
            value={character.identity.archetype}
            onChange={(e) => handleChangeIdentity('archetype', e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:border-blue-400 focus:outline-hidden cursor-pointer"
          >
            {ARCHETYPES.map(a => (
              <option key={a} value={a} className="bg-slate-900">{a}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Backstory & Temperament */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3">
        <label className="block text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-blue-400" />
          <span>Character Backstory & Narrative Lore</span>
        </label>
        <textarea
          rows={3}
          value={character.identity.backstory}
          onChange={(e) => handleChangeIdentity('backstory', e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-100 text-xs focus:border-blue-400 focus:outline-hidden leading-relaxed"
          placeholder="Describe character origin, sect affiliation, and major lore milestones..."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Temperament / Personality</label>
            <input
              type="text"
              value={character.identity.temperament}
              onChange={(e) => handleChangeIdentity('temperament', e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs"
              placeholder="e.g. Cold, analytical, honorable"
            />
          </div>
          <div>
            <label className="block text-[11px] text-slate-400 mb-1">Faction / Sect</label>
            <input
              type="text"
              value={character.identity.factionOrSect}
              onChange={(e) => handleChangeIdentity('factionOrSect', e.target.value)}
              className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs"
              placeholder="e.g. Azure Cloud Sect"
            />
          </div>
        </div>
      </div>

      {/* Locked DNA Invariants Card */}
      <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <h4 className="font-semibold text-emerald-200">Locked DNA Invariants Active</h4>
            <p className="text-[11px] text-slate-400">
              Checksum: <span className="font-mono text-emerald-300">{character.lockedInvariants.checksum}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-mono bg-slate-900/80 px-3 py-1.5 rounded-xl border border-slate-800">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: character.appearance.skinTone }} />
          <span className="text-slate-300">Skin</span>
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: character.appearance.face.eyeColor }} />
          <span className="text-slate-300">Eyes</span>
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: character.appearance.hair.color }} />
          <span className="text-slate-300">Hair</span>
        </div>
      </div>
    </div>
  );
};
