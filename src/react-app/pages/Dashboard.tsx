import { useState, useEffect, memo } from 'react';
import { User, Settings, Bell, TrendingUp, LogIn, UserCircle, Target, MessageSquare, Crown, ArrowRight, Activity } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import { useNavigate, useSearchParams } from 'react-router';
import AlertManager from '@/react-app/components/AlertManager';
import UserPreferences from '@/react-app/components/UserPreferences';
import NotificationCenter from '@/react-app/components/NotificationCenter';
import PlanManager from '@/react-app/components/PlanManager';
import SMSNotifications from '@/react-app/components/SMSNotifications';
import PriceTrackingManager from '@/react-app/components/PriceTrackingManager';
import Footer from '@/react-app/components/Footer';
import SEOHead from '@/react-app/components/SEOHead';
import type { MochaUser } from '@/shared/types';

type TabType = 'alerts' | 'preferences' | 'notifications' | 'plan' | 'sms' | 'price-tracking';

export default memo(function Dashboard() {
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as TabType) || 'alerts';
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { user, isPending, redirectToLogin } = useAuth();
  const navigate = useNavigate();
  const typedUser = user as MochaUser | null;

  // Update tab from URL params
  useEffect(() => {
    const urlTab = searchParams.get('tab') as TabType;
    if (urlTab && urlTab !== activeTab) {
      setActiveTab(urlTab);
    }
  }, [searchParams, activeTab]);

  // Update URL when tab changes
  const handleTabChange = (tab: TabType) => {
    setIsTransitioning(true);
    setActiveTab(tab);
    navigate(`/dashboard?tab=${tab}`, { replace: true });
    
    // Reset transition state
    setTimeout(() => setIsTransitioning(false), 150);
  };

  const tabs = [
    { 
      id: 'alerts' as const, 
      label: 'My Alerts', 
      shortLabel: 'Alerts',
      icon: Bell,
      description: 'Manage your ticket alerts and notifications',
      color: 'emerald'
    },
    { 
      id: 'notifications' as const, 
      label: 'Notifications', 
      shortLabel: 'Inbox',
      icon: TrendingUp,
      description: 'View your recent notifications and updates',
      color: 'blue'
    },
    { 
      id: 'price-tracking' as const, 
      label: 'Price Tracking', 
      shortLabel: 'Prices',
      icon: Target,
      description: 'Track ticket prices and get price drop alerts',
      color: 'purple'
    },
    { 
      id: 'sms' as const, 
      label: 'SMS Notifications', 
      shortLabel: 'SMS',
      icon: MessageSquare,
      description: 'Configure SMS alerts and phone verification',
      color: 'teal'
    },
    { 
      id: 'preferences' as const, 
      label: 'Quick-Buy Setup', 
      shortLabel: 'Setup',
      icon: Settings,
      description: 'Configure auto-purchase and user preferences',
      color: 'indigo'
    },
    { 
      id: 'plan' as const, 
      label: 'My Plan', 
      shortLabel: 'Plan',
      icon: Crown,
      description: 'Manage your subscription and billing',
      color: 'yellow'
    },
  ];

  const getTabColorClasses = (color: string, isActive: boolean) => {
    const colorMap = {
      emerald: isActive ? 'bg-emerald-600 text-white border-emerald-600' : 'text-emerald-600 hover:bg-emerald-50 border-emerald-200',
      blue: isActive ? 'bg-blue-600 text-white border-blue-600' : 'text-blue-600 hover:bg-blue-50 border-blue-200',
      purple: isActive ? 'bg-purple-600 text-white border-purple-600' : 'text-purple-600 hover:bg-purple-50 border-purple-200',
      teal: isActive ? 'bg-teal-600 text-white border-teal-600' : 'text-teal-600 hover:bg-teal-50 border-teal-200',
      indigo: isActive ? 'bg-indigo-600 text-white border-indigo-600' : 'text-indigo-600 hover:bg-indigo-50 border-indigo-200',
      yellow: isActive ? 'bg-yellow-600 text-white border-yellow-600' : 'text-yellow-600 hover:bg-yellow-50 border-yellow-200',
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.emerald;
  };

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

  const getUserDisplayName = () => {
    if (!typedUser) return '';
    return typedUser.google_user_data?.given_name || 
           typedUser.firstName || 
           typedUser.email.split('@')[0];
  };

  const getUserRole = () => {
    if (!typedUser?.role) return 'User';
    return typedUser.role.role_name;
  };

  if (isPending) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="relative mb-6">
            <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto flex items-center justify-center">
              <Activity className="h-8 w-8 text-emerald-600 animate-pulse" />
            </div>
            <div className="absolute inset-0 bg-emerald-400 rounded-full opacity-20 animate-ping"></div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Loading Dashboard</h2>
          <p className="text-gray-600">Please wait while we prepare your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!typedUser) {
    return (
      <>
        <SEOHead 
          title="Sign In Required - TicketScoutie Dashboard"
          description="Please sign in to access your TicketScoutie dashboard and manage your ticket alerts."
          noIndex={true}
        />
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
          <div className="max-w-md w-full">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 p-8 text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                <User className="h-10 w-10 text-emerald-600" />
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Welcome to Your Dashboard
              </h1>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Sign in to access your personalised dashboard where you can manage alerts, 
                track prices, and configure your preferences.
              </p>
              
              <button
                onClick={redirectToLogin}
                className="group w-full inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-2xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
              >
                <LogIn className="h-5 w-5 mr-3 group-hover:scale-110 transition-transform" />
                Sign In with Google
                <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="text-sm text-gray-500 mt-6">
                New to TicketScoutie?{' '}
                <button
                  onClick={() => navigate('/register')}
                  className="text-emerald-600 hover:text-emerald-700 font-semibold hover:underline focus:outline-none focus:underline"
                >
                  Create an account
                </button>
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  const activeTabData = tabs.find(tab => tab.id === activeTab);

  return (
    <>
      <SEOHead 
        title={`${activeTabData?.label || 'Dashboard'} - TicketScoutie`}
        description={`${activeTabData?.description || 'Manage your TicketScoutie account'} - Dashboard for ${getUserDisplayName()}`}
        noIndex={true}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {/* Enhanced Header */}
          <div className="mb-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-6 lg:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex items-center space-x-4">
                  {/* User Avatar */}
                  <div className="relative">
                    {typedUser.google_user_data?.picture ? (
                      <img
                        src={typedUser.google_user_data.picture}
                        alt={`${getUserDisplayName()} profile picture`}
                        className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl object-cover border-4 border-emerald-200 shadow-lg"
                      />
                    ) : (
                      <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center border-4 border-emerald-200 shadow-lg">
                        <span className="text-white text-2xl lg:text-3xl font-bold">
                          {getUserDisplayName().charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* User Info */}
                  <div>
                    <h1 className="text-2xl lg:text-3xl font-black text-gray-900">
                      Welcome back, {getUserDisplayName()}!
                    </h1>
                    <p className="text-gray-600 font-medium text-sm lg:text-base">
                      Manage your ticket alerts and preferences
                    </p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-2">
                        <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold border border-emerald-200">
                          {getUserRole()}
                        </div>
                        <div className="text-xs text-gray-500 truncate max-w-48">
                          {typedUser.email}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Quick Actions */}
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => navigate('/profile')}
                    className="group inline-flex items-center px-4 py-3 text-gray-700 bg-white/80 border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 shadow-lg hover:shadow-xl"
                  >
                    <UserCircle className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                    <span className="font-medium text-sm">My Profile</span>
                  </button>
                  
                  <button
                    onClick={() => navigate('/')}
                    className="group inline-flex items-center px-4 py-3 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl hover:bg-emerald-100 hover:border-emerald-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 shadow-lg hover:shadow-xl"
                  >
                    <ArrowRight className="h-4 w-4 mr-2 rotate-180 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium text-sm">Back to Home</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Tab Navigation */}
          <div className="mb-8">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Dashboard Sections</h2>
                {activeTabData && (
                  <div className="text-sm text-gray-500 hidden sm:block">
                    {activeTabData.description}
                  </div>
                )}
              </div>
              
              {/* Desktop Tabs */}
              <div className="hidden lg:grid lg:grid-cols-6 gap-3">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => handleTabChange(tab.id)}
                      disabled={isTransitioning}
                      className={`group relative flex flex-col items-center p-4 rounded-xl text-sm font-bold transition-all duration-200 border-2 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-500/30 ${
                        getTabColorClasses(tab.color, isActive)
                      } ${isActive ? 'shadow-lg scale-105' : 'shadow-md hover:shadow-lg'} ${
                        isTransitioning ? 'opacity-50' : ''
                      }`}
                      aria-label={`Switch to ${tab.label}`}
                      title={tab.description}
                    >
                      <div className={`p-3 rounded-xl mb-2 transition-all duration-200 group-hover:scale-110 ${
                        isActive ? 'bg-white/20' : 'bg-current/10 group-hover:bg-current/20'
                      }`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-center leading-tight">{tab.label}</span>
                      
                      {isActive && (
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Mobile Tabs */}
              <div className="lg:hidden">
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleTabChange(tab.id)}
                        disabled={isTransitioning}
                        className={`group flex flex-col items-center p-3 sm:p-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 border-2 ${
                          getTabColorClasses(tab.color, isActive)
                        } ${isActive ? 'shadow-lg transform scale-105' : 'shadow-md hover:shadow-lg hover:scale-105'} ${
                          isTransitioning ? 'opacity-50' : ''
                        } focus:outline-none focus:ring-2 focus:ring-emerald-500/30`}
                        aria-label={`Switch to ${tab.label}`}
                      >
                        <div className={`p-2 sm:p-3 rounded-lg mb-1 sm:mb-2 transition-all duration-200 ${
                          isActive ? 'bg-white/20' : 'bg-current/10 group-hover:bg-current/20'
                        }`}>
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                        <span className="text-center leading-tight">{tab.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className={`transition-all duration-300 ${isTransitioning ? 'opacity-50 transform translate-y-4' : 'opacity-100 transform translate-y-0'}`}>
            <div className="max-w-5xl">
              {renderContent()}
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </>
  );
});
