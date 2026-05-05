import {
  CheckCircle, AlertCircle, Zap, Droplet, TrendingUp, MapPin,
} from 'lucide-react';

const activities = [
  {
    message: 'UAV-2 completed patrol mission in North Field',
    time: '10:23 AM',
    color: '#22c55e',
    icon: CheckCircle,
    type: 'mission',
  },
  {
    message: 'Sensor-15 reported moisture level at 68%',
    time: '10:15 AM',
    color: '#3b82f6',
    icon: Droplet,
    type: 'sensor',
  },
  {
    message: 'UAV-1 battery below 30%, returning to base',
    time: '09:47 AM',
    color: '#f59e0b',
    icon: Zap,
    type: 'warning',
  },
  {
    message: 'Flight mission uploaded to UAV-3',
    time: '09:32 AM',
    color: '#3b82f6',
    icon: TrendingUp,
    type: 'info',
  },
  {
    message: 'Temperature sensor anomaly detected in East Field',
    time: '09:18 AM',
    color: '#f59e0b',
    icon: AlertCircle,
    type: 'alert',
  },
];

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-5 hover:shadow-lg transition-all duration-300">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Recent System Activity</h3>
      <div className="space-y-0 divide-y divide-gray-100 max-h-[350px] overflow-y-auto">
        {activities.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className="flex items-start gap-3 py-4 first:pt-0 hover:bg-gray-50 px-2 -mx-2 rounded-lg transition-colors duration-200 animate-slideInLeft"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div
                className="mt-1 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-110"
                style={{ backgroundColor: item.color + '20' }}
              >
                <Icon size={16} style={{ color: item.color }} strokeWidth={2.5} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{item.message}</p>
                <p className="text-xs text-gray-400 mt-1.5">{item.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
