import React, { useState, useEffect, useContext } from 'react';
import Layout from '../Layout/Layout';
import { AuthContext } from '../../context/AuthContext';
import { 
  Users, TrendingUp, Database, Server, 
  Download, Upload, BarChart3, Shield,
  Calendar, FileText, Bell, Settings
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('monthly');

  // Data dummy untuk admin
  const statsData = {
    totalUsers: { value: 1250, change: '+12%' },
    activeParticipants: { value: 890, change: '+5%' },
    coordinators: { value: 15, change: '+2%' },
    systemUptime: { value: 99.9, change: '+0.1%' },
    storageUsage: { value: 65, change: '+15%' },
    pendingRequests: { value: 23, change: '-8%' }
  };

  const systemMetrics = [
    { name: 'CPU Usage', value: 45, max: 100, color: 'bg-blue-500' },
    { name: 'Memory', value: 68, max: 100, color: 'bg-green-500' },
    { name: 'Disk Space', value: 75, max: 100, color: 'bg-purple-500' },
    { name: 'Network', value: 32, max: 100, color: 'bg-orange-500' },
  ];

  const recentActivities = [
    { 
      id: 1, 
      type: 'user', 
      action: 'User baru terdaftar', 
      details: 'Ahmad Fauzi (PES045)',
      time: '10 menit lalu',
      severity: 'info'
    },
    { 
      id: 2, 
      type: 'system', 
      action: 'Backup database berhasil', 
      details: 'Backup otomatis harian',
      time: '2 jam lalu',
      severity: 'success'
    },
    { 
      id: 3, 
      type: 'security', 
      action: 'Percobaan login gagal', 
      details: 'IP: 192.168.1.100',
      time: '5 jam lalu',
      severity: 'warning'
    },
    { 
      id: 4, 
      type: 'maintenance', 
      action: 'Update sistem selesai', 
      details: 'Versi 2.1.0 deployed',
      time: '1 hari lalu',
      severity: 'info'
    },
  ];

  const quickStats = [
    { label: 'Batch Aktif', value: '8', icon: Calendar, color: 'blue' },
    { label: 'Modul', value: '24', icon: FileText, color: 'green' },
    { label: 'Laporan', value: '156', icon: BarChart3, color: 'purple' },
    { label: 'Notifikasi', value: '42', icon: Bell, color: 'orange' },
  ];

  useEffect(() => {
    // Simulasi loading data
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const StatCard = ({ icon: Icon, title, value, subtitle, color, trend }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 mb-2">{value}</h3>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      {trend && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <span className={`text-sm font-medium ${trend.startsWith('+') ? 'text-green-600' : trend.startsWith('-') ? 'text-red-600' : 'text-gray-600'}`}>
            {trend.startsWith('+') ? '↑' : trend.startsWith('-') ? '↓' : ''} {trend}
          </span>
          <span className="text-sm text-gray-500 ml-2">dari bulan lalu</span>
        </div>
      )}
    </div>
  );

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'success': return 'text-green-600 bg-green-50 border-green-200';
      case 'warning': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'error': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'user': return <Users className="w-5 h-5" />;
      case 'system': return <Server className="w-5 h-5" />;
      case 'security': return <Shield className="w-5 h-5" />;
      case 'maintenance': return <Settings className="w-5 h-5" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">
            Selamat Datang, {user?.full_name}! 👋
          </h1>
          <p className="text-blue-100">
            Kelola sistem secara keseluruhan dan pantau performa platform.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClass = {
              blue: 'text-blue-600 bg-blue-50',
              green: 'text-green-600 bg-green-50',
              purple: 'text-purple-600 bg-purple-50',
              orange: 'text-orange-600 bg-orange-50'
            }[stat.color];

            return (
              <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                  </div>
                  <div className={`p-2 rounded-lg ${colorClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            icon={Users}
            title="Total Pengguna"
            value={statsData.totalUsers.value.toLocaleString()}
            subtitle="Semua pengguna terdaftar"
            color="bg-gradient-to-br from-blue-500 to-blue-600"
            trend={statsData.totalUsers.change}
          />
          <StatCard
            icon={TrendingUp}
            title="Peserta Aktif"
            value={statsData.activeParticipants.value.toLocaleString()}
            subtitle="Peserta dalam program aktif"
            color="bg-gradient-to-br from-green-500 to-green-600"
            trend={statsData.activeParticipants.change}
          />
          <StatCard
            icon={Users}
            title="Koordinator"
            value={statsData.coordinators.value}
            subtitle="Staff koordinator aktif"
            color="bg-gradient-to-br from-purple-500 to-purple-600"
            trend={statsData.coordinators.change}
          />
          <StatCard
            icon={Server}
            title="Uptime Sistem"
            value={`${statsData.systemUptime.value}%`}
            subtitle="Ketersediaan sistem"
            color="bg-gradient-to-br from-orange-500 to-orange-600"
            trend={statsData.systemUptime.change}
          />
          <StatCard
            icon={Database}
            title="Penyimpanan"
            value={`${statsData.storageUsage.value}%`}
            subtitle="Kapasitas terpakai"
            color="bg-gradient-to-br from-red-500 to-red-600"
            trend={statsData.storageUsage.change}
          />
          <StatCard
            icon={Bell}
            title="Permintaan Tertunda"
            value={statsData.pendingRequests.value}
            subtitle="Menunggu persetujuan"
            color="bg-gradient-to-br from-gray-500 to-gray-600"
            trend={statsData.pendingRequests.change}
          />
        </div>

        {/* System Metrics and Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* System Metrics */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Metrik Sistem</h2>
              <Server className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {systemMetrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-700">{metric.name}</span>
                    <span className="text-gray-500">{metric.value}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${metric.color} transition-all duration-300`}
                      style={{ width: `${metric.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Activities */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Aktivitas Sistem</h2>
              <Bell className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0 mt-1">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600 mt-1">{activity.details}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className={`text-xs px-2 py-1 rounded-full border ${getSeverityColor(activity.severity)}`}>
                        {activity.severity}
                      </span>
                      <span className="text-xs text-gray-400">{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Aksi Administratif</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="flex flex-col items-center space-y-2 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200">
              <Users className="w-6 h-6 text-blue-600" />
              <span className="font-medium text-blue-700 text-sm text-center">Kelola Pengguna</span>
            </button>
            <button className="flex flex-col items-center space-y-2 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-200">
              <Database className="w-6 h-6 text-green-600" />
              <span className="font-medium text-green-700 text-sm text-center">Backup Data</span>
            </button>
            <button className="flex flex-col items-center space-y-2 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200">
              <BarChart3 className="w-6 h-6 text-purple-600" />
              <span className="font-medium text-purple-700 text-sm text-center">Laporan Sistem</span>
            </button>
            <button className="flex flex-col items-center space-y-2 p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors border border-orange-200">
              <Settings className="w-6 h-6 text-orange-600" />
              <span className="font-medium text-orange-700 text-sm text-center">Pengaturan</span>
            </button>
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Status Sistem</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2"></div>
              <p className="font-medium text-green-700">Semua Sistem Normal</p>
              <p className="text-sm text-green-600 mt-1">Tidak ada masalah</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-2xl font-bold text-blue-600">99.9%</p>
              <p className="font-medium text-blue-700">Uptime</p>
              <p className="text-sm text-blue-600 mt-1">30 hari terakhir</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-2xl font-bold text-gray-600">24/7</p>
              <p className="font-medium text-gray-700">Monitoring</p>
              <p className="text-sm text-gray-600 mt-1">Aktif</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;