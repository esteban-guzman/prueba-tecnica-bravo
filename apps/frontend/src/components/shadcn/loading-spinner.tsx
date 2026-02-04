'use client';

import React from 'react';
import { cn } from '@/common/utils';
import { Loader2 } from 'lucide-react';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  className?: string;
  fullScreen?: boolean;
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

export const LoadingSpinner = ({
  size = 'md',
  message,
  className,
  fullScreen = false,
}: LoadingSpinnerProps) => {
  const spinner = (
    <div className={cn('flex flex-col items-center justify-center', className)}>
      <Loader2 className={cn('animate-spin text-primary-600', sizeClasses[size])} />
      {message && <p className="mt-4 text-gray-500 text-sm">{message}</p>}
    </div>
  );

  if (fullScreen) {
    return <div className="flex items-center justify-center h-64 w-full">{spinner}</div>;
  }

  return spinner;
};
