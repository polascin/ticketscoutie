import { useState } from 'react';
import { User, Settings, Bell, TrendingUp, LogIn, UserCircle, Target, MessageSquare, Crown } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import AlertManager from '@/react-app/components/AlertManager';
import UserPreferences from '@/react-app/components/UserPreferences';
import NotificationCenter from '@/react-app/components/NotificationCenter';
import PlanManager from '@/react-app/components/PlanManager';
import SMSNotifications from '@/react-app/components/SMSNotifications';
import PriceTrackingManager from '@/react-app/components/PriceTrackingManager';
import Footer from '@/react-app/components/Footer';
import type { MochaUser } from '@/shared/types';

type TabType = 'alerts' | 'preferences' | 'notifications' | 'plan' | 'sms' | 'price-tracking';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('alerts');
  const { user, isPending, redirectToLogin } = useAuth();
  const typedUser = user as MochaUser | null;

  const tabs = [
    { id: 'alerts' as const, label: 'My Alerts', icon: Bell },
    { id: 'notifications' as const, label: 'Notifications', icon: TrendingUp },
    { id: 'price-tracking' as const, label: 'Price Tracking', icon: Target },
    { id: 'sms' as const, label: 'SMS Notifications', icon: MessageSquare },
    { id: 'preferences' as const, label: 'Quick-Buy Setup', icon: Settings },
    { id: 'plan' as const, label: 'My Plan', icon: Crown },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'alerts':
        return <AlertManager />;
      case 'notifications':
        return <NotificationCenter />;
      case 'price-tracking':
        return <PriceTrackingManager />;
      case 'sms':
        return <SMSNotifications />;
      case 'preferences':
        return <UserPreferences />;
      case 'plan':
        return <PlanManager />;
      default:
        return null;
    }
  };

  if (isPending) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-32 bg-gray-200 rounded mx-auto"></div>
            <div className="h-4 w-48 bg-gray-200 rounded mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!typedUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign In Required</h2>
          <p className="text-gray-600 mb-6">Please sign in to access your dashboard.</p>
          <button
            onClick={redirectToLogin}
            className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <LogIn className="h-5 w-5 mr-2" />
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <User className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Welcome, {typedUser.google_user_data?.given_name || typedUser.firstName || typedUser.email.split('@')[0]}
                </h1>
                <p className="text-gray-600">Manage your ticket alerts and preferences</p>
                <p className="text-sm text-gray-500">
                  Role: {typedUser.role?.role_name || 'User'} • {typedUser.email}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <a
                href="/profile"
                className="inline-flex items-center px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colours"
              >
                <UserCircle className="h-4 w-4 mr-2" />
                My Profile
              </a>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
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
        <div className="max-w-4xl">
          {renderContent()}
        </div>
      </div>
      <Footer />
    </div>
  );
}
