'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface TimezoneContextType {
  timezone: string;
  setTimezone: (tz: string) => void;
}

const TimezoneContext = createContext<TimezoneContextType | undefined>(undefined);

export const TimezoneProvider = ({ children }: { children: React.ReactNode }) => {
  const [timezone, setTimezoneState] = useState<string>('UTC');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const savedTimezone = localStorage.getItem('user-timezone');
    if (savedTimezone) {
      setTimezoneState(savedTimezone);
      return;
    }

    try {
      const detectedTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      setTimezoneState(detectedTimezone);
    } catch (error) {
      console.error('Error detecting timezone:', error);
      setTimezoneState('UTC');
    }
  }, []);

  const setTimezone = (tz: string) => {
    setTimezoneState(tz);
    if (typeof window !== 'undefined') {
      localStorage.setItem('user-timezone', tz);
    }
  };

  return (
    <TimezoneContext.Provider value={{ timezone, setTimezone }}>
      {children}
    </TimezoneContext.Provider>
  );
};

export const useTimezone = () => {
  const context = useContext(TimezoneContext);
  if (context === undefined) {
    throw new Error('useTimezone must be used within a TimezoneProvider');
  }
  return context;
};
