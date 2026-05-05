import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredPermission }) => {
  const { isAuthenticated, hasPermission, user, role, loading } = useAuth();

  // Debug logging
  console.log('ProtectedRoute Debug:', {
    isAuthenticated,
    role,
    requiredPermission,
    userHasPermission: hasPermission(requiredPermission),
    user: user?.email,
    loading,
  });

  // If still loading, don't render anything yet
  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  // If not authenticated, redirect to home
  if (!isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  // If permission is required, check if user has it
  if (requiredPermission && !hasPermission(requiredPermission)) {
    console.error('Access Denied - Missing permission:', requiredPermission, 'User role:', role);
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-6">
            You don't have permission to access this page.
          </p>
          <p className="text-gray-500 text-sm mb-4">
            Required: {requiredPermission} | Your role: {role}
          </p>
          <p className="text-gray-400 text-xs mb-4">
            (Note: Role will be normalized if custom - check console for details)
          </p>
          <a
            href="/dashboard"
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Back to Dashboard
          </a>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
