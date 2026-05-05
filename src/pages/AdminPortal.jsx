import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, AlertTriangle, LogOut } from 'lucide-react';
import { activityLogService } from '../services/activityLogService';

export default function AdminPortal() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Predefined admin credentials
  const ADMIN_USERNAME = 'admin';
  const ADMIN_PASSWORD = '123';

  useEffect(() => {
    const adminSession = localStorage.getItem('admin_session');
    if (adminSession && JSON.parse(adminSession).loggedIn) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        const session = { loggedIn: true, loginTime: new Date().toISOString() };
        localStorage.setItem('admin_session', JSON.stringify(session));
        setIsLoggedIn(true);

        // Log activity
        activityLogService.logActivity('login', 'Admin portal login successful', {
          user: 'admin',
          ipAddress: 'admin_portal',
        });
      } else {
        setError('Invalid credentials. Please try again.');
        // Log failed attempt
        activityLogService.logActivity('login', 'Failed admin portal login attempt', {
          user: username || 'unknown',
          ipAddress: 'admin_portal',
        });
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_session');
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');

    // Log activity
    activityLogService.logActivity('logout', 'Admin portal logout', {
      user: 'admin',
      ipAddress: 'admin_portal',
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-xl shadow-2xl p-8">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <KeyRound className="w-8 h-8 text-blue-600" />
              </div>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">Admin Portal</h1>
            <p className="text-gray-600 text-center mb-6">Secure access to system controls</p>

            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter username"
                  disabled={loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter password"
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800 font-semibold mb-2">Demo Credentials:</p>
              <p className="text-sm text-blue-700"><strong>Username:</strong> admin</p>
              <p className="text-sm text-blue-700"><strong>Password:</strong> 123</p>
            </div>

            <button
              onClick={() => navigate('/home')}
              className="w-full mt-4 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <KeyRound className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Portal</h1>
              <p className="text-sm text-gray-600">System Management Dashboard</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-600 font-medium">Total Activities</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {activityLogService.getAllActivities().length}
            </p>
            <p className="text-xs text-gray-500 mt-2">Logged events</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-600 font-medium">Today's Activities</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {activityLogService.getActivitiesFromToday().length}
            </p>
            <p className="text-xs text-gray-500 mt-2">Events today</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-600 font-medium">Active Users</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              {new Set(activityLogService.getAllActivities().map(a => a.user)).size}
            </p>
            <p className="text-xs text-gray-500 mt-2">Unique users</p>
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <p className="text-sm text-gray-600 font-medium">System Status</p>
            <p className="text-3xl font-bold text-green-600 mt-2">Healthy</p>
            <p className="text-xs text-gray-500 mt-2">All systems operational</p>
          </div>
        </div>

        {/* Activity Log Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activities</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left font-medium text-gray-700">User</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-700">Type</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-700">Description</th>
                  <th className="px-6 py-3 text-left font-medium text-gray-700">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {activityLogService.getRecentActivities(20).length > 0 ? (
                  activityLogService.getRecentActivities(20).map((activity, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 text-gray-900 font-medium">{activity.user}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          activity.type === 'login' ? 'bg-green-100 text-green-800' :
                          activity.type === 'logout' ? 'bg-gray-100 text-gray-800' :
                          activity.type === 'error' ? 'bg-red-100 text-red-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {activity.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{activity.description}</td>
                      <td className="px-6 py-4 text-gray-600 text-xs">
                        {new Date(activity.timestamp).toLocaleString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                      No activities logged yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Activity Statistics</h3>
            <div className="space-y-2">
              {Object.entries(activityLogService.getStatistics().byType).map(([type, count]) => (
                <div key={type} className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 capitalize">{type}:</span>
                  <span className="font-semibold text-gray-900">{count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Controls</h3>
            <div className="space-y-3">
              <button
                onClick={() => activityLogService.getRecentActivities()}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm"
              >
                Refresh Activity Log
              </button>
              <button
                onClick={() => {
                  const csv = activityLogService.exportToCSV();
                  const blob = new Blob([csv], { type: 'text/csv' });
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `admin-report-${new Date().toISOString().split('T')[0]}.csv`;
                  a.click();
                }}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium text-sm"
              >
                Export Activity Log
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
