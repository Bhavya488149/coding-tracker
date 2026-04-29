import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth API calls
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
  socialLogin: (provider, token) => api.post('/auth/social-login', { provider, token }),
};

// User API calls
export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data) => api.put('/user/profile', data),
  getStats: () => api.get('/user/stats'),
};

// Tracker API calls
export const trackerAPI = {
  addHandles: (data) => api.post('/tracker/handles', data),
  getHandles: () => api.get('/tracker/handles'),
  getStats: () => api.get('/tracker/stats'),
  updateHandle: (platform, username) => api.put(`/tracker/handles/${platform}`, { username }),
  deleteHandle: (platform) => api.delete(`/tracker/handles/${platform}`),
  // Problem management
  addProblem: (data) => api.post('/tracker/problems', data),
  getProblems: () => api.get('/tracker/problems'),
  updateProblem: (id, data) => api.put(`/tracker/problems/${id}`, data),
  deleteProblem: (id) => api.delete(`/tracker/problems/${id}`),
  getProblemStats: () => api.get('/tracker/problems/stats'),
  getAISuggestion: () => api.get('/tracker/problems/suggestion'),
};

// Contact API calls
export const contactAPI = {
  sendMessage: (data) => api.post('/contact', data),
};

export default api;
