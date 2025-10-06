import { useState, useEffect, useMemo } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  ExternalLink, 
  Clock, 
  AlertCircle, 
  RefreshCw,
  DollarSign,
  Activity,
  Eye,
  CheckCircle
} from 'lucide-react';
import type { PriceData } from '@/shared/types';

interface PriceTrackerProps {
  matchId: number;
  compact?: boolean;
  showHeader?: boolean;
  autoRefresh?: boolean;
  className?: string;
}

export default function PriceTracker({ 
  matchId, 
  compact = false, 
  showHeader = true, 
  autoRefresh = false,
  className = ''
}: PriceTrackerProps) {
  const [priceData, setPriceData] = useState<PriceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

  // Auto-refresh effect
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        refreshPrices();
      }, 5 * 60 * 1000); // Refresh every 5 minutes

      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  // Initial load
  useEffect(() => {
    loadPriceData();
  }, [matchId]);

  const loadPriceData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/matches/${matchId}/prices`);
      
      if (!response.ok) {
        throw new Error('Failed to load price data');
      }
      
      const data = await response.json();
      setPriceData(data);
      setLastRefresh(new Date());
    } catch (error) {
      console.error('Failed to load price data:', error);
      setError('Unable to load price data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const refreshPrices = async () => {
    try {
      setRefreshing(true);
      setError(null);
      
      // In a real implementation, this would trigger a fresh scan
      const response = await fetch(`/api/matches/${matchId}/prices/refresh`, {
        method: 'POST'
      });
      
      if (response.ok) {
        await loadPriceData();
      } else {
        throw new Error('Failed to refresh prices');
      }
    } catch (error) {
      console.error('Failed to refresh prices:', error);
      setError('Failed to refresh prices. Please try again.');
    } finally {
      setRefreshing(false);
    }
  };

  const formatPrice = (price: number, currency: string = 'GBP') => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: currency
    }).format(price);
  };

  const formatLastChecked = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return date.toLocaleDateString('en-GB');
  };

  const getAvailabilityColor = (status: string) => {
    const colors = {
      available: 'text-green-700 bg-green-100 border-green-200',
      limited: 'text-orange-700 bg-orange-100 border-orange-200',
      sold_out: 'text-red-700 bg-red-100 border-red-200',
      unknown: 'text-grey-700 bg-grey-100 border-grey-200'
    };
    return colors[status as keyof typeof colors] || colors.unknown;
  };

  const getAvailabilityIcon = (status: string) => {
    const icons = {
      available: CheckCircle,
      limited: AlertCircle,
      sold_out: AlertCircle,
      unknown: Eye
    };
    return icons[status as keyof typeof icons] || Eye;
  };

  const getAvailabilityText = (status: string) => {
    const texts = {
      available: 'Available',
      limited: 'Limited',
      sold_out: 'Sold Out',
      unknown: 'Unknown'
    };
    return texts[status as keyof typeof texts] || 'Unknown';
  };

  // Calculate price statistics
  const priceStats = useMemo(() => {
    const availablePrices = priceData.filter(p => p.availability_status === 'available');
    
    if (availablePrices.length === 0) {
      return {
        lowest: null,
        highest: null,
        average: null,
        availableCount: 0,
        totalPlatforms: priceData.length
      };
    }

    const prices = availablePrices.map(p => p.price);
    const lowest = Math.min(...prices);
    const highest = Math.max(...prices);
    const average = prices.reduce((sum, price) => sum + price, 0) / prices.length;

    return {
      lowest,
      highest,
      average,
      availableCount: availablePrices.length,
      totalPlatforms: priceData.length
    };
  }, [priceData]);

  // Generate mock trend data (in a real app, this would come from historical data)
  const generateTrend = () => {
    const trends = ['up', 'down', 'stable'];
    const trend = trends[Math.floor(Math.random() * trends.length)];
    const change = Math.random() * 15;
    return { trend, change };
  };

  if (loading) {
    return (
      <div className={`${compact ? 'p-4' : 'p-6'} bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl ${className}`}>
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-sm text-grey-600">Loading price data...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${compact ? 'p-4' : 'p-6'} bg-gradient-to-br from-red-50 to-orange-50 rounded-xl ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center text-red-600">
            <AlertCircle className="h-5 w-5 mr-2" />
            <span className="text-sm">{error}</span>
          </div>
          <button
            onClick={loadPriceData}
            className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (priceData.length === 0) {
    return (
      <div className={`${compact ? 'p-4' : 'p-6'} bg-gradient-to-br from-grey-50 to-slate-50 rounded-xl ${className}`}>
        <div className="text-center">
          <Activity className="h-8 w-8 text-grey-400 mx-auto mb-2" />
          <p className="text-sm text-grey-600">No price data available for this match</p>
          <p className="text-xs text-grey-500 mt-1">Prices will appear when ticket monitoring begins</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-xl ${compact ? 'p-4' : 'p-6'} space-y-${compact ? '4' : '6'} ${className}`}>
      {/* Header */}
      {showHeader && (
        <div className="flex items-center justify-between">
          <div>
            <h3 className={`${compact ? 'text-base' : 'text-lg'} font-semibold text-grey-900 flex items-center`}>
              <Activity className="h-5 w-5 mr-2 text-blue-600" />
              Price Tracker
            </h3>
            {!compact && (
              <p className="text-sm text-grey-600 mt-1">Live ticket prices across platforms</p>
            )}
          </div>
          
          <button
            onClick={refreshPrices}
            disabled={refreshing}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-600 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            title="Refresh price data"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      )}

      {/* Summary Stats */}
      <div className={`grid grid-cols-${compact ? '2' : '3'} gap-4`}>
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-grey-600">Lowest Price</div>
              <div className="text-xl font-bold text-green-600">
                {priceStats.lowest ? formatPrice(priceStats.lowest) : 'N/A'}
              </div>
            </div>
            <DollarSign className="h-5 w-5 text-green-600" />
          </div>
        </div>
        
        {!compact && (
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-grey-600">Average Price</div>
                <div className="text-xl font-bold text-blue-600">
                  {priceStats.average ? formatPrice(priceStats.average) : 'N/A'}
                </div>
              </div>
              <Activity className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        )}
        
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-grey-600">Available On</div>
              <div className="text-xl font-bold text-purple-600">
                {priceStats.availableCount} / {priceStats.totalPlatforms}
              </div>
              <div className="text-xs text-grey-500">platforms</div>
            </div>
            <Eye className="h-5 w-5 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Price Data */}
      <div className="space-y-3">
        {priceData.map((item) => {
          const { trend, change } = generateTrend();
          const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
          const trendColor = trend === 'up' ? 'text-red-600' : trend === 'down' ? 'text-green-600' : 'text-grey-600';
          const AvailabilityIcon = getAvailabilityIcon(item.availability_status);
          
          return (
            <div
              key={item.id}
              className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/20 hover:bg-white/90 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-grey-900">{item.platform_name}</h4>
                    <div className="flex items-center space-x-2">
                      <div className={`flex items-center px-2 py-1 text-xs font-medium border rounded-full ${getAvailabilityColor(item.availability_status)}`}>
                        <AvailabilityIcon className="h-3 w-3 mr-1" />
                        {getAvailabilityText(item.availability_status)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className={`${compact ? 'text-lg' : 'text-xl'} font-bold text-grey-900`}>
                        {formatPrice(item.price, item.currency)}
                      </span>
                      
                      {!compact && (
                        <div className={`flex items-center text-sm ${trendColor}`}>
                          <TrendIcon className="h-4 w-4 mr-1" />
                          <span>
                            {trend === 'up' && '+'}
                            {trend === 'down' && '-'}
                            {trend !== 'stable' && `£${change.toFixed(2)}`}
                            {trend === 'stable' && 'No change'}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm font-medium text-grey-700">{item.ticket_type}</div>
                      <div className="flex items-center text-xs text-grey-500">
                        <Clock className="h-3 w-3 mr-1" />
                        {formatLastChecked(item.last_checked_at)}
                      </div>
                    </div>
                  </div>
                </div>
                
                {item.availability_status === 'available' && (
                  <button 
                    className="ml-4 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                    title={`View tickets on ${item.platform_name}`}
                    aria-label={`View tickets on ${item.platform_name}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="text-center pt-4 border-t border-white/20">
        <p className="text-xs text-grey-500">
          Prices are updated every 15 minutes. 
          {lastRefresh && (
            <span className="ml-1">
              Last refresh: {formatLastChecked(lastRefresh.toISOString())}
            </span>
          )}
        </p>
        {autoRefresh && (
          <p className="text-xs text-grey-400 mt-1">
            Auto-refresh enabled • Next update in 5 minutes
          </p>
        )}
      </div>
    </div>
  );
}

// Compact price display component
export function CompactPriceDisplay({ 
  matchId, 
  className = '' 
}: { 
  matchId: number; 
  className?: string; 
}) {
  return (
    <PriceTracker
      matchId={matchId}
      compact={true}
      showHeader={false}
      className={className}
    />
  );
}

// Price tracker skeleton loader
export function PriceTrackerSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-xl ${compact ? 'p-4' : 'p-6'} animate-pulse`}>
      <div className="space-y-4">
        {/* Header skeleton */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 bg-grey-300 rounded"></div>
            <div className="w-24 h-5 bg-grey-300 rounded"></div>
          </div>
          <div className="w-20 h-8 bg-grey-300 rounded-lg"></div>
        </div>
        
        {/* Stats skeleton */}
        <div className={`grid grid-cols-${compact ? '2' : '3'} gap-4`}>
          {Array.from({ length: compact ? 2 : 3 }).map((_, i) => (
            <div key={i} className="bg-white/80 rounded-xl p-4 border border-white/20">
              <div className="w-16 h-4 bg-grey-300 rounded mb-2"></div>
              <div className="w-20 h-6 bg-grey-300 rounded"></div>
            </div>
          ))}
        </div>
        
        {/* Price items skeleton */}
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white/80 rounded-xl p-4 border border-white/20">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-24 h-5 bg-grey-300 rounded"></div>
                    <div className="w-16 h-6 bg-grey-300 rounded-full"></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="w-20 h-7 bg-grey-300 rounded"></div>
                    <div className="w-16 h-4 bg-grey-300 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
