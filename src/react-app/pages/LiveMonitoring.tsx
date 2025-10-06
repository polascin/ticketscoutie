import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { useNavigate } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import LiveMatchMonitor from '@/react-app/components/LiveMatchMonitor';
import SEOHead from '@/react-app/components/SEOHead';
import { 
  Activity, 
  Zap, 
  Settings, 
  Bell, 
  Users, 
  Timer,
  TrendingUp,
  Shield,
  Play,
  AlertCircle,
  CheckCircle,
  Globe
} from 'lucide-react';
import type { MochaUser } from '@/shared/types';

export default function LiveMonitoring() {
  const navigate = useNavigate();
  const { user, isPending, redirectToLogin } = useAuth();
  const typedUser = user as MochaUser | null;
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    autoRefresh: true,
    soundEnabled: false,
    notificationsEnabled: false,
    refreshInterval: 30
  });

  useEffect(() => {
    // Load user preferences
    if (typedUser) {
      loadUserPreferences();
    }
  }, [typedUser]);

  const loadUserPreferences = async () => {
    try {
      const response = await fetch('/api/preferences');
      if (response.ok) {
        const data = await response.json();
        setPreferences(prev => ({
          ...prev,
          autoRefresh: data.auto_refresh_live_matches !== false,
          soundEnabled: data.live_match_sounds || false,
          notificationsEnabled: data.live_match_notifications || false,
          refreshInterval: data.live_refresh_interval || 30
        }));
      }
    } catch (error) {
      console.error('Failed to load preferences:', error);
    }
  };

  const savePreferences = async (newPrefs: typeof preferences) => {
    if (!typedUser) return;

    try {
      const response = await fetch('/api/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          auto_refresh_live_matches: newPrefs.autoRefresh,
          live_match_sounds: newPrefs.soundEnabled,
          live_match_notifications: newPrefs.notificationsEnabled,
          live_refresh_interval: newPrefs.refreshInterval
        })
      });

      if (response.ok) {
        setPreferences(newPrefs);
      }
    } catch (error) {
      console.error('Failed to save preferences:', error);
    }
  };

  const features = [
    {
      icon: Zap,
      title: 'Real-Time Updates',
      description: 'Live scores, goals, cards, and match events as they happen',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      icon: Timer,
      title: 'Match Timing',
      description: 'Precise match minute tracking and status updates',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Bell,
      title: 'Instant Alerts',
      description: 'Browser notifications for goals, cards, and key events',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: TrendingUp,
      title: 'Live Statistics',
      description: 'Real-time match statistics and performance metrics',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    }
  ];

  const platforms = [
    { name: 'Official Club Sites', status: 'active', coverage: '100%' },
    { name: 'UEFA.com', status: 'active', coverage: '95%' },
    { name: 'Ticketmaster', status: 'active', coverage: '90%' },
    { name: 'StubHub', status: 'active', coverage: '85%' },
    { name: 'VividSeats', status: 'active', coverage: '80%' },
    { name: 'SeatGeek', status: 'maintenance', coverage: '75%' },
    { name: 'AXS', status: 'active', coverage: '70%' },
    { name: 'Eventim', status: 'active', coverage: '65%' }
  ];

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
          <h2 className="text-xl font-bold text-gray-900 mb-2">Loading Live Monitor</h2>
          <p className="text-gray-600">Connecting to live match data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead 
        title="Live Match Monitoring - TicketScoutie"
        description="Real-time football match monitoring with live scores, ticket availability alerts, and instant notifications. Never miss a goal or ticket opportunity."
        keywords={['live football', 'match monitoring', 'real-time scores', 'ticket alerts', 'live updates']}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Header />
        
        <main className="relative">
          {/* Hero Section */}
          <section className="py-12 bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-600 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-48 translate-x-48"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32"></div>
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mr-4">
                    <Activity className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-left">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight">
                      Live Match Monitor
                    </h1>
                    <p className="text-lg text-emerald-100 font-medium mt-1">
                      Real-time football tracking & alerts
                    </p>
                  </div>
                </div>
                
                <p className="text-xl text-emerald-100 max-w-3xl mx-auto mb-8">
                  Stay connected to every kick, goal, and ticket opportunity with our advanced real-time monitoring system. 
                  Get instant updates across 16+ platforms with intelligent notifications.
                </p>

                {!typedUser && (
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={redirectToLogin}
                      className="inline-flex items-center px-8 py-4 bg-white text-emerald-600 font-bold rounded-2xl hover:bg-emerald-50 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      <Play className="h-5 w-5 mr-2" />
                      Start Live Monitoring
                    </button>
                    
                    <button
                      onClick={() => navigate('/pricing')}
                      className="inline-flex items-center px-6 py-4 border-2 border-white/30 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-200"
                    >
                      View Plans
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Features Grid */}
            <section className="py-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Advanced Live Monitoring Features
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Professional-grade tools for serious football fans who never want to miss a moment
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="group">
                      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                        <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                          <Icon className={`h-6 w-6 ${feature.color}`} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                        <p className="text-gray-600 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Live Monitor Component */}
            {typedUser ? (
              <section className="py-8">
                <LiveMatchMonitor
                  enableSound={preferences.soundEnabled}
                  enableNotifications={preferences.notificationsEnabled}
                  autoRefresh={preferences.autoRefresh}
                  showControls={true}
                  maxMatches={50}
                />
              </section>
            ) : (
              <section className="py-16">
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-12 text-center">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Shield className="h-10 w-10 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Premium Live Monitoring
                  </h3>
                  <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    Sign in to access real-time match monitoring, live scores, instant ticket alerts, 
                    and advanced notification features. Join thousands of fans who never miss out.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={redirectToLogin}
                      className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-2xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      <Users className="h-5 w-5 mr-2" />
                      Sign In to Continue
                    </button>
                    
                    <button
                      onClick={() => navigate('/register')}
                      className="inline-flex items-center px-6 py-4 border-2 border-emerald-600 text-emerald-600 font-semibold rounded-2xl hover:bg-emerald-50 transition-all duration-200"
                    >
                      Create Free Account
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Platform Coverage */}
            <section className="py-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Platform Coverage
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Real-time monitoring across the web's largest ticket platforms
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {platforms.map((platform, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          platform.status === 'active' 
                            ? 'bg-green-500' 
                            : platform.status === 'maintenance'
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                        }`}></div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{platform.name}</p>
                          <p className="text-gray-500 text-xs">{platform.coverage} coverage</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {platform.status === 'active' && <CheckCircle className="h-4 w-4 text-green-500" />}
                        {platform.status === 'maintenance' && <AlertCircle className="h-4 w-4 text-yellow-500" />}
                        {platform.status === 'error' && <AlertCircle className="h-4 w-4 text-red-500" />}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-emerald-900 mb-2">Global Monitoring Network</h4>
                      <p className="text-emerald-700 text-sm">
                        Distributed monitoring across 3 continents ensures 99.9% uptime and sub-second response times
                      </p>
                    </div>
                    <Globe className="h-12 w-12 text-emerald-600" />
                  </div>
                </div>
              </div>
            </section>

            {/* Settings Modal */}
            {showSettings && typedUser && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Live Monitor Settings</h3>
                    <button
                      onClick={() => setShowSettings(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Settings className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">Auto Refresh</label>
                      <input
                        type="checkbox"
                        checked={preferences.autoRefresh}
                        onChange={(e) => setPreferences(prev => ({ ...prev, autoRefresh: e.target.checked }))}
                        className="rounded"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">Sound Notifications</label>
                      <input
                        type="checkbox"
                        checked={preferences.soundEnabled}
                        onChange={(e) => setPreferences(prev => ({ ...prev, soundEnabled: e.target.checked }))}
                        className="rounded"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">Browser Notifications</label>
                      <input
                        type="checkbox"
                        checked={preferences.notificationsEnabled}
                        onChange={(e) => setPreferences(prev => ({ ...prev, notificationsEnabled: e.target.checked }))}
                        className="rounded"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-2">
                        Refresh Interval (seconds)
                      </label>
                      <select
                        value={preferences.refreshInterval}
                        onChange={(e) => setPreferences(prev => ({ ...prev, refreshInterval: parseInt(e.target.value) }))}
                        className="w-full p-2 border border-gray-300 rounded-lg"
                      >
                        <option value={15}>15 seconds</option>
                        <option value={30}>30 seconds</option>
                        <option value={60}>1 minute</option>
                        <option value={120}>2 minutes</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3 mt-6">
                    <button
                      onClick={() => {
                        savePreferences(preferences);
                        setShowSettings(false);
                      }}
                      className="flex-1 bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => setShowSettings(false)}
                      className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
}
