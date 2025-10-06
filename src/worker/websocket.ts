// WebSocket handler for live match monitoring
// Note: This is a conceptual implementation as Cloudflare Workers don't support WebSocket servers directly
// In production, you would use Cloudflare's Durable Objects or a separate WebSocket service

export interface WebSocketClient {
  id: string;
  socket: WebSocket;
  subscriptions: Set<string>;
  lastSeen: Date;
}

export interface LiveMatchEvent {
  eventType: 'match_update' | 'status_change' | 'goal' | 'card' | 'substitution';
  matchId: number;
  data: any;
  timestamp: string;
}

export class LiveMatchWebSocketManager {
  private clients: Map<string, WebSocketClient> = new Map();
  private matchSubscriptions: Map<number, Set<string>> = new Map();
  private cleanupInterval: NodeJS.Timeout | null = null;

  constructor() {
    // Note: Don't start intervals in constructor as it runs at global scope
    // The cleanup interval will be started when the first client connects
  }

  // Start the cleanup interval if not already running
  private ensureCleanupInterval(): void {
    if (!this.cleanupInterval) {
      // Clean up inactive clients every minute
      this.cleanupInterval = setInterval(() => {
        this.cleanupInactiveClients();
      }, 60000);
    }
  }

  // Stop the cleanup interval
  private stopCleanupInterval(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
  }

  // Add a new client
  addClient(clientId: string, socket: WebSocket): void {
    // Ensure cleanup interval is running when we have clients
    this.ensureCleanupInterval();

    const client: WebSocketClient = {
      id: clientId,
      socket,
      subscriptions: new Set(),
      lastSeen: new Date()
    };

    this.clients.set(clientId, client);

    // Handle client messages
    socket.addEventListener('message', (event) => {
      this.handleClientMessage(clientId, event.data);
    });

    // Handle client disconnect
    socket.addEventListener('close', () => {
      this.removeClient(clientId);
    });

    socket.addEventListener('error', () => {
      this.removeClient(clientId);
    });

    // Send welcome message
    this.sendToClient(clientId, {
      type: 'connected',
      clientId,
      timestamp: new Date().toISOString()
    });
  }

  // Remove a client
  removeClient(clientId: string): void {
    const client = this.clients.get(clientId);
    if (client) {
      // Remove from all match subscriptions
      client.subscriptions.forEach(subscription => {
        if (subscription.startsWith('match-')) {
          const matchId = parseInt(subscription.replace('match-', ''));
          this.unsubscribeFromMatch(clientId, matchId);
        }
      });

      this.clients.delete(clientId);
    }
  }

  // Handle incoming client messages
  private handleClientMessage(clientId: string, message: string): void {
    try {
      const data = JSON.parse(message);
      const client = this.clients.get(clientId);
      
      if (!client) return;

      client.lastSeen = new Date();

      switch (data.type) {
        case 'subscribe':
          this.handleSubscription(clientId, data.channel);
          break;
        case 'unsubscribe':
          this.handleUnsubscription(clientId, data.channel);
          break;
        case 'ping':
          this.sendToClient(clientId, { type: 'pong', timestamp: new Date().toISOString() });
          break;
      }
    } catch (error) {
      console.error('Error handling client message:', error);
    }
  }

  // Handle subscription requests
  private handleSubscription(clientId: string, channel: string): void {
    const client = this.clients.get(clientId);
    if (!client) return;

    client.subscriptions.add(channel);

    if (channel === 'live-matches') {
      // Subscribe to all live matches
      this.sendToClient(clientId, {
        type: 'subscribed',
        channel,
        message: 'Subscribed to live match updates'
      });
    } else if (channel.startsWith('match-')) {
      // Subscribe to specific match
      const matchId = parseInt(channel.replace('match-', ''));
      this.subscribeToMatch(clientId, matchId);
    }
  }

  // Handle unsubscription requests
  private handleUnsubscription(clientId: string, channel: string): void {
    const client = this.clients.get(clientId);
    if (!client) return;

    client.subscriptions.delete(channel);

    if (channel.startsWith('match-')) {
      const matchId = parseInt(channel.replace('match-', ''));
      this.unsubscribeFromMatch(clientId, matchId);
    }
  }

  // Subscribe client to specific match updates
  private subscribeToMatch(clientId: string, matchId: number): void {
    if (!this.matchSubscriptions.has(matchId)) {
      this.matchSubscriptions.set(matchId, new Set());
    }
    
    this.matchSubscriptions.get(matchId)!.add(clientId);
    
    this.sendToClient(clientId, {
      type: 'subscribed',
      channel: `match-${matchId}`,
      message: `Subscribed to match ${matchId} updates`
    });
  }

  // Unsubscribe client from specific match updates
  private unsubscribeFromMatch(clientId: string, matchId: number): void {
    const subscribers = this.matchSubscriptions.get(matchId);
    if (subscribers) {
      subscribers.delete(clientId);
      if (subscribers.size === 0) {
        this.matchSubscriptions.delete(matchId);
      }
    }
  }

  // Broadcast live match event to subscribers
  broadcastMatchEvent(event: LiveMatchEvent): void {
    const subscribers = this.matchSubscriptions.get(event.matchId) || new Set();
    
    // Also send to general live-matches subscribers
    this.clients.forEach((_client, clientId) => {
      if (subscribers.has(clientId)) {
        this.sendToClient(clientId, {
          type: 'match_event',
          ...event
        });
      }
    });
  }

