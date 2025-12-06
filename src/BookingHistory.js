import React from 'react';
import { ArrowLeft, Calendar, MapPin, Clock, Download, Zap, CheckCircle, XCircle } from 'lucide-react';
import { StatusCard } from './StatusCard';
import { Button } from './ui/Button';
import { useNavigate } from 'react-router-dom';

export function BookingHistory() {
  const navigate = useNavigate();

  const handleNavigate = (screen) => {
    switch(screen) {
      case 'home':
        navigate('/home');
        break;
      default:
        break;
    }
  }

  const bookings = [
    {
      id: 1,
      date: "Today",
      station: "Forum Mall Kochi - B3",
      time: "2:30 PM - 4:45 PM",
      cost: "₹145",
      status: "completed",
      energy: "32.4 kWh",
      carbonSaved: "2.1 kg CO₂"
    },
    {
      id: 2,
      date: "Yesterday",
      station: "Kakkanad IT Park - C1",
      time: "11:30 AM - 2:00 PM",
      cost: "₹165",
      status: "completed",
      energy: "28.8 kWh",
      carbonSaved: "1.9 kg CO₂"
    },
    {
      id: 3,
      date: "Oct 1, 2025",
      station: "Marine Drive Complex - A2",
      time: "12:00 PM - 2:15 PM",
      cost: "₹125",
      status: "completed",
      energy: "24.2 kWh",
      carbonSaved: "1.6 kg CO₂"
    },
    {
      id: 4,
      date: "Sep 30, 2025",
      station: "Lulu Mall - B5",
      time: "4:30 PM - 6:30 PM",
      cost: "₹185",
      status: "cancelled",
      energy: "0 kWh",
      carbonSaved: "0 kg CO₂"
    },
    {
      id: 5,
      date: "Sep 28, 2025",
      station: "Oberon Mall - D1",
      time: "1:15 PM - 3:45 PM",
      cost: "₹155",
      status: "completed",
      energy: "29.7 kWh",
      carbonSaved: "1.8 kg CO₂"
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-[#38A169]" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-[#38A169]';
      case 'cancelled':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-[#1A202C] pb-20">
      {/* Header */}
      <div className="bg-[#2D3748] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <button 
            onClick={() => handleNavigate('home')}
            className="p-2 rounded-full hover:bg-gray-600 mr-3"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-xl text-white">Booking History</h1>
        </div>
        <Button 
          size="sm"
          variant="outline"
          className="border-[#4299E1] text-[#4299E1] hover:bg-blue-900/20"
        >
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Summary Stats */}
        <StatusCard>
          <h3 className="text-white mb-4">This Month</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xl text-[#38A169] mb-1">12</div>
              <div className="text-xs text-gray-400">Sessions</div>
            </div>
            <div>
              <div className="text-xl text-[#4299E1] mb-1">₹1,975</div>
              <div className="text-xs text-gray-400">Total Spent</div>
            </div>
            <div>
              <div className="text-xl text-[#38A169] mb-1">18.7kg</div>
              <div className="text-xs text-gray-400">CO₂ Saved</div>
            </div>
          </div>
        </StatusCard>

        {/* Booking List */}
        <div>
          <h3 className="text-white mb-4">Recent Bookings</h3>
          <div className="space-y-4">
            {bookings.map((booking) => (
              <StatusCard key={booking.id}>
                <div className="space-y-3">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-400 text-sm">{booking.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(booking.status)}
                      <span className={`text-sm capitalize ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>

                  {/* Station & Time */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-[#38A169]" />
                      <span className="text-white">{booking.station}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-[#4299E1]" />
                      <span className="text-gray-300 text-sm">{booking.time}</span>
                    </div>
                  </div>

                  {/* Details */}
                  {booking.status === 'completed' && (
                    <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-700">
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Zap className="w-3 h-3 text-[#4299E1] mr-1" />
                        </div>
                        <div className="text-sm text-white">{booking.energy}</div>
                        <div className="text-xs text-gray-400">Energy</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-white">{booking.cost}</div>
                        <div className="text-xs text-gray-400">Cost</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-[#38A169]">{booking.carbonSaved}</div>
                        <div className="text-xs text-gray-400">CO₂ Saved</div>
                      </div>
                    </div>
                  )}

                  {booking.status === 'cancelled' && (
                    <div className="pt-3 border-t border-gray-700">
                      <div className="text-center">
                        <div className="text-sm text-white">{booking.cost}</div>
                        <div className="text-xs text-red-400">Refunded</div>
                      </div>
                    </div>
                  )}
                </div>
              </StatusCard>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button 
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-700"
          >
            Load More History
          </Button>
        </div>

        {/* Export Options */}
        <StatusCard>
          <h3 className="text-white mb-3">Export Options</h3>
          <div className="space-y-2">
            <Button 
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-700 justify-start"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PDF Report
            </Button>
            <Button 
              variant="outline"
              className="w-full border-gray-600 text-gray-300 hover:bg-gray-700 justify-start"
            >
              <Download className="w-4 h-4 mr-2" />
              Export CSV Data
            </Button>
          </div>
        </StatusCard>
      </div>
    </div>
  );
}
