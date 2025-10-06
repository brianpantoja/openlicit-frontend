'use client';
import { createContext, useContext, ReactNode, useEffect } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { fetchUserApi } from '@/lib/api';

interface AuthContextType {
  user: any;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as any);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { user, setUser, login, logout } = useAuthStore();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await fetchUserApi();
        setUser(res);
      } catch {
        setUser(null);
      }
    };
    loadUser();
  }, [setUser]);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
