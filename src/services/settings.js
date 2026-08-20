import api from './api';

const mockSettings = {
  theme: 'light',
  notifications: true,
  language: 'en',
  timezone: 'UTC',
};

export const getSettings = async () => {
  if (process.env.NODE_ENV === 'development') {
    return { data: mockSettings };
  }
  const response = await api.get('/settings');
  return response.data;
};

export const updateSettings = async (settingsData) => {
  if (process.env.NODE_ENV === 'development') {
    Object.assign(mockSettings, settingsData);
    return { data: mockSettings };
  }
  const response = await api.put('/settings', settingsData);
  return response.data;
};
