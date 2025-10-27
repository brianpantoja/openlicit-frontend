import { api } from "@/core/api/axios";
import { User } from "@/core/types/user";

export const authService = {
  async login(data: { email: string; password: string }) {
    const res = await api.post("/auth/login", data, { withCredentials: true });
    return res;
  },

  async register(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) {
    const res = await api.post("/auth/register", data, {
      withCredentials: true,
    });
    return res;
  },

  async logout() {
    return api.post("/auth/logout", {}, { withCredentials: true });
  },

  async me(): Promise<User> {
    const res = await api.get("/auth/me", { withCredentials: true });
    return res.data;
  },

  async meWithToken(token: string): Promise<User | null> {
    try {
      const res = await api.get("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    } catch (err) {
      return null;
    }
  },
};
