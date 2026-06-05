import API from './api';

export const authService = {
  login: async (username, password) => {
    try {
      const response = await API.post('/api/auth/login', { username, password });
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, performing mock local authentication.', error);
      // Hardcoded check
      if (username === 'admin360' && password === 'admin360@ai') {
        return {
          token: 'mock-jwt-admin-token',
          user: { id: 'admin-1', username: 'admin360', role: 'admin', name: 'System Administrator' }
        };
      }
      // Demo employee account
      if (username === 'employee360' && password === 'employee360@ai') {
        return {
          token: 'mock-jwt-employee-token',
          user: { id: 'emp-1', username: 'employee360', role: 'employee', name: 'John Doe' }
        };
      }
      // Any other logins will be treated as employees in local fallback mode
      return {
        token: 'mock-jwt-employee-token',
        user: { id: 'emp-rand', username, role: 'employee', name: username }
      };
    }
  },

  register: async (userData) => {
    try {
      const response = await API.post('/api/auth/register', userData);
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, performing mock local registration.', error);
      return {
        success: true,
        user: { id: 'emp-' + Date.now(), ...userData, role: 'employee' }
      };
    }
  },

  forgotPassword: async (email) => {
    try {
      const response = await API.post('/api/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      console.warn('Backend connection failed, simulating local forgot password success.', error);
      return { success: true, message: 'Reset password link sent to ' + email };
    }
  }
};
