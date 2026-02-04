'use client';

import React from 'react';
import { cn } from '@/common/utils';

export const Alert = ({
  variant = 'error',
  children,
  className,
}: {
  variant?: 'error' | 'info' | 'success' | 'warning';
  children: React.ReactNode;
  className?: string;
}) => {
  const colors: Record<string, string> = {
    error: 'bg-red-50 text-red-700 border-red-100',
    info: 'bg-blue-50 text-blue-700 border-blue-100',
    success: 'bg-green-50 text-green-700 border-green-100',
    warning: 'bg-yellow-50 text-yellow-700 border-yellow-100',
  };

  return (
    <div className={cn('p-3 rounded-md border', colors[variant] || colors.info, className)}>
      {children}
    </div>
  );
};

export default Alert;
