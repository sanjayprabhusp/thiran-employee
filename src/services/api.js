import axios from 'axios';

const API = axios.create({
  baseURL: 'https://company-shaping-explode.ngrok-free.dev',
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': '69420', // skip ngrok warning page
  },
});

// Request interceptor to attach JWT token
API.interceptors.request.use(
  (config) => {
    const storedUser = localStorage.getItem('thiran360_user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check for network errors or session expirations
    if (error.response && error.response.status === 401) {
      // Auto logout if unauthorized
      localStorage.removeItem('thiran360_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;
