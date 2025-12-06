import { Home, Calendar, User, HistoryIcon } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', icon: Home, path: '/home' },
    { label: 'Sot Booking', icon: Calendar, path: '/book' },
    { label: 'history', icon: HistoryIcon, path: '/history' },
    { label: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#2D3748] border-t border-gray-700 flex justify-around py-2 z-50">
      {navItems.map(({ label, icon: Icon, path }) => {
        const active = location.pathname === path;
        return (
          <button
            key={label}
            onClick={() => navigate(path)}
            className={`flex flex-col items-center text-sm transition ${
              active ? 'text-[#38A169]' : 'text-gray-400'
            }`}
          >
            <Icon className={`w-6 h-6 mb-1 ${active ? 'text-[#38A169]' : ''}`} />
            {label}
          </button>
        );
      })}
    </div>
  );
}
