// src/app/dashboard/layout.tsx
"use client";
import { ReactNode, useEffect } from "react";
import { Header } from "@/shared/components/dashboard/header";
import { Sidebar } from "@/shared/components/dashboard/sidebar";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/storage/auth.store";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { initializeFromStorage, isInitialized } = useAuthStore();
  const isProcessPage = pathname?.includes("/dashboard/process");
  const isTrackingPage = pathname?.includes("/dashboard/tracking");

  useEffect(() => {
    initializeFromStorage();
  }, [initializeFromStorage]);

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
    <div className="flex flex-col min-h-screen bg-linear-to-br bg-white ">
      <Header />

      <div className="flex flex-1">
        {!isProcessPage && !isTrackingPage && <Sidebar />}
        <main
          className={`flex-1 overflow-y-auto ${isProcessPage || isTrackingPage ? "p-0" : "p-8"}`}
        >
          <div
            className={`${
              isProcessPage || isTrackingPage ? "w-full h-full" : "max-w-7xl mx-auto"
            }`}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
