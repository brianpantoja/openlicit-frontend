// src/app/dashboard/layout.tsx
"use client";

import { ReactNode, Suspense } from "react";
import { Header } from "@/shared/components/dashboard/header";
import { Sidebar } from "@/shared/components/dashboard/sidebar";
import SidebarProcesos from "@/shared/components/dashboard/SidebarProcesos";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  /**
   * 🔹 Lista de rutas (o prefijos) que requieren SidebarProcesos
   *
   * Si mañana agregas:
   *   /dashboard/process/history
   * o /dashboard/tracking/details
   * seguirá funcionando.
   */
  const procesosRoutes = [
    "/dashboard/process",
    "/dashboard/tracking",
    "/dashboard/folder",
  ];

  // 🔹 Detectar si la ruta actual pertenece a alguna de las rutas de procesos
  const isProcesosSection = procesosRoutes.some((route) =>
    pathname?.startsWith(route)
  );

  // 🔹 Sidebar principal = si NO estamos en sección de procesos
  const showMainSidebar = !isProcesosSection;

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Suspense>
        {/* HEADER FIJO */}
        <Header />

        <div className="flex flex-1 overflow-hidden">
          {/* SIDEBAR FIJO */}
          <aside className="max-w-80 shrink-0 h-full overflow-y-auto bg-white border-r border-teal-700 bg-linear-to-b from-[#014452] to-teal-800 shadow-xl">
            {showMainSidebar ? <Sidebar /> : <SidebarProcesos />}
          </aside>

          {/* CONTENIDO SCROLLEABLE */}
          <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto h-full">{children}</div>
          </main>
        </div>
      </Suspense>
    </div>
  );
}
