// src/storage/auth.store.ts
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { LoginUseCase } from '@/core/usecases/login.usecase';
import { LogoutUseCase } from '@/core/usecases/logout.usecase';
import { FetchUserUseCase } from '@/core/usecases/fetch-user.usecase';
import { RegisterUseCase } from '@/core/usecases/register.usecase';
import type { User } from '@/core/types/user';

interface AuthState {
  user: User | null;
  access_token: string | null;
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string; phone: string }) => Promise<void>;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
  initializeFromToken: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  devtools((set, get) => ({
    user: null,
    access_token: null,

    setUser: (user) => set({ user }),
    
    setAccessToken: (access_token) => set({ access_token }),

    login: async (email: string, password: string) => {
      const result = await LoginUseCase.execute(email, password);
      set({ 
        user: result.user, 
        access_token: result.access_token,
      });
    },

    register: async (data) => {
      const user = await RegisterUseCase.execute(data);
      set({ user });
    },

    logout: async () => {
      await LogoutUseCase.execute();
      set({ user: null, access_token: null });
    },

    fetchUser: async () => {
      const user = await FetchUserUseCase.execute();
      set({ user });
    },

    initializeFromToken: async () => {
      const { user } = get(); // ✅ CORREGIDO: Removí access_token no usado
      
      // Si no hay usuario PERO debería haberlo (porque hay token en cookies)
      if (!user) {
        try {
          console.log('🔄 Initializing user from token...');
          await get().fetchUser();
          console.log('✅ User initialized successfully');
        } catch (error) {
          console.log('❌ Failed to initialize user:', error);
          // Si falla, el token es inválido - limpiar
          set({ user: null, access_token: null });
        }
      }
    },
  }))
);
