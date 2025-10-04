import { useState, useEffect } from 'react';
import { useAuth } from '@getmocha/users-service/react';
import { 
  TrendingDown, 
  TrendingUp, 
  Target, 
  AlertCircle, 
  Eye,
  Crown,
  BarChart3,
  Calendar,
  DollarSign
} from 'lucide-react';
import type { MochaUser } from '@/shared/types';

interface PriceAlert {
  id: number;
  match_id: number;
  target_price: number;
  current_price: number | null;
  platform_name: string;
  is_active: boolean;
  created_at: string;
  last_checked_at: string | null;
  match_details: {
    home_team: string;
    away_team: string;
    match_date: string;
    league: string;
  };
}

interface PriceHistory {
  match_id: number;
  platform_name: string;
  price: number;
  checked_at: string;
}

export default function PriceTrackingManager() {
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;
  const [priceAlerts, setPriceAlerts] = useState<PriceAlert[]>([]);
  const [priceHistory, setPriceHistory] = useState<{ [key: string]: PriceHistory[] }>({});
  const [loading, setLoading] = useState(true);
  const [userPlan, setUserPlan] = useState<string>('free');
  const [selectedMatch, setSelectedMatch] = useState<number | null>(null);

  useEffect(() => {
    if (typedUser) {
      loadPriceAlerts();
      loadUserPlan();
    }
  }, [typedUser]);

  const loadPriceAlerts = async () => {
    try {
      const response = await fetch('/api/price-tracking/alerts');
      if (response.ok) {
        const data = await response.json();
        setPriceAlerts(data);
      }
    } catch (error) {
      console.error('Failed to load price alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserPlan = async () => {
    try {
      const response = await fetch('/api/user/plan');
      if (response.ok) {
        const data = await response.json();
        setUserPlan(data.current_plan || 'free');
      }
    } catch (error) {
      console.error('Failed to load user plan:', error);
    }
  };

  const loadPriceHistory = async (matchId: number) => {
    try {
      const response = await fetch(`/api/price-tracking/history/${matchId}`);
      if (response.ok) {
        const data = await response.json();
        setPriceHistory(prev => ({
          ...prev,
          [matchId]: data
        }));
      }
    } catch (error) {
      console.error('Failed to load price history:', error);
    }
  };

  

  const deletePriceAlert = async (alertId: number) => {
    if (!confirm('Are you sure you want to delete this price alert?')) return;
    
    try {
      const response = await fetch(`/api/price-tracking/alerts/${alertId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        await loadPriceAlerts();
      }
    } catch (error) {
      console.error('Failed to delete price alert:', error);
    }
  };

  const formatPrice = (price: number | null): string => {
    if (price === null) return 'N/A';
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP'
    }).format(price);
  };

  const getPriceChangeIcon = (current: number | null, target: number) => {
    if (current === null) return AlertCircle;
    if (current <= target) return TrendingDown;
    return TrendingUp;
  };

  const getPriceChangeColor = (current: number | null, target: number) => {
    if (current === null) return 'text-gray-500';
    if (current <= target) return 'text-green-600';
    return 'text-red-600';
  };

  const canUseFeature = (plan: string): boolean => {
    return ['pro', 'premium'].includes(plan.toLowerCase());
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  const featureAvailable = canUseFeature(userPlan);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Price Tracking</h2>
          <p className="text-gray-600 mt-1">
            Monitor ticket prices and get alerts when they drop below your target
          </p>
        </div>
      </div>

      {/* Feature Availability Notice */}
      {!featureAvailable && (
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
          <div className="flex items-start">
            <div className="p-3 rounded-lg bg-purple-100 mr-4">
              <Crown className="h-6 w-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Price Tracking - Pro Feature</h3>
              <p className="text-gray-700 mb-4">
                Upgrade to Pro or Premium to unlock advanced price tracking features including:
              </p>
              <ul className="space-y-2 text-gray-700 mb-6">
                <li className="flex items-center">
                  <Target className="h-4 w-4 text-purple-600 mr-2" />
                  Set custom price alerts for any match
                </li>
                <li className="flex items-center">
                  <BarChart3 className="h-4 w-4 text-purple-600 mr-2" />
                  View historical price trends and analytics
                </li>
                <li className="flex items-center">
                  <TrendingDown className="h-4 w-4 text-purple-600 mr-2" />
                  Instant notifications when prices drop
                </li>
                <li className="flex items-center">
                  <AlertCircle className="h-4 w-4 text-purple-600 mr-2" />
                  Multi-platform price comparison
                </li>
              </ul>
              <a
                href="/pricing"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all"
              >
                <Crown className="h-5 w-5 mr-2" />
                Upgrade to Pro
              </a>
            </div>
          </div>
        </div>
      )}

      {featureAvailable && (
        <>
          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { 
                label: 'Active Price Alerts', 
                value: priceAlerts.filter(a => a.is_active).length, 
                icon: Target, 
                color: 'text-blue-600' 
              },
              { 
                label: 'Price Drops Today', 
                value: priceAlerts.filter(a => a.current_price && a.current_price <= a.target_price).length, 
                icon: TrendingDown, 
                color: 'text-green-600' 
              },
              { 
                label: 'Monitored Matches', 
                value: new Set(priceAlerts.map(a => a.match_id)).size, 
                icon: Eye, 
                color: 'text-purple-600' 
              },
              { 
                label: 'Avg. Savings', 
                value: '£12.50', 
                icon: DollarSign, 
                color: 'text-emerald-600' 
              }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center">
                    <div className="p-2 rounded-lg bg-gray-50">
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <div className="ml-3">
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Price Alerts */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Price Alerts</h3>
            
            {priceAlerts.length === 0 ? (
              <div className="text-center py-8">
                <Target className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">No Price Alerts Yet</h4>
                <p className="text-gray-600 mb-6">
                  Create price alerts to get notified when ticket prices drop below your target
                </p>
                <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Target className="h-4 w-4 mr-2" />
                  Create Price Alert
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {priceAlerts.map((alert) => {
                  const PriceIcon = getPriceChangeIcon(alert.current_price, alert.target_price);
                  const priceColor = getPriceChangeColor(alert.current_price, alert.target_price);
                  
                  return (
                    <div key={alert.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <div className={`p-2 rounded-lg bg-gray-50`}>
                              <PriceIcon className={`h-5 w-5 ${priceColor}`} />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">
                                {alert.match_details.home_team} vs {alert.match_details.away_team}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {alert.match_details.league} • {new Date(alert.match_details.match_date).toLocaleDateString('en-GB')}
                              </p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Target Price</p>
                              <p className="font-semibold text-gray-900">{formatPrice(alert.target_price)}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Current Price</p>
                              <p className={`font-semibold ${priceColor}`}>
                                {formatPrice(alert.current_price)}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Platform</p>
                              <p className="font-medium text-gray-900">{alert.platform_name}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Last Checked</p>
                              <p className="text-sm text-gray-900">
                                {alert.last_checked_at 
                                  ? new Date(alert.last_checked_at).toLocaleDateString('en-GB')
                                  : 'Never'
                                }
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          <button
                            onClick={() => {
                              setSelectedMatch(alert.match_id);
                              loadPriceHistory(alert.match_id);
                            }}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View price history"
                          >
                            <BarChart3 className="h-4 w-4" />
                          </button>
                          
                          <button
                            onClick={() => deletePriceAlert(alert.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete alert"
                          >
                            <AlertCircle className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Price History Chart */}
          {selectedMatch && priceHistory[selectedMatch] && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Price History</h3>
                <button
                  onClick={() => setSelectedMatch(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-2">
                {priceHistory[selectedMatch].map((entry, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">
                        {new Date(entry.checked_at).toLocaleDateString('en-GB')}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">{entry.platform_name}</span>
                      <span className="font-semibold text-gray-900">{formatPrice(entry.price)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
