import api from './api';

const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user' },
];

export const getUsers = async () => {
  if (process.env.NODE_ENV === 'development') {
    return { data: mockUsers };
  }
  const response = await api.get('/users');
  return response.data;
};

export const getUserById = async (id) => {
  if (process.env.NODE_ENV === 'development') {
    return { data: mockUsers.find(user => user.id === id) };
  }
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export const createUser = async (userData) => {
  if (process.env.NODE_ENV === 'development') {
    const newUser = { ...userData, id: mockUsers.length + 1 };
    mockUsers.push(newUser);
    return { data: newUser };
  }
  const response = await api.post('/users', userData);
  return response.data;
};

export const updateUser = async (id, userData) => {
  if (process.env.NODE_ENV === 'development') {
    const index = mockUsers.findIndex(user => user.id === id);
    if (index !== -1) {
      mockUsers[index] = { ...mockUsers[index], ...userData };
      return { data: mockUsers[index] };
    }
    throw new Error('User not found');
  }
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
};

export const deleteUser = async (id) => {
  if (process.env.NODE_ENV === 'development') {
    const index = mockUsers.findIndex(user => user.id === id);
    if (index !== -1) {
      mockUsers.splice(index, 1);
      return { data: { success: true } };
    }
    throw new Error('User not found');
  }
  const response = await api.delete(`/users/${id}`);
  return response.data;
};
