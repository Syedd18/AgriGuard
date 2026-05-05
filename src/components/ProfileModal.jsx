import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  User,
  Mail,
  Shield,
  Calendar,
  LogOut,
  Settings,
  Bell,
  ChevronRight,
  X,
  Camera,
  Edit3,
} from 'lucide-react';

export default function ProfileModal({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const modalRef = useRef(null);
  const [isClosing, setIsClosing] = useState(false);

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        handleClose();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClick);
      return () => document.removeEventListener('mousedown', handleClick);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') handleClose();
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      return () => document.removeEventListener('keydown', handleKey);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 200);
  };

  const handleSignOut = () => {
    handleClose();
    setTimeout(() => {
      logout();
      navigate('/home');
    }, 250);
  };

  const handleNavigate = (path) => {
    handleClose();
    setTimeout(() => navigate(path), 200);
  };

  if (!isOpen) return null;

  const displayName = user?.name || 'Admin User';
  const displayEmail = user?.email || 'admin@agriguard.com';
  const initials = displayName.split(' ').map((n) => n[0]).join('').toUpperCase();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[100] bg-black/30 transition-opacity duration-200 ${
          isClosing ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ animation: isClosing ? undefined : 'fadeIn 0.2s ease' }}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className={`fixed z-[101] top-16 right-6 w-80 bg-white rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 overflow-hidden transition-all duration-200 ${
          isClosing ? 'opacity-0 translate-y-2 scale-[0.97]' : 'opacity-100 translate-y-0 scale-100'
        }`}
        style={{ animation: isClosing ? undefined : 'slideDown 0.25s ease' }}
      >
        {/* Header — Green gradient */}
        <div className="relative bg-green-800 px-6 pt-6 pb-10">
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <X size={14} className="text-white" />
          </button>

          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/5 pointer-events-none" />

          <p className="text-green-100/70 text-xs font-medium uppercase tracking-wider">Profile</p>
        </div>

        {/* Avatar - floating between header and content */}
        <div className="relative -mt-8 px-6">
          <div className="relative inline-block">
            <div className="w-16 h-16 rounded-2xl bg-green-700 flex items-center justify-center text-white font-bold text-xl border-4 border-white">
              {initials}
            </div>
            <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
              <Camera size={10} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* User info */}
        <div className="px-6 pt-3 pb-4">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-gray-900">{displayName}</h3>
            <button className="text-gray-400 hover:text-green-600 transition-colors">
              <Edit3 size={13} />
            </button>
          </div>
          <p className="text-sm text-gray-500">{displayEmail}</p>

          {/* Badges */}
          <div className="flex items-center gap-2 mt-3">
            <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
              <Shield size={10} />
              Admin
            </span>
            <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full">
              <Calendar size={10} />
              Since Jan 2025
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-6 h-px bg-gray-100" />

        {/* Quick stats */}
        <div className="px-6 py-4 grid grid-cols-3 gap-3">
          {[
            { value: '4', label: 'Drones' },
            { value: '12', label: 'Missions' },
            { value: '3', label: 'Zones' },
          ].map((s) => (
            <div key={s.label} className="text-center bg-gray-50 rounded-xl py-2.5">
              <p className="text-lg font-bold text-gray-900">{s.value}</p>
              <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mx-6 h-px bg-gray-100" />

        {/* Menu items */}
        <div className="py-2 px-3">
          {[
            { icon: User, label: 'Edit Profile', path: '/dashboard/settings' },
            { icon: Bell, label: 'Notifications', path: '/dashboard/notifications', badge: '3' },
            { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavigate(item.path)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors group"
            >
              <item.icon size={16} className="text-gray-400 group-hover:text-green-600 transition-colors" />
              <span className="flex-1 text-left font-medium">{item.label}</span>
              {item.badge && (
                <span className="bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              <ChevronRight size={14} className="text-gray-300 group-hover:text-gray-400 transition-colors" />
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="mx-6 h-px bg-gray-100" />

        {/* Sign out */}
        <div className="p-3">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors group"
          >
            <LogOut size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            Sign Out
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}
