import { QueryClient, DefaultOptions } from '@tanstack/react-query';

const defaultQueryOptions: DefaultOptions['queries'] = {
  staleTime: 60 * 1000,
  refetchOnWindowFocus: false,
  retry: (failureCount, error) => {
    if (error && typeof error === 'object' && 'status' in error) {
      const status = error.status as number;
      if (status >= 400 && status < 500) {
        return false;
      }
    }

    return failureCount < 2;
  },
  retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
};

const defaultMutationOptions: DefaultOptions['mutations'] = {
  retry: false,
  onError: (error) => {
    if (process.env.NODE_ENV === 'development') {
      console.error('Mutation error:', error);
    }
  },
};

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: defaultQueryOptions,
      mutations: defaultMutationOptions,
    },
  });
}

export const queryConfigs = {
  stats: {
    staleTime: 30 * 1000, // 30 segundos
    refetchInterval: 60 * 1000, // Refetch cada minuto
  },
  list: {
    staleTime: 60 * 1000, // 1 minuto
  },
  detail: {
    staleTime: 5 * 60 * 1000, // 5 minutos
  },
} as const;
