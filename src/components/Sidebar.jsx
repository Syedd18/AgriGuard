import { useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  Radio,
  Video,
  BarChart3,
  Bell,
  Settings,
  X,
  Leaf,
  Plane,
  Wifi,
  Activity,
  HardDrive,
  Shield,
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, path: '/dashboard', label: 'Dashboard' },
  { icon: Map, path: '/dashboard/map', label: 'Map View' },
  { icon: Radio, path: '/dashboard/mission', label: 'Mission Control' },
  { icon: Video, path: '/dashboard/camera', label: 'Camera Feed' },
  { icon: BarChart3, path: '/dashboard/analytics', label: 'Analytics' },
  { icon: Leaf, path: '/dashboard/crop-analysis', label: 'Crop Analysis' },
  { icon: Plane, path: '/dashboard/flight-management', label: 'Flights' },
  { icon: Wifi, path: '/dashboard/fleet-management', label: 'Fleet' },
  { icon: Activity, path: '/dashboard/system-monitoring', label: 'Monitoring' },
  { icon: HardDrive, path: '/dashboard/backup-management', label: 'Backup' },
  { icon: Bell, path: '/dashboard/notifications', label: 'Notifications' },
  { icon: Shield, path: '/dashboard/admin-activity', label: 'Admin Activity' },
  { icon: Settings, path: '/dashboard/settings', label: 'Settings' },
];

export default function Sidebar({ onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  const mainNav = navItems.filter((item) => !['/dashboard/settings', '/dashboard/admin-activity'].includes(item.path));
  const bottomNav = navItems.filter((item) => ['/dashboard/settings', '/dashboard/admin-activity'].includes(item.path));

  const handleNav = (path) => {
    navigate(path);
    onClose?.();
  };

  return (
    <aside className="w-[76px] bg-gradient-to-b from-gray-50 to-gray-100 border-r border-gray-200 flex flex-col items-center py-5 shrink-0 h-screen shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Logo + Mobile close */}
      <div className="flex flex-col items-center gap-3 mb-6">
        <div
          className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:scale-110 hover:shadow-lg transition-all duration-300 shadow-md"
          onClick={() => handleNav('/dashboard')}
        >
          AG
        </div>
        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-all duration-200"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main Nav Icons */}
      <nav className="flex flex-col items-center gap-2 flex-1">
        {mainNav.map(({ icon: Icon, path, label }, idx) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => handleNav(path)}
              title={label}
              className={`w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-300 cursor-pointer group relative hover:scale-110 animate-fadeInUp`}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {isActive ? (
                <>
                  <div className="absolute inset-0 bg-gradient-primary rounded-xl shadow-lg" />
                  <Icon size={20} strokeWidth={2.2} className="text-white relative z-10" />
                </>
              ) : (
                <>
                  <Icon size={20} strokeWidth={1.8} className="text-gray-400 group-hover:text-green-700 transition-colors duration-200" />
                  <div className="absolute inset-0 rounded-xl bg-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </>
              )}
              {/* Tooltip */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-50">
                {label}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="w-8 h-px bg-gray-300 my-2" />

      {/* Bottom — Settings */}
      {bottomNav.map(({ icon: Icon, path, label }) => {
        const isActive = location.pathname === path;
        return (
          <button
            key={path}
            onClick={() => handleNav(path)}
            title={label}
            className={`w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-300 cursor-pointer mb-1 group relative hover:scale-110`}
          >
            {isActive ? (
              <>
                <div className="absolute inset-0 bg-gradient-primary rounded-xl shadow-lg" />
                <Icon size={20} strokeWidth={2.2} className="text-white relative z-10" />
              </>
            ) : (
              <>
                <Icon size={20} strokeWidth={1.8} className="text-gray-400 group-hover:text-green-700 transition-colors duration-200" />
                <div className="absolute inset-0 rounded-xl bg-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </>
            )}
            {/* Tooltip */}
            <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-lg whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-50">
              {label}
            </div>
          </button>
        );
      })}
    </aside>
  );
}
