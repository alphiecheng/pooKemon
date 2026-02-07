
import React from 'react';
import { UserStats, View } from '../types';

interface HomeProps {
  stats: UserStats;
  onNavigate: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ stats, onNavigate }) => {
  const questProgress = stats.dailyWater >= 3 ? 3 : stats.dailyWater;

  return (
    <div className="flex flex-col p-6 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-12 shrink-0 rounded-full border-4 border-primary/30 p-0.5 overflow-hidden">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-full" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDxHW1hgLW4cTDYmAVdYFrg06cCF3KfCgvC-FDGW6Y-ikLaYxbB_6EOHL102rQnUVokmEFnH6_E7ugLhVdV8cTmZ-lw44_e_k-mdwB0usM27ywE5v4edS_VfG3piANJh3iVCQU17QQ0N9UWwAihR-dKOGPoW71RlAN_XS5lNEE8SKPpASNcKpEYWCC-GR_rm7aM6XwrmoHGlCdehyzuvQXDjICt0QPGF5IAKifLBhpnwJH7Y7V7n1i5jh3EmR-SCVtMAgiaxzxBG6Y")' }}></div>
          </div>
          <div>
            <h2 className="text-lg font-bold leading-tight">Good Morning, Alex!</h2>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-accent-orange text-sm fill-1">local_fire_department</span>
              <p className="text-xs font-bold text-accent-orange uppercase tracking-wider">{stats.streak} DAY STREAK!</p>
            </div>
          </div>
        </div>
        <div className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-gray-800 shadow-sm border border-slate-100 dark:border-white/5">
          <span className="material-symbols-outlined text-slate-900 dark:text-white">notifications</span>
        </div>
      </header>

      {/* Daily Quest */}
      <div className="p-5 rounded-xl bg-white dark:bg-gray-900 shadow-sm border border-slate-100 dark:border-white/10">
        <div className="flex justify-between items-end mb-3">
          <div>
            <p className="text-xl font-extrabold leading-none">Daily Quest</p>
            <p className="text-slate-500 dark:text-gray-400 text-sm font-medium mt-1">
              {stats.dailyWater >= 3 ? "Quest completed!" : `${3 - stats.dailyWater} more to unlock today's friend!`}
            </p>
          </div>
          <p className="text-primary text-2xl font-black italic leading-none">{stats.dailyWater >= 3 ? 3 : stats.dailyWater}/3</p>
        </div>
        <div className="h-4 w-full rounded-full bg-slate-100 dark:bg-gray-800 overflow-hidden">
          <div className="h-full rounded-full bg-primary transition-all duration-1000" style={{ width: `${(Math.min(stats.dailyWater, 3) / 3) * 100}%` }}></div>
        </div>
      </div>

      {/* Mystery Friend */}
      <div className="relative group">
        <div className="flex flex-col items-center justify-center p-8 rounded-xl bg-gradient-to-b from-white to-primary/10 dark:from-gray-900 dark:to-primary/20 shadow-lg border-2 border-dashed border-primary/40">
          <div className={`absolute top-4 left-4 ${stats.dailyWater >= 3 ? 'bg-primary' : 'bg-slate-400'} px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-md`}>
            {stats.dailyWater >= 3 ? 'Unlocked' : 'Locked'}
          </div>
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className={`absolute inset-0 bg-primary/10 rounded-full blur-2xl ${stats.dailyWater >= 3 ? 'animate-pulse' : ''}`}></div>
            <img 
              className={`w-40 h-40 object-contain transition-all ${stats.dailyWater >= 3 ? '' : 'silhouette grayscale'}`} 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPTCFZ6e5elbtLXKr8JCi-lxm6Aj6FPFmLBoZKlGhf_FyJb92ef7rGc9aEqncpsqaltrIilwrFhzKrS9ta1T_KTkttub_UfOYiy5k3wOFkM6Wak2KEvZIYpVkDvWFgW4JDvGPSey_01LbO0-35e5LA_ahzqOEMb87WWnzZmxx9eFZ28fW1BBk2xQuEHFTbTvRIdoGEku8tDi8ARjvd7Hwtq1M3Ag1NTKb3z_pqi-zDq8kDQbz0_2JnSNrvWSR4QhNy4vWog-D4CQ4" 
              alt="Mystery Pookemon"
            />
          </div>
          <div className="mt-4 text-center">
            <p className="text-slate-500 dark:text-gray-400 text-xs font-bold uppercase tracking-widest">Mystery Poo-mon</p>
            <p className="text-xl font-black">{stats.dailyWater >= 3 ? 'Shadow Sprinter' : '??? ???'}</p>
            <button 
              onClick={() => onNavigate('HYDRATE')}
              className="mt-4 px-6 py-2 rounded-full bg-primary/20 dark:bg-primary/30 text-primary-dark font-bold text-sm border border-primary/30 flex items-center gap-2 mx-auto"
            >
              <span className="material-symbols-outlined text-base">
                {stats.dailyWater >= 3 ? 'check_circle' : 'lock_open'}
              </span>
              {stats.dailyWater >= 3 ? 'Ready to catch!' : 'Keep tracking to reveal!'}
            </button>
          </div>
        </div>
      </div>

      {/* Tummy Tip Shortcut */}
      <div 
        onClick={() => onNavigate('HEALTH')}
        className="flex flex-col items-start justify-between gap-4 rounded-xl border-l-8 border-accent-blue bg-white dark:bg-gray-900 p-5 shadow-sm cursor-pointer active:scale-95 transition-transform"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-accent-blue/10">
            <span className="material-symbols-outlined text-accent-blue">water_drop</span>
          </div>
          <p className="text-base font-extrabold italic">Healthy Tummy Tip</p>
        </div>
        <p className="text-slate-500 dark:text-gray-400 text-sm font-medium leading-relaxed">
          Did you know? Drinking big glasses of water makes it super easy for your tummy to feel happy and light!
        </p>
        <span className="text-xs font-bold leading-normal uppercase tracking-widest flex items-center gap-2 text-accent-blue">
          Tell me more
          <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
        </span>
      </div>
    </div>
  );
};

export default Home;
