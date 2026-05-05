import { createClient } from '@supabase/supabase-js';

// Get Supabase credentials from environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate that credentials are provided
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase credentials. Please check your .env.local file.');
}

// Create and export the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Export helper functions for common operations
export const db = {
  // User operations
  async getUser(userId) {
    const { data, error } = await supabase
      .from('USER')
      .select('*')
      .eq('user_id', userId)
      .single();
    return { data, error };
  },

  async createUser(userData) {
    const { data, error } = await supabase
      .from('USER')
      .insert([userData])
      .select();
    return { data, error };
  },

  // Drone operations
  async getAllDrones() {
    const { data, error } = await supabase
      .from('DRONE')
      .select('*')
      .order('created_at', { ascending: false });
    return { data, error };
  },

  async getDrone(droneId) {
    const { data, error } = await supabase
      .from('DRONE')
      .select('*')
      .eq('drone_id', droneId)
      .single();
    return { data, error };
  },

  async createDrone(droneData) {
    const { data, error } = await supabase
      .from('DRONE')
      .insert([droneData])
      .select();
    return { data, error };
  },

  async updateDrone(droneId, droneData) {
    const { data, error } = await supabase
      .from('DRONE')
      .update(droneData)
      .eq('drone_id', droneId)
      .select();
    return { data, error };
  },

  // Mission operations
  async getMissions(droneId = null) {
    let query = supabase
      .from('MISSION')
      .select('*')
      .order('start_time', { ascending: false });
    
    if (droneId) {
      query = query.eq('drone_id', droneId);
    }
    
    const { data, error } = await query;
    return { data, error };
  },

  async getMission(missionId) {
    const { data, error } = await supabase
      .from('MISSION')
      .select('*')
      .eq('mission_id', missionId)
      .single();
    return { data, error };
  },

  async createMission(missionData) {
    const { data, error } = await supabase
      .from('MISSION')
      .insert([missionData])
      .select();
    return { data, error };
  },

  async updateMission(missionId, missionData) {
    const { data, error } = await supabase
      .from('MISSION')
      .update(missionData)
      .eq('mission_id', missionId)
      .select();
    return { data, error };
  },

  // Sensor data operations
  async getSensorData(droneId, limit = 100) {
    const { data, error } = await supabase
      .from('SENSOR_DATA')
      .select('*')
      .eq('drone_id', droneId)
      .order('timestamp', { ascending: false })
      .limit(limit);
    return { data, error };
  },

  async addSensorData(sensorData) {
    const { data, error } = await supabase
      .from('SENSOR_DATA')
      .insert([sensorData])
      .select();
    return { data, error };
  },

  // Camera feed operations
  async getCameraFeeds(droneId) {
    const { data, error } = await supabase
      .from('CAMERA_FEED')
      .select('*')
      .eq('drone_id', droneId);
    return { data, error };
  },

  async addCameraFeed(feedData) {
    const { data, error } = await supabase
      .from('CAMERA_FEED')
      .insert([feedData])
      .select();
    return { data, error };
  },

  // Notification operations
  async getNotifications(userId) {
    const { data, error } = await supabase
      .from('NOTIFICATION')
      .select('*')
      .eq('user_id', userId)
      .order('timestamp', { ascending: false });
    return { data, error };
  },

  async createNotification(notificationData) {
    const { data, error } = await supabase
      .from('NOTIFICATION')
      .insert([notificationData])
      .select();
    return { data, error };
  },

  async markNotificationAsRead(notificationId) {
    const { data, error } = await supabase
      .from('NOTIFICATION')
      .update({ read: true })
      .eq('notification_id', notificationId)
      .select();
    return { data, error };
  },

  // Farm operations
  async getAllFarms() {
    const { data, error } = await supabase
      .from('FARM')
      .select('*')
      .order('created_at', { ascending: false });
    return { data, error };
  },

  async getFarm(farmId) {
    const { data, error } = await supabase
      .from('FARM')
      .select('*')
      .eq('farm_id', farmId)
      .single();
    return { data, error };
  },

  async createFarm(farmData) {
    const { data, error } = await supabase
      .from('FARM')
      .insert([farmData])
      .select();
    return { data, error };
  },

  async updateFarm(farmId, farmData) {
    const { data, error } = await supabase
      .from('FARM')
      .update(farmData)
      .eq('farm_id', farmId)
      .select();
    return { data, error };
  },

  // Field operations
  async getFields(farmId) {
    const { data, error } = await supabase
      .from('FIELD')
      .select('*')
      .eq('farm_id', farmId)
      .order('created_at', { ascending: false });
    return { data, error };
  },

  async getField(fieldId) {
    const { data, error } = await supabase
      .from('FIELD')
      .select('*')
      .eq('field_id', fieldId)
      .single();
    return { data, error };
  },

  async createField(fieldData) {
    const { data, error } = await supabase
      .from('FIELD')
      .insert([fieldData])
      .select();
    return { data, error };
  },

  async updateField(fieldId, fieldData) {
    const { data, error } = await supabase
      .from('FIELD')
      .update(fieldData)
      .eq('field_id', fieldId)
      .select();
    return { data, error };
  },

  // Crop operations
  async getCrops(fieldId) {
    const { data, error } = await supabase
      .from('CROP')
      .select('*')
      .eq('field_id', fieldId)
      .order('planting_date', { ascending: false });
    return { data, error };
  },

  async getCrop(cropId) {
    const { data, error } = await supabase
      .from('CROP')
      .select('*')
      .eq('crop_id', cropId)
      .single();
    return { data, error };
  },

  async createCrop(cropData) {
    const { data, error } = await supabase
      .from('CROP')
      .insert([cropData])
      .select();
    return { data, error };
  },

  async updateCrop(cropId, cropData) {
    const { data, error } = await supabase
      .from('CROP')
      .update(cropData)
      .eq('crop_id', cropId)
      .select();
    return { data, error };
  },

  // Weather operations
  async getWeatherData(farmId, limit = 100) {
    const { data, error } = await supabase
      .from('WEATHER')
      .select('*')
      .eq('farm_id', farmId)
      .order('timestamp', { ascending: false })
      .limit(limit);
    return { data, error };
  },

  async addWeatherData(weatherData) {
    const { data, error } = await supabase
      .from('WEATHER')
      .insert([weatherData])
      .select();
    return { data, error };
  },

  // Alert operations
  async getAlerts(farmId, includeResolved = false) {
    let query = supabase
      .from('ALERT')
      .select('*')
      .eq('farm_id', farmId)
      .order('timestamp', { ascending: false });
    
    if (!includeResolved) {
      query = query.eq('is_resolved', false);
    }
    
    const { data, error } = await query;
    return { data, error };
  },

  async createAlert(alertData) {
    const { data, error } = await supabase
      .from('ALERT')
      .insert([alertData])
      .select();
    return { data, error };
  },

  async resolveAlert(alertId) {
    const { data, error } = await supabase
      .from('ALERT')
      .update({ is_resolved: true, resolved_at: new Date().toISOString() })
      .eq('alert_id', alertId)
      .select();
    return { data, error };
  },

  // Maintenance operations
  async getMaintenanceRecords(droneId) {
    const { data, error } = await supabase
      .from('MAINTENANCE')
      .select('*')
      .eq('drone_id', droneId)
      .order('scheduled_date', { ascending: false });
    return { data, error };
  },

  async createMaintenance(maintenanceData) {
    const { data, error } = await supabase
      .from('MAINTENANCE')
      .insert([maintenanceData])
      .select();
    return { data, error };
  },

  async updateMaintenance(maintenanceId, maintenanceData) {
    const { data, error } = await supabase
      .from('MAINTENANCE')
      .update(maintenanceData)
      .eq('maintenance_id', maintenanceId)
      .select();
    return { data, error };
  },

  // Equipment operations
  async getAllEquipment(farmId = null) {
    let query = supabase
      .from('EQUIPMENT')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (farmId) {
      query = query.eq('farm_id', farmId);
    }
    
    const { data, error } = await query;
    return { data, error };
  },

  async addEquipment(equipmentData) {
    const { data, error } = await supabase
      .from('EQUIPMENT')
      .insert([equipmentData])
      .select();
    return { data, error };
  },

  async updateEquipment(equipmentId, equipmentData) {
    const { data, error } = await supabase
      .from('EQUIPMENT')
      .update(equipmentData)
      .eq('equipment_id', equipmentId)
      .select();
    return { data, error };
  },

  // Activity log operations
  async getActivityLog(userId = null, limit = 100) {
    let query = supabase
      .from('ACTIVITY_LOG')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(limit);
    
    if (userId) {
      query = query.eq('user_id', userId);
    }
    
    const { data, error } = await query;
    return { data, error };
  },

  async logActivity(activityData) {
    const { data, error } = await supabase
      .from('ACTIVITY_LOG')
      .insert([activityData])
      .select();
    return { data, error };
  },

  // Waypoint operations
  async getWaypoints(missionId) {
    const { data, error } = await supabase
      .from('WAYPOINT')
      .select('*')
      .eq('mission_id', missionId)
      .order('sequence_number', { ascending: true });
    return { data, error };
  },

  async createWaypoint(waypointData) {
    const { data, error } = await supabase
      .from('WAYPOINT')
      .insert([waypointData])
      .select();
    return { data, error };
  },

  async updateWaypoint(waypointId, waypointData) {
    const { data, error } = await supabase
      .from('WAYPOINT')
      .update(waypointData)
      .eq('waypoint_id', waypointId)
      .select();
    return { data, error };
  },

  // Report operations
  async getReports(farmId = null) {
    let query = supabase
      .from('REPORT')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (farmId) {
      query = query.eq('farm_id', farmId);
    }
    
    const { data, error } = await query;
    return { data, error };
  },

  async createReport(reportData) {
    const { data, error } = await supabase
      .from('REPORT')
      .insert([reportData])
      .select();
    return { data, error };
  },

  async updateReport(reportId, reportData) {
    const { data, error } = await supabase
      .from('REPORT')
      .update(reportData)
      .eq('report_id', reportId)
      .select();
    return { data, error };
  },

  // Real-time subscriptions
  subscribeToTable(tableName, callback) {
    return supabase
      .channel(`${tableName}-changes`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: tableName,
        },
        (payload) => callback(payload)
      )
      .subscribe();
  },
};
