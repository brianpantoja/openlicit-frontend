'use client';

import { LoginForm } from '@/shared/components/forms/login-form';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    // 🔹 NUEVO: Si ya está autenticado, redirigir al dashboard
    const token = document.cookie.includes('secop_token');
    if (token) {
      router.replace('/dashboard');
    }

    // 🔹 NUEVO: Limpiar cualquier cache residual al cargar login
    const clearCaches = () => {
      // Limpiar storages del cliente
      localStorage.removeItem('auth-storage');
      sessionStorage.clear();
    };

    clearCaches();
  }, [router]);

  return (
    <main className="relative flex items-center justify-center h-screen w-full overflow-hidden bg-[url('/images/FONDO_IA.jpg')] bg-cover bg-center">
      {/* Capa oscura */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Contenido */}
      <div className="relative z-10 w-full max-w-md p-4">
        <LoginForm />
      </div>
    </main>
  );
}
