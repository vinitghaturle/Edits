import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  MapPin, 
  Clock, 
  Route, 
  Leaf, 
  Car, 
  Bus, 
  Footprints, 
  Train,
  ChevronRight,
  Calendar,
  TrendingUp
} from 'lucide-react';

interface HomeDashboardProps {
  onTripSelect: (tripId: string) => void;
}

const mockTrips = [
  {
    id: '1',
    origin: 'Home, Kochi',
    destination: 'Infopark, Kakkanad',
    startTime: '09:15 AM',
    endTime: '10:00 AM',
    duration: '45 min',
    distance: '12.5 km',
    mode: 'bus',
    co2Saved: 2.4,
  },
  {
    id: '2',
    origin: 'Infopark, Kakkanad',
    destination: 'Lulu Mall, Edapally',
    startTime: '01:30 PM',
    endTime: '01:50 PM',
    duration: '20 min',
    distance: '5.2 km',
    mode: 'auto',
    co2Saved: 0,
  },
  {
    id: '3',
    origin: 'Lulu Mall, Edapally',
    destination: 'Home, Kochi',
    startTime: '06:45 PM',
    endTime: '07:30 PM',
    duration: '45 min',
    distance: '15.8 km',
    mode: 'metro',
    co2Saved: 3.2,
  },
];

const modeIcons = {
  bus: Bus,
  car: Car,
  auto: Car,
  walk: Footprints,
  metro: Train,
  train: Train,
};

const modeColors = {
  bus: 'text-green-600 bg-green-100',
  car: 'text-blue-600 bg-blue-100',
  auto: 'text-orange-600 bg-orange-100',
  walk: 'text-purple-600 bg-purple-100',
  metro: 'text-indigo-600 bg-indigo-100',
  train: 'text-red-600 bg-red-100',
};

export function HomeDashboard({ onTripSelect }: HomeDashboardProps) {
  const totalCO2Saved = mockTrips.reduce((sum, trip) => sum + trip.co2Saved, 0);
  const totalDistance = mockTrips.reduce((sum, trip) => sum + parseFloat(trip.distance), 0);

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Good morning!</h1>
          <p className="text-gray-600">Today's travel summary</p>
        </div>
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
          <Calendar className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl">
          <div className="flex items-center space-x-2 mb-2">
            <Leaf className="w-5 h-5" />
            <span className="text-sm opacity-90">CO₂ Saved</span>
          </div>
          <p className="text-2xl font-semibold">{totalCO2Saved.toFixed(1)} kg</p>
          <p className="text-xs opacity-80 mt-1">vs driving alone</p>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl">
          <div className="flex items-center space-x-2 mb-2">
            <Route className="w-5 h-5" />
            <span className="text-sm opacity-90">Distance</span>
          </div>
          <p className="text-2xl font-semibold">{totalDistance.toFixed(1)} km</p>
          <p className="text-xs opacity-80 mt-1">{mockTrips.length} trips today</p>
        </Card>
      </div>

      {/* Weekly Summary */}
      <Card className="p-4 rounded-2xl border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-orange-600" />
            <span className="font-medium text-orange-900">This Week</span>
          </div>
          <Badge className="bg-orange-100 text-orange-700">+15% eco-friendly</Badge>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-lg font-semibold text-orange-900">42.3 km</p>
            <p className="text-xs text-orange-700">Total distance</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-orange-900">18.2 kg</p>
            <p className="text-xs text-orange-700">CO₂ saved</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-orange-900">24</p>
            <p className="text-xs text-orange-700">Trips logged</p>
          </div>
        </div>
      </Card>

      {/* Today's Trips */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Today's Trips</h2>
        <div className="space-y-3">
          {mockTrips.map((trip) => {
            const ModeIcon = modeIcons[trip.mode as keyof typeof modeIcons];
            const modeStyle = modeColors[trip.mode as keyof typeof modeColors];
            
            return (
              <Card
                key={trip.id}
                className="p-4 rounded-2xl border-2 border-gray-200 hover:border-blue-300 transition-colors cursor-pointer"
                onClick={() => onTripSelect(trip.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${modeStyle}`}>
                    <ModeIcon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span className="text-sm text-gray-600 truncate">
                        {trip.origin}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPin className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <span className="text-sm text-gray-600 truncate">
                        {trip.destination}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{trip.startTime} - {trip.endTime}</span>
                      </div>
                      <span>•</span>
                      <span>{trip.distance}</span>
                      {trip.co2Saved > 0 && (
                        <>
                          <span>•</span>
                          <span className="text-green-600">
                            {trip.co2Saved}kg CO₂ saved
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Add Manual Trip */}
      <Button 
        className="w-full h-12 bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-2xl border-2 border-dashed border-gray-300"
        variant="ghost"
      >
        + Add Manual Trip
      </Button>
    </div>
  );
}