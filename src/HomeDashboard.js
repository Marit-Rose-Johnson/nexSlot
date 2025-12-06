import React from 'react';
import { Zap, Calendar, AlertTriangle, CheckCircle, Lightbulb, Bot, Users, Bell } from 'lucide-react';
import { StatusCard } from './StatusCard';
import { Button } from './ui/Button';
import { useNavigate } from 'react-router-dom';

export function HomeDashboard() {
  const navigate = useNavigate();

  const handleNavigate = (screen) => {
    switch(screen) {
      case 'notifications':
        navigate('/notifications');
        break;
      case 'booking':
        navigate('/book');
        break;
      case 'qr':
        navigate('/qr');
        break;
      case 'charging':
        navigate('/charging');
        break;
      default:
        break;
    }
  }

  return (
    <div className="min-h-screen bg-[#1A202C] pb-20">
      {/* Header */}
      <div className="bg-[#2D3748] px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl text-white">Welcome back!</h1>
          <p className="text-gray-400 text-sm">Ready to charge smart today?</p>
        </div>
        <button 
          onClick={() => handleNavigate('notifications')}
          className="p-2 rounded-full bg-[#38A169] relative"
        >
          <Bell className="w-5 h-5 text-white" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
        </button>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Quick Status */}
        <StatusCard>
          <h3 className="text-white mb-4">Quick Status</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#38A169] rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm text-gray-400">Free</p>
              <p className="text-lg text-white">12</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#4299E1] rounded-full flex items-center justify-center mx-auto mb-2">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm text-gray-400">Charging</p>
              <p className="text-lg text-white">8</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-2">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm text-gray-400">Fault</p>
              <p className="text-lg text-white">2</p>
            </div>
          </div>
        </StatusCard>

        {/* Shortcuts */}
        <StatusCard>
          <h3 className="text-white mb-4">Shortcuts</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={() => handleNavigate('booking')}
              className="bg-[#38A169] hover:bg-[#2F855A] text-white py-3 rounded-lg"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Slot
            </Button>
            <Button 
              variant="outline"
              className="border-red-500 text-red-400 hover:bg-red-900/20 py-3 rounded-lg"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Emergency
            </Button>
            <Button 
              onClick={() => handleNavigate('qr')}
              variant="outline"
              className="border-[#4299E1] text-[#4299E1] hover:bg-blue-900/20 py-3 rounded-lg"
            >
              <Zap className="w-4 h-4 mr-2" />
              Quick Access
            </Button>
            <Button 
              onClick={() => handleNavigate('charging')}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700 py-3 rounded-lg"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Status
            </Button>
          </div>
        </StatusCard>

        {/* Smart Energy Tip */}
        <StatusCard variant="success">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-[#38A169] rounded-full flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-1">Smart Energy Tip</h4>
              <p className="text-gray-300 text-sm">
                Peak solar hours in Kochi are between 11 AM - 3 PM today. Charge now to save up to ₹50 and reduce your carbon footprint!
              </p>
            </div>
          </div>
        </StatusCard>

        {/* AI Suggestion */}
        <StatusCard variant="info">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-[#4299E1] rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-1">AI Suggestion</h4>
              <p className="text-gray-300 text-sm mb-3">
                Your battery is at 25%. Book a 2:30 PM slot at Kakkanad IT Park for optimal solar charging before your 5 PM appointment.
              </p>
              <div className="flex space-x-2">
                <Button 
                  onClick={() => handleNavigate('booking')}
                  size="sm" 
                  className="bg-[#4299E1] hover:bg-blue-600 text-white px-4 py-1"
                >
                  Yes
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="border-gray-600 text-gray-300 hover:bg-gray-700 px-4 py-1"
                >
                  No
                </Button>
              </div>
            </div>
          </div>
        </StatusCard>

        {/* Community Insights */}
        <StatusCard>
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-white mb-1">Community Insights</h4>
              <p className="text-gray-300 text-sm">
                Busiest times at your station: 6-8 PM. Marine Drive Complex is 60% less busy right now (3 min away).
              </p>
            </div>
          </div>
        </StatusCard>
      </div>
    </div>
  );
}
