import { useState } from 'react';
import { Search, User, ChevronDown, Menu, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAlerts } from '../context/AlertContext';
import ProfileModal from './ProfileModal';

export default function Navbar({ onMenuClick, onNotificationClick }) {
  const { user } = useAuth();
  const { alerts } = useAlerts();
  const [profileOpen, setProfileOpen] = useState(false);

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const timeStr = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const displayName = user?.name || 'Admin';
  const initials = displayName.split(' ').map((n) => n[0]).join('').toUpperCase();
  const alertCount = alerts?.length || 0;

  return (
    <>
      <header className="h-14 sm:h-16 bg-white border-b border-gray-200 flex items-center justify-between px-3 sm:px-4 lg:px-6 shrink-0 gap-3 shadow-sm">
        {/* Left: Hamburger + Search */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          {/* Mobile hamburger */}
          <button
            onClick={onMenuClick}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-all duration-200 shrink-0 hover:scale-110"
          >
            <Menu size={20} />
          </button>

          <div className="relative flex-1 max-w-xs sm:max-w-sm lg:max-w-md group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors duration-200" size={16} />
            <input
              type="text"
              placeholder="Search farms, drones..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-500 focus:bg-white transition-all duration-200"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 shrink-0">
          {/* Date/Time — hidden on small */}
          <div className="hidden md:block text-right">
            <p className="text-sm font-semibold text-gray-800">{dateStr}</p>
            <p className="text-xs text-gray-500">{timeStr}</p>
          </div>

          {/* Notification Bell */}
          <button 
            onClick={onNotificationClick}
            className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-all duration-200 hover:scale-110 relative group"
          >
            <Bell size={18} className="text-gray-600" />
            {alertCount > 0 && (
              <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                {alertCount > 9 ? '9+' : alertCount}
              </span>
            )}
          </button>

          {/* Avatar */}
          <button
            onClick={() => setProfileOpen(true)}
            className="flex items-center gap-1.5 sm:gap-2 hover:bg-gray-50 rounded-xl px-2 py-1.5 transition-all duration-200 group"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center text-white font-bold text-xs shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all duration-200">
              {initials}
            </div>
            <span className="text-sm font-medium text-gray-700 hidden sm:inline">{displayName}</span>
            <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600 transition-all duration-200 hidden sm:block group-hover:rotate-180" />
          </button>
        </div>
      </header>

      <ProfileModal isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
}
