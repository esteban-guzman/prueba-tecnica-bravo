'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from './button';
import { cn } from '@/common/utils';

export interface PageHeaderProps {
  title: string;
  description?: string;
  backHref?: string;
  actions?: React.ReactNode;
  className?: string;
}

export const PageHeader = ({
  title,
  description,
  backHref,
  actions,
  className,
}: PageHeaderProps) => {
  return (
    <div className={cn('flex items-center gap-4 mb-8', className)}>
      {backHref && (
        <Link href={backHref}>
          <Button variant="ghost" className="p-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
      )}
      <div className="flex-1 min-w-0">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {description && <p className="text-gray-600 mt-1">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
};
