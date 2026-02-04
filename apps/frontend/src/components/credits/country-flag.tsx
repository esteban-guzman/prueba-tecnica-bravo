'use client';

import React from 'react';
import { getCountryFlag, getCountryName } from '@/common/constants/credit.constants';
import { cn } from '@/common/utils';

export interface CountryFlagProps {
  country: string;
  showCode?: boolean;
  showName?: boolean;
  className?: string;
}

export const CountryFlag = ({
  country,
  showCode = true,
  showName = false,
  className,
}: CountryFlagProps) => {
  const flag = getCountryFlag(country);
  const name = getCountryName(country);

  return (
    <span
      className={cn('inline-flex items-center gap-1', className)}
      title={name}
      suppressHydrationWarning
    >
      {flag && <span>{flag}</span>}
      {showCode && <span>{country}</span>}
      {showName && <span className="text-gray-600">{name}</span>}
    </span>
  );
};
