import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Leaf, 
  Award, 
  TrendingUp, 
  Users, 
  Target,
  Star,
  Trophy,
  TreePine,
  Zap,
  Share2,
  Gift
} from 'lucide-react';

const achievements = [
  {
    id: 1,
    title: 'Eco Warrior',
    description: 'Saved 10kg+ CO₂ this month',
    icon: Leaf,
    earned: true,
    color: 'text-green-600 bg-green-100',
    progress: 100,
  },
  {
    id: 2,
    title: 'Public Transport Hero',
    description: 'Used public transport 15+ times',
    icon: Trophy,
    earned: true,
    color: 'text-blue-600 bg-blue-100',
    progress: 100,
  },
  {
    id: 3,
    title: 'Walking Enthusiast',
    description: 'Walked 50+ km this month',
    icon: Target,
    earned: false,
    color: 'text-purple-600 bg-purple-100',
    progress: 75,
  },
  {
    id: 4,
    title: 'Data Champion',
    description: 'Logged trips for 30 days straight',
    icon: Star,
    earned: false,
    color: 'text-orange-600 bg-orange-100',
    progress: 60,
  },
];

const leaderboard = [
  { rank: 1, name: 'Arjun K.', co2Saved: 45.2, city: 'Kochi' },
  { rank: 2, name: 'Priya S.', co2Saved: 42.8, city: 'Thiruvananthapuram' },
  { rank: 3, name: 'Rahul M.', co2Saved: 38.5, city: 'Kozhikode' },
  { rank: 4, name: 'You', co2Saved: 35.1, city: 'Kochi' },
  { rank: 5, name: 'Sneha R.', co2Saved: 33.7, city: 'Thrissur' },
];

export function CitizenEngagementScreen() {
  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Your Impact
        </h1>
        <p className="text-gray-600">
          See how you're helping build a greener India
        </p>
      </div>

      {/* Impact Summary */}
      <Card className="p-6 bg-gradient-to-br from-green-500 to-blue-600 text-white rounded-2xl">
        <div className="text-center mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-3 flex items-center justify-center">
            <TreePine className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-semibold mb-1">35.1 kg CO₂</h2>
          <p className="opacity-90">Total saved this month</p>
        </div>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-lg font-semibold">24</p>
            <p className="text-xs opacity-80">Eco trips</p>
          </div>
          <div>
            <p className="text-lg font-semibold">156 km</p>
            <p className="text-xs opacity-80">Green distance</p>
          </div>
          <div>
            <p className="text-lg font-semibold">₹320</p>
            <p className="text-xs opacity-80">Money saved</p>
          </div>
        </div>
      </Card>

      {/* Environmental Impact */}
      <Card className="p-6 rounded-2xl border-2 border-green-200">
        <div className="flex items-center space-x-2 mb-4">
          <Leaf className="w-5 h-5 text-green-600" />
          <h3 className="font-semibold text-green-900">Environmental Comparison</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
            <span className="text-sm text-green-800">🌱 Trees equivalent planted</span>
            <span className="font-semibold text-green-900">1.6 trees</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
            <span className="text-sm text-blue-800">💧 Water saved (liters)</span>
            <span className="font-semibold text-blue-900">450 L</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-orange-50 rounded-xl">
            <span className="text-sm text-orange-800">⚡ Energy saved (kWh)</span>
            <span className="font-semibold text-orange-900">28.3 kWh</span>
          </div>
        </div>
      </Card>

      {/* Achievements */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Achievements</h3>
          <Badge className="bg-orange-100 text-orange-700">2/4 earned</Badge>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((achievement) => {
            const IconComponent = achievement.icon;
            return (
              <Card 
                key={achievement.id} 
                className={`p-4 rounded-2xl border-2 ${
                  achievement.earned 
                    ? 'border-green-300 bg-green-50' 
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="text-center">
                  <div className={`w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center ${
                    achievement.earned ? 'bg-green-100' : achievement.color
                  }`}>
                    <IconComponent className={`w-6 h-6 ${
                      achievement.earned ? 'text-green-600' : achievement.color.split(' ')[0]
                    }`} />
                  </div>
                  
                  <h4 className="font-medium text-sm mb-1">{achievement.title}</h4>
                  <p className="text-xs text-gray-600 mb-3">{achievement.description}</p>
                  
                  {!achievement.earned && (
                    <div className="space-y-1">
                      <Progress value={achievement.progress} className="h-2" />
                      <p className="text-xs text-gray-500">{achievement.progress}% complete</p>
                    </div>
                  )}
                  
                  {achievement.earned && (
                    <Badge className="bg-green-600 text-white text-xs">
                      <Award className="w-3 h-3 mr-1" />
                      Earned
                    </Badge>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Leaderboard */}
      <Card className="p-6 rounded-2xl border-2 border-blue-200">
        <div className="flex items-center space-x-2 mb-4">
          <Trophy className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-blue-900">Kerala Leaderboard</h3>
          <Badge className="bg-blue-100 text-blue-700">This Month</Badge>
        </div>
        
        <div className="space-y-3">
          {leaderboard.map((user) => (
            <div 
              key={user.rank}
              className={`flex items-center space-x-3 p-3 rounded-xl ${
                user.name === 'You' 
                  ? 'bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200' 
                  : 'bg-gray-50'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                user.rank === 1 ? 'bg-yellow-500 text-white' :
                user.rank === 2 ? 'bg-gray-400 text-white' :
                user.rank === 3 ? 'bg-orange-500 text-white' :
                'bg-gray-300 text-gray-700'
              }`}>
                {user.rank}
              </div>
              
              <div className="flex-1">
                <p className={`font-medium ${user.name === 'You' ? 'text-blue-900' : 'text-gray-900'}`}>
                  {user.name}
                </p>
                <p className="text-xs text-gray-600">{user.city}</p>
              </div>
              
              <div className="text-right">
                <p className="font-semibold text-green-600">{user.co2Saved} kg</p>
                <p className="text-xs text-gray-500">CO₂ saved</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button className="h-12 bg-blue-600 hover:bg-blue-700 rounded-2xl">
          <Share2 className="w-4 h-4 mr-2" />
          Share Progress
        </Button>
        <Button variant="outline" className="h-12 rounded-2xl">
          <Gift className="w-4 h-4 mr-2" />
          Redeem Rewards
        </Button>
      </div>
    </div>
  );
}