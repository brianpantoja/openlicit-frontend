'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import { users } from '@/lib/mock/users';

type Role = 'user' | 'admin';
type User = { id: number; name: string; role: Role };

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as any);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (username: string, password: string) => {
    const foundUser = users.find(
    (u) => u.name === username && u.password === password
  );
  if (!foundUser) {
    throw new Error('Credenciales inválidas');
  };
  setUser({
    id: foundUser.id,
    name: foundUser.name,
    role: foundUser.role,
  })
}

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
