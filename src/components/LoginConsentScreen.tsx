import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Shield, MapPin, Smartphone, Lock, Eye, Users } from 'lucide-react';

interface LoginConsentScreenProps {
  onLogin: () => void;
}

export function LoginConsentScreen({ onLogin }: LoginConsentScreenProps) {
  const [consents, setConsents] = useState({
    location: false,
    dataCollection: false,
    privacy: false,
  });

  const allConsentsGiven = Object.values(consents).every(Boolean);

  const handleConsentChange = (key: keyof typeof consents) => {
    setConsents(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="size-full p-6 flex flex-col justify-center max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-3xl mx-auto mb-6 flex items-center justify-center">
          <MapPin className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          NATPAC Travel Survey
        </h1>
        <p className="text-gray-600 leading-relaxed">
          Help build better transportation for India by sharing your daily travel patterns
        </p>
      </div>

      {/* Privacy Features */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-xl mx-auto mb-2 flex items-center justify-center">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-xs text-gray-600">Secure</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-green-100 rounded-xl mx-auto mb-2 flex items-center justify-center">
            <Eye className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-xs text-gray-600">Anonymous</p>
        </div>
        <div className="text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-xl mx-auto mb-2 flex items-center justify-center">
            <Users className="w-6 h-6 text-orange-600" />
          </div>
          <p className="text-xs text-gray-600">For Society</p>
        </div>
      </div>

      {/* Consent Cards */}
      <div className="space-y-4 mb-8">
        <Card className="p-4 border-2 border-gray-200 rounded-2xl">
          <div className="flex items-start space-x-3">
            <Checkbox
              checked={consents.location}
              onCheckedChange={() => handleConsentChange('location')}
              className="mt-1"
            />
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="font-medium">Location Tracking</span>
              </div>
              <p className="text-sm text-gray-600">
                Allow GPS tracking to automatically detect your trips and routes
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-2 border-gray-200 rounded-2xl">
          <div className="flex items-start space-x-3">
            <Checkbox
              checked={consents.dataCollection}
              onCheckedChange={() => handleConsentChange('dataCollection')}
              className="mt-1"
            />
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <Smartphone className="w-4 h-4 text-green-600" />
                <span className="font-medium">Data Collection</span>
              </div>
              <p className="text-sm text-gray-600">
                Collect anonymous travel data to improve urban planning
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border-2 border-gray-200 rounded-2xl">
          <div className="flex items-start space-x-3">
            <Checkbox
              checked={consents.privacy}
              onCheckedChange={() => handleConsentChange('privacy')}
              className="mt-1"
            />
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <Lock className="w-4 h-4 text-orange-600" />
                <span className="font-medium">Privacy Policy</span>
              </div>
              <p className="text-sm text-gray-600">
                I agree to the privacy policy and terms of service
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Login Button */}
      <Button
        onClick={onLogin}
        disabled={!allConsentsGiven}
        className={`w-full h-12 rounded-2xl transition-all ${
          allConsentsGiven
            ? 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700'
            : 'bg-gray-300 cursor-not-allowed'
        }`}
      >
        Start Tracking My Trips
      </Button>

      <p className="text-xs text-gray-500 text-center mt-4">
        Your data is encrypted and anonymized for research purposes only
      </p>
    </div>
  );
}