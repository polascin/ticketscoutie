import { useState, useEffect, useCallback, useRef } from 'react';
import type { Match } from '@/shared/types';

interface LiveMatchStatus {
  id: number;
  status: 'pre_match' | 'live' | 'half_time' | 'second_half' | 'full_time' | 'postponed' | 'cancelled';
  minute?: number;
  home_score?: number;
  away_score?: number;
  last_updated: string;
  events?: LiveMatchEvent[];
}

interface LiveMatchEvent {
  id: string;
  match_id: number;
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution' | 'penalty' | 'kickoff' | 'half_time' | 'full_time';
  minute: number;
  player?: string;
  team: 'home' | 'away';
  description: string;
  timestamp: string;
}

interface UseLiveMatchesOptions {
  autoRefresh?: boolean;
  refreshInterval?: number;
  enableWebSocket?: boolean;
  playSound?: boolean;
  showNotifications?: boolean;
}

interface UseLiveMatchesReturn {
  matches: Match[];
  liveStatuses: Map<number, LiveMatchStatus>;
  loading: boolean;
  error: string | null;
  lastUpdate: Date | null;
  isConnected: boolean;
  refreshMatches: () => Promise<void>;
  toggleAutoRefresh: () => void;
  getMatchStatus: (matchId: number) => LiveMatchStatus | null;
  isMatchLive: (matchId: number) => boolean;
  getTimeUntilMatch: (match: Match) => string | null;
  connectionStatus: 'connecting' | 'connected' | 'disconnected' | 'error';
}

