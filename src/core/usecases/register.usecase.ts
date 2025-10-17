import { UserRepository } from '@/core/repositories/user.repository';
import { User } from '@/core/types/user';

export const RegisterUseCase = {
  execute: async (data: {
    name: string;
    email: string;
    password: string;
    phone: string;
  }): Promise<User> => {
    const user = await UserRepository.register(data);
    return user;
  },
};
