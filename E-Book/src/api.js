import axios from 'axios';

// Base URL comes from an env var in production (Render), falls back to localhost in dev.
export const API = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

// Build a URL for a static asset served by the backend (/images/... , /pdf/...).
export const asset = (path) => `${API}${path}`;

// Axios instance for /api/* — automatically attaches the JWT if present.
export const api = axios.create({ baseURL: `${API}/api` });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
