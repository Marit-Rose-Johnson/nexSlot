
import React from 'react';
import { ArrowLeft, Car, Bell, CreditCard, Settings, User, ChevronRight, Plus } from 'lucide-react';
import { StatusCard } from './StatusCard';
import { Button } from './ui/Button';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback } from './ui/avatar';

export function Profile({ onNavigate }) {
  return (
    <div className="min-h-screen bg-[#1A202C] pb-20">
      {/* Header */}
      <div className="bg-[#2D3748] px-6 py-4 flex items-center">
        <button 
          onClick={() => onNavigate('home')}
          className="p-2 rounded-full hover:bg-gray-600 mr-3"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl text-white">Profile & Settings</h1>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* User Profile */}
        <StatusCard>
          <div className="flex items-center space-x-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="bg-[#38A169] text-white text-lg">
                RK
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-white">Rajesh Kumar</h3>
              <p className="text-gray-400 text-sm">rajesh.kumar@email.com</p>
              <p className="text-gray-400 text-sm">+91 98765 43210</p>
            </div>
            <button className="p-2 rounded-full hover:bg-gray-600">
              <Settings className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </StatusCard>

        {/* Account Section */}
        <div>
          <h3 className="text-white mb-4">Account</h3>
          <StatusCard>
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-white">User Details</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 hover:bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <CreditCard className="w-5 h-5 text-gray-400" />
                  <span className="text-white">Payment Methods</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </StatusCard>
        </div>

        {/* My EVs */}
        <div>
          <h3 className="text-white mb-4">My Electric Vehicles</h3>
          <StatusCard>
            <div className="space-y-4">
              <div className="border border-[#38A169] rounded-lg p-3 bg-green-900/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Car className="w-5 h-5 text-[#38A169]" />
                  <div>
                    <p className="text-white">Tata Nexon EV Max</p>
                    <p className="text-sm text-gray-400">KL 07 EV 5678</p>
                  </div>
                </div>
                <div className="bg-[#38A169] px-2 py-1 rounded-full">
                  <span className="text-xs text-white">Primary</span>
                </div>
              </div>
              <button className="w-full flex items-center justify-center space-x-2 p-3 border-2 border-dashed border-gray-600 rounded-lg hover:border-gray-500">
                <Plus className="w-4 h-4 text-gray-400" />
                <span className="text-gray-400">Add New Vehicle</span>
              </button>
            </div>
          </StatusCard>
        </div>

        {/* Notifications */}
        <div>
          <h3 className="text-white mb-4">Notifications</h3>
          <StatusCard>
            <div className="space-y-4">
              {[
                { label: 'Charging Alerts', desc: 'Notify when charging starts/completes', checked: true },
                { label: 'Slot Reminders', desc: '15-minute booking reminders', checked: true },
                { label: 'Community Updates', desc: 'Swap requests and community insights', checked: false },
                { label: 'Energy Tips', desc: 'Smart charging and eco tips', checked: true }
              ].map((notif, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Bell className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-white">{notif.label}</p>
                      <p className="text-xs text-gray-400">{notif.desc}</p>
                    </div>
                  </div>
                  <Switch defaultChecked={notif.checked} />
                </div>
              ))}
            </div>
          </StatusCard>
        </div>

        {/* Preferences */}
        <div>
          <h3 className="text-white mb-4">Preferences</h3>
          <StatusCard>
            <div className="space-y-4">
              {[
                { label: 'Multi-EV Support', desc: 'Manage multiple vehicles in one account', checked: true },
                { label: 'Auto-booking', desc: 'Automatically book based on calendar', checked: false },
                { label: 'Green Energy Priority', desc: 'Prefer solar-powered slots', checked: true }
              ].map((pref, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <p className="text-white">{pref.label}</p>
                    <p className="text-xs text-gray-400">{pref.desc}</p>
                  </div>
                  <Switch defaultChecked={pref.checked} />
                </div>
              ))}
            </div>
          </StatusCard>
        </div>

        {/* Usage Stats */}
        <StatusCard>
          <h3 className="text-white mb-4">Your Impact</h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl text-[#38A169] mb-1">127</div>
              <div className="text-xs text-gray-400">Charging Sessions</div>
            </div>
            <div>
              <div className="text-2xl text-[#38A169] mb-1">45.2kg</div>
              <div className="text-xs text-gray-400">CO₂ Saved</div>
            </div>
          </div>
        </StatusCard>

        {/* Logout */}
        <div className="pt-4">
          <Button 
            variant="outline" 
            className="w-full border-red-500 text-red-400 hover:bg-red-900/20 py-3"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
