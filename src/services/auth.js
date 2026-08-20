import api from './api';

const mockAuthData = {
  token: 'mock-token-123',
  user: {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
  },
};

export const login = async (email, password) => {
  if (process.env.NODE_ENV === 'development') {
    return { data: mockAuthData };
  }
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const register = async (userData) => {
  if (process.env.NODE_ENV === 'development') {
    return { data: { ...mockAuthData, user: userData } };
  }
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('token');
  window.location.href = '/login';
};

export const getCurrentUser = async () => {
  if (process.env.NODE_ENV === 'development') {
    return { data: mockAuthData.user };
  }
  const response = await api.get('/auth/me');
  return response.data;
};
