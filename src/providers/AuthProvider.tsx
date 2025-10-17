'use client';

import { ReactNode, useEffect } from 'react';
import { useAuthStore } from '@/storage/auth.store';
import { UserService } from '@/core/services/user.service';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { user, setUser } = useAuthStore();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // 🔹 Llamamos al endpoint /users/me
        const currentUser = await UserService.fetchCurrentUser();
        setUser(currentUser); // user.company estará incluido
      } catch (error) {
        console.error('Error fetching current user:', error);
        setUser(null);
      }
    };

    fetchUser();
  }, [setUser]);

  return <>{children}</>;
}
