
import React from 'react';
import { View } from '../types';

interface NavbarProps {
  currentView: View;
  onNavigate: (view: View) => void;
  onCenterAction: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, onCenterAction }) => {
  const navItems = [
    { view: 'HOME' as View, label: 'Home', icon: 'home' },
    { view: 'HYDRATE' as View, label: 'Hydrate', icon: 'opacity' },
    { view: 'CENTER' as View, label: 'Capture', icon: 'capture', center: true },
    { view: 'DEX' as View, label: 'Dex', icon: 'grid_view' },
    { view: 'HEALTH' as View, label: 'Health', icon: 'medical_services' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass dark:bg-slate-900/90 border-t border-slate-200 dark:border-white/5 pb-8 pt-3 px-6 flex justify-between items-center z-50 rounded-t-3xl">
      {navItems.map((item) => {
        if (item.center) {
          return (
            <div key="center" className="relative -top-10">
              <button 
                onClick={onCenterAction}
                className="size-16 bg-primary rounded-full flex items-center justify-center shadow-xl shadow-primary/40 border-4 border-white dark:border-slate-900 active:scale-90 transition-transform"
              >
                <span className="material-symbols-outlined text-slate-900 text-3xl font-bold">add</span>
              </button>
            </div>
          );
        }

        const isActive = currentView === item.view;
        return (
          <button 
            key={item.label}
            onClick={() => onNavigate(item.view)}
            className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-400'}`}
          >
            <span className={`material-symbols-outlined ${isActive ? 'fill-1' : ''}`}>
              {item.icon}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-tighter">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navbar;
