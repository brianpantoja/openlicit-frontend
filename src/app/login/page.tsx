'use client';

import { LoginForm } from '@/shared/components/forms/login-form';

export default function LoginPage() {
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
