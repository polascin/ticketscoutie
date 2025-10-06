import { memo } from 'react';
import { 
  Activity, 
  Circle, 
  Pause,
  Clock,
  Target
} from 'lucide-react';
import type { LiveMatchStatus as LiveMatchStatusType } from '@/react-app/hooks/useLiveMatches';

interface LiveMatchStatusProps {
  status: LiveMatchStatusType;
  matchId: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default memo(function LiveMatchStatus({ 
  status, 
  matchId, 
  className = '',
  size = 'md'
}: LiveMatchStatusProps) {
  const getStatusDisplay = () => {
    switch (status.status) {
      case 'pre_match':
        return {
          icon: Clock,
          text: 'Pre-Match',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          showTimer: false
        };
      case 'live':
        return {
          icon: Activity,
          text: 'LIVE',
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          showTimer: true,
          pulse: true
        };
      case 'second_half':
        return {
          icon: Activity,
          text: 'LIVE',
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          showTimer: true,
          pulse: true
        };
      case 'half_time':
        return {
          icon: Pause,
          text: 'Half Time',
          color: 'text-orange-600',
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-200',
          showTimer: false
        };
      case 'full_time':
        return {
          icon: Target,
          text: 'Full Time',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          showTimer: false
        };
      case 'postponed':
        return {
          icon: Pause,
          text: 'Postponed',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          showTimer: false
        };
      case 'cancelled':
        return {
          icon: Circle,
          text: 'Cancelled',
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          showTimer: false
        };
      default:
        return {
          icon: Clock,
          text: 'Unknown',
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          showTimer: false
        };
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return {
          container: 'px-2 py-1',
          text: 'text-xs',
          icon: 'h-3 w-3'
        };
      case 'lg':
        return {
          container: 'px-4 py-2',
          text: 'text-base',
          icon: 'h-5 w-5'
        };
      default:
        return {
          container: 'px-3 py-1.5',
          text: 'text-sm',
          icon: 'h-4 w-4'
        };
    }
  };

  const display = getStatusDisplay();
  const sizeClasses = getSizeClasses();
  const Icon = display.icon;

  return (
    <div 
      className={`inline-flex items-center space-x-2 rounded-lg font-bold border ${display.bgColor} ${display.borderColor} ${sizeClasses.container} ${display.pulse ? 'animate-pulse' : ''} ${className}`}
      title={`Match ${matchId} - ${display.text}${status.minute ? ` (${status.minute}')` : ''}`}
    >
      <Icon className={`${sizeClasses.icon} ${display.color}`} />
      
      <div className="flex items-center space-x-1">
        <span className={`${display.color} ${sizeClasses.text}`}>
          {display.text}
        </span>
        
        {display.showTimer && status.minute && (
          <span className={`${display.color} ${sizeClasses.text} font-mono`}>
            {status.minute}'
          </span>
        )}
      </div>
      
      {/* Live indicator dot */}
      {display.pulse && (
        <div className={`w-2 h-2 rounded-full ${display.color.replace('text-', 'bg-')} animate-pulse`} />
      )}
    </div>
  );
});

// Score display component
export function LiveMatchScore({ 
  status, 
  homeTeam, 
  awayTeam,
  className = '',
  size = 'md' 
}: {
  status: LiveMatchStatusType;
  homeTeam: string;
  awayTeam: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  if (status.home_score === undefined || status.away_score === undefined) {
    return null;
  }

  const sizeClasses = {
    sm: 'text-sm px-2 py-1',
    md: 'text-base px-3 py-1.5',
    lg: 'text-lg px-4 py-2'
  };

  return (
    <div className={`inline-flex items-center bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg font-bold text-gray-900 ${sizeClasses[size]} ${className}`}>
      <span className="truncate max-w-20">{homeTeam}</span>
      <span className="mx-2 text-emerald-600">
        {status.home_score} - {status.away_score}
      </span>
      <span className="truncate max-w-20">{awayTeam}</span>
    </div>
  );
}

// Events list component
export function LiveMatchEvents({ 
  events = [], 
  className = '',
  maxEvents = 5 
}: {
  events?: LiveMatchStatusType['events'];
  className?: string;
  maxEvents?: number;
}) {
  if (!events || events.length === 0) {
    return null;
  }

  const getEventIcon = (eventType: string) => {
    switch (eventType) {
      case 'goal':
        return '⚽';
      case 'yellow_card':
        return '🟨';
      case 'red_card':
        return '🟥';
      case 'substitution':
        return '🔄';
      case 'penalty':
        return '⚽';
      case 'kickoff':
        return '🏁';
      case 'half_time':
        return '⏸️';
      case 'full_time':
        return '🏁';
      default:
        return '📝';
    }
  };

  const getEventColor = (eventType: string) => {
    switch (eventType) {
      case 'goal':
      case 'penalty':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'yellow_card':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'red_card':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'substitution':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const recentEvents = events
    .sort((a, b) => b.minute - a.minute)
    .slice(0, maxEvents);

  return (
    <div className={`space-y-2 ${className}`}>
      <h4 className="text-sm font-semibold text-gray-900 mb-2">Recent Events</h4>
      <div className="space-y-1">
        {recentEvents.map((event) => (
          <div 
            key={event.id}
            className={`flex items-center space-x-2 px-2 py-1 rounded-lg border text-xs ${getEventColor(event.type)}`}
          >
            <span className="text-base">{getEventIcon(event.type)}</span>
            <span className="font-mono font-bold">{event.minute}'</span>
            <span className="flex-1 truncate">{event.description}</span>
            {event.player && (
              <span className="font-medium truncate max-w-20">{event.player}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
