import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Route,
  Users,
  Target,
  Bus,
  Car,
  Footprints,
  Train,
  Leaf,
  Edit3,
} from "lucide-react";

interface TripDetailScreenProps {
  tripId: string | null;
  onBack: () => void;
}

const mockTripDetails = {
  "1": {
    origin: "Home, Kochi",
    destination: "Infopark, Kakkanad",
    startTime: "09:15 AM",
    endTime: "10:00 AM",
    duration: "45 min",
    distance: "12.5 km",
    mode: "bus",
    co2Saved: 2.4,
    companions: 0,
    purpose: "work",
    route: "Via NH 66 → Seaport-Airport Road → Infopark Road",
    cost: "₹25",
  },
  "2": {
    origin: "Infopark, Kakkanad",
    destination: "Lulu Mall, Edapally",
    startTime: "01:30 PM",
    endTime: "01:50 PM",
    duration: "20 min",
    distance: "5.2 km",
    mode: "auto",
    co2Saved: 0,
    companions: 1,
    purpose: "shopping",
    route: "Via Infopark Rd → Seaport-Airport Rd → NH 66",
    cost: "₹85",
  },
  "3": {
    origin: "Lulu Mall, Edapally",
    destination: "Home, Kochi",
    startTime: "06:45 PM",
    endTime: "07:30 PM",
    duration: "45 min",
    distance: "15.8 km",
    mode: "metro",
    co2Saved: 3.2,
    companions: 0,
    purpose: "home",
    route: "Edapally Metro → Aluva Metro → Kochi Metro",
    cost: "₹35",
  },
};

const modeIcons = {
  bus: Bus,
  car: Car,
  auto: Car,
  walk: Footprints,
  metro: Train,
  train: Train,
};

const modeColors = {
  bus: "text-green-600 bg-green-100",
  car: "text-blue-600 bg-blue-100",
  auto: "text-orange-600 bg-orange-100",
  walk: "text-purple-600 bg-purple-100",
  metro: "text-indigo-600 bg-indigo-100",
  train: "text-red-600 bg-red-100",
};

export function TripDetailScreen({
  tripId,
  onBack,
}: TripDetailScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [companions, setCompanions] = useState("");
  const [purpose, setPurpose] = useState("");

  const trip = tripId
    ? mockTripDetails[tripId as keyof typeof mockTripDetails]
    : null;

  if (!trip) {
    return (
      <div className="p-6 flex flex-col items-center justify-center h-full">
        <p className="text-gray-600 mb-4">Trip not found</p>
        <Button
          onClick={onBack}
          variant="outline"
          className="rounded-2xl"
        >
          Go Back
        </Button>
      </div>
    );
  }

  const ModeIcon =
    modeIcons[trip.mode as keyof typeof modeIcons];
  const modeStyle =
    modeColors[trip.mode as keyof typeof modeColors];

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          onClick={onBack}
          variant="ghost"
          size="sm"
          className="p-2 hover:bg-gray-100 rounded-xl"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold">Trip Details</h1>
        <Button
          onClick={() => setIsEditing(!isEditing)}
          variant="ghost"
          size="sm"
          className="p-2 hover:bg-gray-100 rounded-xl"
        >
          <Edit3 className="w-5 h-5" />
        </Button>
      </div>

      {/* Trip Overview */}
      <Card className="p-6 rounded-2xl border-2 border-gray-200">
        <div className="flex items-center space-x-4 mb-4">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center ${modeStyle}`}
          >
            <ModeIcon className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <Badge className="mb-2 capitalize bg-gray-100 text-gray-700">
              {trip.mode}
            </Badge>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{trip.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Route className="w-4 h-4" />
                <span>{trip.distance}</span>
              </div>
              <span className="font-medium">{trip.cost}</span>
            </div>
          </div>
        </div>

        {trip.co2Saved > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3">
            <div className="flex items-center space-x-2">
              <Leaf className="w-5 h-5 text-green-600" />
              <span className="text-green-800 font-medium">
                {trip.co2Saved} kg CO₂ saved
              </span>
            </div>
            <p className="text-green-700 text-sm mt-1">
              Great choice! You helped reduce carbon emissions.
            </p>
          </div>
        )}
      </Card>

      {/* Route Information */}
      <Card className="p-6 rounded-2xl border-2 border-gray-200">
        <h3 className="font-semibold mb-4">Route</h3>

        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">
                {trip.origin}
              </p>
              <p className="text-sm text-gray-600">
                {trip.startTime}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 ml-1">
            <div className="w-1 h-8 bg-gray-300 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-600">
                {trip.route}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <div className="w-3 h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">
                {trip.destination}
              </p>
              <p className="text-sm text-gray-600">
                {trip.endTime}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Trip Details */}
      <Card className="p-6 rounded-2xl border-2 border-gray-200">
        <h3 className="font-semibold mb-4">Trip Information</h3>

        <div className="space-y-4">
          <div>
            <Label
              htmlFor="companions"
              className="flex items-center space-x-2 mb-2"
            >
              <Users className="w-4 h-4" />
              <span>Companions</span>
            </Label>
            {isEditing ? (
              <Input
                id="companions"
                type="number"
                placeholder={trip.companions.toString()}
                value={companions}
                onChange={(e) => setCompanions(e.target.value)}
                className="rounded-xl"
                min="0"
                max="10"
              />
            ) : (
              <p className="text-gray-700 py-2 px-3 bg-gray-50 rounded-xl">
                {trip.companions === 0
                  ? "Traveled alone"
                  : `${trip.companions} companion(s)`}
              </p>
            )}
          </div>

          <div>
            <Label
              htmlFor="purpose"
              className="flex items-center space-x-2 mb-2"
            >
              <Target className="w-4 h-4" />
              <span>Trip Purpose</span>
            </Label>
            {isEditing ? (
              <Select
                value={purpose}
                onValueChange={setPurpose}
              >
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder={trip.purpose} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="work">Work</SelectItem>
                  <SelectItem value="home">Home</SelectItem>
                  <SelectItem value="shopping">
                    Shopping
                  </SelectItem>
                  <SelectItem value="education">
                    Education
                  </SelectItem>
                  <SelectItem value="healthcare">
                    Healthcare
                  </SelectItem>
                  <SelectItem value="recreation">
                    Recreation
                  </SelectItem>
                  <SelectItem value="social">Social</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <p className="text-gray-700 py-2 px-3 bg-gray-50 rounded-xl capitalize">
                {trip.purpose}
              </p>
            )}
          </div>
        </div>

        {isEditing && (
          <div className="flex space-x-3 mt-6">
            <Button
              className="flex-1 bg-green-600 hover:bg-green-700 rounded-xl"
              onClick={() => setIsEditing(false)}
            >
              Save Changes
            </Button>
            <Button
              variant="outline"
              className="flex-1 rounded-xl"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
          </div>
        )}
      </Card>

      {/* Map Placeholder */}
      <Card className="p-6 rounded-2xl border-2 border-gray-200">
        <h3 className="font-semibold mb-4">Route Map</h3>
        <div className="h-48 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">
              Interactive map would appear here
            </p>
            <p className="text-sm text-gray-500">
              Showing route from origin to destination
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}