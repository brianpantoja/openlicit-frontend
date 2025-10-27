// src/core/usecases/fetch-user.usecase.ts
import { AuthRepository } from '@/core/repositories/auth.repository';
import { User } from '@/core/types/user';

export const FetchUserUseCase = {
  execute: async (token?: string): Promise<User | null> => {
    if (!token) {
      // Client-side - usa el repositorio normal
      return await AuthRepository.me();
    }

    // Server-side - usa el método específico del repositorio
    return await AuthRepository.meWithToken(token);
  },
};
