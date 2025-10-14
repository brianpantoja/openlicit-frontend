import { UserRepository } from '@/core/repositories/user.repository';
import { User } from '@/core/types/user';

export const LoginUseCase = {
  execute: async (email: string, password: string): Promise<User> => {
    const user = await UserRepository.login(email, password);
    return user;
  },
};

export const LogoutUseCase = {
  execute: async (): Promise<void> => {
    await UserRepository.logout();
  },
};

export const FetchUserUseCase = {
  execute: async (): Promise<User> => {
    return await UserRepository.getCurrentUser();
  },
};
