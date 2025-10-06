import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { loginApi, logoutApi, fetchUserApi } from "@/lib/api";

export type User = { userId: number; email: string } | null;

interface AuthState {
  user: User;
  loading: boolean;
  error: string | null;
  setUser: (user: User) => void;
  setError: (msg: string | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  devtools((set) => ({
    user: null,
    loading: false,
    error: null,

    setUser: (user) => set({ user }),
    setError: (msg) => set({ error: msg }),

    login: async (email, password) => {
      set({ loading: true, error: null });
      try {
        const user = await loginApi(email, password);
        set({ user });
      } catch (err: any) {
        set({
          error: err.response?.data?.message || "Error al iniciar sesión",
        });
      } finally {
        set({ loading: false });
      }
    },

    logout: async () => {
      try {
        await logoutApi();
      } catch (e) {
        console.error("Error en logout:", e);
      }
      set({ user: null });
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    },

    fetchUser: async () => {
      try {
        const user = await fetchUserApi();
        set({ user });
      } catch {
        set({ user: null });
      }
    },
  }))
);
