export interface ISignIn {
  email: string;
  password: string;
}

export interface ISignInResponse {
  accessToken: string;
  user: {
    id: string;
    email: string;
    country: string | null;
    roles: string[];
  };
}

export interface IProfile {
  id: string;
  email: string;
  country: string | null;
  roles: string[];
}

export interface IAuthServiceOptions {
  signal?: AbortSignal;
}
