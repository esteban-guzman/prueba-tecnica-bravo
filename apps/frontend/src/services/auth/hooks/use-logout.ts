'use client';

import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { deleteAuthToken } from '@/common/cookies/cookie-utils';
import { dispatchAuthChange, dispatchStorageChange } from '@/common/utils/browser-events';

export const useLogout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const logout = () => {
    deleteAuthToken();
    dispatchAuthChange();
    dispatchStorageChange();
    queryClient.clear();
    router.replace('/login');
  };

  return { logout };
};
