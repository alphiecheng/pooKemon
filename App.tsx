
import React, { useState, useEffect, useCallback } from 'react';
import { View, UserStats, Pookemon } from './types';
import { INITIAL_POOKEMON } from './constants';
import { getDrTummyAdvice } from './services/geminiService';

// Screens
import Home from './screens/Home';
import Hydrate from './screens/Hydrate';
import Log from './screens/Log';
import Pokedex from './screens/Pokedex';
import HealthTips from './screens/HealthTips';
import CaptureResult from './screens/CaptureResult';

// Components
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('HOME');
  const [pookemons, setPookemons] = useState<Pookemon[]>(INITIAL_POOKEMON);
  const [userStats, setUserStats] = useState<UserStats>({
    level: 12,
    xp: 650,
    xpToNextLevel: 1000,
    streak: 5,
    dailyWater: 5,
    waterGoal: 8,
    pooLogsCount: 2
  });
  const [drTummyTip, setDrTummyTip] = useState<string>("Eat an apple today for a happier, dancing tummy!");

  // Fetch AI tip on mount
  useEffect(() => {
    const fetchTip = async () => {
      const tip = await getDrTummyAdvice(userStats.dailyWater, userStats.waterGoal);
      setDrTummyTip(tip);
    };
    fetchTip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addWater = () => {
    setUserStats(prev => ({
      ...prev,
      dailyWater: Math.min(prev.waterGoal, prev.dailyWater + 1)
    }));
  };

  const completeLog = () => {
    setUserStats(prev => ({
      ...prev,
      pooLogsCount: prev.pooLogsCount + 1,
      xp: prev.xp + 50
    }));
    // Logic to decide capture success or failure
    const success = userStats.dailyWater >= 5;
    setCurrentView(success ? 'CAPTURE_SUCCESS' : 'CAPTURE_FAILURE');
  };

  const handleBackToMain = () => setCurrentView('HOME');

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return <Home stats={userStats} onNavigate={setCurrentView} />;
      case 'HYDRATE':
        return <Hydrate stats={userStats} onAddWater={addWater} onBack={handleBackToMain} />;
      case 'LOG':
        return <Log stats={userStats} onComplete={completeLog} onBack={handleBackToMain} />;
      case 'DEX':
        return <Pokedex pookemons={pookemons} onBack={handleBackToMain} />;
      case 'HEALTH':
        return <HealthTips stats={userStats} tip={drTummyTip} onBack={handleBackToMain} />;
      case 'CAPTURE_SUCCESS':
        return <CaptureResult success={true} onBack={handleBackToMain} />;
      case 'CAPTURE_FAILURE':
        return <CaptureResult success={false} onBack={handleBackToMain} />;
      default:
        return <Home stats={userStats} onNavigate={setCurrentView} />;
    }
  };

  const showNavbar = !['CAPTURE_SUCCESS', 'CAPTURE_FAILURE'].includes(currentView);

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative shadow-2xl overflow-hidden">
      <main className="flex-1 bg-background-light dark:bg-background-dark pb-24 overflow-y-auto overflow-x-hidden">
        {renderView()}
      </main>
      
      {showNavbar && (
        <Navbar 
          currentView={currentView} 
          onNavigate={setCurrentView} 
          onCenterAction={() => setCurrentView('LOG')}
        />
      )}
    </div>
  );
};

export default App;
