import { useState } from 'react';
import { User, Bell, Shield, Wifi, Monitor, Save } from 'lucide-react';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [autoReturn, setAutoReturn] = useState(true);
  const [lowBatteryThreshold, setLowBatteryThreshold] = useState(30);

  return (
    <div className="space-y-4 lg:space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-0.5">Configure your AgriGuard system</p>
      </div>

      {/* Profile */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-5">
          <User size={20} className="text-green-700" />
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">Profile Settings</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
            <input type="text" defaultValue="Admin User" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-200" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
            <input type="email" defaultValue="admin@agriguard.com" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-200" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
            <input type="text" defaultValue="System Administrator" disabled className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-gray-50 text-gray-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Farm Location</label>
            <input type="text" defaultValue="31.1471, 75.3412" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-200" />
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-5">
          <Bell size={20} className="text-green-700" />
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">Notification Preferences</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Push Notifications</p>
              <p className="text-xs text-gray-500">Receive alerts for critical events</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-11 h-6 rounded-full transition-colors relative ${notifications ? 'bg-green-600' : 'bg-gray-300'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${notifications ? 'left-5.5 translate-x-0' : 'left-0.5'}`} style={{ left: notifications ? '22px' : '2px'}} />
            </button>
          </div>
        </div>
      </div>

      {/* Drone Settings */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-5">
          <Shield size={20} className="text-green-700" />
          <h2 className="text-lg font-semibold text-gray-900">Drone Safety</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">Auto Return on Low Battery</p>
              <p className="text-xs text-gray-500">Automatically return drone when battery is low</p>
            </div>
            <button
              onClick={() => setAutoReturn(!autoReturn)}
              className={`w-11 h-6 rounded-full transition-colors relative ${autoReturn ? 'bg-green-600' : 'bg-gray-300'}`}
            >
              <span className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform" style={{ left: autoReturn ? '22px' : '2px'}} />
            </button>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-800">Low Battery Threshold</p>
              <span className="text-sm font-bold text-gray-900">{lowBatteryThreshold}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              value={lowBatteryThreshold}
              onChange={(e) => setLowBatteryThreshold(Number(e.target.value))}
              className="w-full accent-green-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>10%</span>
              <span>50%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Save */}
      <div className="flex justify-end">
        <button className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
          <Save size={16} />
          Save Settings
        </button>
      </div>
    </div>
  );
}
