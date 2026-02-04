'use client';

import React from 'react';
import { Button } from './button';
import { cn } from '@/common/utils';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick?: () => void;
    href?: string;
    variant?: 'primary' | 'ghost' | 'danger';
  };
  className?: string;
}

export const EmptyState = ({ icon, title, description, action, className }: EmptyStateProps) => {
  return (
    <div className={cn('p-8 text-center', className)}>
      {icon && <div className="mb-4 flex justify-center">{icon}</div>}
      <p className="text-gray-500 font-medium">{title}</p>
      {description && <p className="text-gray-400 text-sm mt-2">{description}</p>}
      {action && (
        <div className="mt-4">
          {action.href ? (
            <Button
              href={action.href}
              variant={action.variant || 'primary'}
              className="inline-flex"
            >
              {action.label}
            </Button>
          ) : (
            <Button
              onClick={action.onClick}
              variant={action.variant || 'primary'}
              className="inline-flex"
            >
              {action.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
