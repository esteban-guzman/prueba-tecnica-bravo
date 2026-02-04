'use client';

import React from 'react';
import { cn } from '@/common/utils';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'primary' | 'ghost' | 'danger';
  href?: string;
  asChild?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

export const Button = ({ variant = 'default', size = 'md', className, ...props }: ButtonProps) => {
  const base =
    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
  const variants: Record<string, string> = {
    default: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
    primary:
      'bg-[var(--color-secondary)] text-[var(--on-primary)] hover:bg-[var(--color-primary-dark)]',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100',
    danger: 'bg-red-600 text-white hover:bg-red-500',
  };
  const sizes: Record<string, string> = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  return (
    <button className={classes} {...props}>
      {props.children}
    </button>
  );
};

export default Button;
