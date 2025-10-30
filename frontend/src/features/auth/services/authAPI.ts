import { apiRequest } from '../../../shared/services/api';

export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    apiRequest('/auth/login', {
      method: 'POST',
      data: credentials,
    }),

  register: (userData: { name: string; email: string; password: string }) =>
    apiRequest('/auth/register', {
      method: 'POST',
      data: userData,
    }),

  logout: () =>
    apiRequest('/auth/logout', {
      method: 'POST',
    }),
};