
import React, { useState } from 'react';
import { Pookemon } from '../types';

interface PokedexProps {
  pookemons: Pookemon[];
  onBack: () => void;
}

const Pokedex: React.FC<PokedexProps> = ({ pookemons, onBack }) => {
  const [filter, setFilter] = useState<'All' | 'Caught' | 'Missing'>('All');

  const filtered = pookemons.filter(p => {
    if (filter === 'Caught') return p.caught;
    if (filter === 'Missing') return !p.caught;
    return true;
  });

  return (
    <div className="flex flex-col min-h-full">
      <header className="sticky top-0 z-50 glass px-4 py-3 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-full">
            <span className="material-symbols-outlined text-slate-900 dark:text-primary">menu_book</span>
          </div>
          <h1 className="text-lg font-bold">Poo-kemon Pokedex</h1>
        </div>
        <div className="flex gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
            <span className="material-symbols-outlined text-sm">search</span>
          </button>
        </div>
      </header>

      <div className="p-5">
        <div className="bg-white dark:bg-gray-900 rounded-xl p-5 shadow-sm border border-slate-100 dark:border-white/10">
          <div className="flex justify-between items-end mb-3">
            <div>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Collection Progress</p>
              <h2 className="text-2xl font-bold">{pookemons.filter(p => p.caught).length} / {pookemons.length} Found</h2>
            </div>
            <div className="bg-primary px-3 py-1 rounded-full">
              <span className="text-xs font-bold text-slate-900 uppercase">Level 12</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-4 rounded-full overflow-hidden">
            <div className="bg-primary h-full rounded-full transition-all duration-1000" style={{ width: `${(pookemons.filter(p => p.caught).length / pookemons.length) * 100}%` }}></div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 px-5 overflow-x-auto no-scrollbar pb-2">
        {['All', 'Caught', 'Missing'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f as any)}
            className={`shrink-0 h-9 px-5 rounded-full transition-colors text-sm font-bold ${
              filter === f ? 'bg-primary text-slate-900 shadow-sm' : 'bg-white dark:bg-gray-900 text-slate-400 border border-slate-100 dark:border-white/5'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="p-5 grid grid-cols-2 gap-4 pb-32">
        {filtered.map((p) => (
          <div key={p.id} className="flex flex-col gap-2">
            <div className={`relative w-full aspect-square rounded-xl border-2 p-3 shadow-md flex items-center justify-center overflow-hidden transition-all ${
              p.caught ? 'bg-white dark:bg-gray-900 border-primary/40' : 'bg-slate-100 dark:bg-slate-800 border-dashed border-slate-300 dark:border-slate-700 opacity-60 grayscale'
            }`}>
              {p.caught && <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>}
              {p.caught ? (
                <img className="w-full h-full object-contain z-10" src={p.imageUrl} alt={p.name} />
              ) : (
                <span className="material-symbols-outlined text-5xl text-slate-400">help_outline</span>
              )}
              <div className="absolute top-2 left-2 bg-slate-100 dark:bg-slate-800/80 text-slate-500 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">{p.id}</div>
            </div>
            <div>
              <h3 className={`font-bold truncate ${p.caught ? '' : 'text-slate-400'}`}>{p.caught ? p.name : '??? ???'}</h3>
              {p.caught && (
                <div className="flex items-center gap-1 mt-1">
                  <div className="bg-primary/10 dark:bg-primary/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px] text-primary fill-1">stars</span>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-tight">{p.type}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pokedex;
