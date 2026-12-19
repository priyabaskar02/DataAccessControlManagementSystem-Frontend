
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('dac_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('dac_token');
      localStorage.removeItem('dac_user');
      if (!window.location.pathname.startsWith('/login')) window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

const unwrap = (data) => {
  if (Array.isArray(data)) return data;
  return data?.content ?? data?.data ?? data?.items ?? data?.datasets ?? data?.mappings ?? [];
};

export const authApi = {
  async login(payload) {
    const { data } = await api.post('/api/auth/login', payload);
    const token = data?.token ?? data?.accessToken ?? data?.jwt ?? data?.data?.token;
    const user = data?.user ?? data?.data?.user ?? data?.profile ?? {};
    if (token) localStorage.setItem('dac_token', token);
    const normalizedUser = {
      ...user,
      email: user.email ?? payload.email,
      role: String(user.role ?? data?.role ?? data?.data?.role ?? 'USER').replace('ROLE_', '').toUpperCase()
    };
    localStorage.setItem('dac_user', JSON.stringify(normalizedUser));
    return { token, user: normalizedUser, raw: data };
  },
  async register(payload) {
    const { data } = await api.post('/api/auth/register', payload);
    return data;
  }
};

export const datasetApi = {
  async list() {
    const { data } = await api.get('/api/datasets');
    return unwrap(data);
  },
  async create(payload) {
    const { data } = await api.post('/api/datasets', payload);
    return data;
  },
  async update(id, payload) {
    const { data } = await api.put(`/api/datasets/${id}`, payload);
    return data;
  },
  async remove(id) {
    const { data } = await api.delete(`/api/datasets/${id}`);
    return data;
  },
  async get(id) {
    const { data } = await api.get(`/api/datasets/${id}`);
    return data;
  }
};

export const accessApi = {
  async list() {
    const { data } = await api.get('/api/access');
    return unwrap(data);
  },
  async my() {
    const { data } = await api.get('/api/access/my');
    return unwrap(data);
  },
  async assign(payload) {
    const { data } = await api.post('/api/access/assign', payload);
    return data;
  },
  async revoke(userId, datasetId) {
    const { data } = await api.delete('/api/access/revoke', {
      params: { userId, datasetId }
    });
    return data;
  }
};

export default api;