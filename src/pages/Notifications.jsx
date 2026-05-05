import { useEffect, useState } from 'react';
import { Bell, AlertTriangle, Info, CheckCircle, Filter } from 'lucide-react';
import { db } from '../lib/supabaseClient';

// Mock data for fallback
const mockNotifications = [
  {
    id: 1,
    type: 'alert',
    title: 'UAV-1 battery critically low',
    message: 'Battery at 15%. Drone returning to base automatically.',
    timestamp: new Date(Date.now() - 2 * 60000).toISOString(),
    icon: AlertTriangle,
    color: '#ef4444',
    bg: '#fef2f2',
  },
  {
    id: 2,
    type: 'warning',
    title: 'Temperature anomaly in East Field',
    message: 'Temperature sensor reading 38°C, above threshold of 35°C.',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    icon: AlertTriangle,
    color: '#f59e0b',
    bg: '#fffbeb',
  },
  {
    id: 3,
    type: 'info',
    title: 'Mission completed successfully',
    message: 'UAV-2 completed patrol mission in North Field. All data collected.',
    timestamp: new Date(Date.now() - 32 * 60000).toISOString(),
    icon: Info,
    color: '#3b82f6',
    bg: '#eff6ff',
  },
  {
    id: 4,
    type: 'success',
    title: 'Firmware update applied',
    message: 'UAV-3 firmware updated to v4.2.1 successfully.',
    timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
    icon: CheckCircle,
    color: '#22c55e',
    bg: '#f0fdf4',
  },
  {
    id: 5,
    type: 'info',
    title: 'New sensor data available',
    message: 'Moisture and soil quality data from West Field sensors uploaded.',
    timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
    icon: Info,
    color: '#3b82f6',
    bg: '#eff6ff',
  },
  {
    id: 6,
    type: 'warning',
    title: 'Signal interference detected',
    message: 'Intermittent signal loss in East Field northwest sector.',
    timestamp: new Date(Date.now() - 180 * 60000).toISOString(),
    icon: AlertTriangle,
    color: '#f59e0b',
    bg: '#fffbeb',
  },
];

const getTimeAgo = (timestamp) => {
  const now = new Date();
  const date = new Date(timestamp);
  const seconds = Math.floor((now - date) / 1000);
  
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);

        // Fetch notifications from Supabase for user 1
        const { data: dbNotifications } = await db.getNotifications(1);

        if (dbNotifications && dbNotifications.length > 0) {
          // Convert database notifications to display format
          const formattedNotifications = dbNotifications.map((n, idx) => ({
            id: n.notification_id,
            type: n.severity || 'info',
            title: n.message?.split('\n')[0] || n.message,
            message: n.message,
            timestamp: n.timestamp,
            icon: AlertTriangle,
            color: '#ef4444',
            bg: '#fef2f2',
            read: n.read
          }));
          setNotifications(formattedNotifications);
        } else {
          setNotifications(mockNotifications);
        }
      } catch (error) {
        console.error('Error fetching notifications:', error);
        setNotifications(mockNotifications);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const markAllAsRead = async () => {
    try {
      for (const notification of notifications) {
        if (!notification.read) {
          await db.markNotificationAsRead(notification.id);
        }
      }
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Error marking notifications as read:', error);
    }
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-sm text-gray-500 mt-0.5">System alerts and updates {loading && '(Loading...)'}</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter size={14} />
            Filter
          </button>
          <button 
            onClick={markAllAsRead}
            className="px-4 py-2 bg-green-700 text-white rounded-lg text-sm font-medium hover:bg-green-800 transition-colors"
          >
            Mark all read
          </button>
        </div>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            className={`bg-white rounded-xl border shadow-sm p-3 sm:p-4 flex items-start gap-3 hover:shadow-md transition-shadow ${
              n.read ? 'border-gray-100 opacity-75' : 'border-blue-200 bg-blue-50'
            }`}
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: n.bg }}
            >
              <n.icon size={18} style={{ color: n.color }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900">{n.title}</p>
              <p className="text-sm text-gray-500 mt-0.5">{n.message}</p>
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">{getTimeAgo(n.timestamp)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
