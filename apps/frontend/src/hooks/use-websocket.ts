'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001';

interface UseWebSocketOptions {
  onApplicationCreated?: (data: any) => void;
  onStatusChanged?: (data: any) => void;
  onRiskEvaluated?: (data: any) => void;
}

export function useWebSocket(options: UseWebSocketOptions = {}) {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Connect to WebSocket
    socketRef.current = io(`${WS_URL}/events`, {
      transports: ['websocket'],
    });

    socketRef.current.on('connect', () => {
      console.log('WebSocket connected');
      setIsConnected(true);
    });

    socketRef.current.on('disconnect', () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
    });

    // Event handlers
    if (options.onApplicationCreated) {
      socketRef.current.on('application:created', options.onApplicationCreated);
    }

    if (options.onStatusChanged) {
      socketRef.current.on('application:status-changed', options.onStatusChanged);
    }

    if (options.onRiskEvaluated) {
      socketRef.current.on('application:risk-evaluated', options.onRiskEvaluated);
    }

    // Cleanup
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [options.onApplicationCreated, options.onStatusChanged, options.onRiskEvaluated]);

  const subscribeToApplication = useCallback((applicationId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('subscribe:application', { applicationId });
    }
  }, []);

  const subscribeToCountry = useCallback((country: string) => {
    if (socketRef.current) {
      socketRef.current.emit('subscribe:country', { country });
    }
  }, []);

  const unsubscribe = useCallback((room: string) => {
    if (socketRef.current) {
      socketRef.current.emit('unsubscribe', { room });
    }
  }, []);

  return {
    isConnected,
    subscribeToApplication,
    subscribeToCountry,
    unsubscribe,
  };
}
