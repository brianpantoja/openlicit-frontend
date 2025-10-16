import { AuthRepository } from '@/core/repositories/auth.repository';
import { User } from '@/core/types/user';

export const RegisterUseCase = {
  execute: async (data: {
    name: string;
    email: string;
    password: string;
    phone: string;
  }): Promise<User> => {
     const response = await AuthRepository.register(data);
    return response.data;
  },
};
