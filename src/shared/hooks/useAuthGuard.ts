// src/hooks/useAuthGuard.ts
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/storage/auth.store';

export function useAuthGuard() {
  const router = useRouter();
  const fetchUser = useAuthStore((state) => state.fetchUser);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const checkAuth = async () => {
      await fetchUser();
      if (!useAuthStore.getState().user) {
        router.replace('/login');
      }
    };
    checkAuth();
  }, [fetchUser, router]);

  // Retornar estado para manejar loader en la página
  return { user };
}
