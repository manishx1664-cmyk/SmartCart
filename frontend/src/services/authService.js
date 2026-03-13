import api from './api';

export const authService = {
  register: (userData) => {
    return api.post('/auth/register', userData);
  },

  login: (credentials) => {
    return api.post('/auth/login', credentials);
  },

  logout: () => {
    localStorage.removeItem('jwtToken');
    localStorage.removeItem('currentUser');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  },

  setCurrentUser: (user) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
  },

  // Helper to create user object from JWT response
  createUserFromResponse: (response) => {
    return {
      email: response.email,
      role: response.role,
      token: response.token,
    };
  },
};
