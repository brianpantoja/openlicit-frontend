// src/app/layout.tsx
'use client';

import { ReactNode, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from '@/storage/auth.store';
import '@/app/styles/globals.css';

const queryClient = new QueryClient();

export default function RootLayout({ children }: { children: ReactNode }) {
  const initializeFromToken = useAuthStore((state) => state.initializeFromStorage);

  // ✅ EJECUTAR SIEMPRE al cargar la aplicación
  useEffect(() => {
    initializeFromToken();
  }, [initializeFromToken]);

  return (
    <html lang="es">
      <body>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </body>
    </html>
  );
}
