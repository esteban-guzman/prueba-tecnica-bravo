import { useQuery } from '@tanstack/react-query';
import { Credit } from '@/types/credito.types';
import { creditApi } from '../api/credit.api';

export const useCredit = (id?: string) => {
  return useQuery<Credit>({
    queryKey: ['Credit', id],
    queryFn: () => creditApi.getById(id as string),
    enabled: !!id,
    staleTime: 60_000,
  });
};
