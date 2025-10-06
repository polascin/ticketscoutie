import { useState, useEffect, useRef, useCallback } from 'react';

interface WebSocketMessage {
  type: string;
  channel?: string;
  data?: any;
  [key: string]: any;
}

interface UseWebSocketOptions {
  autoConnect?: boolean;
  reconnectOnError?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
  protocols?: string | string[];
  onOpen?: (event: Event) => void;
  onClose?: (event: CloseEvent) => void;
  onError?: (event: Event) => void;
  onMessage?: (message: WebSocketMessage) => void;
}

interface UseWebSocketReturn {
  socket: WebSocket | null;
  connectionState: 'connecting' | 'open' | 'closing' | 'closed';
  lastMessage: WebSocketMessage | null;
  sendMessage: (message: WebSocketMessage) => boolean;
  connect: () => void;
  disconnect: () => void;
  subscribe: (channel: string) => void;
  unsubscribe: (channel: string) => void;
  isConnected: boolean;
  reconnectAttempts: number;
}

export function useWebSocket(
  url: string | null,
  options: UseWebSocketOptions = {}
): UseWebSocketReturn {
  const {
    autoConnect = true,
    reconnectOnError = true,
    reconnectInterval = 3000,
    maxReconnectAttempts = 5,
    protocols,
    onOpen,
    onClose,
    onError,
    onMessage
  } = options;

  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [connectionState, setConnectionState] = useState<'connecting' | 'open' | 'closing' | 'closed'>('closed');
  const [lastMessage, setLastMessage] = useState<WebSocketMessage | null>(null);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);

  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const subscribedChannels = useRef<Set<string>>(new Set());
  const messageQueue = useRef<WebSocketMessage[]>([]);

  // Clear reconnect timeout
  const clearReconnectTimeout = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
  }, []);

  // Connect to WebSocket
  const connect = useCallback(() => {
    if (!url || socket?.readyState === WebSocket.CONNECTING || socket?.readyState === WebSocket.OPEN) {
      return;
    }

    try {
      setConnectionState('connecting');
      clearReconnectTimeout();

      const newSocket = new WebSocket(url, protocols);

      newSocket.onopen = (event) => {
        setConnectionState('open');
        setReconnectAttempts(0);
        setSocket(newSocket);
        
        // Re-subscribe to channels
        subscribedChannels.current.forEach(channel => {
          newSocket.send(JSON.stringify({
            type: 'subscribe',
            channel
          }));
        });
        
        // Send queued messages
        while (messageQueue.current.length > 0) {
          const message = messageQueue.current.shift();
          if (message) {
            newSocket.send(JSON.stringify(message));
          }
        }
        
        onOpen?.(event);
      };

      newSocket.onclose = (event) => {
        setConnectionState('closed');
        setSocket(null);
        
        onClose?.(event);
        
        // Attempt to reconnect if not intentional close
        if (event.code !== 1000 && reconnectOnError && reconnectAttempts < maxReconnectAttempts && url) {
          setReconnectAttempts(prev => prev + 1);
          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, reconnectInterval);
        }
      };

      newSocket.onerror = (event) => {
        onError?.(event);
        
        if (reconnectOnError && reconnectAttempts < maxReconnectAttempts) {
          setReconnectAttempts(prev => prev + 1);
          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, reconnectInterval);
        }
      };

      newSocket.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          setLastMessage(message);
          onMessage?.(message);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      setConnectionState('closed');
      
      if (reconnectOnError && reconnectAttempts < maxReconnectAttempts) {
        setReconnectAttempts(prev => prev + 1);
        reconnectTimeoutRef.current = setTimeout(() => {
          connect();
        }, reconnectInterval);
      }
    }
  }, [url, protocols, onOpen, onClose, onError, onMessage, reconnectOnError, reconnectAttempts, maxReconnectAttempts, reconnectInterval, socket, clearReconnectTimeout]);

  // Disconnect WebSocket
  const disconnect = useCallback(() => {
    clearReconnectTimeout();
    setReconnectAttempts(0);
    
    if (socket && socket.readyState === WebSocket.OPEN) {
      setConnectionState('closing');
      socket.close(1000, 'Manual disconnect');
    } else {
      setConnectionState('closed');
      setSocket(null);
    }
  }, [socket, clearReconnectTimeout]);

  // Send message
  const sendMessage = useCallback((message: WebSocketMessage): boolean => {
    if (socket && socket.readyState === WebSocket.OPEN) {
      try {
        socket.send(JSON.stringify(message));
        return true;
      } catch (error) {
        console.error('Failed to send WebSocket message:', error);
        return false;
      }
    } else {
      // Queue message for later if not connected
      messageQueue.current.push(message);
      return false;
    }
  }, [socket]);

  // Subscribe to channel
  const subscribe = useCallback((channel: string) => {
    subscribedChannels.current.add(channel);
    
    if (socket && socket.readyState === WebSocket.OPEN) {
      sendMessage({
        type: 'subscribe',
        channel
      });
    }
  }, [socket, sendMessage]);

  // Unsubscribe from channel
  const unsubscribe = useCallback((channel: string) => {
    subscribedChannels.current.delete(channel);
    
    if (socket && socket.readyState === WebSocket.OPEN) {
      sendMessage({
        type: 'unsubscribe',
        channel
      });
    }
  }, [socket, sendMessage]);

  // Auto-connect effect
  useEffect(() => {
    if (autoConnect && url) {
      connect();
    }

    return () => {
      clearReconnectTimeout();
      if (socket) {
        socket.close();
      }
    };
  }, [url, autoConnect]); // eslint-disable-line react-hooks/exhaustive-deps

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearReconnectTimeout();
      if (socket) {
        socket.close();
      }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    socket,
    connectionState,
    lastMessage,
    sendMessage,
    connect,
    disconnect,
    subscribe,
    unsubscribe,
    isConnected: connectionState === 'open',
    reconnectAttempts
  };
}
