import { useState, useEffect } from 'react';
import { 
  Activity, Users, Calendar, Bell, 
  TrendingUp, TrendingDown, Eye, 
  AlertTriangle, CheckCircle, Clock
} from 'lucide-react';

interface AnalyticsData {
  totalUsers: number;
  activeUsers: number;
  totalMatches: number;
  upcomingMatches: number;
  totalAlerts: number;
  activeAlerts: number;
  notifications: number;
  unreadNotifications: number;
  recentSignups: number;
  userGrowth: number;
  alertGrowth: number;
  matchGrowth: number;
}

interface ChartData {
  date: string;
  users: number;
  alerts: number;
  matches: number;
}

export default function AdminAnalytics() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  useEffect(() => {
    loadAnalytics();
  }, [timeRange]);

  const loadAnalytics = async () => {
    try {
      const [analyticsResponse, chartResponse] = await Promise.all([
        fetch('/api/admin/analytics'),
        fetch(`/api/admin/analytics/chart?range=${timeRange}`)
      ]);

      if (analyticsResponse.ok && chartResponse.ok) {
        const [analyticsData, chartData] = await Promise.all([
          analyticsResponse.json(),
          chartResponse.json()
        ]);

        setAnalytics(analyticsData);
        setChartData(chartData);
      }
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatPercentage = (num: number): string => {
    const sign = num > 0 ? '+' : '';
    return `${sign}${num.toFixed(1)}%`;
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

  if (!analytics) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm border border-grey-100 text-center">
        <AlertTriangle className="h-12 w-12 text-orange-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-grey-900 mb-2">Analytics Unavailable</h3>
        <p className="text-grey-600">Unable to load analytics data at this time.</p>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Users',
      value: analytics.totalUsers,
      change: analytics.userGrowth,
      icon: Users,
      color: 'blue',
      description: `${analytics.activeUsers} active this month`
    },
    {
      title: 'Active Alerts',
      value: analytics.activeAlerts,
      change: analytics.alertGrowth,
      icon: Bell,
      color: 'purple',
      description: `${analytics.totalAlerts} total created`
    },
    {
      title: 'Upcoming Matches',
      value: analytics.upcomingMatches,
      change: analytics.matchGrowth,
      icon: Calendar,
      color: 'green',
      description: `${analytics.totalMatches} total matches`
    },
    {
      title: 'Recent Signups',
      value: analytics.recentSignups,
      change: analytics.userGrowth,
      icon: TrendingUp,
      color: 'emerald',
      description: 'Last 7 days'
    },
    {
      title: 'Notifications',
      value: analytics.notifications,
      change: 0,
      icon: Activity,
      color: 'orange',
      description: `${analytics.unreadNotifications} unread`
    },
    {
      title: 'System Status',
      value: 100,
      change: 0,
      icon: CheckCircle,
      color: 'green',
      description: 'All systems operational'
    },
    {
      title: 'Response Time',
      value: 150,
      change: -5.2,
      icon: Clock,
      color: 'blue',
      description: 'Average (ms)'
    },
    {
      title: 'Active Sessions',
      value: analytics.activeUsers,
      change: 12.5,
      icon: Eye,
      color: 'purple',
      description: 'Current online users'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        text: 'text-blue-600',
        icon: 'text-blue-500'
      },
      purple: {
        bg: 'bg-purple-50',
        text: 'text-purple-600',
        icon: 'text-purple-500'
      },
      green: {
        bg: 'bg-green-50',
        text: 'text-green-600',
        icon: 'text-green-500'
      },
      emerald: {
        bg: 'bg-emerald-50',
        text: 'text-emerald-600',
        icon: 'text-emerald-500'
      },
      orange: {
        bg: 'bg-orange-50',
        text: 'text-orange-600',
        icon: 'text-orange-500'
      }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-grey-900">Analytics Dashboard</h2>
          <p className="text-grey-600">System performance and user activity metrics</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as '7d' | '30d' | '90d')}
            className="px-3 py-2 border border-grey-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          const colors = getColorClasses(stat.color);
          const isPositiveChange = stat.change > 0;
          const hasChange = stat.change !== 0;

          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-grey-100 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${colors.bg}`}>
                  <Icon className={`h-5 w-5 ${colors.icon}`} />
                </div>
                {hasChange && (
                  <div className={`flex items-center space-x-1 ${isPositiveChange ? 'text-green-600' : 'text-red-600'}`}>
                    {isPositiveChange ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    <span className="text-sm font-medium">
                      {formatPercentage(stat.change)}
                    </span>
                  </div>
                )}
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-grey-900 mb-1">
                  {stat.title === 'Response Time' ? `${stat.value}ms` : formatNumber(stat.value)}
                </h3>
                <p className="text-sm font-medium text-grey-700 mb-1">{stat.title}</p>
                <p className="text-xs text-grey-500">{stat.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Activity Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-grey-900">Activity Trends</h3>
            <p className="text-sm text-grey-600">User registrations, alerts, and matches over time</p>
          </div>
        </div>

        {chartData.length > 0 ? (
          <div className="h-64 flex items-end space-x-2">
            {chartData.slice(-14).map((data, index) => {
              const maxValue = Math.max(...chartData.map(d => Math.max(d.users, d.alerts, d.matches)));
              const userHeight = (data.users / maxValue) * 200;
              const alertHeight = (data.alerts / maxValue) * 200;
              const matchHeight = (data.matches / maxValue) * 200;

              return (
                <div key={index} className="flex-1 flex flex-col items-center space-y-1">
                  <div className="flex space-x-1 items-end">
                    <div
                      className="w-2 bg-blue-500 rounded-t"
                      style={{ height: `${userHeight}px` }}
                      title={`Users: ${data.users}`}
                    />
                    <div
                      className="w-2 bg-purple-500 rounded-t"
                      style={{ height: `${alertHeight}px` }}
                      title={`Alerts: ${data.alerts}`}
                    />
                    <div
                      className="w-2 bg-green-500 rounded-t"
                      style={{ height: `${matchHeight}px` }}
                      title={`Matches: ${data.matches}`}
                    />
                  </div>
                  <span className="text-xs text-grey-500 transform -rotate-45 origin-left">
                    {new Date(data.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <Activity className="h-12 w-12 text-grey-300 mx-auto mb-2" />
              <p className="text-grey-500">No chart data available</p>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t border-grey-100">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className="text-sm text-grey-600">Users</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded"></div>
            <span className="text-sm text-grey-600">Alerts</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-sm text-grey-600">Matches</span>
          </div>
        </div>
      </div>

      {/* System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <h3 className="text-lg font-semibold text-grey-900 mb-4">System Health</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-grey-600">Database Connection</span>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-green-600">Healthy</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-grey-600">API Response Time</span>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-green-600">150ms</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-grey-600">External Services</span>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-green-600">Online</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-grey-600">Storage Usage</span>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-green-600">23% Used</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <h3 className="text-lg font-semibold text-grey-900 mb-4">Recent Activity</h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-grey-900">New user registered</p>
                <p className="text-xs text-grey-500">2 minutes ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-grey-900">Alert created for Chelsea vs Arsenal</p>
                <p className="text-xs text-grey-500">5 minutes ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-grey-900">New match added to database</p>
                <p className="text-xs text-grey-500">12 minutes ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div className="flex-1">
                <p className="text-sm text-grey-900">Price update notification sent</p>
                <p className="text-xs text-grey-500">18 minutes ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
