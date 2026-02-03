import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

// API Functions
export const applicationsApi = {
  getAll: async (params?: {
    country?: string;
    status?: string;
    page?: number;
    limit?: number;
  }) => {
    const response = await api.get('/applications', { params });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get(`/applications/${id}`);
    return response.data;
  },

  create: async (data: {
    country: string;
    fullName: string;
    email: string;
    phone: string;
    documentNumber: string;
    requestedAmount: number;
    monthlyIncome: number;
    employmentType: string;
    employmentMonths: number;
  }) => {
    const response = await api.post('/applications', data);
    return response.data;
  },

  updateStatus: async (id: string, data: { status: string; reason?: string }) => {
    const response = await api.patch(`/applications/${id}/status`, data);
    return response.data;
  },

  getStats: async (country?: string) => {
    const response = await api.get('/applications/stats', {
      params: country ? { country } : undefined,
    });
    return response.data;
  },
};

export const authApi = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
};

export const countriesApi = {
  getAll: async () => {
    const response = await api.get('/countries');
    return response.data;
  },

  validate: async (params: {
    country: string;
    document: string;
    phone: string;
    amount: number;
  }) => {
    const response = await api.get('/countries/validate', { params });
    return response.data;
  },
};

export const riskApi = {
  simulate: async (params: {
    country: string;
    requestedAmount: number;
    monthlyIncome: number;
    employmentType: string;
    employmentMonths: number;
  }) => {
    const response = await api.post('/risk-engine/simulate', params);
    return response.data;
  },
};
