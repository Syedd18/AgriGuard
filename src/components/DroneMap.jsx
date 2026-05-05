const drones = [
  { id: 'UAV-1', x: '25%', y: '72%', color: '#374151' },
  { id: 'UAV-2', x: '40%', y: '38%', color: '#3b82f6' },
  { id: 'UAV-3', x: '60%', y: '68%', color: '#3b82f6' },
];

const zones = [
  { name: 'North Field', x: '8%', y: '8%', color: '#f59e0b' },
  { name: 'West Field', x: '82%', y: '8%', color: '#22c55e' },
  { name: 'East Field', x: '8%', y: '88%', color: '#8b5cf6' },
  { name: 'South Field', x: '82%', y: '88%', color: '#ec4899' },
];

export default function DroneMap() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-5 hover:shadow-lg transition-all duration-300 animate-fadeInUp">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Active Drone Positions</h3>
      <div className="relative w-full h-48 sm:h-64 lg:h-72 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden border border-gray-200 hover:border-gray-300 transition-colors duration-300">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Zones */}
        {zones.map((zone, idx) => (
          <div
            key={zone.name}
            className="absolute text-xs font-medium text-white px-2 py-0.5 rounded shadow-md hover:shadow-lg hover:scale-110 transition-all duration-300 cursor-pointer animate-fadeInUp"
            style={{
              left: zone.x,
              top: zone.y,
              backgroundColor: zone.color,
              animationDelay: `${idx * 100}ms`,
            }}
          >
            {zone.name}
          </div>
        ))}

        {/* Drones */}
        {drones.map((drone, idx) => (
          <div
            key={drone.id}
            className="absolute flex flex-col items-center group animate-fadeInUp"
            style={{
              left: drone.x,
              top: drone.y,
              transform: 'translate(-50%, -50%)',
              animationDelay: `${idx * 150}ms`,
            }}
          >
            <span
              className="text-xs font-semibold text-white px-2 py-0.5 rounded-md mb-1 shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110"
              style={{ backgroundColor: drone.color }}
            >
              {drone.id}
            </span>
            <div
              className="w-3 h-3 rounded-full border-2 border-white shadow-md group-hover:scale-150 transition-all duration-300"
              style={{ backgroundColor: drone.color }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
