// src/app/dashboard/layout.tsx
"use client";
import { ReactNode, useEffect } from "react";
import { Header } from "@/shared/components/dashboard/header";
import { Sidebar } from "@/shared/components/dashboard/sidebar";
import SidebarProcesos from "@/shared/components/dashboard/SidebarProcesos"; // ✅ IMPORTAR
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/storage/auth.store";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { initializeFromStorage, isInitialized, user } = useAuthStore();
  
  // DEFINIR QUÉ SIDEBAR MOSTRAR EN CADA RUTA
  const isProcessPage = pathname?.includes("/dashboard/process");
  const isTrackingPage = pathname?.includes("/dashboard/tracking");
  const isFolderPage = pathname?.includes("/dashboard/folder");
  
  const showSidebarProcesos = isProcessPage || isTrackingPage || isFolderPage;
  const showMainSidebar = !showSidebarProcesos;

  useEffect(() => {
    initializeFromStorage();
  }, [initializeFromStorage]);

  //Verificacin de autenticación 
  useEffect(() => {
    const checkAuth = () => {
      const token = document.cookie.includes('secop_token');
      if (!token && !user) {
        router.replace('/login');
      }
    };

    checkAuth();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkAuth();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [router, user]);

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-linear-to-br bg-white">
      <Header />

      <div className="flex flex-1">
        {/* RENDERIZAR LA SIDEBAR CORRECTA SEGÚN LA RUTA */}
        {showMainSidebar && <Sidebar />}
        {showSidebarProcesos && <SidebarProcesos />}
        
        <main
          className={`flex-1 overflow-y-auto ${showSidebarProcesos ? "p-0" : "p-8"}`}
        >
          <div
            className={`${
              showSidebarProcesos ? "w-full h-full" : "max-w-7xl mx-auto"
            }`}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
