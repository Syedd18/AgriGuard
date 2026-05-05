import { BatteryMedium, Zap } from 'lucide-react';

const drones = [
  { id: 'UAV-1', battery: 28, status: 'Charging', color: '#ef4444', textColor: '#dc2626' },
  { id: 'UAV-2', battery: 75, status: 'Active', color: '#22c55e', textColor: '#16a34a' },
  { id: 'UAV-3', battery: 92, status: 'Active', color: '#22c55e', textColor: '#16a34a' },
  { id: 'UAV-4', battery: 45, status: 'Standby', color: '#f59e0b', textColor: '#d97706' },
];

export default function BatteryStatus() {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Charging':
        return 'badge-warning';
      case 'Active':
        return 'badge-success';
      case 'Standby':
        return 'badge-info';
      default:
        return 'badge-error';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-5 hover:shadow-lg transition-all duration-300 animate-fadeInUp">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5">Fleet Battery Status</h3>
      <div className="space-y-5">
        {drones.map((drone, idx) => (
          <div
            key={drone.id}
            className="animate-slideInLeft hover:bg-gray-50 p-3 rounded-lg transition-all duration-300"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg transition-transform duration-300 hover:scale-110" style={{ backgroundColor: drone.color + '15' }}>
                  {drone.status === 'Charging' ? (
                    <Zap size={16} style={{ color: drone.color }} className="animate-pulse" />
                  ) : (
                    <BatteryMedium size={16} style={{ color: drone.color }} />
                  )}
                </div>
                <span className="text-sm font-semibold text-gray-900">{drone.id}</span>
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${getStatusBadge(drone.status)}`}>
                <span style={{ color: drone.textColor }}>{drone.battery}%</span>
              </span>
            </div>
            <div className="relative w-full h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out shadow-sm"
                style={{
                  width: `${drone.battery}%`,
                  background: `linear-gradient(90deg, ${drone.color}, ${drone.color}dd)`,
                }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-2 font-medium">{drone.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
