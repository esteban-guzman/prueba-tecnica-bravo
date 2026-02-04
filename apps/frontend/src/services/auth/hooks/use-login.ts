'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ISignIn, ISignInResponse } from '../interface/auth.interfaces';
import { authApi } from '../api/auth.api';
import { setAuthToken } from '@/common/cookies/cookie-utils';
import { dispatchAuthChange } from '@/common/utils/browser-events';

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation<ISignInResponse, Error, ISignIn>({
    mutationFn: ({ email, password }: ISignIn) => authApi.login(email, password),
    onSuccess: (data) => {
      setAuthToken(data.accessToken);
      queryClient.setQueryData(['profile'], data.user);
      dispatchAuthChange();
    },
    onError: () => {
      toast.error('Error al iniciar sesión. Verifica tus credenciales.');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
};
