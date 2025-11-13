import React, { useState, useEffect } from 'react';
import Layout from '../Layout/Layout'; // <-- 1. TAMBAHKAN IMPORT INI

const Monitoring = () => {
  const [systemStatus, setSystemStatus] = useState({
    cpu: 45,
    memory: 68,
    storage: 72,
    uptime: '99.9%',
    activeUsers: 234,
    errorRate: 0.05,
  });

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', message: 'High memory usage detected', time: '5 mins ago' },
    { id: 2, type: 'error', message: 'Database connection timeout', time: '15 mins ago' },
    { id: 3, type: 'info', message: 'System backup completed', time: '1 hour ago' },
  ]);

  const getStatusColor = (value) => {
    if (value < 60) return 'text-green-600';
    if (value < 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'info':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    // 2. BUNGKUS KONTEN DENGAN <Layout>
    <Layout>
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">System Monitoring</h1>

        {/* System Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-500 mb-2">CPU Usage</h3>
            <div className="flex items-baseline">
              <span className={`text-2xl font-bold ${getStatusColor(systemStatus.cpu)}`}>{systemStatus.cpu}%</span>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div className={`h-2 rounded-full ${systemStatus.cpu < 60 ? 'bg-green-500' : systemStatus.cpu < 80 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${systemStatus.cpu}%` }} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Memory Usage</h3>
            <div className="flex items-baseline">
              <span className={`text-2xl font-bold ${getStatusColor(systemStatus.memory)}`}>{systemStatus.memory}%</span>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div className={`h-2 rounded-full ${systemStatus.memory < 60 ? 'bg-green-500' : systemStatus.memory < 80 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${systemStatus.memory}%` }} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Active Users</h3>
            <span className="text-2xl font-bold text-blue-600">{systemStatus.activeUsers}</span>
            <p className="text-sm text-gray-500 mt-1">Current online users</p>
          </div>
        </div>

        {/* System Alerts */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Alerts</h2>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className={`p-4 rounded-lg ${getAlertColor(alert.type)} flex justify-between items-center`}>
                <span>{alert.message}</span>
                <span className="text-sm text-gray-500">{alert.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Monitoring;