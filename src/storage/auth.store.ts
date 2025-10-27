// src/storage/auth.store.ts - VERSIÓN COMPLETA CORREGIDA
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { LoginUseCase } from '@/core/usecases/login.usecase';
import { LogoutUseCase } from '@/core/usecases/logout.usecase';
import { FetchUserUseCase } from '@/core/usecases/fetch-user.usecase';
import { RegisterUseCase } from '@/core/usecases/register.usecase';
import type { User } from '@/core/types/user';

interface AuthState {
  user: User | null;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { name: string; email: string; password: string; phone: string }) => Promise<void>;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  devtools((set) => ({
    user: null,

    setUser: (user) => set({ user }),

    // LOGIN 
    login: async (email, password) => {
      try {
        const result = await LoginUseCase.execute(email, password);
        
        if (!result) {
          throw new Error('Credenciales inválidas');
        }
        
        // ✅ CORREGIDO - extraer user del resultado
        set({ user: result.user });
      } catch (err: any) {
        throw new Error(err.message || 'Error al iniciar sesión');
      }
    },

    // REGISTER 
    register: async (data) => {
      try {
        const user = await RegisterUseCase.execute(data);
        set({ user });
      } catch (err: any) {
        throw new Error(err.message || 'Error al registrar usuario');
      }
    },

    // LOGOUT 
    logout: async () => {
      try {
        await LogoutUseCase.execute();
      } catch (err: any) {
        console.error('Error al cerrar sesión:', err);
      } finally {
        set({ user: null });
      }
    },

    //FETCH USER 
    fetchUser: async () => {
      try {
        const user = await FetchUserUseCase.execute();
        set({ user });
      } catch (err: any) {
        if (err.response?.status === 401) {
          set({ user: null });
        } else {
          console.error('Error fetching user:', err);
        }
      }
    },
  }))
);