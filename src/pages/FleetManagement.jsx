/**
 * UAVFleetManagement Page
 * Manage drone fleet and handle faulty UAVs/sensors
 * Features: Edit drones, deactivate/reactivate, report faults, manage sensors
 * Satisfies Test Cases: 35, 36, 37, 38
 */

import React, { useState, useEffect } from 'react';
import { AlertTriangle, Power, RotateCcw, Wrench, Edit, X, Save } from 'lucide-react';
import { uavFleetService } from '../services/uavFleetService';
import { useAlerts } from '../context/AlertContext';

export default function UAVFleetManagement() {
  const [fleet, setFleet] = useState([]);
  const [selectedUAV, setSelectedUAV] = useState(null);
  const [faults, setFaults] = useState([]);
  const [showTestFault, setShowTestFault] = useState(false);
  const [showEditUAV, setShowEditUAV] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [faultForm, setFaultForm] = useState({
    component: 'GPS',
    description: 'GPS signal lost',
    severity: 'high'
  });
  const { createAlert } = useAlerts();

  // Initialize fleet and subscribe to updates
  useEffect(() => {
    const initialFleet = uavFleetService.getFleet();
    console.log('Loaded fleet:', initialFleet);
    setFleet(initialFleet);
    
    const unsubscribe = uavFleetService.subscribe((updatedFleet) => {
      console.log('Fleet updated:', updatedFleet);
      setFleet([...updatedFleet]);
    });

    return unsubscribe;
  }, []);

  // Load faults when UAV is selected
  useEffect(() => {
    if (selectedUAV) {
      const droneData = uavFleetService.getDroneById(selectedUAV.id);
      if (droneData) {
        setSelectedUAV(droneData);
        setFaults(uavFleetService.getFaults(selectedUAV.id));
      }
    }
  }, [selectedUAV?.id]);

  // Edit UAV Details
  const handleEditUAV = (uav) => {
    setEditForm({
      name: uav.name || '',
      status: uav.status || 'Idle',
    });
    setShowEditUAV(true);
  };

  const handleSaveEdit = () => {
    if (!editForm.name.trim()) {
      createAlert({
        type: 'Validation Error',
        title: '⚠️ Invalid Input',
        message: 'Please enter a valid UAV name',
        severity: 'warning',
        persistent: false
      });
      return;
    }

    // Update UAV in service
    if (selectedUAV) {
      const result = uavFleetService.updateDroneName(selectedUAV.id, editForm.name);
      
      // Get updated fleet and find the updated UAV
      const updatedFleet = uavFleetService.getFleet();
      const updated = updatedFleet.find(u => u.id === selectedUAV.id);
      
      // Update both fleet and selected UAV
      setFleet(updatedFleet);
      if (updated) {
        setSelectedUAV(updated);
      }

      createAlert({
        type: 'UAV Updated',
        title: '✅ Update Successful',
        message: `UAV "${editForm.name}" has been updated successfully`,
        severity: 'success',
        persistent: false
      });
    }

    // Reset form and close modal
    setEditForm({ name: '', status: 'Idle' });
    setShowEditUAV(false);
  };

  // Deactivate UAV
  const handleDeactivateUAV = (uavId) => {
    const result = uavFleetService.deactivateUAV(uavId);
    
    if (result.status === 'success') {
      const updatedFleet = uavFleetService.getFleet();
      setFleet(updatedFleet);
      const uav = updatedFleet.find(u => u.id === uavId);
      
      createAlert({
        type: 'UAV Deactivated',
        title: '⏹️ Deactivation Complete',
        message: `${uav?.name || 'UAV-' + uavId} has been deactivated`,
        severity: 'info',
        persistent: false
      });
    } else {
      createAlert({
        type: 'Deactivation Failed',
        title: '❌ Error',
        message: result.message || 'Failed to deactivate UAV',
        severity: 'error',
        persistent: false
      });
    }
  };

  // Report Fault
  const handleReportFault = (uavId, faultData) => {
    const result = uavFleetService.reportFault(uavId, faultData);
    
    if (result.status === 'success') {
      setFaults(uavFleetService.getFaults(uavId));
      setFleet(uavFleetService.getFleet());
      setShowTestFault(false);
      
      createAlert({
        type: 'Fault Reported',
        title: '🚨 Fault Logged',
        message: `${faultData.component} fault reported for ${selectedUAV?.name}`,
        severity: 'warning',
        persistent: false
      });
    } else {
      createAlert({
        type: 'Report Failed',
        title: '❌ Error',
        message: result.message || 'Failed to report fault',
        severity: 'error',
        persistent: false
      });
    }
  };

  // Deactivate Sensor
  const handleDeactivateSensor = (uavId, sensorName) => {
    const result = uavFleetService.deactivateSensor(uavId, sensorName);
    
    if (result.status === 'success') {
      const updatedFleet = uavFleetService.getFleet();
      setFleet(updatedFleet);
      
      // Update selected UAV if it's the one being modified
      if (selectedUAV?.id === uavId) {
        const updated = updatedFleet.find(u => u.id === uavId);
        if (updated) setSelectedUAV(updated);
      }
      
      createAlert({
        type: 'Sensor Deactivated',
        title: '✅ Sensor Disabled',
        message: `${sensorName} sensor has been deactivated`,
        severity: 'info',
        persistent: false
      });
    } else {
      createAlert({
        type: 'Deactivation Failed',
        title: '❌ Error',
        message: result.message || 'Failed to deactivate sensor',
        severity: 'error',
        persistent: false
      });
    }
  };

  // Reactivate UAV
  const handleReactivateUAV = (uavId) => {
    const result = uavFleetService.reactivateUAV(uavId);
    
    if (result.status === 'success') {
      const updatedFleet = uavFleetService.getFleet();
      setFleet(updatedFleet);
      const uav = updatedFleet.find(u => u.id === uavId);
      
      createAlert({
        type: 'UAV Reactivated',
        title: '✅ Reactivation Complete',
        message: `${uav?.name || 'UAV-' + uavId} has been reactivated`,
        severity: 'success',
        persistent: false
      });
    } else {
      createAlert({
        type: 'Reactivation Failed',
        title: '❌ Error',
        message: result.message || 'Failed to reactivate UAV',
        severity: 'error',
        persistent: false
      });
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="animate-slideInLeft">
        <h1 className="text-3xl font-bold text-gray-800">🚁 UAV Fleet Management</h1>
        <p className="text-gray-500 mt-2">Monitor drone status, detect faults, and manage sensors</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fleet Overview */}
        <div className="lg:col-span-2 space-y-4">
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-linear-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <p className="text-xs font-medium text-green-700 uppercase">Active</p>
              <p className="text-3xl font-bold text-green-600">{fleet.filter(u => u.status === 'Active').length}</p>
            </div>
            <div className="bg-linear-to-br from-yellow-50 to-yellow-100 rounded-lg p-4 border border-yellow-200">
              <p className="text-xs font-medium text-yellow-700 uppercase">Maintenance</p>
              <p className="text-3xl font-bold text-yellow-600">{fleet.filter(u => u.status === 'Maintenance').length}</p>
            </div>
            <div className="bg-linear-to-br from-red-50 to-red-100 rounded-lg p-4 border border-red-200">
              <p className="text-xs font-medium text-red-700 uppercase">Inactive</p>
              <p className="text-3xl font-bold text-red-600">{fleet.filter(u => u.status === 'Inactive').length}</p>
            </div>
          </div>

          {/* Fleet List */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-linear-to-r from-gray-50 to-gray-100">
              <h2 className="text-xl font-bold text-gray-800">Fleet Status</h2>
            </div>

            <div className="divide-y divide-gray-100">
              {fleet.map((uav) => (
                <div
                  key={uav.id}
                  onClick={() => setSelectedUAV(uav)}
                  className={`p-4 cursor-pointer transition-colors ${
                    selectedUAV?.id === uav.id ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-bold text-gray-800">{uav.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                          uav.status === 'Active' ? 'bg-green-100 text-green-700' :
                          uav.status === 'Maintenance' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {uav.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mb-2">{uav.model}</p>
                      <div className="flex gap-4 text-sm">
                        <span className="text-gray-600">Health: <span className={`font-bold ${
                          uav.health >= 80 ? 'text-green-600' : uav.health >= 50 ? 'text-yellow-600' : 'text-red-600'
                        }`}>{uav.health}%</span></span>
                        <span className="text-gray-600">Sensors: <span className="font-bold">{uav.sensors?.length || 0}</span></span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditUAV(uav);
                        }}
                        className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200 transition"
                        title="Edit UAV"
                      >
                        <Edit size={18} />
                      </button>
                      {uav.status === 'Active' && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeactivateUAV(uav.id);
                            }}
                            className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200 transition"
                            title="Deactivate UAV"
                          >
                            <Power size={18} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUAV(uav);
                              setShowTestFault(true);
                            }}
                            className="p-2 bg-yellow-100 text-yellow-600 rounded hover:bg-yellow-200 transition"
                            title="Report Fault"
                          >
                            <AlertTriangle size={18} />
                          </button>
                        </>
                      )}
                      {(uav.status === 'Inactive' || uav.status === 'Maintenance') && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReactivateUAV(uav.id);
                          }}
                          className="p-2 bg-green-100 text-green-600 rounded hover:bg-green-200 transition"
                          title="Reactivate UAV"
                        >
                          <RotateCcw size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Details Panel */}
        <div className="space-y-4">
          {selectedUAV ? (
            <>
              {/* UAV Details */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Details</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-600">ID</p>
                    <p className="font-mono text-gray-800">{selectedUAV.id}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Name</p>
                    <p className="font-bold text-gray-800">{selectedUAV.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Status</p>
                    <p className={`font-bold ${
                      selectedUAV.status === 'Active' ? 'text-green-600' :
                      selectedUAV.status === 'Maintenance' ? 'text-yellow-600' : 'text-gray-600'
                    }`}>{selectedUAV.status}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Health</p>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mt-1">
                      <div
                        className={`h-full ${selectedUAV.health >= 80 ? 'bg-green-500' : selectedUAV.health >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${selectedUAV.health}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{selectedUAV.health}%</p>
                  </div>
                </div>
              </div>

              {/* Active Sensors */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Active Sensors</h3>
                {!selectedUAV.sensors || selectedUAV.sensors.length === 0 ? (
                  <p className="text-sm text-gray-500">No active sensors</p>
                ) : (
                  <div className="space-y-2">
                    {selectedUAV.sensors.map((sensor, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                        <span className="text-sm font-medium text-gray-800">
                          {sensor.name || sensor} 
                          {sensor.status && <span className="text-xs text-gray-500 ml-2">({sensor.status})</span>}
                        </span>
                        <button
                          onClick={() => handleDeactivateSensor(selectedUAV.id, sensor.name || sensor)}
                          className="p-1 hover:bg-red-100 rounded transition"
                          title="Deactivate Sensor"
                        >
                          <Wrench size={16} className="text-red-600" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent Faults */}
              {faults.length > 0 && (
                <div className="bg-orange-50 rounded-xl shadow-lg border border-orange-200 p-6">
                  <h3 className="text-lg font-bold text-orange-900 mb-4">Recent Faults</h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {faults.map((fault, idx) => (
                      <div key={idx} className="p-2 bg-white rounded-lg border border-orange-100 text-xs">
                        <p className="font-medium text-gray-800">{fault.component} - {fault.description}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{new Date(fault.timestamp).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 text-center">
              <p className="text-gray-600">Select a UAV to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit UAV Modal */}
      {showEditUAV && selectedUAV && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
          <div className="bg-white rounded-xl p-6 shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Edit UAV</h2>
              <button onClick={() => setShowEditUAV(false)} className="text-gray-600 hover:text-gray-800">
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  placeholder="UAV Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={editForm.status}
                  onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="active">Active</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  <Save size={18} />
                  Save Changes
                </button>
                <button
                  onClick={() => setShowEditUAV(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fault Reporting Modal */}
      {showTestFault && selectedUAV && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
          <div className="bg-white rounded-xl p-6 shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Report Fault</h2>
              <button onClick={() => setShowTestFault(false)} className="text-gray-600 hover:text-gray-800">
                <X size={24} />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleReportFault(selectedUAV.id, faultForm);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Component</label>
                <select
                  value={faultForm.component}
                  onChange={(e) => setFaultForm({ ...faultForm, component: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option>GPS</option>
                  <option>Camera</option>
                  <option>LiDAR</option>
                  <option>Battery</option>
                  <option>Motor</option>
                  <option>System</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={faultForm.description}
                  onChange={(e) => setFaultForm({ ...faultForm, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  placeholder="Fault description"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
                <select
                  value={faultForm.severity}
                  onChange={(e) => setFaultForm({ ...faultForm, severity: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                >
                  Report Fault
                </button>
                <button
                  type="button"
                  onClick={() => setShowTestFault(false)}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
