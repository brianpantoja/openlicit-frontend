// src/shared/components/dashboard/header.tsx
"use client";

import Link from "next/link";
import { Bell, UserCircle, Menu, Settings, LogOut } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/shared/ui/sheet";
import { DASHBOARD_LINKS } from "@/shared/constants/dashboard-links";
import { LogoutUseCase } from "@/core/usecases/logout.usecase";
import { useAuthStore } from "@/storage/auth.store";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

export const Header = () => {
  const { user, isInitialized } = useAuthStore();
  
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Cerrar menú al hacer click fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      // Cerrar el menú primero
      setIsUserMenuOpen(false);
      
      // Ejecutar logout
      await LogoutUseCase.execute();
      
      // Forzar una recarga completa para limpiar cualquier estado residual
      window.location.href = "/login";
      
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      // Si hay error, igual redirigir al login
      window.location.href = "/login";
    }
  };

  const handleLinkClick = () => {
    setIsSheetOpen(false);
  };

  if (!isInitialized) {
    return (
      <header className="bg-gradient-to-r from-[#014452] to-teal-800 shadow-lg border-b border-teal-700">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-lg animate-pulse"></div>
            <div className="hidden sm:block">
              <div className="h-6 w-24 bg-teal-600 rounded animate-pulse"></div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-teal-600 rounded-full animate-pulse"></div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-gradient-to-r from-[#014452] to-teal-800 shadow-lg border-b border-teal-700">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo y menú móvil */}
        <div className="flex items-center gap-4">
          {/* Botón menú (mobile) */}
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <button 
                  className="p-2 rounded-lg hover:bg-teal-700 transition-colors"
                  aria-label="Abrir menú"
                >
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
                          onClick={handleLinkClick}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-teal-700 transition-colors"
                        >
                          <span>{link.label}</span>
                        </Link>
                      );
                    })}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Logo con l aimagen */}
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <Image
                src="/images/openlicitcorto.png"
                alt="OpenLicit Logo"
                width={40}
                height={40}
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <h2 className="text-xl font-bold text-white">OpenLicit</h2>
            </div>
          </Link>
        </div>

        {/* Iconos y usuario */}
        <div className="flex items-center gap-3">
          {/* Notificaciones */}
          <button 
            className="p-2 rounded-lg hover:bg-teal-700 transition-colors relative"
            aria-label="Notificaciones"
          >
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-teal-800"></span>
          </button>

          {/* Menú de usuario desplegable */}
          <div className="relative" ref={userMenuRef}>
            <button 
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-teal-700 transition-colors"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              aria-label="Menú de usuario"
              aria-expanded={isUserMenuOpen}
            >
              <UserCircle className="w-6 h-6 text-white" />
              <div className="hidden lg:block text-left">
                <p className="text-white text-sm font-medium">
                  {user?.name || "Mi Cuenta"}
                </p>
                <p className="text-teal-200 text-xs">{user?.email}</p>
              </div>
            </button>

            {/* Menú desplegable */}
            {isUserMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                {/* Información del usuario */}
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-sm text-gray-500 truncate">{user?.email}</p>
                </div>
                
                {/* Opciones del menú */}
                <Link 
                  href="/company-profile"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <UserCircle className="w-4 h-4" />
                  <span>Perfil de empresa</span>
                </Link>

                <Link 
                  href="/settings"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <Settings className="w-4 h-4" />
                  <span>Configuración</span>
                </Link>

                {/* Separador */}
                <hr className="my-1" />

                {/* Cerrar sesión */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Cerrar sesión</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
