import { ArrowLeft, Battery, Clock, Zap, Leaf, MapPin, Phone } from 'lucide-react';
import { StatusCard } from './StatusCard';
import { Button } from './ui/Button';
import { Progress } from './ui/progress';

export function ChargingStatus({ onNavigate }) {
  const chargePercentage = 68;
  const events = [
    { time: "2:30 PM", event: "Charging started", type: "start" },
    { time: "3:15 PM", event: "Battery reached 50%", type: "milestone" },
    { time: "3:45 PM", event: "Battery reached 65%", type: "milestone" },
    { time: "3:52 PM", event: "Battery reached 68% (Current)", type: "current" },
  ];

  return (
    <div className="min-h-screen bg-[#1A202C] pb-20">
      <div className="bg-[#2D3748] px-6 py-4 flex items-center">
        <button onClick={() => onNavigate('home')} className="p-2 rounded-full hover:bg-gray-600 mr-3">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl text-white">Charging Status</h1>
      </div>

      <div className="px-6 py-6 space-y-6">
        <StatusCard variant="success">
          <div className="flex items-center justify-center text-[#38A169] mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">Forum Mall Kochi - Slot B3</span>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">Status</div>
            <div className="text-white">Actively Charging</div>
          </div>
        </StatusCard>

        <StatusCard>
          <div className="text-center">
            <div className="relative w-48 h-48 mx-auto mb-6">
              <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" stroke="#2D3748" strokeWidth="8" fill="none" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#38A169"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - chargePercentage / 100)}`}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Battery className="w-8 h-8 text-[#38A169] mb-2" />
                <div className="text-3xl text-white mb-1">{chargePercentage}%</div>
                <div className="text-sm text-gray-400">Charged</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="flex items-center justify-center text-[#4299E1] mb-1">
                  <Clock className="w-4 h-4 mr-1" />
                </div>
                <div className="text-white">47 min</div>
                <div className="text-xs text-gray-400">Time Left</div>
              </div>
              <div>
                <div className="flex items-center justify-center text-[#38A169] mb-1">
                  <Zap className="w-4 h-4 mr-1" />
                </div>
                <div className="text-white">7.2 kW</div>
                <div className="text-xs text-gray-400">Power Rate</div>
              </div>
            </div>
          </div>
        </StatusCard>

        <StatusCard>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white">Target: 85%</h3>
            <span className="text-sm text-gray-400">Est. 4:39 PM</span>
          </div>
          <Progress value={chargePercentage} className="h-3 mb-2" />
          <div className="flex justify-between text-xs text-gray-400">
            <span>Current: {chargePercentage}%</span>
            <span>{85 - chargePercentage}% remaining</span>
          </div>
        </StatusCard>

        <StatusCard variant="success">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#38A169] rounded-full flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-white">Solar Power Active</h4>
              <p className="text-sm text-gray-300">72% of your charge is from solar energy</p>
              <p className="text-xs text-[#38A169] mt-1">Carbon saved: 2.3 kg CO₂</p>
            </div>
          </div>
        </StatusCard>

        <StatusCard>
          <h3 className="text-white mb-4">Charging Timeline</h3>
          <div className="space-y-3">
            {events.map((event, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`w-3 h-3 rounded-full mt-2 ${
                  event.type === 'current' ? 'bg-[#38A169]' :
                  event.type === 'start' ? 'bg-[#4299E1]' : 'bg-gray-600'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className={`text-sm ${event.type === 'current' ? 'text-[#38A169]' : 'text-white'}`}>
                      {event.event}
                    </p>
                    <span className="text-xs text-gray-400">{event.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </StatusCard>

        <div className="space-y-3">
          <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg">Stop Charging</Button>
          <Button variant="outline" className="w-full border-[#4299E1] text-[#4299E1] hover:bg-blue-900/20 py-3 rounded-lg flex items-center justify-center">
            <Phone className="w-4 h-4 mr-2" />
            Call Station Support
          </Button>
        </div>
      </div>
    </div>
  );
}
