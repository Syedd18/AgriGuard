import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const AuthContext = createContext(null);

// Role-based permissions
export const ROLE_PERMISSIONS = {
  admin: ['view_analytics', 'manage_drones', 'manage_flights', 'manage_users', 'system_settings', 'manage_backups', 'view_reports'],
  operator: ['view_analytics', 'manage_drones', 'manage_flights', 'manage_backups', 'system_settings'],
  viewer: ['view_analytics', 'view_reports'],
  guest: [],
};

// Normalize roles - map custom/non-standard roles to standard ones
const normalizeRole = (role) => {
  if (!role) return 'operator';
  
  const lowerRole = String(role).toLowerCase();
  
  // Map custom roles to standard ones
  if (['admin', 'administrator', 'system administrator', 'superadmin'].includes(lowerRole)) {
    return 'admin';
  }
  if (['operator', 'system'].includes(lowerRole)) {
    return 'operator';
  }
  if (['viewer', 'view'].includes(lowerRole)) {
    return 'viewer';
  }
  
  // Default to operator if role is not recognized
  console.warn('Unknown role normalized to operator:', role);
  return 'operator';
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState('guest');

  // Check auth status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const storedUser = localStorage.getItem('agriguard_user');
        console.log('AuthContext checkAuth - Stored user:', storedUser);
        
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          console.log('AuthContext checkAuth - Setting user:', userData);
          setUser(userData);
          const normalizedRole = normalizeRole(userData.role);
          console.log('AuthContext checkAuth - Normalized role:', userData.role, '->', normalizedRole);
          setRole(normalizedRole);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    const rawRole = data.user.user_metadata?.role || 'operator';
    const normalizedRole = normalizeRole(rawRole);
    
    const userData = {
      id: data.user.id,
      email: data.user.email,
      name: data.user.user_metadata?.name || email.split('@')[0] || 'User',
      role: rawRole,
    };

    console.log('AuthContext login - User data:', userData);
    console.log('AuthContext login - Raw role:', rawRole, '-> Normalized:', normalizedRole);
    
    setUser(userData);
    setRole(normalizedRole);
    setIsAuthenticated(true);
    localStorage.setItem('agriguard_user', JSON.stringify(userData));
    
    console.log('AuthContext login - Complete. Role:', normalizedRole);
    return userData;
  };

  const setUserData = (userData) => {
    console.log('AuthContext setUserData - Input:', userData);
    const normalizedRole = normalizeRole(userData.role);
    console.log('AuthContext setUserData - Raw role:', userData.role, '-> Normalized:', normalizedRole);
    
    setUser(userData);
    setRole(normalizedRole);
    setIsAuthenticated(true);
    localStorage.setItem('agriguard_user', JSON.stringify(userData));
    
    console.log('AuthContext setUserData - Complete. State:', { email: userData.email, normalizedRole });
  };

  const logout = () => {
    setUser(null);
    setRole('guest');
    setIsAuthenticated(false);
    localStorage.removeItem('agriguard_user');
  };

  const hasPermission = (permission) => {
    const normalizedUserRole = normalizeRole(role);
    const permissions = ROLE_PERMISSIONS[normalizedUserRole] || [];
    const hasPerm = permissions.includes(permission);
    console.log('hasPermission check:', { originalRole: role, normalizedRole: normalizedUserRole, permission, hasPerm, allPermissions: permissions });
    return hasPerm;
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    role,
    login,
    logout,
    hasPermission,
    setRole,
    setUserData,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
