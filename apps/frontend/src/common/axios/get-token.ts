import { getAuthToken } from '@/common/cookies/cookie-utils';

export const getToken = () => {
  if (typeof window === 'undefined') return null;

  const cookieToken = getAuthToken();
  if (cookieToken) {
    return cookieToken;
  }

  return localStorage.getItem('token');
};
