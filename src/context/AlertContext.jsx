import { createContext, useContext, useState, useCallback } from 'react';

const AlertContext = createContext(null);

export function AlertProvider({ children }) {
  const [alerts, setAlerts] = useState([]);

  const addAlert = useCallback((alert) => {
    const id = `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const newAlert = {
      id,
      timestamp: new Date(),
      ...alert,
    };

    setAlerts((prev) => [newAlert, ...prev]);

    // Auto-remove non-persistent alerts after 8 seconds (increased from 5)
    if (!alert.persistent) {
      const timer = setTimeout(() => {
        removeAlert(id);
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, []);

  const removeAlert = useCallback((id) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id));
  }, []);

  const clearAlerts = useCallback(() => {
    setAlerts([]);
  }, []);

  const value = {
    alerts,
    addAlert,
    createAlert: addAlert, // Alias for convenience
    removeAlert,
    clearAlerts,
  };

  return <AlertContext.Provider value={value}>{children}</AlertContext.Provider>;
}

export function useAlerts() {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlerts must be used within AlertProvider');
  }
  return context;
}
