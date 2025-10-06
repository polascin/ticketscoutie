import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Clock, Activity, Database, Mail, Zap, Server, Globe } from 'lucide-react';

interface ServiceStatus {
  name: string;
  status: 'healthy' | 'warning' | 'down';
  responseTime: number;
  lastCheck: string;
  message: string;
  icon: React.ReactNode;
}

interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
  description: string;
}

interface StatusOverview {
  overallStatus: 'operational' | 'degraded' | 'outage';
  uptime: number;
  totalServices: number;
  healthyServices: number;
  lastUpdated: string;
}

const Status: React.FC = () => {
  const [overview, setOverview] = useState<StatusOverview | null>(null);
  const [services, setServices] = useState<ServiceStatus[]>([]);
  const [metrics, setMetrics] = useState<SystemMetric[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  const fetchStatusData = async () => {
    try {
      const [servicesResponse, metricsResponse] = await Promise.all([
        fetch('/api/status/services'),
        fetch('/api/status/metrics')
      ]);

      if (servicesResponse.ok) {
        const servicesData = await servicesResponse.json();
        
        // Transform API data to include icons
        const transformedServices: ServiceStatus[] = servicesData.map((service: any) => ({
          ...service,
          icon: getServiceIcon(service.name)
        }));
        
        setServices(transformedServices);
        
        // Calculate overview
        const healthyCount = transformedServices.filter(s => s.status === 'healthy').length;
        const warningCount = transformedServices.filter(s => s.status === 'warning').length;
        const downCount = transformedServices.filter(s => s.status === 'down').length;
        
        let overallStatus: 'operational' | 'degraded' | 'outage' = 'operational';
        if (downCount > 0) {
          overallStatus = 'outage';
        } else if (warningCount > 0) {
          overallStatus = 'degraded';
        }
        
        setOverview({
          overallStatus,
          uptime: 99.98,
          totalServices: transformedServices.length,
          healthyServices: healthyCount,
          lastUpdated: new Date().toISOString()
        });
      }

      if (metricsResponse.ok) {
        const metricsData = await metricsResponse.json();
        setMetrics(metricsData);
      }
      
      setLastRefresh(new Date());
    } catch (error) {
      console.error('Failed to fetch status data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatusData();
    
    // Refresh every 30 seconds
    const interval = setInterval(fetchStatusData, 30000);
    return () => clearInterval(interval);
  }, []);

  const getServiceIcon = (serviceName: string): React.ReactNode => {
    const iconProps = { size: 20, className: 'text-current' };
    
    switch (serviceName.toLowerCase()) {
      case 'main database':
      case 'database':
        return <Database {...iconProps} />;
      case 'mocha users service':
      case 'authentication':
        return <Zap {...iconProps} />;
      case 'ticket api':
      case 'api gateway':
        return <Server {...iconProps} />;
      case 'email service':
      case 'notifications':
        return <Mail {...iconProps} />;
      case 'file storage':
      case 'cdn':
        return <Globe {...iconProps} />;
      default:
        return <Activity {...iconProps} />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'operational':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'warning':
      case 'degraded':
        return <AlertCircle className="text-yellow-500" size={20} />;
      case 'down':
      case 'outage':
        return <XCircle className="text-red-500" size={20} />;
      default:
        return <Clock className="text-gray-500" size={20} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
      case 'operational':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'warning':
      case 'degraded':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'down':
      case 'outage':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getMetricStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'critical':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img 
              src="https://mocha-cdn.com/019994c4-0073-7632-8679-d050fdecfe39/ticketscoutie-logo-new.png" 
              alt="TicketScoutie" 
              className="h-12 w-12"
            />
            <h1 className="text-4xl font-bold text-gray-900">System Status</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real-time monitoring of all TicketScoutie services and infrastructure
          </p>
        </div>

        {/* Overall Status */}
        {overview && (
          <div className={`rounded-xl border-2 p-6 mb-8 ${getStatusColor(overview.overallStatus)}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getStatusIcon(overview.overallStatus)}
                <div>
                  <h2 className="text-xl font-semibold capitalize">
                    {overview.overallStatus === 'operational' ? 'All Systems Operational' : 
                     overview.overallStatus === 'degraded' ? 'Some Systems Experiencing Issues' :
                     'Service Disruption'}
                  </h2>
                  <p className="text-sm opacity-75">
                    {overview.healthyServices} of {overview.totalServices} services operational • {overview.uptime}% uptime
                  </p>
                </div>
              </div>
              <div className="text-right text-sm opacity-75">
                <p>Last updated</p>
                <p>{lastRefresh.toLocaleTimeString('en-GB')}</p>
              </div>
            </div>
          </div>
        )}

        {/* Services Status */}
        <div className="grid gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Server size={24} />
                Service Status
              </h3>
            </div>
            <div className="p-6">
              <div className="grid gap-4">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${getStatusColor(service.status).split(' ')[1]} ${getStatusColor(service.status).split(' ')[2]}`}>
                        {service.icon}
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{service.name}</h4>
                        <p className="text-sm text-gray-600">{service.message}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        {getStatusIcon(service.status)}
                        <span className={`text-sm font-medium capitalize ${getStatusColor(service.status).split(' ')[0]}`}>
                          {service.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{service.responseTime}ms</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* System Metrics */}
        {metrics.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-4">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Activity size={24} />
                System Metrics
              </h3>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {metrics.map((metric, index) => (
                  <div key={index} className="p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{metric.name}</h4>
                      <span className={`text-sm font-medium ${getMetricStatusColor(metric.status)}`}>
                        {metric.status}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-2xl font-bold text-gray-900">
                        {typeof metric.value === 'number' ? metric.value.toFixed(1) : metric.value}
                      </span>
                      <span className="text-sm text-gray-600">{metric.unit}</span>
                    </div>
                    <p className="text-xs text-gray-500">{metric.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Status Legend */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Legend</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-500" size={20} />
              <div>
                <p className="font-medium text-green-600">Operational</p>
                <p className="text-sm text-gray-600">Service is running normally</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="text-yellow-500" size={20} />
              <div>
                <p className="font-medium text-yellow-600">Degraded</p>
                <p className="text-sm text-gray-600">Service experiencing issues</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <XCircle className="text-red-500" size={20} />
              <div>
                <p className="font-medium text-red-600">Outage</p>
                <p className="text-sm text-gray-600">Service is unavailable</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Status page automatically refreshes every 30 seconds</p>
          <p className="mt-1">
            For support, contact us at{' '}
            <a href="mailto:support@ticketscoutie.com" className="text-emerald-600 hover:underline">
              support@ticketscoutie.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Status;
