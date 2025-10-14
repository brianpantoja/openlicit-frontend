"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { NAV_LINKS } from "@/lib/constants/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bell, UserCircle, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuthStore } from "@/storage/auth.store";
import { useRouter } from "next/navigation";

export const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const { logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.push("/login"); // redirige al login
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between bg-[#014452] border-b border-gray-200 px-6 py-3">
        {/* boton para links solo en movil */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button className="p-2 rounded-md hover:bg-[#48757d]">
                <Menu className="w-6 h-6 text-white" />
              </button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className="p-0 w-64 bg-[#014452] text-white"
            >
              <div className="flex flex-col h-full">
                {/* Header del menu movil */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/20">
                  <h2 className="text-lg font-bold">OpenLicit</h2>
                </div>

                {/* links menu movil */}
                <nav className="flex-1 px-4 py-4 space-y-2">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-3 py-2 rounded-md text-white hover:bg-[#48757d]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                {/* Logout menú móvil */}
                <div className="px-4 py-4 border-t border-white/20">
                  <Button
                    variant="secondary"
                    className="w-full"
                    onClick={handleLogout}
                  >
                    Cerrar sesión
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Título app o logo */}
        <h2 className="text-xl font-bold text-white">OpenLicit</h2>

        {/* Buscador SOLO desktop */}
        <div className="hidden md:flex flex-1 px-6 justify-center">
          <Input placeholder="Buscar..." className="w-full max-w-2xl text-white" />
        </div>

        {/* Iconos */}
        <div className="flex items-center space-x-4 ml-auto">
          <button className="p-2 rounded-full hover:bg-[#48757d]">
            <Bell className="w-5 h-5 text-white" />
          </button>
          <div className="relative">
            <Link href={"/company-profile"}>
              <button className="flex items-center space-x-1 p-2 rounded-full hover:bg-[#48757d]">
                <UserCircle className="w-6 h-6 text-white" />
                <span className="hidden md:inline text-sm text-white">Cuenta</span>
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Cuerpo */}
      <div className="flex flex-1">
        {/* Sidebar SOLO desktop */}
        <aside className="hidden md:flex w-64 bg-[#014452] border-r border-gray-200 flex-col">
          <nav className="flex-1 px-4 py-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 rounded-md text-white hover:bg-[#48757d]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="px-4 py-4 border-t border-white/20">
            <Button variant="secondary" className="w-full" onClick={handleLogout}>
              Cerrar sesión
            </Button>
          </div>
        </aside>

        {/* main */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};
