/**
 * AlertDisplay Component
 * Shows real-time alert toasts at the top of the page
 * Displays all alerts with auto-dismiss after 8 seconds
 */

import React from 'react';
import { AlertTriangle, CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useAlerts } from '../context/AlertContext';

export default function AlertDisplay() {
  const { alerts, removeAlert } = useAlerts();

  const getAlertStyles = (severity) => {
    switch (severity) {
      case 'success':
        return 'bg-green-50 border-green-300 text-green-900';
      case 'error':
        return 'bg-red-50 border-red-300 text-red-900';
      case 'warning':
        return 'bg-yellow-50 border-yellow-300 text-yellow-900';
      case 'info':
      default:
        return 'bg-blue-50 border-blue-300 text-blue-900';
    }
  };

  const getIcon = (severity) => {
    switch (severity) {
      case 'success':
        return <CheckCircle className="text-green-600" size={24} />;
      case 'error':
        return <AlertTriangle className="text-red-600" size={24} />;
      case 'warning':
        return <AlertCircle className="text-yellow-600" size={24} />;
      case 'info':
      default:
        return <Info className="text-blue-600" size={24} />;
    }
  };

  if (alerts.length === 0) return null;

  return (
    <div className="fixed top-0 right-0 z-50 p-4 space-y-3 pointer-events-none max-w-md">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`${getAlertStyles(alert.severity)} border rounded-lg p-4 shadow-2xl flex gap-4 items-start pointer-events-auto animate-slideIn`}
          role="alert"
        >
          <div className="shrink-0 mt-0.5">{getIcon(alert.severity)}</div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-sm">{alert.title}</h3>
            <p className="text-xs mt-1 opacity-90">{alert.message}</p>
            {alert.type && <p className="text-xs mt-2 opacity-75">Type: {alert.type}</p>}
          </div>
          <button
            onClick={() => removeAlert(alert.id)}
            className="shrink-0 text-gray-400 hover:text-gray-600 transition ml-2"
            aria-label="Dismiss alert"
          >
            <X size={18} />
          </button>
        </div>
      ))}
    </div>
  );
}
