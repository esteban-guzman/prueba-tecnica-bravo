const COOKIE_NAME = 'auth-token';

export const setCookie = (name: string, value: string, days: number = 7): void => {
  if (typeof document === 'undefined') return;

  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);

  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  const sameSite = '; SameSite=Lax';
  const path = '; Path=/';
  const maxAge = `; Max-Age=${days * 24 * 60 * 60}`;

  document.cookie = `${name}=${value}; Expires=${expires.toUTCString()}${maxAge}${path}${secure}${sameSite}`;
};

export const getCookie = (name: string): string | null => {
  if (typeof document === 'undefined') return null;

  const nameEQ = name + '=';
  const cookies = document.cookie.split(';');

  for (let i = 0; i < cookies.length; i++) {
    let cookie = cookies[i];
    while (cookie.charAt(0) === ' ') {
      cookie = cookie.substring(1, cookie.length);
    }
    if (cookie.indexOf(nameEQ) === 0) {
      return cookie.substring(nameEQ.length, cookie.length);
    }
  }

  return null;
};

export const deleteCookie = (name: string): void => {
  if (typeof document === 'undefined') return;

  document.cookie = `${name}=; Expires=Thu, 01 Jan 1970 00:00:00 UTC; Path=/;`;
};

export const setAuthToken = (token: string): void => {
  setCookie(COOKIE_NAME, token, 7);
};

export const getAuthToken = (): string | null => {
  return getCookie(COOKIE_NAME);
};

export const deleteAuthToken = (): void => {
  deleteCookie(COOKIE_NAME);
};
