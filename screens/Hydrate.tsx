
import React from 'react';
import { UserStats } from '../types';

interface HydrateProps {
  stats: UserStats;
  onAddWater: () => void;
  onBack: () => void;
}

const Hydrate: React.FC<HydrateProps> = ({ stats, onAddWater, onBack }) => {
  const percent = (stats.dailyWater / stats.waterGoal) * 100;
  const droplets = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div className="flex flex-col min-h-full items-center px-6 pb-24">
      {/* App Bar */}
      <header className="w-full flex items-center py-4 justify-between bg-transparent">
        <button 
          onClick={onBack}
          className="size-12 flex items-center justify-center rounded-full bg-white/80 dark:bg-white/10 shadow-sm border border-white dark:border-white/5"
        >
          <span className="material-symbols-outlined text-secondary">arrow_back_ios_new</span>
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-xl font-bold tracking-tight">Hydration Hero</h1>
          <span className="text-xs font-semibold text-secondary uppercase tracking-widest">Level {stats.level}</span>
        </div>
        <button className="size-12 flex items-center justify-center rounded-full bg-white/80 dark:bg-white/10 shadow-sm border border-white dark:border-white/5">
          <span className="material-symbols-outlined text-yellow-500 fill-1">trophy</span>
        </button>
      </header>

      {/* Header Section */}
      <div className="text-center mt-4 mb-8">
        <h2 className="text-3xl font-bold leading-tight">Power Up Your <br/><span className="text-secondary">Poo-kemon!</span></h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Drink water to boost your catch power!</p>
      </div>

      {/* Main Character Display */}
      <div className="relative w-full max-w-[320px] aspect-[4/5] flex items-center justify-center">
        <div className="absolute inset-0 bubbly-bg rounded-xl -z-10 opacity-50"></div>
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          <div className="relative w-48 h-72 border-8 border-white dark:border-slate-700 rounded-full overflow-hidden shadow-2xl bg-white/30 dark:bg-white/5 backdrop-blur-md">
            {/* Liquid level */}
            <div 
              className="absolute bottom-0 left-0 right-0 bg-secondary/80 transition-all duration-700" 
              style={{ height: `${percent}%` }}
            >
              <div className="absolute -top-4 left-0 right-0 h-8 bg-secondary/80 rounded-[100%] scale-x-125"></div>
              <div className="absolute top-10 left-4 size-3 bg-white/40 rounded-full"></div>
              <div className="absolute top-24 right-8 size-5 bg-white/20 rounded-full"></div>
            </div>
            {/* Face */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="flex gap-8 mb-2">
                <div className="size-4 bg-slate-800 dark:bg-white rounded-full"></div>
                <div className="size-4 bg-slate-800 dark:bg-white rounded-full"></div>
              </div>
              <div className="w-8 h-4 border-b-4 border-slate-800 dark:border-white rounded-full"></div>
            </div>
          </div>
          {/* Speech Bubble */}
          <div className="absolute top-0 right-0 bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tr-none shadow-lg border border-secondary/20 max-w-[120px]">
            <p className="text-xs font-bold text-secondary italic">Glug glug! More water!</p>
          </div>
        </div>
      </div>

      {/* Progress Stats */}
      <div className="w-full mt-12 bg-white dark:bg-slate-800/50 p-6 rounded-lg shadow-sm border border-slate-100 dark:border-white/5">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Daily Progress</p>
            <p className="text-2xl font-black">{stats.dailyWater} <span className="text-slate-400 font-medium">/ 8 Glasses</span></p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">Power Bonus</p>
            <p className="text-xl font-bold text-secondary">{(percent).toFixed(0)}% Boost</p>
          </div>
        </div>
        <div className="h-4 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-secondary rounded-full transition-all duration-1000" style={{ width: `${percent}%` }}></div>
        </div>
        <p className="text-center text-sm font-medium text-slate-500 mt-4 italic">
          {stats.dailyWater < 8 ? `"${8 - stats.dailyWater} more glasses to unlock the Super Net!"` : "Super Net Unlocked!"}
        </p>
      </div>

      {/* Tracking grid */}
      <div className="w-full mt-8">
        <h3 className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Tap a droplet to drink</h3>
        <div className="grid grid-cols-4 gap-4">
          {droplets.map((i) => (
            <button 
              key={i}
              onClick={i === stats.dailyWater ? onAddWater : undefined}
              disabled={i > stats.dailyWater}
              className={`aspect-square rounded-2xl flex items-center justify-center transition-all ${
                i < stats.dailyWater 
                  ? 'bg-secondary text-white shadow-lg shadow-secondary/30' 
                  : i === stats.dailyWater
                    ? 'bg-secondary text-white shadow-lg shadow-secondary/30 ring-4 ring-secondary/20 ring-offset-2 dark:ring-offset-background-dark scale-105'
                    : 'bg-white dark:bg-slate-700 border-2 border-dashed border-secondary/30 text-secondary/30'
              }`}
            >
              <span className={`material-symbols-outlined text-3xl ${i <= stats.dailyWater ? 'fill-1' : ''}`}>
                water_drop
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hydrate;
