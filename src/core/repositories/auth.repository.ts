import { authService } from '../services/auth.service';

export const authRepository = {
  logout: async (): Promise<void> => {
    await authService.logout();
  },
};
