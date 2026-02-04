'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { Toaster } from 'sonner';
import { TimezoneProvider } from '@/contexts/timezone.context';
import { createQueryClient } from '@/common/config/react-query.config';

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => {
  const [queryClient] = useState(() => createQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TimezoneProvider>
        {children}
        <Toaster position="top-right" />
      </TimezoneProvider>
    </QueryClientProvider>
  );
};
