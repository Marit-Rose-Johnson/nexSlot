import { useNavigate } from 'react-router-dom'; // ✅ add this
import { ArrowLeft, Bell, CheckCircle, AlertTriangle, Lightbulb, Users, Clock, MoreVertical } from 'lucide-react';
import { StatusCard } from './StatusCard';
import { Button } from './ui/Button';

export function NotificationsCenter() {
  const navigate = useNavigate(); // ✅ replaces onNavigate
  const notifications = [
    { id: 1, type: 'reminder', icon: Clock, title: 'Slot Reminder', message: 'Your charging slot at Forum Mall Kochi starts in 15 minutes', time: '2 min ago', unread: true, color: 'text-[#4299E1]', bgColor: 'bg-blue-900/20' },
    { id: 2, type: 'complete', icon: CheckCircle, title: 'Charging Complete', message: 'Your Tata Nexon EV is fully charged (85%). Ready to go!', time: '1 hour ago', unread: true, color: 'text-[#38A169]', bgColor: 'bg-green-900/20' },
    { id: 3, type: 'insight', icon: Lightbulb, title: 'Smart Energy Tip', message: 'Peak solar hours in Kochi are 11 AM - 3 PM today. Save up to ₹45 on your next charge!', time: '3 hours ago', unread: false, color: 'text-yellow-500', bgColor: 'bg-yellow-900/20' },
    { id: 4, type: 'alert', icon: AlertTriangle, title: 'Station Alert', message: 'Maintenance scheduled at Kakkanad IT Park tomorrow 9-11 AM', time: '5 hours ago', unread: false, color: 'text-red-400', bgColor: 'bg-red-900/20' },
    { id: 5, type: 'community', icon: Users, title: 'Swap Request', message: 'Arjun K. wants to swap slots with you. Check details.', time: 'Yesterday', unread: false, color: 'text-purple-400', bgColor: 'bg-purple-900/20' },
    { id: 6, type: 'complete', icon: CheckCircle, title: 'Payment Successful', message: 'Payment of ₹145 processed for Forum Mall Kochi charging session', time: 'Yesterday', unread: false, color: 'text-[#38A169]', bgColor: 'bg-green-900/20' },
    { id: 7, type: 'insight', icon: Lightbulb, title: 'Weekly Report', message: 'You saved 11.8 kg CO₂ this week! 78% above average in Kochi.', time: '2 days ago', unread: false, color: 'text-yellow-500', bgColor: 'bg-yellow-900/20' },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="min-h-screen bg-[#1A202C] pb-20">
      <div className="bg-[#2D3748] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <button onClick={() => navigate('/home')} className="p-2 rounded-full hover:bg-gray-600 mr-3">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-xl text-white">Notifications</h1>
            {unreadCount > 0 && <p className="text-sm text-gray-400">{unreadCount} unread</p>}
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-gray-600">
          <MoreVertical className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <div className="px-6 py-6 space-y-6">
        <StatusCard>
          <div className="flex justify-between items-center">
            <h3 className="text-white">Quick Actions</h3>
            <div className="flex space-x-2">
              <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">Mark All Read</Button>
              <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">Clear All</Button>
            </div>
          </div>
        </StatusCard>

        <div className="space-y-4">
          {notifications.map((notification) => {
            const IconComponent = notification.icon;
            return (
              <StatusCard key={notification.id}>
                <div className={`flex items-start space-x-4 ${notification.unread ? 'opacity-100' : 'opacity-75'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${notification.bgColor}`}>
                    <IconComponent className={`w-5 h-5 ${notification.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="text-white">{notification.title}</h4>
                          {notification.unread && <div className="w-2 h-2 bg-[#38A169] rounded-full"></div>}
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">{notification.message}</p>
                        <p className="text-gray-500 text-xs mt-2">{notification.time}</p>
                      </div>
                      <button className="p-1 rounded-full hover:bg-gray-600 ml-2">
                        <MoreVertical className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>

                    {notification.type === 'community' && (
                      <div className="flex space-x-2 mt-3">
                        <Button size="sm" className="bg-[#38A169] hover:bg-[#2F855A] text-white">View Details</Button>
                        <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">Dismiss</Button>
                      </div>
                    )}
                    {notification.type === 'reminder' && (
                      <div className="flex space-x-2 mt-3">
                        <Button size="sm" onClick={() => navigate('/qr')} className="bg-[#4299E1] hover:bg-blue-600 text-white">Access Slot</Button>
                        <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">Snooze</Button>
                      </div>
                    )}
                  </div>
                </div>
              </StatusCard>
            );
          })}
        </div>

        <div className="text-center">
          <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">Load Older Notifications</Button>
        </div>

        <StatusCard>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white">Notification Settings</h3>
              <p className="text-gray-400 text-sm">Manage your notification preferences</p>
            </div>
            <Button onClick={() => navigate('/profile')} variant="outline" className="border-[#4299E1] text-[#4299E1] hover:bg-blue-900/20">
              <Bell className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </StatusCard>
      </div>
    </div>
  );
}
