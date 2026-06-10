import axios from 'axios';

// In dev: Vite proxy handles /api → localhost:3001
// In production: VITE_API_URL points to Railway backend
const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const api = axios.create({ baseURL });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('coc_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
