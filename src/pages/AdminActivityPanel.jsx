import { useState, useEffect } from 'react';
import { activityLogService } from '../services/activityLogService';
import { Download, Trash2, Filter, Search } from 'lucide-react';

export default function AdminActivityPanel() {
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    loadActivities();
  }, []);

  useEffect(() => {
    filterActivities();
  }, [activities, searchTerm, filterType]);

  const loadActivities = () => {
    const logs = activityLogService.getAllActivities();
    setActivities(logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
  };

  const filterActivities = () => {
    let filtered = activities;

    if (filterType !== 'all') {
      filtered = filtered.filter(a => a.type === filterType);
    }

    if (searchTerm) {
      filtered = filtered.filter(a =>
        a.user?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredActivities(filtered);
  };

  const handleExport = () => {
    const csv = activityLogService.exportToCSV();
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `activity-log-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all activity logs?')) {
      activityLogService.clearAllActivities();
      loadActivities();
    }
  };

  const activityTypes = [
    'all', 'login', 'logout', 'view', 'create', 'edit', 'delete', 
    'upload', 'download', 'permission_change', 'alert'
  ];

  const getActivityColor = (type) => {
    const colors = {
      login: 'bg-green-100 text-green-800',
      logout: 'bg-gray-100 text-gray-800',
      view: 'bg-blue-100 text-blue-800',
      create: 'bg-purple-100 text-purple-800',
      edit: 'bg-yellow-100 text-yellow-800',
      delete: 'bg-red-100 text-red-800',
      upload: 'bg-indigo-100 text-indigo-800',
      download: 'bg-cyan-100 text-cyan-800',
      permission_change: 'bg-orange-100 text-orange-800',
      alert: 'bg-pink-100 text-pink-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 Admin Activity Panel</h1>
        <p className="text-gray-600">Monitor and manage all system activities</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-600 font-medium">Total Activities</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{activities.length}</p>
          <p className="text-xs text-gray-500 mt-2">All time</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-600 font-medium">Today</p>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {activities.filter(a => {
              const today = new Date().toDateString();
              return new Date(a.timestamp).toDateString() === today;
            }).length}
          </p>
          <p className="text-xs text-gray-500 mt-2">Activities</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-600 font-medium">Active Users</p>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            {new Set(activities.map(a => a.user)).size}
          </p>
          <p className="text-xs text-gray-500 mt-2">Unique users</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <p className="text-sm text-gray-600 font-medium">Last Activity</p>
          <p className="text-xl font-bold text-orange-600 mt-2">{activities.length > 0 ? '2m' : 'N/A'}</p>
          <p className="text-xs text-gray-500 mt-2">Time ago</p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by user, type, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
            <button
              onClick={handleClear}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Filter className="w-5 h-5 text-gray-600 mt-1" />
          {activityTypes.map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                filterType === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type === 'all' ? 'All' : type.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Activity Log ({filteredActivities.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-700">User</th>
                <th className="px-6 py-3 text-left font-medium text-gray-700">Type</th>
                <th className="px-6 py-3 text-left font-medium text-gray-700">Description</th>
                <th className="px-6 py-3 text-left font-medium text-gray-700">Timestamp</th>
                <th className="px-6 py-3 text-left font-medium text-gray-700">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredActivities.length > 0 ? (
                filteredActivities.map((activity, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-gray-900 font-medium">{activity.user}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getActivityColor(activity.type)}`}>
                        {activity.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{activity.description}</td>
                    <td className="px-6 py-4 text-gray-600 text-xs">
                      {new Date(activity.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-mono text-xs">{activity.ipAddress || 'N/A'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    No activities found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
