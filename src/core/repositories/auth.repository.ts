import { authService } from '@/core/services/auth.service';
import { User } from '@/core/types/user';
export const AuthRepository = {
  login: (data: { email: string; password: string }) => authService.login(data),
  register: (data: { name: string; email: string; password: string; phone?: string }) => authService.register(data),
  logout: () => authService.logout(),
  me: ():Promise<User> => authService.me(),

  meWithToken: (token: string): Promise<User | null> => authService.meWithToken(token),
};
