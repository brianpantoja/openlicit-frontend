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
      
      // Verificar tanto el store como la cookie directamente
      const hasUser = useAuthStore.getState().user;
      const hasToken = document.cookie.includes('secop_token');
      
      if (!hasUser || !hasToken) {
        // Usar replace para evitar historial de navegación
        router.replace('/login');
      }
    };

    checkAuth();

    // Verificación periódica cada 45 segundos
    const interval = setInterval(checkAuth, 45000);

    return () => clearInterval(interval);
  }, [fetchUser, router]);

  return { user };
}
