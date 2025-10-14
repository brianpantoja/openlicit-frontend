import { UserService } from '@/core/services/user.service';
import { User } from '@/core/types/user';

export const UserRepository = {
  login: (email: string, password: string): Promise<User> =>
    UserService.loginUser(email, password),

  logout: (): Promise<void> => UserService.logoutUser(),

  getCurrentUser: (): Promise<User> => UserService.fetchCurrentUser(),

  getDashboardData: () => UserService.getDashboardData(),

  // ✅ Nuevo método para registro de usuario
  register: (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }): Promise<User> => UserService.registerUser(data),
};
