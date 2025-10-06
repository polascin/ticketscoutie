import { useState, useMemo, memo } from 'react';
import { Calendar, MapPin, ExternalLink, Bell, Star, TrendingUp, Shield, Zap, AlertTriangle, AlertCircle, Trophy, Users, Timer, Crown } from 'lucide-react';
import { useAuth } from '@getmocha/users-service/react';
import PriceTracker from './PriceTracker';
import { MatchTeamLogo, ElevatedTeamLogo } from './TeamLogo';
import type { Match, MochaUser } from '@/shared/types';

interface MatchCardProps {
  match: Match;
  showPriceTracker?: boolean;
  onCreateAlert?: (matchId: number) => void;
  className?: string;
  variant?: 'default' | 'compact' | 'featured';
}

export default memo(function MatchCard({ 
  match, 
  showPriceTracker = false, 
  onCreateAlert,
  className = '',
  variant = 'default'
}: MatchCardProps) {
  const [isCreatingAlert, setIsCreatingAlert] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { user } = useAuth();
  const typedUser = user as MochaUser | null;

  const formatMatchDate = useMemo(() => {
    try {
      const date = new Date(match.match_date);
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
  }, [match.match_date]);

  const timeUntilMatch = useMemo(() => {
    try {
      const matchDate = new Date(match.match_date);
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
      const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      
      if (diffDays > 7) {
        return `${diffDays} days`;
      } else if (diffDays > 0) {
        return `${diffDays}d ${diffHours}h`;
      } else if (diffHours > 0) {
        return `${diffHours}h ${diffMinutes}m`;
      } else {
        return `${diffMinutes}m`;
      }
    } catch (error) {
      return null;
    }
  }, [match.match_date]);

  const matchUrgency = useMemo(() => {
    try {
      const matchDate = new Date(match.match_date);
      if (isNaN(matchDate.getTime())) return 'unknown';
      
      const now = new Date();
      const diffHours = (matchDate.getTime() - now.getTime()) / (1000 * 60 * 60);
      
      if (diffHours <= 0) return 'live';
      if (diffHours <= 24) return 'urgent';
      if (diffHours <= 72) return 'soon';
      return 'upcoming';
    } catch (error) {
      return 'unknown';
    }
  }, [match.match_date]);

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

  const getLeagueInfo = (leagueName: string) => {
    const lower = leagueName.toLowerCase();
    
    if (lower.includes('premier')) return { tier: 'elite', icon: Crown, color: 'text-purple-600' };
    if (lower.includes('champions')) return { tier: 'elite', icon: Trophy, color: 'text-blue-600' };
    if (lower.includes('europa')) return { tier: 'major', icon: Star, color: 'text-orange-600' };
    if (lower.includes('world cup')) return { tier: 'elite', icon: Trophy, color: 'text-gold-600' };
    if (lower.includes('fa cup')) return { tier: 'major', icon: Trophy, color: 'text-red-600' };
    
    return { tier: 'standard', icon: Users, color: 'text-emerald-600' };
  };

  const isUpcoming = timeUntilMatch && timeUntilMatch !== 'Match started';
  const leagueInfo = getLeagueInfo(match.league_name);
  const LeagueIcon = leagueInfo.icon;

  // Truncate team names for better display
  const truncateName = (name: string, maxLength: number = 25) => {
    return name.length > maxLength ? `${name.substring(0, maxLength - 3)}...` : name;
  };

  // Get urgency styling
  const getUrgencyStyles = () => {
    switch (matchUrgency) {
      case 'live':
        return {
          border: 'border-red-300/50',
          bg: 'from-red-50 via-red-25 to-orange-50',
          glow: 'group-hover:shadow-red-500/25',
          pulse: 'animate-pulse'
        };
      case 'urgent':
        return {
          border: 'border-orange-300/50',
          bg: 'from-orange-50 via-yellow-25 to-amber-50',
          glow: 'group-hover:shadow-orange-500/25',
          pulse: ''
        };
      case 'soon':
        return {
          border: 'border-emerald-300/50',
          bg: 'from-emerald-50 via-teal-25 to-cyan-50',
          glow: 'group-hover:shadow-emerald-500/25',
          pulse: ''
        };
      default:
        return {
          border: 'border-slate-200/50',
          bg: 'from-white via-slate-25 to-gray-50',
          glow: 'group-hover:shadow-slate-500/20',
          pulse: ''
        };
    }
  };

  const urgencyStyles = getUrgencyStyles();

  if (variant === 'compact') {
    return (
      <article 
        className={`group relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02] ${urgencyStyles.glow} ${className}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Compact Background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${urgencyStyles.bg} backdrop-blur-xl border ${urgencyStyles.border} shadow-lg ${urgencyStyles.pulse}`}></div>
        
        <div className="relative p-4">
          {/* Compact Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <LeagueIcon className={`h-4 w-4 ${leagueInfo.color}`} />
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                {truncateName(match.league_name, 12)}
              </span>
            </div>
            
            {match.is_high_demand && (
              <div className="flex items-center space-x-1 bg-red-100 text-red-700 px-2 py-1 rounded-lg text-xs font-bold">
                <TrendingUp className="h-3 w-3" />
                <span>HOT</span>
              </div>
            )}
          </div>

          {/* Teams */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2 flex-1 min-w-0">
              <ElevatedTeamLogo
                src={match.home_team_logo}
                teamName={match.home_team_name}
                size="sm"
              />
              <span className="font-semibold text-gray-900 text-sm truncate">
                {truncateName(match.home_team_name, 15)}
              </span>
            </div>
            
            <div className="px-2 py-1 bg-white/80 rounded-lg font-bold text-xs text-gray-600">
              VS
            </div>
            
            <div className="flex items-center space-x-2 flex-1 min-w-0 flex-row-reverse">
              <ElevatedTeamLogo
                src={match.away_team_logo}
                teamName={match.away_team_name}
                size="sm"
              />
              <span className="font-semibold text-gray-900 text-sm text-right truncate">
                {truncateName(match.away_team_name, 15)}
              </span>
            </div>
          </div>

          {/* Match Info */}
          <div className="space-y-2 text-xs text-gray-600 mb-3">
            <div className="flex items-center">
              <Calendar className="h-3 w-3 mr-2" />
              <span>{formatMatchDate}</span>
            </div>
            {match.venue && (
              <div className="flex items-center">
                <MapPin className="h-3 w-3 mr-2" />
                <span className="truncate">{match.venue}</span>
              </div>
            )}
          </div>

          {/* Time Until */}
          {isUpcoming && timeUntilMatch && (
            <div className="flex items-center justify-center mb-3">
              <div className="bg-white/80 rounded-lg px-3 py-1.5 text-xs font-bold text-emerald-700 border border-emerald-200">
                <Timer className="h-3 w-3 inline mr-1" />
                {timeUntilMatch}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleCreateAlert}
              disabled={isCreatingAlert || !typedUser}
              className="flex-1 bg-emerald-600 text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors disabled:opacity-50"
            >
              {isCreatingAlert ? 'Creating...' : 'Alert'}
            </button>
            
            {match.ticket_url && (
              <a
                href={match.ticket_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-white/80 text-gray-700 px-3 py-2 rounded-lg text-xs font-semibold border border-gray-200 hover:bg-gray-50 transition-colors text-center"
              >
                Tickets
              </a>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article 
      className={`group relative overflow-hidden rounded-3xl transition-all duration-700 hover:scale-[1.02] ${urgencyStyles.glow} hover:shadow-2xl ${className}`}
      aria-labelledby={`match-title-${match.id}`}
      role="article"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Enhanced Background with urgency styling */}
      <div className={`absolute inset-0 bg-gradient-to-br ${urgencyStyles.bg} backdrop-blur-xl border ${urgencyStyles.border} shadow-xl ${urgencyStyles.pulse}`}></div>
      
      {/* Dynamic hover gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>

      {/* Animated corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-400/20 to-transparent rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-1000"></div>

      {/* Header Section with Enhanced Badges */}
      <div className="relative">
        {/* Status Badges Container */}
        <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-start">
          {/* League Badge with tier indication */}
          <div className="glass-emerald rounded-2xl px-4 py-3 shadow-lg backdrop-blur-sm border border-emerald-200/50 transform group-hover:scale-105 transition-transform duration-300">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <LeagueIcon className={`h-5 w-5 ${leagueInfo.color}`} />
                {leagueInfo.tier === 'elite' && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                )}
              </div>
              <div>
                <span className="text-emerald-800 font-bold text-sm tracking-wide uppercase block">
                  {truncateName(match.league_name, 18)}
                </span>
                <span className="text-emerald-600 text-xs font-medium capitalize">
                  {leagueInfo.tier} tier
                </span>
              </div>
            </div>
          </div>

          {/* Status Indicators */}
          <div className="flex flex-col space-y-2">
            {/* Match urgency indicator */}
            {matchUrgency === 'urgent' && (
              <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-lg backdrop-blur-sm border border-orange-300/50 animate-pulse">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-3 w-3" />
                  <span>URGENT</span>
                </div>
              </div>
            )}

            {/* High Demand Badge */}
            {match.is_high_demand && (
              <div className="bg-gradient-to-r from-red-500 via-red-600 to-orange-500 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-lg backdrop-blur-sm border border-red-300/50">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-3 w-3" />
                  <span>HIGH DEMAND</span>
                </div>
              </div>
            )}

            {/* Live indicator */}
            {matchUrgency === 'live' && (
              <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-lg backdrop-blur-sm border border-red-400/50 animate-pulse">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span>LIVE NOW</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Teams Section */}
        <div className="relative p-6 pt-20">
          {/* Main Match Title with enhanced typography */}
          <div className="text-center mb-8">
            <h2 
              id={`match-title-${match.id}`}
              className="text-base sm:text-lg lg:text-xl xl:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-800 via-slate-900 to-emerald-800 mb-4 leading-tight tracking-tight"
            >
              <span className="block mb-2">{truncateName(match.home_team_name, 30)}</span>
              <div className="flex items-center justify-center space-x-4 my-3">
                <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-emerald-500 rounded-full"></div>
                <span className="text-emerald-600 text-sm sm:text-base lg:text-lg font-black px-3 py-1 bg-white/80 rounded-lg border border-emerald-200">
                  VS
                </span>
                <div className="h-0.5 w-12 bg-gradient-to-r from-emerald-500 to-transparent rounded-full"></div>
              </div>
              <span className="block">{truncateName(match.away_team_name, 30)}</span>
            </h2>
          </div>

          {/* Enhanced Teams Display with animations */}
          <div className="flex items-center justify-center gap-6 mb-8">
            {/* Home Team */}
            <div className="flex-1 max-w-xs">
              <div className="relative group text-center">
                <MatchTeamLogo
                  teamName={match.home_team_name}
                  logoUrl={match.home_team_logo}
                  isHome={true}
                  size="xl"
                  verified={match.official_platform ? true : false}
                />
                <div className="mt-6">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-emerald-700 transition-colors duration-300">
                    {match.home_team_name}
                  </h3>
                </div>
              </div>
            </div>

            {/* Enhanced VS Separator */}
            <div className="flex-shrink-0 px-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur-lg opacity-60 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white px-6 py-4 rounded-2xl font-black text-lg shadow-2xl border-2 border-white/20 group-hover:scale-110 transition-all duration-500 hover:rotate-3">
                  <div className="flex flex-col items-center">
                    <span className="text-lg lg:text-xl">VS</span>
                    {isUpcoming && timeUntilMatch && (
                      <span className="text-xs mt-1 opacity-90">{timeUntilMatch}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Away Team */}
            <div className="flex-1 max-w-xs">
              <div className="relative group text-center">
                <MatchTeamLogo
                  teamName={match.away_team_name}
                  logoUrl={match.away_team_logo}
                  isHome={false}
                  size="xl"
                  verified={match.official_platform ? true : false}
                />
                <div className="mt-6">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-teal-700 transition-colors duration-300">
                    {match.away_team_name}
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Match Details Section */}
      <div className="relative p-6 space-y-6">
        {/* Date and Venue Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass-white rounded-2xl p-4 border border-emerald-100/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg">
                <Calendar className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-slate-900 text-sm lg:text-base mb-1">{formatMatchDate}</p>
                <p className="text-xs text-slate-600 font-semibold uppercase tracking-wide">Match Date & Time</p>
                {isUpcoming && timeUntilMatch && (
                  <p className="text-xs text-emerald-600 font-bold mt-1">
                    {timeUntilMatch} remaining
                  </p>
                )}
              </div>
            </div>
          </div>
          
          {match.venue && (
            <div className="glass-white rounded-2xl p-4 border border-teal-100/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-teal-500 to-blue-500 text-white shadow-lg">
                  <MapPin className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900 text-sm lg:text-base mb-1" title={match.venue}>
                    {match.venue}
                  </p>
                  <p className="text-xs text-slate-600 font-semibold uppercase tracking-wide">Stadium</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Price Tracker */}
        {showPriceTracker && (
          <div className="border-t border-emerald-200/50 pt-6">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-1 border border-purple-200/50">
              <div className="bg-white/80 rounded-xl p-4">
                <PriceTracker matchId={match.id} />
              </div>
            </div>
          </div>
        )}

        {/* Official Platform */}
        {match.official_platform && (
          <div className="glass-emerald rounded-2xl p-5 border border-emerald-200/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 min-w-0 flex-1">
                <div className="text-2xl bg-white/60 rounded-xl p-3 shadow-md">
                  {getPlatformIcon(match.official_platform)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-bold text-emerald-900 mb-1" title={match.official_platform}>
                    {match.official_platform}
                  </p>
                  <p className="text-xs text-emerald-700 font-semibold uppercase tracking-wide">Official Platform</p>
                  <p className="text-xs text-emerald-600 mt-1">Verified & Secure</p>
                </div>
              </div>
              <Shield className="h-8 w-8 text-emerald-600 flex-shrink-0" />
            </div>
          </div>
        )}

        {/* Enhanced Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          {/* Create Alert Button */}
          <button
            onClick={handleCreateAlert}
            disabled={isCreatingAlert || !typedUser}
            className="group flex-1 relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 p-[3px] hover:shadow-xl hover:shadow-emerald-500/40 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
            aria-label={typedUser ? 'Create alert for this match' : 'Sign in to create alerts'}
          >
            <div className="relative bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold px-6 py-4 rounded-2xl group-hover:from-emerald-700 group-hover:to-teal-600 transition-all duration-300">
              {isCreatingAlert ? (
                <div className="flex items-center justify-center space-x-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  <span className="text-sm lg:text-base">Creating Alert...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-3">
                  <Bell className="h-5 w-5 group-hover:animate-pulse" />
                  <span className="text-sm lg:text-base">
                    {typedUser ? 'Create Smart Alert' : 'Sign In for Alerts'}
                  </span>
                  <div className="w-2 h-2 bg-yellow-300 rounded-full animate-pulse"></div>
                </div>
              )}
            </div>
          </button>

          {/* View Tickets Button */}
          {match.ticket_url && (
            <a
              href={match.ticket_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 relative overflow-hidden rounded-2xl bg-white/90 backdrop-blur-sm border-3 border-emerald-500 p-[3px] hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-500 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
              aria-label="View tickets on external site (opens in new tab)"
            >
              <div className="relative bg-white/95 backdrop-blur-sm text-emerald-600 font-bold px-6 py-4 rounded-2xl group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-all duration-300">
                <div className="flex items-center justify-center space-x-3">
                  <ExternalLink className="h-5 w-5 group-hover:scale-110 transition-transform" />
                  <span className="text-sm lg:text-base">View Tickets</span>
                  <div className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                    LIVE
                  </div>
                </div>
              </div>
            </a>
          )}
        </div>

        {/* Enhanced Status Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass-white rounded-2xl p-4 border border-slate-200/50 backdrop-blur-sm shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-wrap">
                {match.is_high_demand && (
                  <div className="flex items-center space-x-2 text-red-600 bg-red-50 px-3 py-1.5 rounded-lg">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase">High Demand</span>
                  </div>
                )}
                
                {match.official_platform && (
                  <div className="flex items-center space-x-2 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg">
                    <Shield className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase">Official</span>
                  </div>
                )}
                
                {showPriceTracker && (
                  <div className="flex items-center space-x-2 text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                    <Zap className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase">Price Tracked</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="glass-white rounded-2xl p-4 border border-slate-200/50 backdrop-blur-sm shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-slate-500">
                <Star className="h-4 w-4" />
                <span className="text-xs font-semibold">Match ID: {match.id}</span>
              </div>
              <div className="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded-lg font-mono">
                {match.status || 'Scheduled'}
              </div>
            </div>
          </div>
        </div>

        {/* User Guidance */}
        {!typedUser && (
          <div className="glass-blue rounded-2xl p-5 border border-blue-200/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-start space-x-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-lg flex-shrink-0">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="text-blue-900 font-bold text-base mb-2">
                  Unlock Premium Features
                </p>
                <p className="text-blue-800 text-sm leading-relaxed mb-3">
                  Sign in to create custom alerts, track price changes, get instant notifications, 
                  and access our advanced auto-purchase features for this match.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-xs font-semibold">Smart Alerts</span>
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-xs font-semibold">Price Tracking</span>
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-xs font-semibold">Auto Purchase</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hover State Indicator */}
      {isHovered && (
        <div className="absolute inset-0 border-2 border-emerald-400/50 rounded-3xl pointer-events-none animate-pulse"></div>
      )}
    </article>
  );
});
