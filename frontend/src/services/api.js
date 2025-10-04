import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API methods
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/me'),
};

export const reportsAPI = {
  getAll: () => api.get('/reports'),
  submit: (reportData) => api.post('/reports/submit', reportData),
  search: (query) => api.get(`/reports/search?q=${query}`),
};

export const coursesAPI = {
  getAll: () => api.get('/courses'),
};

export const usersAPI = {
  getAll: () => api.get('/users'),
};

export const classesAPI = {
  getAll: () => api.get('/classes'),
};

export default api;