import React from 'react';
import { Button } from './ui/button';
import { 
  Home, 
  Route, 
  Award, 
  BarChart3,
  MapPin
} from 'lucide-react';

type Screen = 'login' | 'home' | 'trips' | 'engagement' | 'scientist';

interface BottomNavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function BottomNavigation({ currentScreen, onNavigate }: BottomNavigationProps) {
  const navItems = [
    {
      id: 'home' as Screen,
      label: 'Home',
      icon: Home,
      color: 'text-blue-600',
    },
    {
      id: 'trips' as Screen,
      label: 'Trips',
      icon: MapPin,
      color: 'text-green-600',
    },
    {
      id: 'engagement' as Screen,
      label: 'Impact',
      icon: Award,
      color: 'text-orange-600',
    },
    {
      id: 'scientist' as Screen,
      label: 'Research',
      icon: BarChart3,
      color: 'text-purple-600',
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2">
      <div className="grid grid-cols-4 gap-2 max-w-md mx-auto">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <Button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              variant="ghost"
              className={`flex flex-col items-center py-3 px-2 h-auto rounded-2xl transition-all ${
                isActive
                  ? `${item.color} bg-gray-100`
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <IconComponent className={`w-5 h-5 mb-1 ${
                isActive ? '' : 'stroke-2'
              }`} />
              <span className="text-xs font-medium">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}