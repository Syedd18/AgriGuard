import { useState, useEffect } from 'react';
import { X, Bell, CheckCircle, AlertCircle, XCircle, Info } from 'lucide-react';
import { useAlerts } from '../context/AlertContext';

const NotificationCenter = ({ isOpen, onClose }) => {
  const { alerts, removeAlert } = useAlerts();

  const getAlertIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={20} className="text-green-500" />;
      case 'error':
        return <XCircle size={20} className="text-red-500" />;
      case 'warning':
        return <AlertCircle size={20} className="text-yellow-500" />;
      default:
        return <Info size={20} className="text-blue-500" />;
    }
  };

  const getAlertBgColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Notification Panel */}
      <div
        className={`fixed top-0 right-0 h-screen w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 z-50 flex flex-col overflow-hidden
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell size={24} className="text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
            {alerts.length > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {alerts.length}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Alerts List */}
        <div className="flex-1 overflow-y-auto">
          {alerts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full p-6 text-center">
              <Bell size={48} className="text-gray-300 mb-3" />
              <p className="text-gray-500">No notifications</p>
              <p className="text-sm text-gray-400 mt-1">All caught up!</p>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border-l-4 ${getAlertBgColor(alert.type)} flex items-start gap-3 animate-fade-in`}
                >
                  <div className="mt-1">{getAlertIcon(alert.type)}</div>
                  <div className="flex-1">
                    {alert.title && (
                      <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                    )}
                    <p className="text-sm text-gray-700 mt-1">{alert.message}</p>
                    {alert.timestamp && (
                      <p className="text-xs text-gray-500 mt-2">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => removeAlert(alert.id)}
                    className="p-1 hover:bg-black/5 rounded transition-colors"
                  >
                    <X size={16} className="text-gray-400" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {alerts.length > 0 && (
          <div className="border-t border-gray-200 px-6 py-3 bg-gray-50">
            <button
              onClick={() => {
                alerts.forEach((alert) => removeAlert(alert.id));
              }}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Clear All
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default NotificationCenter;