export function useLiveMatches(options: UseLiveMatchesOptions = {}): UseLiveMatchesReturn {
  const {
    autoRefresh = true,
    refreshInterval = 30000, // 30 seconds
    enableWebSocket = true,
    playSound = false,
    showNotifications = false
  } = options;

  const [matches, setMatches] = useState<Match[]>([]);
  const [liveStatuses, setLiveStatuses] = useState<Map<number, LiveMatchStatus>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [isAutoRefreshEnabled, setIsAutoRefreshEnabled] = useState(autoRefresh);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected');

  const wsRef = useRef<WebSocket | null>(null);
  const refreshTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const soundRef = useRef<HTMLAudioElement | null>(null);

  // Initialize notification sound
  useEffect(() => {
    if (playSound && typeof window !== 'undefined') {
      soundRef.current = new Audio('/notification.mp3'); // You'd need to add this sound file
      soundRef.current.volume = 0.5;
    }
  }, [playSound]);

  // Play notification sound
  const playNotificationSound = useCallback(() => {
    if (playSound && soundRef.current) {
      soundRef.current.play().catch(console.warn);
    }
  }, [playSound]);

  // Show browser notification
  const showBrowserNotification = useCallback((title: string, body: string, icon?: string) => {
    if (showNotifications && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: icon || '/favicon.ico',
        tag: 'live-match-update'
      });
    }
  }, [showNotifications]);

  // Request notification permission
  useEffect(() => {
    if (showNotifications && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, [showNotifications]);

  // Fetch matches from API
  const fetchMatches = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch('/api/matches?limit=100');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch matches: ${response.status}`);
      }
      
      const data = await response.json();
      const fetchedMatches = Array.isArray(data) ? data : [];
      
      setMatches(fetchedMatches);
      setLastUpdate(new Date());
      
      // Fetch live statuses for matches happening today
      const today = new Date();
      const todayMatches = fetchedMatches.filter(match => {
        const matchDate = new Date(match.match_date);
        return matchDate.toDateString() === today.toDateString();
      });
      
      if (todayMatches.length > 0) {
        await fetchLiveStatuses(todayMatches.map(m => m.id));
      }
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch matches';
      setError(errorMessage);
      console.error('Error fetching matches:', err);
    }
  }, []);

  // Fetch live match statuses
  const fetchLiveStatuses = useCallback(async (matchIds: number[]) => {
    try {
      const promises = matchIds.map(async (matchId) => {
        const response = await fetch(`/api/matches/${matchId}/live-status`);
        if (response.ok) {
          const status: LiveMatchStatus = await response.json();
          return [matchId, status] as const;
        }
        return null;
      });
      
      const results = await Promise.all(promises);
      const newStatuses = new Map(liveStatuses);
      
      results.forEach(result => {
        if (result) {
          const [matchId, status] = result;
          const previousStatus = newStatuses.get(matchId);
          
          // Check for status changes and trigger notifications
          if (previousStatus && previousStatus.status !== status.status) {
            const match = matches.find(m => m.id === matchId);
            if (match) {
              let notificationMessage = '';
              
              switch (status.status) {
                case 'live':
                  notificationMessage = `${match.home_team_name} vs ${match.away_team_name} has kicked off!`;
                  break;
                case 'half_time':
                  notificationMessage = `Half time: ${match.home_team_name} ${status.home_score}-${status.away_score} ${match.away_team_name}`;
                  break;
                case 'full_time':
                  notificationMessage = `Full time: ${match.home_team_name} ${status.home_score}-${status.away_score} ${match.away_team_name}`;
                  break;
              }
              
              if (notificationMessage) {
                playNotificationSound();
                showBrowserNotification('Live Match Update', notificationMessage);
              }
            }
          }
          
          // Check for new events
          if (previousStatus && status.events) {
            const previousEventIds = new Set(previousStatus.events?.map(e => e.id) || []);
            const newEvents = status.events.filter(event => !previousEventIds.has(event.id));
            
            newEvents.forEach(event => {
              const match = matches.find(m => m.id === matchId);
              if (match) {
                let eventMessage = '';
                const teamName = event.team === 'home' ? match.home_team_name : match.away_team_name;
                
                switch (event.type) {
                  case 'goal':
                    eventMessage = `GOAL! ${teamName} - ${event.player} (${event.minute}')`;
                    break;
                  case 'red_card':
                    eventMessage = `RED CARD! ${teamName} - ${event.player} (${event.minute}')`;
                    break;
                  case 'penalty':
                    eventMessage = `PENALTY! ${teamName} (${event.minute}')`;
                    break;
                }
                
                if (eventMessage) {
                  playNotificationSound();
                  showBrowserNotification('Live Match Event', eventMessage);
                }
              }
            });
          }
          
          newStatuses.set(matchId, status);
        }
      });
      
      setLiveStatuses(newStatuses);
    } catch (err) {
      console.error('Error fetching live statuses:', err);
    }
  }, [liveStatuses, matches, playNotificationSound, showBrowserNotification]);

  // WebSocket connection for real-time updates
  const connectWebSocket = useCallback(() => {
    if (!enableWebSocket || typeof window === 'undefined') return;
    
    try {
      setConnectionStatus('connecting');
      
      // Use wss in production, ws in development
      const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${wsProtocol}//${window.location.host}/ws/live-matches`;
      
      wsRef.current = new WebSocket(wsUrl);
      
      wsRef.current.onopen = () => {
        setConnectionStatus('connected');
        console.log('WebSocket connected for live match updates');
        
        // Subscribe to live match updates
        if (wsRef.current) {
          wsRef.current.send(JSON.stringify({
            type: 'subscribe',
            channel: 'live-matches'
          }));
        }
      };
      
      wsRef.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (data.type === 'match_update') {
            const { matchId, status } = data;
            setLiveStatuses(prev => new Map(prev.set(matchId, status)));
            
            // Trigger notifications for important updates
            if (data.notify) {
              playNotificationSound();
              showBrowserNotification(data.title || 'Live Match Update', data.message || 'Match status updated');
            }
          } else if (data.type === 'matches_refresh') {
            // Server suggests refreshing match data
            fetchMatches();
          }
        } catch (err) {
          console.error('Error parsing WebSocket message:', err);
        }
      };
      
      wsRef.current.onclose = (event) => {
        setConnectionStatus('disconnected');
        console.log('WebSocket disconnected:', event.code, event.reason);
        
        // Attempt to reconnect after a delay (unless it was intentional)
        if (event.code !== 1000 && enableWebSocket) {
          reconnectTimeoutRef.current = setTimeout(() => {
            console.log('Attempting to reconnect WebSocket...');
            connectWebSocket();
          }, 5000);
        }
      };
      
      wsRef.current.onerror = (error) => {
        setConnectionStatus('error');
        console.error('WebSocket error:', error);
      };
      
    } catch (err) {
      setConnectionStatus('error');
      console.error('Failed to connect WebSocket:', err);
    }
  }, [enableWebSocket, fetchMatches, playNotificationSound, showBrowserNotification]);

  // Disconnect WebSocket
  const disconnectWebSocket = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close(1000, 'Component unmounting');
      wsRef.current = null;
    }
    
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
  }, []);

  // Auto-refresh functionality
  const scheduleRefresh = useCallback(() => {
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current);
    }
    
    if (isAutoRefreshEnabled) {
      refreshTimeoutRef.current = setTimeout(() => {
        fetchMatches();
        scheduleRefresh(); // Schedule next refresh
      }, refreshInterval);
    }
  }, [isAutoRefreshEnabled, refreshInterval, fetchMatches]);

  // Manual refresh
  const refreshMatches = useCallback(async () => {
    setLoading(true);
    try {
      await fetchMatches();
    } finally {
      setLoading(false);
    }
  }, [fetchMatches]);

  // Toggle auto-refresh
  const toggleAutoRefresh = useCallback(() => {
    setIsAutoRefreshEnabled(prev => !prev);
  }, []);

  // Get match status
  const getMatchStatus = useCallback((matchId: number): LiveMatchStatus | null => {
    return liveStatuses.get(matchId) || null;
  }, [liveStatuses]);

  // Check if match is live
  const isMatchLive = useCallback((matchId: number): boolean => {
    const status = getMatchStatus(matchId);
    return status?.status === 'live' || status?.status === 'second_half';
  }, [getMatchStatus]);

  // Get time until match
  const getTimeUntilMatch = useCallback((match: Match): string | null => {
    try {
      const matchDate = new Date(match.match_date);
      const now = new Date();
      const diffMs = matchDate.getTime() - now.getTime();
      
      if (diffMs <= 0) {
        const status = getMatchStatus(match.id);
        if (status?.status === 'live' || status?.status === 'second_half') {
          return status.minute ? `${status.minute}'` : 'LIVE';
        } else if (status?.status === 'half_time') {
          return 'HT';
        } else if (status?.status === 'full_time') {
          return 'FT';
        }
        return 'Started';
      }
      
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      
      if (diffDays > 0) {
        return `${diffDays}d ${diffHours}h`;
      } else if (diffHours > 0) {
        return `${diffHours}h ${diffMinutes}m`;
      } else {
        return `${diffMinutes}m`;
      }
    } catch (error) {
      return null;
    }
  }, [getMatchStatus]);

  // Initial load
  useEffect(() => {
    fetchMatches().finally(() => setLoading(false));
  }, [fetchMatches]);

  // Setup auto-refresh
  useEffect(() => {
    scheduleRefresh();
    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
    };
  }, [scheduleRefresh]);

  // Setup WebSocket connection
  useEffect(() => {
    if (enableWebSocket) {
      connectWebSocket();
    }
    
    return () => {
      disconnectWebSocket();
    };
  }, [enableWebSocket, connectWebSocket, disconnectWebSocket]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      disconnectWebSocket();
    };
  }, [disconnectWebSocket]);

  return {
    matches,
    liveStatuses,
    loading,
    error,
    lastUpdate,
    isConnected: connectionStatus === 'connected',
    refreshMatches,
    toggleAutoRefresh,
    getMatchStatus,
    isMatchLive,
    getTimeUntilMatch,
    connectionStatus
  };
}

export type { LiveMatchStatus, LiveMatchEvent };
