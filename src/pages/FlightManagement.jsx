import { useState, useEffect } from 'react';
import { MapPin, Clock, Target, Zap, Play, Pause, StopCircle, Edit, X, Save, TrendingUp } from 'lucide-react';
import { useAlerts } from '../context/AlertContext';

export default function FlightManagement() {
  const [flights, setFlights] = useState([
    { id: 1, drone: 'Drone-01', status: 'active', duration: '45m', distance: '12.5 km', altitude: '85m', destination: 'North Field', battery: 78, speed: '12 m/s' },
    { id: 2, drone: 'Drone-02', status: 'completed', duration: '38m', distance: '10.2 km', altitude: '75m', destination: 'South Sector', battery: 45, speed: '0 m/s' },
    { id: 3, drone: 'Drone-03', status: 'idle', duration: '0m', distance: '0 km', altitude: '0m', destination: 'Base', battery: 95, speed: '0 m/s' },
  ]);
  
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [totalFlights] = useState(12);
  const [totalDistance] = useState('245 km');
  const [avgDuration] = useState('41m');
  const { createAlert } = useAlerts();

  // Launch new flight
  const handleLaunchFlight = () => {
    createAlert({
      type: 'Flight Launched',
      title: 'Deployment Started',
      message: `${selectedFlight?.drone} has been deployed successfully to ${selectedFlight?.destination}`,
      severity: 'success',
      persistent: false
    });
    
    const updated = flights.map(f => 
      f.id === selectedFlight.id 
        ? { ...f, status: 'active', duration: '0m' }
        : f
    );
    setFlights(updated);
    setSelectedFlight(updated.find(f => f.id === selectedFlight.id));
  };

  // Pause flight
  const handlePauseFlight = () => {
    createAlert({
      type: 'Flight Paused',
      title: 'Pause Activated',
      message: `${selectedFlight?.drone} has been paused. Speed: 0 m/s`,
      severity: 'info',
      persistent: false
    });
    
    const updated = flights.map(f => 
      f.id === selectedFlight.id 
        ? { ...f, speed: '0 m/s' }
        : f
    );
    setFlights(updated);
    setSelectedFlight(updated.find(f => f.id === selectedFlight.id));
  };

  // Land flight
  const handleLandFlight = () => {
    createAlert({
      type: 'Flight Landed',
      title: 'Landing Complete',
      message: `${selectedFlight?.drone} has landed at base station successfully`,
      severity: 'success',
      persistent: false
    });
    
    const updated = flights.map(f => 
      f.id === selectedFlight.id 
        ? { ...f, status: 'completed', altitude: '0m', speed: '0 m/s' }
        : f
    );
    setFlights(updated);
    setSelectedFlight(updated.find(f => f.id === selectedFlight.id));
  };

  // Edit flight
  const handleEditFlight = (flight) => {
    setEditForm({
      destination: flight.destination,
      altitude: flight.altitude,
      speed: flight.speed
    });
    setShowEditDialog(true);
  };

  // Save flight edits
  const handleSaveEdit = () => {
    if (!editForm.destination.trim()) {
      createAlert({
        type: 'Validation Error',
        title: 'Invalid Input',
        message: 'Please enter a valid destination',
        severity: 'warning',
        persistent: false
      });
      return;
    }

    createAlert({
      type: 'Flight Updated',
      title: 'Mission Parameters Updated',
      message: `${selectedFlight?.drone} flight plan updated: Destination=${editForm.destination}, Altitude=${editForm.altitude}`,
      severity: 'success',
      persistent: false
    });

    const updated = flights.map(f =>
      f.id === selectedFlight.id
        ? { ...f, destination: editForm.destination, altitude: editForm.altitude }
        : f
    );
    setFlights(updated);
    setSelectedFlight(updated.find(f => f.id === selectedFlight.id));
    setShowEditDialog(false);
  };

  // Cancel flight
  const handleCancelFlight = () => {
    createAlert({
      type: 'Flight Cancelled',
      title: 'Mission Aborted',
      message: `${selectedFlight?.drone} flight has been cancelled and recalled to base`,
      severity: 'warning',
      persistent: false
    });
    
    const updated = flights.map(f => 
      f.id === selectedFlight.id 
        ? { ...f, status: 'idle', duration: '0m', distance: '0 km', altitude: '0m', speed: '0 m/s' }
        : f
    );
    setFlights(updated);
    setSelectedFlight(updated.find(f => f.id === selectedFlight.id));
  };

  const activeFlights = flights.filter(f => f.status === 'active').length;

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">✈️ Flight Management</h1>
        <p className="text-gray-600">Track, control, and manage active drone flight operations</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 shadow-sm">
          <div className="text-sm text-blue-700 font-medium uppercase">Total Flights</div>
          <div className="text-3xl font-bold text-blue-600 mt-2">{totalFlights}</div>
          <p className="text-xs text-blue-600 mt-2">📊 This month</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200 shadow-sm">
          <div className="text-sm text-green-700 font-medium uppercase">Active Now</div>
          <div className="text-3xl font-bold text-green-600 mt-2">{activeFlights}</div>
          <p className="text-xs text-green-600 mt-2">🚁 In Progress</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200 shadow-sm">
          <div className="text-sm text-purple-700 font-medium uppercase">Total Distance</div>
          <div className="text-3xl font-bold text-purple-600 mt-2">{totalDistance}</div>
          <p className="text-xs text-purple-600 mt-2">📍 Coverage area</p>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200 shadow-sm">
          <div className="text-sm text-orange-700 font-medium uppercase">Avg Duration</div>
          <div className="text-3xl font-bold text-orange-600 mt-2">{avgDuration}</div>
          <p className="text-xs text-orange-600 mt-2">⏱️ Per flight</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Flights List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Active & Recent Flights</h2>
            <div className="space-y-3">
              {flights.map((flight) => (
                <div
                  key={flight.id}
                  onClick={() => setSelectedFlight(flight)}
                  className={`p-4 rounded-lg cursor-pointer transition-all ${
                    selectedFlight?.id === flight.id
                      ? 'bg-blue-50 border-l-4 border-blue-600 shadow-md'
                      : 'bg-gray-50 hover:bg-gray-100 border-l-4 border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-gray-900">{flight.drone}</h3>
                      <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                        flight.status === 'active' ? 'bg-green-100 text-green-700 animate-pulse' :
                        flight.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {flight.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">{flight.duration}</p>
                      <p className={`text-xs font-medium ${
                        flight.battery >= 60 ? 'text-green-600' :
                        flight.battery >= 30 ? 'text-orange-600' :
                        'text-red-600'
                      }`}>
                        🔋 {flight.battery}%
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span>📍 {flight.destination}</span>
                    <span>📏 {flight.distance}</span>
                    <span>🎯 {flight.altitude}</span>
                    <span>💨 {flight.speed}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Flight Details & Controls */}
        <div>
          {selectedFlight ? (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-800">Flight Details</h3>
                  <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                    selectedFlight.status === 'active' ? 'bg-green-100 text-green-700' :
                    selectedFlight.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {selectedFlight.status.toUpperCase()}
                  </span>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-600">Drone</p>
                    <p className="font-bold text-gray-800">{selectedFlight.drone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Destination</p>
                    <p className="font-bold text-gray-800">{selectedFlight.destination}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Altitude</p>
                    <p className="font-bold text-gray-800">{selectedFlight.altitude}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Speed</p>
                    <p className="font-bold text-gray-800">{selectedFlight.speed}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Distance</p>
                    <p className="font-bold text-gray-800">{selectedFlight.distance}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Duration</p>
                    <p className="font-bold text-gray-800">{selectedFlight.duration}</p>
                  </div>
                  <div className="pt-2">
                    <p className="text-gray-600 text-xs">Battery Level</p>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mt-1">
                      <div
                        className={`h-full ${
                          selectedFlight.battery >= 60 ? 'bg-green-500' :
                          selectedFlight.battery >= 30 ? 'bg-orange-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${selectedFlight.battery}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-600 mt-1">{selectedFlight.battery}%</p>
                  </div>
                </div>
              </div>

              {/* Flight Controls */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm space-y-2">
                <h4 className="font-bold text-gray-800 mb-3">Flight Controls</h4>
                
                {selectedFlight.status === 'idle' && (
                  <button
                    onClick={handleLaunchFlight}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
                  >
                    <Play size={18} />
                    Launch Flight
                  </button>
                )}

                {selectedFlight.status === 'active' && (
                  <>
                    <button
                      onClick={handlePauseFlight}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition font-medium"
                    >
                      <Pause size={18} />
                      Pause Flight
                    </button>
                    <button
                      onClick={handleLandFlight}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                      <StopCircle size={18} />
                      Land Now
                    </button>
                  </>
                )}

                <button
                  onClick={() => handleEditFlight(selectedFlight)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  <Edit size={18} />
                  Edit Mission
                </button>

                {selectedFlight.status !== 'idle' && (
                  <button
                    onClick={handleCancelFlight}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
                  >
                    <X size={18} />
                    Cancel Flight
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 text-center">
              <p className="text-gray-600">Select a flight to view details and controls</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Flight Dialog */}
      {showEditDialog && selectedFlight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
          <div className="bg-white rounded-xl p-6 shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Edit Mission</h2>
              <button onClick={() => setShowEditDialog(false)} className="text-gray-600 hover:text-gray-800">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
                <input
                  type="text"
                  value={editForm.destination}
                  onChange={(e) => setEditForm({ ...editForm, destination: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="Flight destination"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Altitude</label>
                <input
                  type="text"
                  value={editForm.altitude}
                  onChange={(e) => setEditForm({ ...editForm, altitude: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="e.g., 100m"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Speed</label>
                <input
                  type="text"
                  value={editForm.speed}
                  onChange={(e) => setEditForm({ ...editForm, speed: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="e.g., 15 m/s"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  <Save size={18} />
                  Save Changes
                </button>
                <button
                  onClick={() => setShowEditDialog(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
