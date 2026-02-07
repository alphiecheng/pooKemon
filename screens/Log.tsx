
import React, { useState } from 'react';
import { UserStats } from '../types';
import { BRISTOL_SCALE } from '../constants';

interface LogProps {
  stats: UserStats;
  onComplete: () => void;
  onBack: () => void;
}

const Log: React.FC<LogProps> = ({ stats, onComplete, onBack }) => {
  const [selectedType, setSelectedType] = useState<string>('smooth');
  const [selectedColor, setSelectedColor] = useState<string>('#8b5a2b');
  const [frequency, setFrequency] = useState<number>(1);

  return (
    <div className="flex flex-col min-h-full px-4 pb-32">
      {/* Header */}
      <header className="flex items-center p-4 justify-between sticky top-0 bg-background-light dark:bg-background-dark z-10">
        <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full bg-primary/20 text-primary">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-xl font-bold flex-1 text-center">Poo Log</h2>
        <div className="size-10 flex items-center justify-end">
           <span className="material-symbols-outlined text-primary fill-1">emoji_events</span>
        </div>
      </header>

      {/* Streak info */}
      <div className="flex flex-col gap-2 p-4 mt-2 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-slate-100 dark:border-white/10">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary fill-1">local_fire_department</span>
            <p className="text-sm font-bold">Daily Streak</p>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider">{stats.streak} / 5 Days</p>
        </div>
        <div className="rounded-full bg-slate-100 dark:bg-gray-800 h-3 overflow-hidden">
          <div className="h-full rounded-full bg-primary" style={{ width: '60%' }}></div>
        </div>
        <p className="text-primary/70 text-xs font-medium">Keep it up, explorer! 🌟</p>
      </div>

      {/* How did it look */}
      <div className="mt-8">
        <h3 className="text-lg font-bold mb-4">How did it look?</h3>
        <div className="grid grid-cols-2 gap-4">
          {BRISTOL_SCALE.map((type) => (
            <button 
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`flex flex-col items-center gap-3 p-4 rounded-xl transition-all border-2 ${
                selectedType === type.id 
                  ? 'bg-primary/5 border-primary ring-4 ring-primary/10' 
                  : 'bg-white dark:bg-gray-900 border-transparent shadow-sm'
              }`}
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <img className="w-14 h-14 object-contain" src={type.imageUrl} alt={type.label} />
              </div>
              <p className={`text-sm font-bold text-center ${selectedType === type.id ? 'text-primary' : ''}`}>
                {type.label}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Color Selection */}
      <div className="mt-8">
        <h3 className="text-lg font-bold mb-4">What color was it?</h3>
        <div className="flex justify-between items-center bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-white/10">
          {['#633b1e', '#8b5a2b', '#d4a373', '#e9c46a', '#2a9d8f'].map(color => (
            <button 
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`w-10 h-10 rounded-full border-4 transition-transform active:scale-95 ${
                selectedColor === color ? 'border-primary shadow-lg ring-2 ring-primary/30' : 'border-white dark:border-slate-800 shadow-sm'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* How many today */}
      <div className="mt-8 text-center">
        <h3 className="text-lg font-bold mb-4">How many today?</h3>
        <div className="flex items-center justify-center gap-8 bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border-2 border-primary/10">
          <button 
            onClick={() => setFrequency(f => Math.max(1, f - 1))}
            className="flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-gray-800 text-primary shadow-sm hover:bg-primary/10 active:scale-90 transition-all"
          >
            <span className="material-symbols-outlined text-4xl font-bold">remove</span>
          </button>
          <div className="flex flex-col items-center">
            <span className="text-5xl font-black text-primary">{frequency}</span>
            <span className="text-[10px] uppercase tracking-tighter font-bold text-slate-400">Times</span>
          </div>
          <button 
            onClick={() => setFrequency(f => f + 1)}
            className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white shadow-lg shadow-primary/40 active:scale-90 transition-all"
          >
            <span className="material-symbols-outlined text-4xl font-bold">add</span>
          </button>
        </div>
      </div>

      {/* Submit */}
      <div className="mt-12">
        <button 
          onClick={onComplete}
          className="w-full h-16 bg-primary text-white text-xl font-bold rounded-full shadow-xl shadow-primary/30 hover:brightness-110 active:scale-95 flex items-center justify-center gap-3 transition-all"
        >
          <span className="material-symbols-outlined text-3xl">task_alt</span>
          DONE!
        </button>
      </div>
    </div>
  );
};

export default Log;
