'use client';

import React from 'react';
import { cn } from '@/common/utils';

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  className?: string;
};

export const Card = ({ children, className, ...props }: CardProps) => {
  return (
    <div {...props} className={cn('rounded-lg border bg-white shadow-sm', className)}>
      {children}
    </div>
  );
};

export default Card;
