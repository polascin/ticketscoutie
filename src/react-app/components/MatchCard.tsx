import { useState } from 'react';
import { Calendar, MapPin, ExternalLink, Bell, Star, TrendingUp, Clock, Shield, Zap, AlertTriangle, AlertCircle } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import PriceTracker from './PriceTracker';
import type { Match, MochaUser } from '@/shared/types';

interface MatchCardProps {
  match: Match;
  showPriceTracker?: boolean;
  onCreateAlert?: (matchId: number) => void;
  className?: string;
}

export default function MatchCard({ 
  match, 
  showPriceTracker = false, 
  onCreateAlert,
  className = ''
}: MatchCardProps) {
  const [isCreatingAlert, setIsCreatingAlert] = useState(false);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;

  const handleImageError = (imageKey: string) => {
    setImageErrors(prev => ({ ...prev, [imageKey]: true }));
  };

  const formatMatchDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return 'Date TBD';
      }
      
      const now = new Date();
      const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      
      const dateOptions: Intl.DateTimeFormatOptions = {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      };
      
      const timeOptions: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      };
      
      const formattedDate = date.toLocaleDateString('en-GB', dateOptions);
      const formattedTime = date.toLocaleTimeString('en-GB', timeOptions);
      
      if (diffDays === 0) {
        return `Today, ${formattedTime}`;
      } else if (diffDays === 1) {
        return `Tomorrow, ${formattedTime}`;
      } else if (diffDays > 0 && diffDays <= 7) {
        return `${formattedDate}, ${formattedTime}`;
      } else {
        return `${formattedDate}, ${formattedTime}`;
      }
    } catch (error) {
      console.error('Date formatting error:', error);
      return 'Date TBD';
    }
  };

  const getTimeUntilMatch = (dateString: string) => {
    try {
      const matchDate = new Date(dateString);
      if (isNaN(matchDate.getTime())) {
        return null;
      }
      
      const now = new Date();
      const diffMs = matchDate.getTime() - now.getTime();
      
      if (diffMs <= 0) {
        return 'Match started';
      }
      
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      
      if (diffDays > 0) {
        return `${diffDays} day${diffDays > 1 ? 's' : ''}`;
      } else if (diffHours > 0) {
        return `${diffHours} hour${diffHours > 1 ? 's' : ''}`;
      } else {
        const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''}`;
      }
    } catch (error) {
      return null;
    }
  };

  const handleCreateAlert = async () => {
    if (!typedUser) {
      alert('Please sign in to create alerts.');
      return;
    }

    if (!onCreateAlert) return;

    setIsCreatingAlert(true);
    try {
      await onCreateAlert(match.id);
    } catch (error) {
      console.error('Failed to create alert:', error);
    } finally {
      setIsCreatingAlert(false);
    }
  };

  const getPlatformIcon = (platform: string) => {
    const platformLower = platform?.toLowerCase() || '';
    
    if (platformLower.includes('uefa')) return '🏆';
    if (platformLower.includes('ticketmaster')) return '🎫';
    if (platformLower.includes('official')) return '⚽';
    if (platformLower.includes('club')) return '🏟️';
    return '🎯';
  };

  const timeUntil = getTimeUntilMatch(match.match_date);
  const isUpcoming = timeUntil && timeUntil !== 'Match started';

  return (
    <div className={`group relative overflow-hidden rounded-3xl transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-500/20 ${className}`}>
      {/* Background with enhanced glassmorphism */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-emerald-50/80 to-teal-50/80 backdrop-blur-xl border border-white/20 shadow-xl"></div>
      
      {/* Animated background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Header Section with Enhanced Badges */}
      <div className="relative">
        {/* Status Badges Container */}
        <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-start">
          {/* League Badge - Enhanced */}
          <div className="glass-emerald rounded-xl px-4 py-2 shadow-lg backdrop-blur-sm border border-emerald-200/50">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-800 font-bold text-sm tracking-wide uppercase">
                {match.league_name}
              </span>
            </div>
          </div>

          {/* High Demand Badge - Enhanced */}
          {match.is_high_demand && (
            <div className="bg-gradient-to-r from-red-500 via-red-600 to-orange-500 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg backdrop-blur-sm border border-red-300/50 animate-pulse">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 animate-bounce" />
                <span className="tracking-wide">HIGH DEMAND</span>
              </div>
            </div>
          )}
        </div>

        {/* Enhanced Teams Section */}
        <div className="relative p-8 pt-16">
          {/* Main Match Title with enhanced styling and responsive wrapping */}
          <div className="text-center mb-8 px-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-800 via-slate-900 to-emerald-800 mb-4 leading-tight tracking-tight break-words hyphens-auto">
              <span className="block sm:inline">{match.home_team_name}</span>
              <span className="mx-2 sm:mx-3 text-emerald-600 block sm:inline text-lg sm:text-3xl lg:text-4xl">vs</span>
              <span className="block sm:inline">{match.away_team_name}</span>
            </h2>
            <div className="flex items-center justify-center space-x-2">
              <div className="h-1 w-12 bg-gradient-to-r from-transparent to-emerald-500 rounded-full"></div>
              <div className="h-2 w-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full shadow-lg"></div>
              <div className="h-1 w-12 bg-gradient-to-r from-teal-500 to-transparent rounded-full"></div>
            </div>
          </div>

          {/* Enhanced Teams Display */}
          <div className="flex items-center justify-between mb-6">
            {/* Home Team - Enhanced */}
            <div className="flex items-center space-x-4 flex-1">
              <div className="relative group">
                {match.home_team_logo && !imageErrors.home ? (
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                    <img
                      src={match.home_team_logo}
                      alt={`${match.home_team_name} logo`}
                      className="relative w-16 h-16 object-contain rounded-2xl bg-white/90 shadow-xl border-2 border-white/50 group-hover:scale-110 transition-transform duration-300"
                      onError={() => handleImageError('home')}
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 via-emerald-200 to-teal-200 rounded-2xl flex items-center justify-center border-2 border-white/50 shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <span className="text-emerald-700 font-black text-2xl">
                      {match.home_team_name.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="absolute -inset-1 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-black text-slate-900 text-lg sm:text-xl group-hover:text-emerald-700 transition-colors duration-300 break-words hyphens-auto leading-tight">
                  {match.home_team_name}
                </h3>
                <p className="text-sm text-slate-600 font-semibold tracking-wide uppercase">Home</p>
              </div>
            </div>

            {/* Enhanced VS Separator */}
            <div className="px-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur-md opacity-50"></div>
                <div className="relative bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white px-6 py-3 rounded-2xl font-black text-xl shadow-xl border border-white/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  VS
                </div>
              </div>
            </div>

            {/* Away Team - Enhanced */}
            <div className="flex items-center space-x-4 flex-1 flex-row-reverse">
              <div className="relative group">
                {match.away_team_logo && !imageErrors.away ? (
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-blue-400 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                    <img
                      src={match.away_team_logo}
                      alt={`${match.away_team_name} logo`}
                      className="relative w-16 h-16 object-contain rounded-2xl bg-white/90 shadow-xl border-2 border-white/50 group-hover:scale-110 transition-transform duration-300"
                      onError={() => handleImageError('away')}
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-100 via-teal-200 to-blue-200 rounded-2xl flex items-center justify-center border-2 border-white/50 shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <span className="text-teal-700 font-black text-2xl">
                      {match.away_team_name.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="absolute -inset-1 bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="flex-1 min-w-0 text-right">
                <h3 className="font-black text-slate-900 text-lg sm:text-xl group-hover:text-teal-700 transition-colors duration-300 break-words hyphens-auto leading-tight">
                  {match.away_team_name}
                </h3>
                <p className="text-sm text-slate-600 font-semibold tracking-wide uppercase">Away</p>
              </div>
            </div>
          </div>

          {/* Enhanced Time Until Match */}
          {isUpcoming && timeUntil && (
            <div className="flex items-center justify-center">
              <div className="glass-white rounded-2xl px-6 py-3 shadow-lg border border-emerald-200/50 backdrop-blur-sm">
                <div className="flex items-center space-x-3 text-emerald-800">
                  <div className="relative">
                    <Clock className="h-5 w-5 animate-pulse" />
                    <div className="absolute inset-0 bg-emerald-400 rounded-full blur-md opacity-30 animate-pulse"></div>
                  </div>
                  <span className="font-bold text-lg tracking-wide">
                    {timeUntil} away
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Match Details Section */}
      <div className="relative p-8 space-y-6">
        {/* Enhanced Date and Venue */}
        <div className="space-y-4">
          <div className="glass-white rounded-2xl p-4 border border-emerald-100/50 backdrop-blur-sm">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Calendar className="h-6 w-6 text-emerald-600" />
                <div className="absolute inset-0 bg-emerald-400 rounded-full blur-md opacity-30"></div>
              </div>
              <div>
                <p className="font-bold text-slate-900 text-lg">{formatMatchDate(match.match_date)}</p>
                <p className="text-sm text-slate-600 font-medium">Match Date & Time</p>
              </div>
            </div>
          </div>
          
          {match.venue && (
            <div className="glass-white rounded-2xl p-4 border border-teal-100/50 backdrop-blur-sm">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <MapPin className="h-6 w-6 text-teal-600" />
                  <div className="absolute inset-0 bg-teal-400 rounded-full blur-md opacity-30"></div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900 text-lg break-words hyphens-auto">{match.venue}</p>
                  <p className="text-sm text-slate-600 font-medium">Stadium</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Enhanced Price Tracker */}
        {showPriceTracker && (
          <div className="border-t-2 border-gradient-to-r from-emerald-200 to-teal-200 pt-6">
            <PriceTracker matchId={match.id} />
          </div>
        )}

        {/* Enhanced Official Platform */}
        {match.official_platform && (
          <div className="glass-emerald rounded-2xl p-5 border border-emerald-200/50 backdrop-blur-sm shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-2xl bg-white/50 rounded-xl p-3">
                  {getPlatformIcon(match.official_platform)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-bold text-emerald-900 break-words hyphens-auto">
                    {match.official_platform}
                  </p>
                  <p className="text-sm text-emerald-700 font-semibold tracking-wide uppercase">Official Platform</p>
                </div>
              </div>
              <div className="relative">
                <Shield className="h-8 w-8 text-emerald-600" />
                <div className="absolute inset-0 bg-emerald-400 rounded-full blur-lg opacity-40 animate-pulse"></div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Action Buttons */}
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
          {/* Enhanced Create Alert Button */}
          <button
            onClick={handleCreateAlert}
            disabled={isCreatingAlert || !typedUser}
            className="group flex-1 relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 p-[2px] hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold px-6 py-4 rounded-2xl group-hover:scale-[0.98] transition-transform duration-200">
              {isCreatingAlert ? (
                <div className="flex items-center justify-center space-x-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  <span className="text-lg">Creating Alert...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-3">
                  <Bell className="h-5 w-5 group-hover:animate-bounce" />
                  <span className="text-lg">
                    {typedUser ? 'Create Alert' : 'Sign In for Alerts'}
                  </span>
                </div>
              )}
            </div>
          </button>

          {/* Enhanced View Tickets Button */}
          {match.ticket_url && (
            <a
              href={match.ticket_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-sm border-2 border-emerald-500 p-[2px] hover:shadow-xl hover:shadow-emerald-500/20 transition-all duration-300"
            >
              <div className="relative bg-white/90 backdrop-blur-sm text-emerald-600 font-bold px-6 py-4 rounded-2xl group-hover:scale-[0.98] group-hover:bg-emerald-50 transition-all duration-200">
                <div className="flex items-center justify-center space-x-3">
                  <ExternalLink className="h-5 w-5 group-hover:animate-pulse" />
                  <span className="text-lg">View Tickets</span>
                </div>
              </div>
            </a>
          )}
        </div>

        {/* Enhanced Match Status Indicators */}
        <div className="glass-white rounded-2xl p-4 border border-slate-200/50 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              {match.is_high_demand && (
                <div className="flex items-center space-x-2 text-red-600">
                  <AlertTriangle className="h-5 w-5 animate-pulse" />
                  <span className="text-sm font-bold tracking-wide uppercase">High Demand</span>
                </div>
              )}
              
              {match.official_platform && (
                <div className="flex items-center space-x-2 text-emerald-600">
                  <Shield className="h-5 w-5" />
                  <span className="text-sm font-bold tracking-wide uppercase">Official</span>
                </div>
              )}
              
              {showPriceTracker && (
                <div className="flex items-center space-x-2 text-blue-600">
                  <Zap className="h-5 w-5 animate-pulse" />
                  <span className="text-sm font-bold tracking-wide uppercase">Price Tracked</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2 text-slate-500">
              <Star className="h-4 w-4" />
              <span className="text-xs font-medium">
                ID: {match.id}
              </span>
            </div>
          </div>
        </div>

        {/* Enhanced User Guidance */}
        {!typedUser && (
          <div className="glass-blue rounded-2xl p-5 border border-blue-200/50 backdrop-blur-sm">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-blue-900 font-semibold text-lg mb-1">
                  Enhance Your Experience
                </p>
                <p className="text-blue-800 text-sm leading-relaxed">
                  Sign in to create custom alerts, track price changes, and get notified when tickets become available for this match.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
