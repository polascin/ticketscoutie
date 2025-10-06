import { useState, useMemo } from 'react';
import { 
  Activity, 
  Wifi, 
  WifiOff, 
  Play, 
  Pause, 
  RefreshCw, 
  Volume2, 
  VolumeX, 
  Bell, 
  BellOff,
  Clock,
  Circle,
  AlertCircle,
  Users,
  Timer,
  Zap,
  Target
} from 'lucide-react';
import { useLiveMatches } from '@/react-app/hooks/useLiveMatches';
import MatchCard from '@/react-app/components/MatchCard';
import LiveMatchStatus, { LiveMatchScore, LiveMatchEvents } from '@/react-app/components/LiveMatchStatus';

interface LiveMatchMonitorProps {
  className?: string;
  showControls?: boolean;
  maxMatches?: number;
  enableSound?: boolean;
  enableNotifications?: boolean;
  autoRefresh?: boolean;
}

export default function LiveMatchMonitor({
  className = '',
  showControls = true,
  maxMatches = 20,
  enableSound = false,
  enableNotifications = false,
  autoRefresh = true
}: LiveMatchMonitorProps) {
  const [soundEnabled, setSoundEnabled] = useState(enableSound);
  const [notificationsEnabled, setNotificationsEnabled] = useState(enableNotifications);
  const [view, setView] = useState<'all' | 'live' | 'today' | 'upcoming'>('all');

  const {
    matches,
    loading,
    error,
    lastUpdate,
    refreshMatches,
    toggleAutoRefresh,
    getMatchStatus,
    isMatchLive,
    connectionStatus
  } = useLiveMatches({
    autoRefresh,
    refreshInterval: 30000,
    enableWebSocket: true,
    playSound: soundEnabled,
    showNotifications: notificationsEnabled
  });

  // Filter matches based on view
  const filteredMatches = useMemo(() => {
    let filtered = matches.slice(0, maxMatches);
    
    switch (view) {
      case 'live':
        filtered = filtered.filter(match => isMatchLive(match.id));
        break;
      case 'today':
        const today = new Date().toDateString();
        filtered = filtered.filter(match => 
          new Date(match.match_date).toDateString() === today
        );
        break;
      case 'upcoming':
        const now = new Date();
        filtered = filtered.filter(match => 
          new Date(match.match_date) > now
        );
        break;
      default:
        // 'all' - no additional filtering
        break;
    }
    
    return filtered;
  }, [matches, view, maxMatches, isMatchLive]);

  // Get statistics
  const stats = useMemo(() => {
    const liveCount = matches.filter(match => isMatchLive(match.id)).length;
    const todayCount = matches.filter(match => 
      new Date(match.match_date).toDateString() === new Date().toDateString()
    ).length;
    const upcomingCount = matches.filter(match => 
      new Date(match.match_date) > new Date()
    ).length;
    
    return {
      total: matches.length,
      live: liveCount,
      today: todayCount,
      upcoming: upcomingCount
    };
  }, [matches, isMatchLive]);

  // Connection status indicator
  const getConnectionIndicator = () => {
    switch (connectionStatus) {
      case 'connected':
        return { icon: Wifi, color: 'text-green-500', text: 'Connected' };
      case 'connecting':
        return { icon: RefreshCw, color: 'text-yellow-500', text: 'Connecting...' };
      case 'error':
        return { icon: AlertCircle, color: 'text-red-500', text: 'Error' };
      default:
        return { icon: WifiOff, color: 'text-gray-500', text: 'Disconnected' };
    }
  };

  const connectionIndicator = getConnectionIndicator();
  const ConnectionIcon = connectionIndicator.icon;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header with Controls */}
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Title and Status */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Activity className="h-6 w-6 text-white" />
              </div>
              {stats.live > 0 && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
              )}
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                Live Match Monitor
                {stats.live > 0 && (
                  <span className="ml-3 px-3 py-1 bg-red-100 text-red-800 text-sm font-bold rounded-full animate-pulse">
                    {stats.live} LIVE
                  </span>
                )}
              </h2>
              <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                <div className={`flex items-center space-x-1 ${connectionIndicator.color}`}>
                  <ConnectionIcon className={`h-4 w-4 ${connectionStatus === 'connecting' ? 'animate-spin' : ''}`} />
                  <span>{connectionIndicator.text}</span>
                </div>
                {lastUpdate && (
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>Updated {lastUpdate.toLocaleTimeString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          {showControls && (
            <div className="flex items-center space-x-3">
              {/* Auto-refresh toggle */}
              <button
                onClick={toggleAutoRefresh}
                className={`inline-flex items-center px-3 py-2 rounded-lg font-medium transition-all ${
                  autoRefresh 
                    ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title={autoRefresh ? 'Disable auto-refresh' : 'Enable auto-refresh'}
              >
                {autoRefresh ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>

              {/* Sound toggle */}
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`inline-flex items-center px-3 py-2 rounded-lg font-medium transition-all ${
                  soundEnabled 
                    ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title={soundEnabled ? 'Disable sound' : 'Enable sound'}
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>

              {/* Notifications toggle */}
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`inline-flex items-center px-3 py-2 rounded-lg font-medium transition-all ${
                  notificationsEnabled 
                    ? 'bg-purple-100 text-purple-700 hover:bg-purple-200' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                title={notificationsEnabled ? 'Disable notifications' : 'Enable notifications'}
              >
                {notificationsEnabled ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
              </button>

              {/* Manual refresh */}
              <button
                onClick={refreshMatches}
                disabled={loading}
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-medium hover:from-emerald-700 hover:to-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-600 text-sm font-medium">Total Matches</p>
                <p className="text-2xl font-bold text-emerald-900">{stats.total}</p>
              </div>
              <Users className="h-6 w-6 text-emerald-600" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-4 border border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-600 text-sm font-medium">Live Now</p>
                <p className="text-2xl font-bold text-red-900 flex items-center">
                  {stats.live}
                  {stats.live > 0 && <Circle className="h-3 w-3 text-red-500 ml-2 animate-pulse fill-current" />}
                </p>
              </div>
              <Zap className="h-6 w-6 text-red-600" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Today</p>
                <p className="text-2xl font-bold text-blue-900">{stats.today}</p>
              </div>
              <Timer className="h-6 w-6 text-blue-600" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-medium">Upcoming</p>
                <p className="text-2xl font-bold text-purple-900">{stats.upcoming}</p>
              </div>
              <Target className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        {/* View Filter */}
        <div className="flex flex-wrap gap-2 mt-4">
          {(['all', 'live', 'today', 'upcoming'] as const).map((filterView) => (
            <button
              key={filterView}
              onClick={() => setView(filterView)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                view === filterView
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filterView === 'all' && `All (${stats.total})`}
              {filterView === 'live' && `Live (${stats.live})`}
              {filterView === 'today' && `Today (${stats.today})`}
              {filterView === 'upcoming' && `Upcoming (${stats.upcoming})`}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center">
            <AlertCircle className="h-6 w-6 text-red-600 mr-3" />
            <div>
              <h3 className="text-red-800 font-semibold">Connection Error</h3>
              <p className="text-red-700 text-sm mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && filteredMatches.length === 0 && (
        <div className="text-center py-12">
          <div className="relative mb-6">
            <div className="w-16 h-16 border-4 border-emerald-200 rounded-full animate-spin">
              <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Loading Live Matches</h3>
          <p className="text-gray-600">Connecting to live match data...</p>
        </div>
      )}

      {/* Matches Grid */}
      {!loading && filteredMatches.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredMatches.map((match) => {
            const liveStatus = getMatchStatus(match.id);
            const isLive = isMatchLive(match.id);
            
            return (
              <div key={match.id} className="relative">
                {/* Live status overlay */}
                {liveStatus && (
                  <div className="absolute top-4 left-4 z-10">
                    <LiveMatchStatus status={liveStatus} matchId={match.id} size="sm" />
                  </div>
                )}
                
                {/* Score overlay for live matches */}
                {liveStatus && liveStatus.home_score !== undefined && liveStatus.away_score !== undefined && (
                  <div className="absolute top-4 right-4 z-10">
                    <LiveMatchScore 
                      status={liveStatus} 
                      homeTeam={match.home_team_name}
                      awayTeam={match.away_team_name}
                      size="sm" 
                    />
                  </div>
                )}
                
                <MatchCard
                  match={match}
                  showPriceTracker={true}
                  className={`transform transition-all duration-300 ${
                    isLive ? 'ring-2 ring-red-500 ring-opacity-75 shadow-2xl scale-105' : ''
                  }`}
                />
                
                {/* Enhanced status/events overlay */}
                {liveStatus && liveStatus.events && liveStatus.events.length > 0 && (
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <div className="bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg p-3">
                      <LiveMatchEvents 
                        events={liveStatus.events} 
                        maxEvents={3}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredMatches.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Activity className="h-10 w-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            No {view !== 'all' && view} matches found
          </h3>
          <p className="text-gray-600 mb-4">
            {view === 'live' && 'No matches are currently live.'}
            {view === 'today' && 'No matches scheduled for today.'}
            {view === 'upcoming' && 'No upcoming matches found.'}
            {view === 'all' && 'No matches available at the moment.'}
          </p>
          <button
            onClick={refreshMatches}
            className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </button>
        </div>
      )}
    </div>
  );
}

export { LiveMatchMonitor };
