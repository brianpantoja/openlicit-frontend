"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ClientLoginWrapper({ token }: { token: string | null }) {
  const router = useRouter();

  useEffect(() => {
    // Si ya tiene cookie → redirigir
    if (token) {
      router.replace("/dashboard");
      return;
    }

    // Limpiar caches locales al entrar al login
    localStorage.removeItem("auth-storage");
    sessionStorage.clear();
  }, [token, router]);

  return null;
}
