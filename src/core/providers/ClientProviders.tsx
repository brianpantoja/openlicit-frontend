"use client";

import { ReactNode, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuthStore } from "@/storage/auth.store";

const queryClient = new QueryClient();

export default function ClientProviders({ children }: { children: ReactNode }) {
  const initializeFromToken = useAuthStore(
    (state) => state.initializeFromStorage
  );

  // Inicializar auth desde localStorage
  useEffect(() => {
    initializeFromToken();
  }, [initializeFromToken]);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
