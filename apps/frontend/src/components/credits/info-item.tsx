'use client';

import React from 'react';
import { cn } from '@/common/utils';

export interface InfoItemProps {
  label: string;
  value: string | number | React.ReactNode;
  highlight?: boolean;
  className?: string;
}

export const InfoItem = ({ label, value, highlight = false, className }: InfoItemProps) => {
  return (
    <div className={cn(className)}>
      <dt className="text-sm text-gray-500">{label}</dt>
      <dd
        className={cn(
          'font-medium',
          highlight && 'text-lg text-primary-600',
          !highlight && 'text-gray-900'
        )}
      >
        {value}
      </dd>
    </div>
  );
};
