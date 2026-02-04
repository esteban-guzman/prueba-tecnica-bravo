'use client';

import { useQuery } from '@tanstack/react-query';
import { IProfile } from '../interface/auth.interfaces';
import { authApi } from '../api/auth.api';
import { getAuthToken } from '@/common/cookies/cookie-utils';

export const useProfile = () => {
  return useQuery<IProfile>({
    queryKey: ['profile'],
    queryFn: ({ signal }: { signal?: AbortSignal }) => authApi.getProfile({ signal }),
    enabled: !!getAuthToken(),
  });
};
