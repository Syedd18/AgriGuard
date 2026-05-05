import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { useAlerts } from './context/AlertContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import NotificationCenter from './components/NotificationCenter';
import AlertDisplay from './components/AlertDisplay';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Dashboard from './pages/Dashboard';
import MapView from './pages/MapView';
import MissionControl from './pages/MissionControl';
import Camera from './pages/Camera';
import Analytics from './pages/Analytics';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import Auth from './pages/Auth';
import Home from './pages/Home';
import Debug from './pages/Debug';

// New Pages
import CropAnalysis from './pages/CropAnalysis';
import FlightManagement from './pages/FlightManagement';
import FleetManagement from './pages/FleetManagement';
import SystemMonitoring from './pages/SystemMonitoring';
import BackupManagement from './pages/BackupManagement';
import AdminActivityPanel from './pages/AdminActivityPanel';
import AdminPortal from './pages/AdminPortal';

function RequireAuth({ children }) {
  const { isAuthenticated, loading } = useAuth();
  
  // Wait for auth check to complete
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-green-200 border-t-green-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading authentication...</p>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated) return <Navigate to="/home" replace />;
  return children;
}

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8faf8]">
      {/* Alert Display - Toast Notifications */}
      <AlertDisplay />

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 lg:static lg:z-auto transform transition-transform duration-200 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      <div className="flex flex-col flex-1 overflow-hidden min-w-0">
        <Navbar onMenuClick={() => setSidebarOpen((v) => !v)} onNotificationClick={() => setNotificationOpen(true)} />
        <main className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/mission" element={<MissionControl />} />
            <Route path="/camera" element={<Camera />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
            {/* New Routes */}
            <Route path="/crop-analysis" element={<ProtectedRoute requiredPermission="view_analytics"><CropAnalysis /></ProtectedRoute>} />
            <Route path="/flight-management" element={<ProtectedRoute requiredPermission="manage_flights"><FlightManagement /></ProtectedRoute>} />
            <Route path="/fleet-management" element={<ProtectedRoute requiredPermission="manage_drones"><FleetManagement /></ProtectedRoute>} />
            <Route path="/system-monitoring" element={<ProtectedRoute requiredPermission="system_settings"><SystemMonitoring /></ProtectedRoute>} />
            <Route path="/backup-management" element={<ProtectedRoute requiredPermission="manage_backups"><BackupManagement /></ProtectedRoute>} />
            <Route path="/admin-activity" element={<ProtectedRoute requiredPermission="system_settings"><AdminActivityPanel /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>

      {/* Notification Center */}
      <NotificationCenter isOpen={notificationOpen} onClose={() => setNotificationOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/debug" element={<Debug />} />
      <Route path="/admin-portal" element={<AdminPortal />} />
      <Route
        path="/dashboard/*"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      />
      <Route path="/" element={<RedirectRoot />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
}

function RedirectRoot() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? '/dashboard' : '/home'} replace />;
}
