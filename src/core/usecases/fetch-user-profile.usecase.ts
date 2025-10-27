import { UserRepository } from '@/core/repositories/user.repository';
import { User } from '@/core/types/user';

export const FetchUserProfileUseCase = {
  execute: async (): Promise<User> => {
    return await UserRepository.getProfile();
  },
};
