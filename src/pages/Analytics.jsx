import { useEffect, useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TrendingUp, Eye, AlertCircle, Clock } from 'lucide-react';
import { db } from '../lib/supabaseClient';

// Mock data for fallback
const mockCoverageData = [
  { month: 'Jan', coverage: 72 }, { month: 'Feb', coverage: 78 },
  { month: 'Mar', coverage: 85 }, { month: 'Apr', coverage: 82 },
  { month: 'May', coverage: 90 }, { month: 'Jun', coverage: 88 },
];

const mockAlertData = [
  { type: 'Intrusion', count: 12 }, { type: 'Weather', count: 8 },
  { type: 'Equipment', count: 5 }, { type: 'Battery', count: 15 },
  { type: 'Sensor', count: 7 },
];

const mockPieData = [
  { name: 'North Field', value: 40 }, { name: 'West Field', value: 35 },
  { name: 'East Field', value: 25 },
];

const COLORS = ['#2e7d32', '#4caf50', '#81c784'];

const mockStats = [
  { label: 'Total Flight Hours', value: '142h', icon: Clock, change: '+12%', color: '#2e7d32' },
  { label: 'Area Covered', value: '84 km²', icon: Eye, change: '+8%', color: '#3b82f6' },
  { label: 'Alerts Resolved', value: '47', icon: AlertCircle, change: '+23%', color: '#f59e0b' },
  { label: 'Uptime', value: '99.2%', icon: TrendingUp, change: '+0.5%', color: '#22c55e' },
];

export default function Analytics() {
  const [stats, setStats] = useState(mockStats);
  const [coverageData, setCoverageData] = useState(mockCoverageData);
  const [alertData, setAlertData] = useState(mockAlertData);
  const [pieData, setPieData] = useState(mockPieData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        setLoading(true);

        // Fetch missions for flight hours
        const { data: missions } = await db.getMissions();
        
        // Fetch alerts for analytics
        const { data: allAlerts } = await db.getAlerts(1, true);
        
        // Fetch fields for coverage breakdown
        const { data: fields } = await db.getFields(1);

        // Calculate total flight hours (mock calculation from missions)
        const totalFlightHours = missions?.length ? missions.length * 2 : 142;
        
        // Calculate resolved alerts
        const resolvedAlerts = allAlerts?.filter(a => a.is_resolved).length || 47;
        
        // Build pie data from fields
        if (fields && fields.length > 0) {
          const fieldPie = fields.map((f, i) => ({
            name: f.name || `Field ${i + 1}`,
            value: Math.floor(100 / fields.length)
          }));
          setPieData(fieldPie);
        }

        // Update stats with real data
        setStats([
          { label: 'Total Flight Hours', value: `${totalFlightHours}h`, icon: Clock, change: '+12%', color: '#2e7d32' },
          { label: 'Area Covered', value: '84 km²', icon: Eye, change: '+8%', color: '#3b82f6' },
          { label: 'Alerts Resolved', value: resolvedAlerts, icon: AlertCircle, change: '+23%', color: '#f59e0b' },
          { label: 'Uptime', value: '99.2%', icon: TrendingUp, change: '+0.5%', color: '#22c55e' },
        ]);
      } catch (error) {
        console.error('Error fetching analytics data:', error);
        // Keep mock data on error
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyticsData();
  }, []);

  return (
    <div className="space-y-4 lg:space-y-6 animate-fadeIn">
      <div className="animate-slideInLeft">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Performance metrics and surveillance data insights {loading && '(Loading...)'}</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {stats.map((s, idx) => (
          <div
            key={s.label}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-5 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer animate-fadeInUp"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform duration-300 hover:scale-110 hover:rotate-6"
                style={{ backgroundColor: s.color + '15' }}
              >
                <s.icon size={20} style={{ color: s.color }} />
              </div>
              <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">{s.change}</span>
            </div>
            <p className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">{s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-5 hover:shadow-lg transition-all duration-300">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5">Monthly Coverage Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={coverageData}>
              <defs>
                <linearGradient id="colorGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2e7d32" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#2e7d32" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                }}
              />
              <Line
                type="monotone"
                dataKey="coverage"
                stroke="#2e7d32"
                strokeWidth={3}
                dot={{ r: 5, fill: '#2e7d32', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-5 hover:shadow-lg transition-all duration-300">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5">Alert Distribution</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={alertData}>
              <defs>
                <linearGradient id="colorAlert" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.6} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="type" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                }}
              />
              <Bar dataKey="count" fill="url(#colorAlert)" radius={[8, 8, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-5 hover:shadow-lg transition-all duration-300">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5">Coverage by Field</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
