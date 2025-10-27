// src/core/services/user.service.ts
import { api } from '@/core/api/axios';
import { User } from '@/core/types/user';

export const UserService = {
  // 🔹 Perfil completo del usuario logueado
  async getProfile(): Promise<User> {
    const res = await api.get('/users/me', { withCredentials: true });
    return res.data;
  },

  // (Opcional) actualizar perfil si tienes ese endpoint
  async updateProfile(data: Partial<User>): Promise<User> {
    const res = await api.put('/users/profile', data, { withCredentials: true });
    return res.data;
  },
};
