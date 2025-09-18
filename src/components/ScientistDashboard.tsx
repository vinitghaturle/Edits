import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  BarChart3, 
  Download, 
  MapPin, 
  Users, 
  Clock,
  Filter,
  RefreshCw,
  FileSpreadsheet,
  TrendingUp,
  Calendar
} from 'lucide-react';

const mockODData = [
  { origin: 'Kochi', destination: 'Kakkanad', trips: 1247, avgDistance: 12.5, primaryMode: 'Bus' },
  { origin: 'Thiruvananthapuram', destination: 'Technopark', trips: 1156, avgDistance: 15.2, primaryMode: 'Car' },
  { origin: 'Kozhikode', destination: 'Cyber Park', trips: 892, avgDistance: 8.3, primaryMode: 'Bus' },
  { origin: 'Thrissur', destination: 'Peechi', trips: 645, avgDistance: 22.1, primaryMode: 'Car' },
  { origin: 'Kottayam', destination: 'Kumily', trips: 534, avgDistance: 45.6, primaryMode: 'Bus' },
];

const mockMetrics = {
  totalUsers: 12847,
  activeUsers: 8923,
  tripsToday: 15673,
  avgTripDistance: 14.2,
  co2SavedTotal: 2847.3,
  dataCompleteness: 87.5,
};

export function ScientistDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  const [selectedCity, setSelectedCity] = useState('all');

  return (
    <div className="p-6 space-y-6 pb-24 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between bg-white p-6 rounded-2xl border">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Research Dashboard</h1>
          <p className="text-gray-600">NATPAC Travel Survey Analytics</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="rounded-xl">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4 rounded-2xl">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium">Filters:</span>
          </div>
          
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-32 rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="w-40 rounded-xl">
              <SelectValue placeholder="Select City" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              <SelectItem value="kochi">Kochi</SelectItem>
              <SelectItem value="thiruvananthapuram">Thiruvananthapuram</SelectItem>
              <SelectItem value="kozhikode">Kozhikode</SelectItem>
              <SelectItem value="thrissur">Thrissur</SelectItem>
            </SelectContent>
          </Select>

          <Badge className="bg-blue-100 text-blue-700">
            <Calendar className="w-3 h-3 mr-1" />
            Last updated: 2 hours ago
          </Badge>
        </div>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="p-4 rounded-2xl">
          <div className="text-center">
            <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{mockMetrics.totalUsers.toLocaleString()}</p>
            <p className="text-xs text-gray-600">Total Users</p>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl">
          <div className="text-center">
            <TrendingUp className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{mockMetrics.activeUsers.toLocaleString()}</p>
            <p className="text-xs text-gray-600">Active Users</p>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl">
          <div className="text-center">
            <MapPin className="w-6 h-6 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{mockMetrics.tripsToday.toLocaleString()}</p>
            <p className="text-xs text-gray-600">Trips Today</p>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl">
          <div className="text-center">
            <BarChart3 className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{mockMetrics.avgTripDistance} km</p>
            <p className="text-xs text-gray-600">Avg Distance</p>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl">
          <div className="text-center">
            <span className="text-green-600 text-xl">🌱</span>
            <p className="text-2xl font-semibold text-gray-900">{mockMetrics.co2SavedTotal.toFixed(1)} kg</p>
            <p className="text-xs text-gray-600">CO₂ Saved</p>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl">
          <div className="text-center">
            <Clock className="w-6 h-6 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-semibold text-gray-900">{mockMetrics.dataCompleteness}%</p>
            <p className="text-xs text-gray-600">Data Quality</p>
          </div>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="od-matrix" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white rounded-2xl p-1">
          <TabsTrigger value="od-matrix" className="rounded-xl">OD Matrix</TabsTrigger>
          <TabsTrigger value="heatmaps" className="rounded-xl">Heatmaps</TabsTrigger>
          <TabsTrigger value="analytics" className="rounded-xl">Analytics</TabsTrigger>
          <TabsTrigger value="exports" className="rounded-xl">Exports</TabsTrigger>
        </TabsList>

        <TabsContent value="od-matrix" className="space-y-4">
          <Card className="p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Origin-Destination Matrix</h3>
              <Button variant="outline" size="sm" className="rounded-xl">
                <FileSpreadsheet className="w-4 h-4 mr-2" />
                Export OD Data
              </Button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Origin</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Destination</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">Trips</th>
                    <th className="text-right py-3 px-4 font-medium text-gray-700">Avg Distance</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Primary Mode</th>
                  </tr>
                </thead>
                <tbody>
                  {mockODData.map((row, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">{row.origin}</td>
                      <td className="py-3 px-4">{row.destination}</td>
                      <td className="py-3 px-4 text-right font-medium">{row.trips.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right">{row.avgDistance} km</td>
                      <td className="py-3 px-4">
                        <Badge className={`${
                          row.primaryMode === 'Bus' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {row.primaryMode}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="heatmaps" className="space-y-4">
          <Card className="p-6 rounded-2xl">
            <h3 className="font-semibold mb-4">Travel Density Heatmaps</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Morning Peak (7-10 AM)</h4>
                <div className="h-64 bg-gradient-to-br from-red-200 via-yellow-200 to-green-200 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-700">Interactive heatmap visualization</p>
                    <p className="text-sm text-gray-500">Peak travel density: Kochi-Kakkanad</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Evening Peak (5-8 PM)</h4>
                <div className="h-64 bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-700">Interactive heatmap visualization</p>
                    <p className="text-sm text-gray-500">Peak travel density: Return trips</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 rounded-2xl">
              <h3 className="font-semibold mb-4">Mode Share Analysis</h3>
              <div className="h-48 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-700">Mode share pie chart</p>
                  <div className="text-sm text-gray-600 mt-2 space-y-1">
                    <div>🚌 Bus: 35%</div>
                    <div>🚗 Car: 28%</div>
                    <div>🚶 Walk: 22%</div>
                    <div>🚊 Metro: 15%</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 rounded-2xl">
              <h3 className="font-semibold mb-4">Trip Purpose Distribution</h3>
              <div className="h-48 bg-gradient-to-br from-orange-100 to-yellow-100 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-700">Purpose analysis chart</p>
                  <div className="text-sm text-gray-600 mt-2 space-y-1">
                    <div>💼 Work: 42%</div>
                    <div>🏠 Home: 25%</div>
                    <div>🛒 Shopping: 18%</div>
                    <div>🎯 Other: 15%</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="exports" className="space-y-4">
          <Card className="p-6 rounded-2xl">
            <h3 className="font-semibold mb-4">Data Export Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" className="h-16 rounded-2xl flex-col">
                <FileSpreadsheet className="w-6 h-6 mb-2" />
                <span>Export OD Matrix (CSV)</span>
              </Button>
              
              <Button variant="outline" className="h-16 rounded-2xl flex-col">
                <BarChart3 className="w-6 h-6 mb-2" />
                <span>Export Trip Data (JSON)</span>
              </Button>
              
              <Button variant="outline" className="h-16 rounded-2xl flex-col">
                <MapPin className="w-6 h-6 mb-2" />
                <span>Export GPS Points (GPX)</span>
              </Button>
              
              <Button variant="outline" className="h-16 rounded-2xl flex-col">
                <Users className="w-6 h-6 mb-2" />
                <span>Export User Analytics</span>
              </Button>
            </div>
            
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> All exported data is anonymized and aggregated to protect user privacy. 
                Individual user identification is not possible from exported datasets.
              </p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}