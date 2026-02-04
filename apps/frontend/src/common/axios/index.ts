import axios, { AxiosInstance } from 'axios';
import { getToken } from './get-token';
import { environment } from '../env/environment';

const apiClient: AxiosInstance = axios.create({
  baseURL: environment.API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

apiClient.interceptors.request.use((config) => {
  const token = getToken();

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default apiClient;
