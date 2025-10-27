// src/shared/components/dashboard/header.tsx
"use client";

import Link from "next/link";
import { Bell, UserCircle, Menu, Search, Building } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/sheet";
import { DASHBOARD_LINKS } from "@/shared/constants/dashboard-links";
import { LogoutUseCase } from "@/core/usecases/logout.usecase";
import { useAuthStore } from "@/storage/auth.store";

export const Header = () => {
  const { user } = useAuthStore();

  return (
    <header className="bg-gradient-to-r from-[#014452] to-teal-800 shadow-lg border-b border-teal-700">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo y menú móvil */}
        <div className="flex items-center gap-4">
          {/* Botón menú (mobile) */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button className="p-2 rounded-lg hover:bg-teal-700 transition-colors">
                  <Menu className="w-6 h-6 text-white" />
                </button>
              </SheetTrigger>

              <SheetContent
                side="left"
                className="p-0 w-80 bg-gradient-to-b from-[#014452] to-teal-800 text-white"
              >
                <div className="flex flex-col h-full">

                  {/* Navegación */}
                  <nav className="flex-1 px-4 py-6 space-y-2">
                    {DASHBOARD_LINKS.map((link, index) => {
                      if (link.isDivider)
                        return (
                          <hr key={index} className="border-teal-600 my-4" />
                        );
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-teal-700 transition-colors"
                        >
                          <span>{link.label}</span>
                        </Link>
                      );
                    })}
                  </nav>

                  {/* Footer del Sheet - Solo logout */}
                  <div className="px-4 py-4 border-t border-teal-600">
                    <Button
                      variant="secondary"
                      className="w-full bg-white/10 hover:bg-white/20 text-white border-white/20"
                      onClick={() => LogoutUseCase.execute()}
                    >
                      Cerrar sesión
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-3">
            <Building className="w-8 h-8 text-white" />
            <div className="hidden sm:block">
              <h2 className="text-xl font-bold text-white">OpenLicit</h2>
              <p className="text-teal-200 text-xs">Panel de control</p>
            </div>
          </Link>
        </div>

        {/* Buscador escritorio */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-teal-300" />
            <Input
              placeholder="Buscar licitaciones, documentos..."
              className="w-full pl-10 bg-white/10 border-teal-600 text-white placeholder-teal-300 focus:bg-white/20"
            />
          </div>
        </div>

        {/* Iconos y usuario */}
        <div className="flex items-center gap-3">
          {/* Notificaciones */}
          <button className="p-2 rounded-lg hover:bg-teal-700 transition-colors relative">
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-teal-800"></span>
          </button>

          {/* Perfil de usuario */}
          <Link href="/company-profile">
            <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-teal-700 transition-colors">
              <UserCircle className="w-6 h-6 text-white" />
              <div className="hidden lg:block text-left">
                <p className="text-white text-sm font-medium">
                  {user?.name || "Mi Cuenta"}
                </p>
                <p className="text-teal-200 text-xs">{user?.email}</p>
              </div>
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};
