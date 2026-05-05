import { useState } from 'react';
import { AlertTriangle, Activity, Cpu, Database, Wifi } from 'lucide-react';

export default function SystemMonitoring() {
  const [metrics] = useState({
    cpu: 42,
    memory: 68,
    storage: 71,
    network: 85,
  });

  const [alerts] = useState([
    { id: 1, severity: 'warning', message: 'Memory usage above 60%', time: '5m ago' },
    { id: 2, severity: 'info', message: 'Last backup completed successfully', time: '2h ago' },
    { id: 3, severity: 'error', message: 'Drone-04 connection lost', time: '15m ago' },
  ]);

  const getHealthStatus = (value) => {
    if (value > 80) return { status: 'critical', color: 'text-red-600', bg: 'bg-red-50' };
    if (value > 60) return { status: 'warning', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    return { status: 'healthy', color: 'text-green-600', bg: 'bg-green-50' };
  };

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">🖥️ System Monitoring</h1>
        <p className="text-gray-600">Monitor system health and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* CPU Usage */}
        <div className={`${getHealthStatus(metrics.cpu).bg} rounded-xl p-6 border border-gray-200`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">CPU Usage</h3>
            <Cpu className={`w-5 h-5 ${getHealthStatus(metrics.cpu).color}`} />
          </div>
          <div className="text-3xl font-bold mb-3">{metrics.cpu}%</div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${getHealthStatus(metrics.cpu).color.replace('text', 'bg')}`}
              style={{ width: `${metrics.cpu}%` }}
            />
          </div>
        </div>

        {/* Memory Usage */}
        <div className={`${getHealthStatus(metrics.memory).bg} rounded-xl p-6 border border-gray-200`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Memory</h3>
            <Activity className={`w-5 h-5 ${getHealthStatus(metrics.memory).color}`} />
          </div>
          <div className="text-3xl font-bold mb-3">{metrics.memory}%</div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${getHealthStatus(metrics.memory).color.replace('text', 'bg')}`}
              style={{ width: `${metrics.memory}%` }}
            />
          </div>
        </div>

        {/* Storage */}
        <div className={`${getHealthStatus(metrics.storage).bg} rounded-xl p-6 border border-gray-200`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Storage</h3>
            <Database className={`w-5 h-5 ${getHealthStatus(metrics.storage).color}`} />
          </div>
          <div className="text-3xl font-bold mb-3">{metrics.storage}%</div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${getHealthStatus(metrics.storage).color.replace('text', 'bg')}`}
              style={{ width: `${metrics.storage}%` }}
            />
          </div>
        </div>

        {/* Network */}
        <div className={`${getHealthStatus(metrics.network).bg} rounded-xl p-6 border border-gray-200`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Network</h3>
            <Wifi className={`w-5 h-5 ${getHealthStatus(metrics.network).color}`} />
          </div>
          <div className="text-3xl font-bold mb-3">{metrics.network}%</div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${getHealthStatus(metrics.network).color.replace('text', 'bg')}`}
              style={{ width: `${metrics.network}%` }}
            />
          </div>
        </div>
      </div>

      {/* System Alerts */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-orange-600" />
          <h2 className="text-lg font-semibold text-gray-900">System Alerts</h2>
        </div>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div key={alert.id} className={`p-3 rounded-lg flex items-start gap-3 ${
              alert.severity === 'error' ? 'bg-red-50 border border-red-200' :
              alert.severity === 'warning' ? 'bg-yellow-50 border border-yellow-200' :
              'bg-blue-50 border border-blue-200'
            }`}>
              <div className={`w-2 h-2 rounded-full mt-2 ${
                alert.severity === 'error' ? 'bg-red-600' :
                alert.severity === 'warning' ? 'bg-yellow-600' :
                'bg-blue-600'
              }`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                <p className="text-xs text-gray-600">{alert.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Info */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">System Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">System Uptime</p>
            <p className="font-medium text-gray-900">45 days, 12 hours</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">Last Backup</p>
            <p className="font-medium text-gray-900">2 hours ago</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">Active Connections</p>
            <p className="font-medium text-gray-900">8 devices</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">Data Processed</p>
            <p className="font-medium text-gray-900">2.4 GB today</p>
          </div>
        </div>
      </div>
    </div>
  );
}
