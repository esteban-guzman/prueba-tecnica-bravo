import { useQuery } from '@tanstack/react-query';
import { IUseCreditsFilters, ICreditsGetAllResponse } from '../interface/credit.interfaces';
import { creditApi } from '../api/credit.api';

export const useCredits = (filters?: IUseCreditsFilters) => {
  return useQuery<ICreditsGetAllResponse>({
    queryKey: ['Credits', filters],
    queryFn: () => {
      return creditApi.getAll({
        country: filters?.country && filters.country.trim() ? filters.country.trim() : undefined,
        status: filters?.status && filters.status.trim() ? filters.status.trim() : undefined,
        page: filters?.page,
        limit: filters?.limit,
      });
    },
    staleTime: 0,
  });
};
