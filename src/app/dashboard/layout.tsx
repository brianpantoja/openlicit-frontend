// src/app/dashboard/layout.tsx
"use client";
import { ReactNode, Suspense } from "react";
import { Header } from "@/shared/components/dashboard/header";
import { Sidebar } from "@/shared/components/dashboard/sidebar";
import SidebarProcesos from "@/shared/components/dashboard/SidebarProcesos"; // ✅ IMPORTAR
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // DEFINIR QUÉ SIDEBAR MOSTRAR EN CADA RUTA
  const isProcessPage = pathname?.includes("/dashboard/process");
  const isTrackingPage = pathname?.includes("/dashboard/tracking");
  const isFolderPage = pathname?.includes("/dashboard/folder");

  const showSidebarProcesos = isProcessPage || isTrackingPage || isFolderPage;
  const showMainSidebar = !showSidebarProcesos;

  return (
    <div className="flex flex-col min-h-screen">
      <Suspense>
        <Header />

        <div className="flex flex-1">
          {/* RENDERIZAR LA SIDEBAR CORRECTA SEGÚN LA RUTA */}
          {showMainSidebar && <Sidebar />}
          {showSidebarProcesos && <SidebarProcesos />}

          <main
            className={`flex-1 overflow-y-auto ${
              showSidebarProcesos ? "p-0" : "p-8"
            }`}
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
      </Suspense>
    </div>
  );
}
