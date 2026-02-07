
import React from 'react';
import { UserStats } from '../types';

interface HealthTipsProps {
  stats: UserStats;
  tip: string;
  onBack: () => void;
}

const HealthTips: React.FC<HealthTipsProps> = ({ stats, tip, onBack }) => {
  const xpPercent = (stats.xp / stats.xpToNextLevel) * 100;

  return (
    <div className="flex flex-col min-h-full">
      <header className="flex items-center glass p-4 pb-4 justify-between sticky top-0 z-50 border-b border-slate-100 dark:border-white/5">
        <button onClick={onBack} className="flex size-12 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 border border-primary/20">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-xl font-bold flex-1 text-center font-display">Tummy Tips</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex size-12 items-center justify-center rounded-full bg-primary/20 text-primary">
            <span className="material-symbols-outlined text-[28px] fill-1">stars</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-48">
        <div className="flex flex-col items-center p-6 mt-4 gap-6">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
            <div className="relative bg-white dark:bg-gray-900 rounded-full p-4 border-4 border-primary shadow-xl">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-32 w-32 border-2 border-primary/30" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAVhFCQYri8igu_hbldFGgj_zA9EaF0pUQhRQQuBoxacS8XWbGw4oqxQ0shYjOADy04iKyIN0frEC-BZf-dR8rB34EhMac3qHKDNT_v0c9zrxy2EEvvcRV8w1HhE6WCBS4wD1q7hwQqfbJBrPbFUZ4LnLVTx4Xk2AIaftt2ntOObLNGXbQraXIS7GyEc6V7RN7pF9kTYXh0d2H6848bJHyzRDt5rQJMsm6U_g2CaIbTZ3V_EXvsE6WlqogsJ5gbXGTMo-XRx2Bmcj8")' }}></div>
            </div>
          </div>
          
          <div className="relative w-full max-w-sm bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border-2 border-primary/10 text-center">
            <p className="text-slate-900 dark:text-white text-lg font-bold leading-tight mb-2">Dr. Tummy says...</p>
            <p className="text-primary text-xl font-medium italic">"{tip}"</p>
          </div>
        </div>

        <div className="px-6 py-4">
          <h4 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-4">Daily Power-Ups</h4>
          <div className="grid grid-cols-1 gap-4">
             <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border-b-4 border-slate-100 dark:border-slate-900">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-500">
                <span className="material-symbols-outlined text-2xl fill-1">water_drop</span>
              </div>
              <div className="flex-grow">
                <p className="font-bold">Drink {stats.waterGoal} Glasses</p>
                <p className="text-xs text-slate-400">Current: {stats.dailyWater}</p>
              </div>
              <div className={`w-8 h-8 rounded-full border-4 ${stats.dailyWater >= stats.waterGoal ? 'border-primary bg-primary/10' : 'border-slate-200 dark:border-slate-700'} flex items-center justify-center`}>
                {stats.dailyWater >= stats.waterGoal && <span className="material-symbols-outlined text-primary font-black text-xl">check</span>}
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border-b-4 border-slate-100 dark:border-slate-900 opacity-80">
              <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-500">
                <span className="material-symbols-outlined text-2xl fill-1">nutrition</span>
              </div>
              <div className="flex-grow">
                <p className="font-bold">Eat a Piece of Fruit</p>
                <p className="text-xs text-slate-400">Apple, pear, or berries!</p>
              </div>
              <div className="w-8 h-8 rounded-full border-4 border-slate-200 dark:border-slate-700"></div>
            </div>

            <div className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border-b-4 border-slate-100 dark:border-slate-900 opacity-80">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl fill-1">directions_run</span>
              </div>
              <div className="flex-grow">
                <p className="font-bold">10 Minutes of Play</p>
                <p className="text-xs text-slate-400">Jump around and have fun!</p>
              </div>
              <div className="w-8 h-8 rounded-full border-4 border-slate-200 dark:border-slate-700"></div>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass p-6 shadow-2xl border-t border-slate-100 dark:border-primary/10 rounded-t-3xl z-40">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-base font-bold leading-none">Tummy Happiness</p>
            <p className="text-primary text-xs mt-1">Level {stats.level} Explorer</p>
          </div>
          <div className="bg-primary/20 px-3 py-1 rounded-full">
            <p className="text-primary text-sm font-bold">{stats.xp} / {stats.xpToNextLevel} XP</p>
          </div>
        </div>
        <div className="h-4 w-full bg-slate-100 dark:bg-gray-800 rounded-full overflow-hidden border border-slate-100 dark:border-slate-700 mb-4">
          <div className="h-full bg-primary rounded-full" style={{ width: `${xpPercent}%` }}>
            <div className="w-full h-full opacity-30 bg-[linear-gradient(45deg,rgba(255,255,255,0.4)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.4)_50%,rgba(255,255,255,0.4)_75%,transparent_75%,transparent)] bg-[length:20px_20px]"></div>
          </div>
        </div>
        <button className="w-full bg-primary hover:bg-primary/90 text-slate-900 py-4 rounded-full font-bold text-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2">
          <span className="material-symbols-outlined fill-1">check_circle</span>
          I Ate Something Healthy!
        </button>
      </div>
    </div>
  );
};

export default HealthTips;
