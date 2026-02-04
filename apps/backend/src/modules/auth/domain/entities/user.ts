export interface User {
  id: string;
  email: string;
  password: string;
  country?: string | null;
  roles?: string[];
  createdAt?: Date;
}

export interface UserPayload {
  id: string;
  email: string;
  country: string | null;
  roles: string[];
}

export interface AuthResponse {
  accessToken: string;
  user: {
    id: string;
    email: string;
    country: string | null;
    roles: string[];
  };
}
