import React, { useState } from 'react';
import { LoginConsentScreen } from './components/LoginConsentScreen';
import { HomeDashboard } from './components/HomeDashboard';
import { TripDetailScreen } from './components/TripDetailScreen';
import { CitizenEngagementScreen } from './components/CitizenEngagementScreen';
import { ScientistDashboard } from './components/ScientistDashboard';
import { BottomNavigation } from './components/BottomNavigation';

type Screen = 'login' | 'home' | 'trips' | 'engagement' | 'scientist';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('home');
  };

  const handleTripSelect = (tripId: string) => {
    setSelectedTripId(tripId);
    setCurrentScreen('trips');
  };

  const handleNavigation = (screen: Screen) => {
    setCurrentScreen(screen);
    if (screen !== 'trips') {
      setSelectedTripId(null);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="size-full bg-gradient-to-br from-blue-50 to-green-50">
        <LoginConsentScreen onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="size-full bg-gray-50 flex flex-col">
      <main className="flex-1 overflow-auto">
        {currentScreen === 'home' && (
          <HomeDashboard onTripSelect={handleTripSelect} />
        )}
        {currentScreen === 'trips' && (
          <TripDetailScreen 
            tripId={selectedTripId} 
            onBack={() => setCurrentScreen('home')} 
          />
        )}
        {currentScreen === 'engagement' && <CitizenEngagementScreen />}
        {currentScreen === 'scientist' && <ScientistDashboard />}
      </main>
      
      <BottomNavigation 
        currentScreen={currentScreen} 
        onNavigate={handleNavigation} 
      />
    </div>
  );
}