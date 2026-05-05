// Activity types
export const ACTIVITY_TYPES = {
  LOGIN: 'login',
  LOGOUT: 'logout',
  VIEW: 'view',
  CREATE: 'create',
  EDIT: 'edit',
  DELETE: 'delete',
  UPLOAD: 'upload',
  DOWNLOAD: 'download',
  PERMISSION_CHANGE: 'permission_change',
  ALERT: 'alert',
  IMAGE_UPLOADED: 'upload',
  ANALYSIS_RUN: 'view',
  ANOMALY_DETECTED: 'alert',
};

class ActivityLogService {
  constructor() {
    this.activities = [];
    this.loadFromStorage();
  }

  loadFromStorage() {
    try {
      const stored = localStorage.getItem('agriguard_activities');
      if (stored) {
        this.activities = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading activities from storage:', error);
      this.activities = [];
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem('agriguard_activities', JSON.stringify(this.activities));
    } catch (error) {
      console.error('Error saving activities to storage:', error);
    }
  }

  logActivity(type, description, details = {}) {
    const activity = {
      id: Date.now(),
      type,
      description,
      user: details.user || 'System',
      timestamp: new Date().toISOString(),
      ipAddress: details.ipAddress || 'N/A',
      metadata: details.metadata || {},
    };

    this.activities.push(activity);
    
    // Keep only last 1000 activities
    if (this.activities.length > 1000) {
      this.activities = this.activities.slice(-1000);
    }

    this.saveToStorage();
    return activity;
  }

  getAllActivities() {
    return [...this.activities];
  }

  getActivitiesByType(type) {
    return this.activities.filter(a => a.type === type);
  }

  getActivitiesByUser(user) {
    return this.activities.filter(a => a.user === user);
  }

  getActivitiesSince(date) {
    const since = new Date(date).getTime();
    return this.activities.filter(a => new Date(a.timestamp).getTime() >= since);
  }

  getRecentActivities(limit = 50) {
    return this.activities.slice(-limit).reverse();
  }

  exportToCSV() {
    if (this.activities.length === 0) {
      return 'No activities to export';
    }

    const headers = ['ID', 'Type', 'Description', 'User', 'Timestamp', 'IP Address'];
    const rows = this.activities.map(a => [
      a.id,
      a.type,
      `"${a.description}"`,
      a.user,
      a.timestamp,
      a.ipAddress,
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.join(',')),
    ].join('\n');

    return csv;
  }

  clearAllActivities() {
    this.activities = [];
    localStorage.removeItem('agriguard_activities');
  }

  deleteActivity(id) {
    this.activities = this.activities.filter(a => a.id !== id);
    this.saveToStorage();
  }

  getStatistics() {
    return {
      total: this.activities.length,
      byType: this.getCountByType(),
      byUser: this.getCountByUser(),
      today: this.getActivitiesFromToday().length,
    };
  }

  getCountByType() {
    return Object.values(ACTIVITY_TYPES).reduce((acc, type) => {
      acc[type] = this.activities.filter(a => a.type === type).length;
      return acc;
    }, {});
  }

  getCountByUser() {
    return this.activities.reduce((acc, activity) => {
      acc[activity.user] = (acc[activity.user] || 0) + 1;
      return acc;
    }, {});
  }

  getActivitiesFromToday() {
    const today = new Date().toDateString();
    return this.activities.filter(a => new Date(a.timestamp).toDateString() === today);
  }
}

export const activityLogService = new ActivityLogService();
