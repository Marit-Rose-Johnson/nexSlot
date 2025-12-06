import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Leaf, AlertCircle, Clock, Battery, CheckCircle, RefreshCw } from 'lucide-react';
import { StatusCard } from './StatusCard';
import { Button } from './ui/Button';
import { Input } from './ui/input';
import { Label } from './ui/label';

export function SlotBooking() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#1A202C] pb-20">
      {/* Header */}
      <div className="bg-[#2D3748] px-6 py-4 flex items-center">
        <button 
          onClick={() => navigate('/home')}
          className="p-2 rounded-full hover:bg-gray-600 mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl text-white">Book Slot</h1>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Booking Form */}
        <StatusCard>
          <h3 className="text-white mb-4">Charging Details</h3>
          <div className="space-y-4">
            <div>
              <Label className="text-gray-300">Departure Time</Label>
              <div className="relative mt-1">
                <Input 
                  type="time" 
                  defaultValue="18:00"
                  className="bg-[#1A202C] border-gray-600 text-white"
                />
                <Clock className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </div>
            
            <div>
              <Label className="text-gray-300">Current Battery %</Label>
              <div className="relative mt-1">
                <Input 
                  type="number" 
                  defaultValue="35"
                  className="bg-[#1A202C] border-gray-600 text-white"
                />
                <Battery className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        </StatusCard>

        {/* Optimized Suggestion */}
        <StatusCard variant="success">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-[#38A169] rounded-full flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center mb-2">
                <h4 className="text-white mr-2">Optimized Slot Suggestion</h4>
                <div className="flex items-center bg-green-900/30 px-2 py-1 rounded-full">
                  <Leaf className="w-3 h-3 text-[#38A169] mr-1" />
                  <span className="text-xs text-[#38A169]">Green Energy Boost</span>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-300">
                <p><strong>Station:</strong> Forum Mall Kochi - Slot B3</p>
                <p><strong>Time:</strong> 2:30 PM - 4:45 PM</p>
                <p><strong>Charging:</strong> 25% → 85% (2h 15m)</p>
                <p><strong>Cost:</strong> ₹145 (35% savings with solar)</p>
              </div>
              <Button 
                className="w-full mt-4 bg-[#38A169] hover:bg-[#2F855A] text-white"
              >
                Book This Slot
              </Button>
            </div>
          </div>
        </StatusCard>

        {/* Conflict Alert */}
        <StatusCard variant="warning">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-2">Conflict Detected</h4>
              <p className="text-gray-300 text-sm mb-4">
                Your preferred slot (2:30 PM) overlaps with your calendar event "Client Call". 
                Would you like to explore swap options or book for now?
              </p>
              <div className="flex space-x-2">
                <Button 
                  onClick={() => navigate('/swap-request')}
                  className="bg-[#4299E1] hover:bg-blue-600 text-white flex items-center"
                >
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Swap
                </Button>
                <Button 
                  variant="outline" 
                  className="border-yellow-500 text-yellow-400 hover:bg-yellow-900/20"
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </StatusCard>

        {/* Alternative Slots */}
        <StatusCard>
          <h3 className="text-white mb-4">Alternative Slots</h3>
          <div className="space-y-3">
            {[ 
              { name: 'Kakkanad IT Park - A2', time: '1:30 PM - 4:00 PM', price: '₹165 • 1.8km away' },
              { name: 'Marine Drive Complex - C1', time: '5:15 PM - 7:30 PM', price: '₹195 • 2.2km away' }
            ].map((slot, i) => (
              <div key={i} className="border border-gray-600 rounded-lg p-3 flex justify-between items-start">
                <div>
                  <p className="text-white">{slot.name}</p>
                  <p className="text-sm text-gray-400">{slot.time}</p>
                  <p className="text-sm text-[#4299E1]">{slot.price}</p>
                </div>
                <Button variant="outline" className="border-gray-600 text-gray-300">
                  Select
                </Button>
              </div>
            ))}
          </div>
        </StatusCard>
      </div>
    </div>
  );
}
