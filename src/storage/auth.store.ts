// src/storage/auth.store.ts 
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware"; // ← AGREGAR persist
import { LoginUseCase } from "@/core/usecases/login.usecase";
import { LogoutUseCase } from "@/core/usecases/logout.usecase";
import { FetchUserUseCase } from "@/core/usecases/fetch-user.usecase";
import { RegisterUseCase } from "@/core/usecases/register.usecase";
import type { User } from "@/core/types/user";

interface AuthState {
  user: User | null;
  access_token: string | null;
  isInitialized: boolean; //para saber cuando terminó la hidratación
  setUser: (user: User | null) => void;
  setAccessToken: (token: string | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    phone: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
  initializeFromStorage: () => Promise<void>; 
  clearAuth: () => void; // limpiar completamente
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist( //  persist middleware
      (set, get) => ({
        user: null,
        access_token: null,
        isInitialized: false, // ← Inicialmente no hidratado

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
          try {
            await LogoutUseCase.execute();
          } catch (error) {
            console.error("Error en logout:", error);
          } finally {
            get().clearAuth(); // Usar clearauth en lugar de set directo
          }
        },

        fetchUser: async () => {
          try {
            const user = await FetchUserUseCase.execute();
            set({ user });
          } catch (error: unknown) {
            if (error instanceof Error && error.message.includes("401")) {
              get().clearAuth(); // Limpiar si token es inválido
              throw new Error("Token inválido");
            } else {
              console.error("Error fetching user:", error);
              throw error;
            }
          }
        },

        initializeFromStorage: async () => {
          // Solo ejecutar en cliente
          if (typeof window === 'undefined') {
            set({ isInitialized: true });
            return;
          }

          try {
            const { access_token, user } = get();
            
            // Si hay token pero no usuario, sincronizar con backend
            if (access_token && !user) {
              console.log("🔄 Syncing user from token...");
              await get().fetchUser();
              console.log("✅ User synced successfully");
            }
          } catch (error: unknown) {
            console.log("❌ Failed to sync user:", error);
            get().clearAuth(); // ← Limpiar si hay error
          } finally {
            set({ isInitialized: true }); // ← Marcar como inicializado
          }
        },

        clearAuth: () => {
          // Limpiar TODO el estado de autenti
          set({ 
            user: null, 
            access_token: null,
            isInitialized: true 
          });
        },
      }),
      {
        name: "auth-storage", // ← Nombre para localStorage
        skipHydration: false, // ← Permitir hidratación automática
      }
    )
  )
);
