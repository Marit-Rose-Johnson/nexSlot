import React from 'react';
import { ArrowLeft, Unlock, Zap, Clock, MapPin } from 'lucide-react';
import { StatusCard } from './StatusCard';
import { Button } from './ui/Button';
import { useNavigate } from 'react-router-dom';

export function QRCodeAccess() {
  const navigate = useNavigate();

  const handleNavigate = (screen) => {
    switch (screen) {
      case 'home':
        navigate(-1);
        break;
      case 'charging':
        navigate('/charging');
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-[#1A202C] pb-20">
      {/* Header */}
      <div className="bg-[#2D3748] px-6 py-4 flex items-center">
        <button 
          onClick={() => handleNavigate('home')}
          className="p-2 rounded-full hover:bg-gray-600 mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl text-white">Access Slot</h1>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Slot Info */}
        <StatusCard variant="success">
          <div className="text-center mb-4">
            <h3 className="text-white mb-2">Your Active Slot</h3>
            <div className="flex items-center justify-center text-[#38A169] mb-2">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">Forum Mall Kochi - Slot B3</span>
            </div>
            <div className="flex items-center justify-center text-gray-300">
              <Clock className="w-4 h-4 mr-1" />
              <span className="text-sm">Valid from 2:30 PM - 4:45 PM</span>
            </div>
          </div>
        </StatusCard>

        {/* QR Code */}
        <StatusCard>
          <div className="text-center">
            <h3 className="text-white mb-6">Scan to Access</h3>
            
            {/* QR Code Placeholder */}
            <div className="bg-white rounded-lg p-8 mx-auto mb-6 w-64 h-64 flex items-center justify-center">
              <div className="grid grid-cols-8 gap-1">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-3 h-3 ${
                      Math.random() > 0.5 ? 'bg-black' : 'bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <p className="text-gray-400 text-sm">
              Scan this QR code at the charging station to unlock your slot
            </p>
          </div>
        </StatusCard>

        {/* Access Controls */}
        <StatusCard>
          <h3 className="text-white mb-4">Quick Access Controls</h3>
          <div className="space-y-3">
            <Button 
              className="w-full bg-[#38A169] hover:bg-[#2F855A] text-white py-3 rounded-lg flex items-center justify-center"
            >
              <Unlock className="w-5 h-5 mr-2" />
              Unlock Solenoid Gate
            </Button>
            
            <Button 
              onClick={() => handleNavigate('charging')}
              className="w-full bg-[#4299E1] hover:bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center"
            >
              <Zap className="w-5 h-5 mr-2" />
              Activate Charger Relay
            </Button>
          </div>
        </StatusCard>

        {/* Safety Instructions */}
        <StatusCard>
          <h3 className="text-white mb-3">Safety Instructions</h3>
          <div className="space-y-2 text-sm text-gray-300">
            <div className="flex items-start">
              <div className="w-6 h-6 bg-[#38A169] rounded-full flex items-center justify-center mr-3 mt-0.5 text-xs">1</div>
              <p>Ensure your vehicle is properly parked within the designated area</p>
            </div>
            <div className="flex items-start">
              <div className="w-6 h-6 bg-[#38A169] rounded-full flex items-center justify-center mr-3 mt-0.5 text-xs">2</div>
              <p>Connect the charging cable securely to your vehicle</p>
            </div>
            <div className="flex items-start">
              <div className="w-6 h-6 bg-[#38A169] rounded-full flex items-center justify-center mr-3 mt-0.5 text-xs">3</div>
              <p>Monitor charging status through the app</p>
            </div>
          </div>
        </StatusCard>

        {/* Emergency Contact */}
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-2">Need help?</p>
          <Button 
            variant="outline" 
            className="border-red-500 text-red-400 hover:bg-red-900/20"
          >
            Emergency Support
          </Button>
        </div>
      </div>
    </div>
  );
}
