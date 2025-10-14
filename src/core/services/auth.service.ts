import { api } from '@/core/api/axios';

export const authService = {
  async logout() {
    return api.post('/auth/logout');
  },
};
