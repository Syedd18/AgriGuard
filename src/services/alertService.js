// Alert Service
export const ALERT_SEVERITY = {
  INFO: 'info',
  WARNING: 'warning',
  CRITICAL: 'critical',
  ERROR: 'error',
};

export const ALERT_TYPES = {
  BATTERY_LOW: 'battery_low',
  DRONE_OFFLINE: 'drone_offline',
  MISSION_FAILED: 'mission_failed',
  WEATHER_WARNING: 'weather_warning',
  MAINTENANCE_DUE: 'maintenance_due',
  SYSTEM_ERROR: 'system_error',
  CROP_ANOMALY: 'crop_anomaly',
  SENSOR_MALFUNCTION: 'sensor_malfunction',
};

class AlertService {
  constructor() {
    this.alerts = [];
    this.subscribers = [];
    this.loadFromStorage();
  }

  loadFromStorage() {
    try {
      const stored = localStorage.getItem('agriguard_alerts');
      if (stored) {
        this.alerts = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading alerts from storage:', error);
      this.alerts = [];
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem('agriguard_alerts', JSON.stringify(this.alerts));
    } catch (error) {
      console.error('Error saving alerts to storage:', error);
    }
  }

  createAlert(type, severity, title, message, details = {}) {
    const alert = {
      id: Date.now(),
      type,
      severity,
      title,
      message,
      timestamp: new Date().toISOString(),
      read: false,
      details,
    };

    this.alerts.push(alert);
    
    // Keep only last 500 alerts
    if (this.alerts.length > 500) {
      this.alerts = this.alerts.slice(-500);
    }

    this.saveToStorage();
    this.notifySubscribers(alert);
    return alert;
  }

  getAlerts() {
    return [...this.alerts];
  }

  getUnreadAlerts() {
    return this.alerts.filter(a => !a.read);
  }

  getAlertsByType(type) {
    return this.alerts.filter(a => a.type === type);
  }

  getAlertsBySeverity(severity) {
    return this.alerts.filter(a => a.severity === severity);
  }

  markAsRead(id) {
    const alert = this.alerts.find(a => a.id === id);
    if (alert) {
      alert.read = true;
      this.saveToStorage();
    }
    return alert;
  }

  markAllAsRead() {
    this.alerts.forEach(a => a.read = true);
    this.saveToStorage();
  }

  deleteAlert(id) {
    this.alerts = this.alerts.filter(a => a.id !== id);
    this.saveToStorage();
  }

  clearAllAlerts() {
    this.alerts = [];
    localStorage.removeItem('agriguard_alerts');
  }

  getActiveAlerts() {
    // Alerts from last 24 hours
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    return this.alerts.filter(a => new Date(a.timestamp) > oneDayAgo && !a.read);
  }

  getCriticalAlerts() {
    return this.alerts.filter(a => a.severity === ALERT_SEVERITY.CRITICAL && !a.read);
  }

  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  notifySubscribers(alert) {
    this.subscribers.forEach(callback => callback(alert));
  }

  getAlertStats() {
    return {
      total: this.alerts.length,
      unread: this.getUnreadAlerts().length,
      critical: this.alerts.filter(a => a.severity === ALERT_SEVERITY.CRITICAL).length,
      byType: this.getCountByType(),
      bySeverity: this.getCountBySeverity(),
    };
  }

  getCountByType() {
    return Object.values(ALERT_TYPES).reduce((acc, type) => {
      acc[type] = this.alerts.filter(a => a.type === type).length;
      return acc;
    }, {});
  }

  getCountBySeverity() {
    return Object.values(ALERT_SEVERITY).reduce((acc, severity) => {
      acc[severity] = this.alerts.filter(a => a.severity === severity).length;
      return acc;
    }, {});
  }

  // Common alert creators
  alertBatteryLow(droneId, droneeName, batteryLevel) {
    return this.createAlert(
      ALERT_TYPES.BATTERY_LOW,
      ALERT_SEVERITY.WARNING,
      'Low Battery',
      `${droneeName} battery is at ${batteryLevel}%`,
      { droneId, batteryLevel }
    );
  }

  alertDroneOffline(droneId, droneName) {
    return this.createAlert(
      ALERT_TYPES.DRONE_OFFLINE,
      ALERT_SEVERITY.CRITICAL,
      'Drone Offline',
      `${droneName} has gone offline`,
      { droneId }
    );
  }

  alertMaintenanceDue(droneId, droneName) {
    return this.createAlert(
      ALERT_TYPES.MAINTENANCE_DUE,
      ALERT_SEVERITY.WARNING,
      'Maintenance Due',
      `${droneName} is due for maintenance`,
      { droneId }
    );
  }

  alertCropAnomaly(severity, location, confidence) {
    return this.createAlert(
      ALERT_TYPES.CROP_ANOMALY,
      severity,
      'Crop Anomaly Detected',
      `Anomaly detected at ${location} with ${(confidence * 100).toFixed(1)}% confidence`,
      { location, confidence }
    );
  }

  alertWeatherWarning(warning, impact) {
    return this.createAlert(
      ALERT_TYPES.WEATHER_WARNING,
      ALERT_SEVERITY.WARNING,
      'Weather Warning',
      `${warning} - May impact operations: ${impact}`,
      { warning, impact }
    );
  }

  alertSystemError(error, component) {
    return this.createAlert(
      ALERT_TYPES.SYSTEM_ERROR,
      ALERT_SEVERITY.ERROR,
      'System Error',
      `Error in ${component}: ${error}`,
      { error, component }
    );
  }
}

export const alertService = new AlertService();
