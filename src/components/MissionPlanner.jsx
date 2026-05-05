import { useState } from 'react';
import { MapPin, Navigation, Upload, Save, Trash2 } from 'lucide-react';

const waypoints = [
  { id: 1, label: 'Start Point', lat: 31.1520, lng: 75.3390, action: 'Capture Image' },
  { id: 2, label: 'Waypoint 2', lat: 31.1490, lng: 75.3420, action: 'Capture Image' },
  { id: 3, label: 'Waypoint 3', lat: 31.1450, lng: 75.3440, action: 'Capture Image' },
  { id: 4, label: 'End Point', lat: 31.1470, lng: 75.3380, action: 'Capture Image' },
];

export default function MissionPlanner() {
  const [altitude, setAltitude] = useState(40);
  const [speed, setSpeed] = useState(10);

  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 h-full">
      {/* Map Area */}
      <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden relative">
        <div className="absolute top-3 left-3 z-10 bg-white px-3 py-1.5 rounded-lg shadow-md text-xs sm:text-sm font-medium text-gray-700">
          North Field - Wheat Survey Mission
        </div>
        <div className="w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] bg-gray-50 relative">
          {/* Grid */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="missionGrid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#64748b" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#missionGrid)" />
            </svg>
          </div>

          {/* Waypoint path */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
            <polyline
              points="200,200 370,280 540,170 670,330"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="8,4"
              opacity="0.6"
            />
          </svg>

          {/* Waypoints */}
          {[
            { id: 1, x: '22%', y: '35%', label: 'Start Point' },
            { id: 2, x: '40%', y: '52%', label: '' },
            { id: 3, x: '58%', y: '30%', label: '' },
            { id: 4, x: '72%', y: '60%', label: 'End Point' },
          ].map((wp) => (
            <div
              key={wp.id}
              className="absolute flex flex-col items-center"
              style={{ left: wp.x, top: wp.y, transform: 'translate(-50%, -50%)', zIndex: 2 }}
            >
              <div className="w-8 h-8 rounded-full bg-blue-500 text-white text-sm font-bold flex items-center justify-center shadow-lg">
                {wp.id}
              </div>
              {wp.label && (
                <span className="mt-1 text-xs font-medium text-gray-600 bg-white/90 px-2 py-0.5 rounded shadow-sm">
                  {wp.label}
                </span>
              )}
            </div>
          ))}

          {/* Mission summary cards */}
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 z-10">
            {[
              { label: 'Total Distance', value: '2.4 km' },
              { label: 'Est. Flight Time', value: '18 min' },
              { label: 'Battery Required', value: '~45%' },
            ].map((item) => (
              <div key={item.label} className="bg-white/95 rounded-lg px-3 py-2 shadow-md">
                <p className="text-[10px] sm:text-xs text-gray-400">{item.label}</p>
                <p className="text-sm sm:text-lg font-bold text-gray-900">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-80 xl:w-96 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6 overflow-y-auto">
        <div className="flex items-center gap-3 mb-1">
          <Navigation className="text-green-700" size={22} />
          <h2 className="text-xl font-bold text-gray-900">Mission Configuration</h2>
        </div>
        <p className="text-sm text-gray-500 mb-6">Plan and upload flight missions</p>

        {/* Drone Selector */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-800 mb-2">Select Drone</label>
          <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-200">
            <option>UAV-1 (Battery: 75%)</option>
            <option>UAV-2 (Battery: 88%)</option>
            <option>UAV-3 (Battery: 92%)</option>
          </select>
        </div>

        {/* Altitude Slider */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-800">Flight Altitude</label>
            <span className="text-sm font-bold text-gray-900">{altitude}m</span>
          </div>
          <input
            type="range"
            min="10"
            max="120"
            value={altitude}
            onChange={(e) => setAltitude(Number(e.target.value))}
            className="w-full accent-green-600"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>10m</span>
            <span>120m</span>
          </div>
        </div>

        {/* Speed Slider */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-gray-800">Flight Speed</label>
            <span className="text-sm font-bold text-gray-900">{speed}m/s</span>
          </div>
          <input
            type="range"
            min="5"
            max="20"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-green-600"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>5m/s</span>
            <span>20m/s</span>
          </div>
        </div>

        {/* Action at Waypoint */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-800 mb-2">Action at Waypoint</label>
          <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-200">
            <option>Capture Image</option>
            <option>Record Video</option>
            <option>Hover & Scan</option>
          </select>
        </div>

        {/* Waypoints List */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-800 mb-3">Waypoints ({waypoints.length})</h4>
          <div className="space-y-3">
            {waypoints.map((wp) => (
              <div key={wp.id} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {wp.id}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800">{wp.lat}, {wp.lng}</p>
                  <p className="text-xs text-gray-400">{wp.action}</p>
                </div>
                <MapPin size={14} className="text-gray-300 shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition-colors">
            <Upload size={16} />
            Upload Mission to Drone
          </button>
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg transition-colors text-sm">
              <Save size={14} />
              Save Mission
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg transition-colors text-sm">
              <Trash2 size={14} />
              Clear Path
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
