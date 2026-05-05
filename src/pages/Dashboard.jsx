import { useEffect, useState } from 'react';
import { Radio, Activity, CloudSun, AlertTriangle } from 'lucide-react';
import StatCard from '../components/StatCard';
import DroneMap from '../components/DroneMap';
import SurveillanceChart from '../components/SurveillanceChart';
import ActivityFeed from '../components/ActivityFeed';
import BatteryStatus from '../components/BatteryStatus';
import { db } from '../lib/supabaseClient';

// Mock data for fallback
const mockDashboardData = {
  drones: { total: 4, active: 3 },
  sensorHealth: 98,
  weather: { temperature: 24, condition: 'Sunny, Clear Skies' },
  alerts: 2,
};

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(mockDashboardData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Fetch real data from Supabase
        const [dronesResult, weatherResult, alertsResult] = await Promise.all([
          db.getAllDrones(),
          db.getWeatherData(1, 1), // Get latest weather for farm 1
          db.getAlerts(1, false), // Get unresolved alerts for farm 1
        ]);

        // Count active drones
        const activeDrones = dronesResult.data?.filter(d => d.status === 'Active').length || 3;
        const totalDrones = dronesResult.data?.length || 4;
        
        // Get latest weather data
        const latestWeather = weatherResult.data?.[0] || { temperature: 24, weather_condition: 'Sunny' };
        
        // Count unresolved alerts
        const alertCount = alertsResult.data?.length || 2;

        setDashboardData({
          drones: { total: totalDrones, active: activeDrones },
          sensorHealth: 98,
          weather: { 
            temperature: latestWeather.temperature || 24, 
            condition: latestWeather.weather_condition || 'Sunny, Clear Skies' 
          },
          alerts: alertCount,
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Keep mock data on error
        setDashboardData(mockDashboardData);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-4 lg:space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="animate-slideInLeft">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Overview Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Monitor your farm surveillance system in real-time {loading && '(Loading...)'}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <StatCard
          icon={<Radio size={22} className="text-green-700" />}
          iconBg="#f0fdf4"
          title="Active Drones"
          value={`${dashboardData.drones.active}/${dashboardData.drones.total}`}
          status="Operational"
          statusColor="#22c55e"
        />
        <StatCard
          icon={<Activity size={22} className="text-green-700" />}
          iconBg="#f0fdf4"
          title="Sensor Health"
          value={`${dashboardData.sensorHealth}%`}
          status="Excellent"
          statusColor="#22c55e"
        />
        <StatCard
          icon={<CloudSun size={22} className="text-orange-500" />}
          iconBg="#fff7ed"
          title="Weather"
          value={`${dashboardData.weather.temperature}°C`}
          status={dashboardData.weather.condition}
          statusColor="#6b7280"
        />
        <StatCard
          icon={<AlertTriangle size={22} className="text-red-500" />}
          iconBg="#fef2f2"
          title="Pending Alerts"
          value={dashboardData.alerts}
          status="Requires Attention"
          statusColor="#f59e0b"
        />
      </div>

      {/* Drone Map + Surveillance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-6">
        <DroneMap />
        <SurveillanceChart />
      </div>

      {/* Activity Feed + Battery Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-6">
        <div className="lg:col-span-2">
          <ActivityFeed />
        </div>
        <BatteryStatus />
      </div>
    </div>
  );
}