  // Broadcast match status update
  broadcastMatchStatusUpdate(matchId: number, status: any): void {
    const subscribers = this.matchSubscriptions.get(matchId) || new Set();
    
    this.clients.forEach((_client, clientId) => {
      if (subscribers.has(clientId)) {
        this.sendToClient(clientId, {
          type: 'match_update',
          matchId,
          status,
          timestamp: new Date().toISOString()
        });
      }
    });
  }

  // Send message to specific client
  private sendToClient(clientId: string, message: any): void {
    const client = this.clients.get(clientId);
    if (client && client.socket.readyState === WebSocket.OPEN) {
      try {
        client.socket.send(JSON.stringify(message));
      } catch (error) {
        console.error('Error sending message to client:', error);
        this.removeClient(clientId);
      }
    }
  }

  // Broadcast to all connected clients
  broadcast(message: any): void {
    this.clients.forEach((_client, clientId) => {
      this.sendToClient(clientId, message);
    });
  }

  // Clean up inactive clients
  private cleanupInactiveClients(): void {
    const now = new Date();
    const timeout = 5 * 60 * 1000; // 5 minutes

    this.clients.forEach((clientData, clientId) => {
      if (now.getTime() - clientData.lastSeen.getTime() > timeout) {
        this.removeClient(clientId);
      }
    });

    // Stop cleanup interval if no clients remain
    if (this.clients.size === 0) {
      this.stopCleanupInterval();
    }
  }

  // Get statistics
  getStats(): { totalClients: number; matchSubscriptions: number; activeMatches: number } {
    return {
      totalClients: this.clients.size,
      matchSubscriptions: Array.from(this.matchSubscriptions.values()).reduce((sum, set) => sum + set.size, 0),
      activeMatches: this.matchSubscriptions.size
    };
  }
}

// Global WebSocket manager instance
export const wsManager = new LiveMatchWebSocketManager();

// Helper function to generate live match status
export function generateLiveMatchStatus(match: any) {
  const now = new Date();
  const matchDate = new Date(match.match_date);
  const diffMinutes = (now.getTime() - matchDate.getTime()) / (1000 * 60);

  // Determine match status based on time
  let status = 'pre_match';
  let minute = 0;
  let home_score = 0;
  let away_score = 0;

  if (diffMinutes >= -15 && diffMinutes < 0) {
    status = 'pre_match';
  } else if (diffMinutes >= 0 && diffMinutes < 45) {
    status = 'live';
    minute = Math.floor(diffMinutes);
  } else if (diffMinutes >= 45 && diffMinutes < 60) {
    status = 'half_time';
    minute = 45;
  } else if (diffMinutes >= 60 && diffMinutes < 105) {
    status = 'second_half';
    minute = Math.floor(diffMinutes - 15); // Account for half-time break
  } else if (diffMinutes >= 105) {
    status = 'full_time';
    minute = 90;
  }

  // Generate mock scores for live matches
  if (status === 'live' || status === 'second_half' || status === 'half_time' || status === 'full_time') {
    // Simple random score generation for demo
    const homeAttack = Math.random() * 3;
    const awayAttack = Math.random() * 3;
    
    home_score = Math.floor(homeAttack);
    away_score = Math.floor(awayAttack);
  }

  return {
    id: match.id,
    status,
    minute: minute > 0 ? minute : undefined,
    home_score: status !== 'pre_match' ? home_score : undefined,
    away_score: status !== 'pre_match' ? away_score : undefined,
    last_updated: now.toISOString(),
    events: generateMockEvents(match.id, status, minute)
  };
}

// Generate mock match events for demo
function generateMockEvents(matchId: number, status: string, minute: number): any[] {
  const events: any[] = [];
  
  if (status === 'pre_match') {
    return events;
  }
  
  // Add kickoff event
  events.push({
    id: `${matchId}-kickoff`,
    match_id: matchId,
    type: 'kickoff',
    minute: 1,
    team: 'home',
    description: 'Match kicked off',
    timestamp: new Date().toISOString()
  });
  
  // Add some random events based on match progress
  const eventChance = minute / 90; // Higher chance of events as match progresses
  
  if (Math.random() < eventChance * 0.3) {
    events.push({
      id: `${matchId}-goal-${Date.now()}`,
      match_id: matchId,
      type: 'goal',
      minute: Math.floor(Math.random() * minute) + 1,
      player: 'Player Name',
      team: Math.random() > 0.5 ? 'home' : 'away',
      description: 'Goal scored!',
      timestamp: new Date().toISOString()
    });
  }
  
  if (Math.random() < eventChance * 0.2) {
    events.push({
      id: `${matchId}-card-${Date.now()}`,
      match_id: matchId,
      type: 'yellow_card',
      minute: Math.floor(Math.random() * minute) + 1,
      player: 'Player Name',
      team: Math.random() > 0.5 ? 'home' : 'away',
      description: 'Yellow card shown',
      timestamp: new Date().toISOString()
    });
  }
  
  if (status === 'half_time') {
    events.push({
      id: `${matchId}-halftime`,
      match_id: matchId,
      type: 'half_time',
      minute: 45,
      team: 'home',
      description: 'Half time',
      timestamp: new Date().toISOString()
    });
  }
  
  if (status === 'full_time') {
    events.push({
      id: `${matchId}-fulltime`,
      match_id: matchId,
      type: 'full_time',
      minute: 90,
      team: 'home',
      description: 'Full time',
      timestamp: new Date().toISOString()
    });
  }
  
  return events;
}
