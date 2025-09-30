'use client';

import { ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/AuthProvider'; // usa alias @ si lo tienes

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // redirigir si no hay usuario logueado
    if (!user) {
      router.push('/login'); // ruta a tu login
    }
  }, [user, router]);

  if (!user) {
    // mientras verifica puedes mostrar un spinner o null
    return null;
  }

  return <>{children}</>;
};
