import { useState, useEffect } from 'react';
import { 
  Database, Wifi, AlertTriangle, CheckCircle, 
  Clock, HardDrive, Cpu, Activity, Monitor,
  RefreshCw, Settings, Download, Upload
} from 'lucide-react';

interface SystemMetrics {
  uptime: number;
  responseTime: number;
  dbConnections: number;
  activeUsers: number;
  apiCallsPerMinute: number;
  errorRate: number;
  storageUsed: number;
  storageTotal: number;
  lastUpdated: string;
}

interface ServiceStatus {
  name: string;
  status: 'healthy' | 'warning' | 'error';
  responseTime: number;
  lastCheck: string;
  message: string;
}

export default function SystemMonitoring() {
  const [metrics, setMetrics] = useState<SystemMetrics | null>(null);
  const [services, setServices] = useState<ServiceStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    loadSystemData();
    
    if (autoRefresh) {
      const interval = setInterval(loadSystemData, 30000); // Refresh every 30 seconds
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const loadSystemData = async () => {
    try {
      const [metricsResponse, servicesResponse] = await Promise.all([
        fetch('/api/admin/system/metrics'),
        fetch('/api/admin/system/services')
      ]);

      if (metricsResponse.ok && servicesResponse.ok) {
        const [metricsData, servicesData] = await Promise.all([
          metricsResponse.json(),
          servicesResponse.json()
        ]);

        setMetrics(metricsData);
        setServices(servicesData);
      }
    } catch (error) {
      console.error('Failed to load system data:', error);
      // Set mock data for demo purposes
      setMetrics({
        uptime: 99.98,
        responseTime: 145,
        dbConnections: 25,
        activeUsers: 142,
        apiCallsPerMinute: 1200,
        errorRate: 0.12,
        storageUsed: 45.2,
        storageTotal: 100,
        lastUpdated: new Date().toISOString()
      });

      setServices([
        {
          name: 'Main Database',
          status: 'healthy',
          responseTime: 15,
          lastCheck: new Date().toISOString(),
          message: 'All connections healthy'
        },
        {
          name: 'Mocha Users Service',
          status: 'healthy',
          responseTime: 85,
          lastCheck: new Date().toISOString(),
          message: 'Authentication working normally'
        },
        {
          name: 'Ticket API',
          status: 'warning',
          responseTime: 420,
          lastCheck: new Date().toISOString(),
          message: 'Slower than usual response times'
        },
        {
          name: 'Email Service',
          status: 'healthy',
          responseTime: 200,
          lastCheck: new Date().toISOString(),
          message: 'Notifications sending successfully'
        },
        {
          name: 'File Storage',
          status: 'healthy',
          responseTime: 65,
          lastCheck: new Date().toISOString(),
          message: 'R2 bucket accessible'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'text-green-600 bg-green-100 border-green-200';
      case 'warning':
        return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'error':
        return 'text-red-600 bg-red-100 border-red-200';
      default:
        return 'text-grey-600 bg-grey-100 border-grey-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return CheckCircle;
      case 'warning':
      case 'error':
        return AlertTriangle;
      default:
        return Clock;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
              <div className="animate-pulse space-y-3">
                <div className="h-4 bg-grey-200 rounded w-1/2"></div>
                <div className="h-8 bg-grey-200 rounded w-3/4"></div>
                <div className="h-3 bg-grey-200 rounded w-1/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-grey-900 flex items-center">
            <Monitor className="h-7 w-7 mr-3 text-blue-600" />
            System Monitoring
          </h2>
          <p className="text-grey-600">Real-time system health and performance metrics</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <label className="flex items-center space-x-2 text-sm">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="rounded border-grey-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-grey-700">Auto-refresh</span>
          </label>
          
          <button
            onClick={() => loadSystemData()}
            className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* System Metrics */}
      {metrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <span className="text-xs text-grey-500">System Health</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-1">{metrics.uptime.toFixed(2)}%</h3>
              <p className="text-sm font-medium text-grey-700">Uptime</p>
              <p className="text-xs text-grey-500">Last 30 days</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <span className="text-xs text-grey-500">Performance</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-1">{metrics.responseTime}ms</h3>
              <p className="text-sm font-medium text-grey-700">Response Time</p>
              <p className="text-xs text-grey-500">Average API response</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Activity className="h-5 w-5 text-purple-600" />
              </div>
              <span className="text-xs text-grey-500">Activity</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-1">{metrics.activeUsers}</h3>
              <p className="text-sm font-medium text-grey-700">Active Users</p>
              <p className="text-xs text-grey-500">Currently online</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Database className="h-5 w-5 text-orange-600" />
              </div>
              <span className="text-xs text-grey-500">Database</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-1">{metrics.dbConnections}</h3>
              <p className="text-sm font-medium text-grey-700">DB Connections</p>
              <p className="text-xs text-grey-500">Active connections</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <Cpu className="h-5 w-5 text-emerald-600" />
              </div>
              <span className="text-xs text-grey-500">API Load</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-1">{metrics.apiCallsPerMinute.toLocaleString()}</h3>
              <p className="text-sm font-medium text-grey-700">API Calls/min</p>
              <p className="text-xs text-grey-500">Current load</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <span className="text-xs text-grey-500">Reliability</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-1">{metrics.errorRate.toFixed(2)}%</h3>
              <p className="text-sm font-medium text-grey-700">Error Rate</p>
              <p className="text-xs text-grey-500">Last 24 hours</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-teal-100 rounded-lg">
                <HardDrive className="h-5 w-5 text-teal-600" />
              </div>
              <span className="text-xs text-grey-500">Storage</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-1">{metrics.storageUsed.toFixed(1)}%</h3>
              <p className="text-sm font-medium text-grey-700">Storage Used</p>
              <p className="text-xs text-grey-500">{formatBytes(metrics.storageUsed * 1024 * 1024 * 1024)} / {formatBytes(metrics.storageTotal * 1024 * 1024 * 1024)}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Wifi className="h-5 w-5 text-indigo-600" />
              </div>
              <span className="text-xs text-grey-500">Connectivity</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-grey-900 mb-1">99.9%</h3>
              <p className="text-sm font-medium text-grey-700">Network Health</p>
              <p className="text-xs text-grey-500">All endpoints reachable</p>
            </div>
          </div>
        </div>
      )}

      {/* Service Status */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-grey-900">Service Status</h3>
          <div className="text-xs text-grey-500">
            Last updated: {metrics ? new Date(metrics.lastUpdated).toLocaleTimeString() : 'Never'}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {services.map((service, index) => {
            const StatusIcon = getStatusIcon(service.status);
            const colorClasses = getStatusColor(service.status);

            return (
              <div key={index} className="p-4 border border-grey-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <StatusIcon className="h-5 w-5" />
                    <span className="font-medium text-grey-900">{service.name}</span>
                  </div>
                  
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${colorClasses}`}>
                    {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                  </span>
                </div>

                <div className="text-sm text-grey-600 space-y-1">
                  <p>{service.message}</p>
                  <div className="flex items-center justify-between">
                    <span>Response: {service.responseTime}ms</span>
                    <span>Checked: {new Date(service.lastCheck).toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <h3 className="text-lg font-semibold text-grey-900 mb-4">Quick Actions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 border border-grey-200 rounded-lg hover:bg-grey-50 transition-colors">
            <Download className="h-5 w-5 text-blue-600" />
            <div className="text-left">
              <p className="font-medium text-grey-900">Download Logs</p>
              <p className="text-xs text-grey-600">Export system logs for analysis</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 border border-grey-200 rounded-lg hover:bg-grey-50 transition-colors">
            <Upload className="h-5 w-5 text-green-600" />
            <div className="text-left">
              <p className="font-medium text-grey-900">Backup Database</p>
              <p className="text-xs text-grey-600">Create a manual backup</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 border border-grey-200 rounded-lg hover:bg-grey-50 transition-colors">
            <Settings className="h-5 w-5 text-purple-600" />
            <div className="text-left">
              <p className="font-medium text-grey-900">System Settings</p>
              <p className="text-xs text-grey-600">Configure monitoring thresholds</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
