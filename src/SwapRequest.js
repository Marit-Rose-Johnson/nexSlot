import { ArrowLeft, Clock, MapPin, RefreshCw } from 'lucide-react';
import { StatusCard } from './StatusCard';
import { Button } from './ui/Button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { useNavigate } from 'react-router-dom'; // ✅ for routing

export function SwapRequest() {
  const navigate = useNavigate(); // ✅ replaces onNavigate()

  const possibleSwaps = [
    { id: 1, user: "Arjun K.", rating: 4.8, slot: "Kakkanad IT Park - A2", time: "1:30 PM - 4:00 PM", distance: "1.8km away", avatar: "AK" },
    { id: 2, user: "Priya S.", rating: 4.9, slot: "Marine Drive Complex - C1", time: "5:15 PM - 7:30 PM", distance: "2.2km away", avatar: "PS" },
    { id: 3, user: "Rahul M.", rating: 4.7, slot: "Lulu Mall - B5", time: "12:00 PM - 2:30 PM", distance: "2.8km away", avatar: "RM" },
  ];

  return (
    <div className="min-h-screen bg-[#1A202C] pb-20">
      {/* Header */}
      <div className="bg-[#2D3748] px-6 py-4 flex items-center">
        <button 
          onClick={() => navigate('/book')} // ✅ replaces onNavigate('booking')
          className="p-2 rounded-full hover:bg-gray-600 mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl text-white">Slot Swap</h1>
      </div>

      {/* Body */}
      <div className="px-6 py-6 space-y-6">
        {/* Current Slot */}
        <StatusCard variant="info">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-[#4299E1] rounded-full flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-3">Your Current Slot</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-4 h-4 mr-2 text-[#4299E1]" />
                  <span>Forum Mall Kochi - Slot B3</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Clock className="w-4 h-4 mr-2 text-[#4299E1]" />
                  <span>2:30 PM - 4:45 PM</span>
                </div>
                <p className="text-gray-400">
                  Conflicts with your Client Call at 2:30 PM
                </p>
              </div>
            </div>
          </div>
        </StatusCard>

        {/* Instructions */}
        <StatusCard>
          <h3 className="text-white mb-2">How Slot Swapping Works</h3>
          <p className="text-gray-300 text-sm">
            Propose a swap with other users who have slots that work better for your schedule.
            Both parties benefit from better timing!
          </p>
        </StatusCard>

        {/* Possible Swaps */}
        <div>
          <h3 className="text-white mb-4">Possible Swaps</h3>
          <div className="space-y-4">
            {possibleSwaps.map((swap) => (
              <StatusCard key={swap.id}>
                <div className="flex items-start space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-[#38A169] text-white">
                      {swap.avatar}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="text-white">{swap.user}</h4>
                        <div className="flex items-center">
                          <div className="flex text-yellow-400 text-xs">
                            {'★'.repeat(Math.floor(swap.rating))}
                          </div>
                          <span className="text-gray-400 text-xs ml-1">
                            ({swap.rating})
                          </span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="bg-[#38A169] hover:bg-[#2F855A] text-white"
                      >
                        Propose
                      </Button>
                    </div>

                    <div className="space-y-1 text-sm">
                      <div className="flex items-center text-gray-300">
                        <MapPin className="w-3 h-3 mr-2 text-[#38A169]" />
                        <span>{swap.slot}</span>
                      </div>
                      <div className="flex items-center text-gray-300">
                        <Clock className="w-3 h-3 mr-2 text-[#38A169]" />
                        <span>{swap.time}</span>
                      </div>
                      <p className="text-gray-400 text-xs">{swap.distance}</p>
                    </div>
                  </div>
                </div>
              </StatusCard>
            ))}
          </div>
        </div>

        {/* Community Benefits */}
        <StatusCard variant="success">
          <div className="text-center">
            <h3 className="text-white mb-2">Community Benefits</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl text-[#38A169] mb-1">85%</div>
                <div className="text-xs text-gray-400">Successful Swaps</div>
              </div>
              <div>
                <div className="text-2xl text-[#38A169] mb-1">12 min</div>
                <div className="text-xs text-gray-400">Avg. Wait Reduction</div>
              </div>
            </div>
          </div>
        </StatusCard>

        {/* Fallback Option */}
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-3">
            Can't find a suitable swap?
          </p>
          <Button
            onClick={() => navigate('/book')} // ✅ replaces onNavigate('booking')
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            Keep Original Slot
          </Button>
        </div>
      </div>
    </div>
  );
}
