// src/core/usecases/fetchUser.usecase.ts
import { AuthRepository } from '@/core/repositories/auth.repository';
import { User } from '@/core/types/user';
import axios from 'axios';

export const FetchUserUseCase = {
  // Si no pasamos token, asume que es client-side y usa AuthRepository
  execute: async (token?: string): Promise<User | null> => {
    if (!token) {
      // client-side
      return await AuthRepository.me();
    }

    // server-side
    try {
      const { data } = await axios.get<User>('http://localhost:3001/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return data;
    } catch (err) {
      return null;
    }
  },
};
