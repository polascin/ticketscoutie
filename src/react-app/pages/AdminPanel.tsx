import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { 
  Shield, Users, Activity, UserPlus, Crown, 
  Calendar, Monitor, BarChart3, CreditCard
} from 'lucide-react';
import UserManagement from '@/react-app/components/UserManagement';
import RoleManagement from '@/react-app/components/RoleManagement';
import AdminAnalytics from '@/react-app/components/AdminAnalytics';
import MatchManagement from '@/react-app/components/MatchManagement';
import SystemMonitoring from '@/react-app/components/SystemMonitoring';
import PaymentManagement from '@/react-app/components/PaymentManagement';
import Footer from '@/react-app/components/Footer';
import type { MochaUser } from '@/shared/types';

type TabType = 'overview' | 'users' | 'roles' | 'matches' | 'payments' | 'analytics' | 'monitoring';

export default function AdminPanel() {
  const { user, isPending } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [hasAccess, setHasAccess] = useState(false);
  const typedUser = user as MochaUser | null;

  useEffect(() => {
    if (typedUser?.role) {
      const permissions = typedUser.role.permissions || '';
      setHasAccess(permissions === 'ALL' || permissions.includes('MANAGE_USERS'));
    }
  }, [typedUser]);

  if (isPending) {
    return (
      <div className="min-h-screen bg-grey-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-32 bg-grey-200 rounded mx-auto"></div>
            <div className="h-4 w-48 bg-grey-200 rounded mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!typedUser) {
    return (
      <div className="min-h-screen bg-grey-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-16 w-16 text-grey-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-grey-900 mb-2">Authentication Required</h2>
          <p className="text-grey-600">Please sign in to access the admin panel.</p>
        </div>
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-grey-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-16 w-16 text-red-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-grey-900 mb-2">Access Denied</h2>
          <p className="text-grey-600">You don't have permission to access the admin panel.</p>
          <p className="text-sm text-grey-500 mt-2">Current role: {typedUser?.role?.role_name || 'User'}</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview' as const, label: 'Overview', icon: BarChart3 },
    { id: 'users' as const, label: 'Users', icon: Users },
    { id: 'roles' as const, label: 'Roles', icon: Crown },
    { id: 'matches' as const, label: 'Matches', icon: Calendar },
    { id: 'payments' as const, label: 'Payments', icon: CreditCard },
    { id: 'analytics' as const, label: 'Analytics', icon: Activity },
    { id: 'monitoring' as const, label: 'System', icon: Monitor },
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Welcome back, Admin!</h2>
            <p className="text-blue-100">Here's what's happening with TicketScout today</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <Shield className="h-8 w-8" />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-grey-900">156</p>
              <p className="text-sm font-medium text-grey-600">Total Users</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-600 text-sm font-medium">+12%</span>
            <span className="text-grey-500 text-sm ml-2">from last month</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-grey-900">89</p>
              <p className="text-sm font-medium text-grey-600">Active Alerts</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Activity className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-600 text-sm font-medium">+8%</span>
            <span className="text-grey-500 text-sm ml-2">from last week</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-grey-900">24</p>
              <p className="text-sm font-medium text-grey-600">Upcoming Matches</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-600 text-sm font-medium">+3</span>
            <span className="text-grey-500 text-sm ml-2">new this week</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-grey-900">£2,847</p>
              <p className="text-sm font-medium text-grey-600">Monthly Revenue</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CreditCard className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-600 text-sm font-medium">+18%</span>
            <span className="text-grey-500 text-sm ml-2">from last month</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
        <h3 className="text-lg font-semibold text-grey-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setActiveTab('matches')}
            className="flex items-center space-x-3 p-4 border border-grey-200 rounded-lg hover:bg-grey-50 transition-colors text-left"
          >
            <div className="p-2 bg-green-100 rounded-lg">
              <Calendar className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-grey-900">Add New Match</p>
              <p className="text-sm text-grey-600">Create and schedule matches</p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('payments')}
            className="flex items-center space-x-3 p-4 border border-grey-200 rounded-lg hover:bg-grey-50 transition-colors text-left"
          >
            <div className="p-2 bg-blue-100 rounded-lg">
              <CreditCard className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-grey-900">Payment Confirmations</p>
              <p className="text-sm text-grey-600">Confirm payments & send notifications</p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('monitoring')}
            className="flex items-center space-x-3 p-4 border border-grey-200 rounded-lg hover:bg-grey-50 transition-colors text-left"
          >
            <div className="p-2 bg-purple-100 rounded-lg">
              <Monitor className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-grey-900">System Health</p>
              <p className="text-sm text-grey-600">Monitor performance</p>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <h3 className="text-lg font-semibold text-grey-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-grey-900">New user registered: john.doe@email.com</p>
                <p className="text-xs text-grey-500">2 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-grey-900">Match added: Chelsea vs Arsenal</p>
                <p className="text-xs text-grey-500">15 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-grey-900">Alert created for Liverpool vs Manchester City</p>
                <p className="text-xs text-grey-500">1 hour ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-grey-900">System backup completed successfully</p>
                <p className="text-xs text-grey-500">3 hours ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-grey-100">
          <h3 className="text-lg font-semibold text-grey-900 mb-4">System Alerts</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-green-900">All systems operational</p>
                <p className="text-xs text-green-600">No issues detected</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-blue-900">Database backup scheduled</p>
                <p className="text-xs text-blue-600">Next backup in 2 hours</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm text-orange-900">API rate limit approaching</p>
                <p className="text-xs text-orange-600">85% of daily limit used</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'users':
        return <UserManagement />;
      case 'roles':
        return <RoleManagement />;
      case 'matches':
        return <MatchManagement />;
      case 'payments':
        return <PaymentManagement />;
      case 'analytics':
        return <AdminAnalytics />;
      case 'monitoring':
        return <SystemMonitoring />;
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-grey-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Shield className="h-8 w-8 text-red-600 mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-grey-900">Admin Dashboard</h1>
              <p className="text-grey-600">Comprehensive system management and analytics</p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <UserPlus className="h-5 w-5 text-blue-600 mr-2" />
              <div>
                <p className="text-sm font-medium text-blue-900">
                  Signed in as {typedUser.email}
                </p>
                <p className="text-xs text-blue-700">
                  Role: {typedUser.role?.role_name || 'User'} • Permissions: {typedUser.role?.permissions || 'Limited'}
                </p>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-grey-100 p-1 rounded-lg w-fit overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-white text-red-600 shadow-sm'
                      : 'text-grey-600 hover:text-grey-900 hover:bg-white/50'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-full">
          {renderContent()}
        </div>
      </div>
      <Footer />
    </div>
  );
}
