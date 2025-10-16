import { AuthRepository } from '@/core/repositories/auth.repository';
import { User } from '@/core/types/user';

export const LoginUseCase = {
  execute: async (email: string, password: string): Promise<User> => {
    const response = await AuthRepository.login({ email, password });
    return response.data; 
  },
};
