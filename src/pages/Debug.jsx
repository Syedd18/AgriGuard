import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Debug() {
  const { user, isAuthenticated, role, loading, hasPermission } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">🔍 Auth Debug Page</h1>

        {/* Auth Status */}
        <div className="space-y-4 mb-6">
          <section className="border border-gray-200 rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">Authentication Status</h2>
            <div className="space-y-2 font-mono text-sm">
              <p>
                <span className="font-bold text-gray-600">Loading:</span>
                <span className={`ml-2 ${loading ? 'text-yellow-600' : 'text-green-600'}`}>
                  {loading ? '⏳ true' : '✅ false'}
                </span>
              </p>
              <p>
                <span className="font-bold text-gray-600">Authenticated:</span>
                <span className={`ml-2 ${isAuthenticated ? 'text-green-600' : 'text-red-600'}`}>
                  {isAuthenticated ? '✅ true' : '❌ false'}
                </span>
              </p>
              <p>
                <span className="font-bold text-gray-600">Role (from Supabase):</span>
                <span className="ml-2 text-blue-600">{user?.role || 'N/A'}</span>
              </p>
              <p>
                <span className="font-bold text-gray-600">Normalized Role (for permissions):</span>
                <span className="ml-2 text-blue-600">{role || 'N/A'}</span>
              </p>
              <p>
                <span className="font-bold text-gray-600">User Email:</span>
                <span className="ml-2 text-blue-600">{user?.email || 'N/A'}</span>
              </p>
            </div>
          </section>

          {/* User Object */}
          <section className="border border-gray-200 rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">User Object</h2>
            <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
              {JSON.stringify(user, null, 2) || 'null'}
            </pre>
          </section>

          {/* Permissions */}
          <section className="border border-gray-200 rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">Permission Checks</h2>
            <div className="space-y-2 font-mono text-sm">
              {[
                'view_analytics',
                'manage_drones',
                'manage_flights',
                'manage_backups',
                'system_settings',
                'manage_users',
                'view_reports'
              ].map((perm) => (
                <p key={perm}>
                  <span className="font-bold text-gray-600">{perm}:</span>
                  <span className={`ml-2 ${hasPermission(perm) ? 'text-green-600' : 'text-red-600'}`}>
                    {hasPermission(perm) ? '✅ yes' : '❌ no'}
                  </span>
                </p>
              ))}
            </div>
          </section>

          {/* Local Storage */}
          <section className="border border-gray-200 rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">LocalStorage</h2>
            <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
              {JSON.stringify(
                { agriguard_user: localStorage.getItem('agriguard_user') },
                null,
                2
              )}
            </pre>
          </section>

          {/* Actions */}
          <section className="border border-gray-200 rounded-lg p-4">
            <h2 className="text-xl font-semibold mb-3 text-gray-800">Actions</h2>
            <div className="space-y-2">
              <button
                onClick={() => navigate('/auth')}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Go to Login
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.reload();
                }}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Clear Storage & Refresh
              </button>
            </div>
          </section>
        </div>

        {/* Instructions */}
        <div className="border-t pt-6">
          <h3 className="font-semibold text-gray-800 mb-3">Troubleshooting Guide:</h3>
          <ul className="text-sm space-y-2 text-gray-700">
            <li>✅ If "Loading" is false and "Authenticated" is true → Auth is working</li>
            <li>✅ If "Normalized Role" is a standard role (admin/operator/viewer) → Role mapping is working</li>
            <li>⚠️ If Supabase role differs from normalized role → Your role is being converted (expected)</li>
            <li>⚠️ If all permissions show "no" → Check normalized role</li>
            <li>📝 Standard roles: admin, operator, viewer, guest</li>
            <li>📝 Custom roles are normalized: "System Administrator" → "admin", "System" → "operator", etc.</li>
            <li>📝 Check browser console (F12) for detailed logs</li>
            <li>🔄 If localStorage has user data but page shows not authenticated → Refresh page</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
