import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { LoginUseCase, LogoutUseCase, FetchUserUseCase } from '@/core/usecases/login.usecase';
import type { User } from '@/core/types/user'; // ✅ tipo actualizado con company

interface AuthState {
  user: User | null;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  devtools((set) => ({
    user: null,

    setUser: (user) => set({ user }),

    login: async (email: string, password: string) => {
      const user = await LoginUseCase.execute(email, password);
      set({ user: user as User }); // ✅ forzamos tipo User
    },

    logout: async () => {
      await LogoutUseCase.execute();
      set({ user: null });
    },

    fetchUser: async () => {
      try {
        const user = await FetchUserUseCase.execute();
        set({ user: user as User }); // ✅ forzamos tipo User
      } catch {
        set({ user: null });
      }
    },
  }))
);
