import { UserService } from '@/core/services/user.service';

export const UserRepository = {
  getProfile: () => UserService.getProfile(),
};
