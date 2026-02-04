'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import {
  ICreditCreatedEvent,
  ICreditRiskEvaluatedEvent,
  ICreditStatusChangedEvent,
  IUseWebSocketOptions,
  IUseWebSocketReturn,
} from '../interface/websocket.interfaces';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001';

let globalSocket: Socket | null = null;

export const useWebSocket = (options: IUseWebSocketOptions = {}): IUseWebSocketReturn => {
  const socketRef = useRef<Socket | null>(null);
  const optionsRef = useRef<IUseWebSocketOptions>(options);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    if (!globalSocket) {
      globalSocket = io(`${WS_URL}/events`, {
        transports: ['websocket'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
      });
    }

    socketRef.current = globalSocket;

    const socket = socketRef.current;

    const handleConnect = () => {
      if (process.env.NODE_ENV === 'development') {
        console.log('WebSocket connected');
      }
      setIsConnected(true);
    };

    const handleDisconnect = () => {
      if (process.env.NODE_ENV === 'development') {
        console.log('WebSocket disconnected');
      }
      setIsConnected(false);
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);

    const handleCreditCreated = (data: ICreditCreatedEvent) => {
      if (optionsRef.current.onCreditCreated) {
        optionsRef.current.onCreditCreated(data);
      }
    };

    const handleStatusChanged = (data: ICreditStatusChangedEvent) => {
      if (optionsRef.current.onStatusChanged) {
        optionsRef.current.onStatusChanged(data);
      }
    };

    const handleRiskEvaluated = (data: ICreditRiskEvaluatedEvent) => {
      if (optionsRef.current.onRiskEvaluated) {
        optionsRef.current.onRiskEvaluated(data);
      }
    };

    socket.on('credit:created', handleCreditCreated);
    socket.on('credit:status-changed', handleStatusChanged);
    socket.on('credit:risk-evaluated', handleRiskEvaluated);

    if (socket.connected) {
      setIsConnected(true);
    }

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('credit:created', handleCreditCreated);
      socket.off('credit:status-changed', handleStatusChanged);
      socket.off('credit:risk-evaluated', handleRiskEvaluated);
    };
  }, []);

  const subscribeToCredit = useCallback((creditId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('subscribe:application', { creditId });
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
    subscribeToCredit,
    subscribeToCountry,
    unsubscribe,
  };
};
