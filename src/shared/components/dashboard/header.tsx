'use client';

import Link from 'next/link';
import { Bell, UserCircle, Menu } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/shared/ui/sheet';
import { DASHBOARD_LINKS } from '@/shared/constants/dashboardLinks';
import { LogoutUseCase } from '@/core/usecases/logout.usecase';

export const Header = () => {
  return (
    <header className="flex items-center justify-between bg-[#014452] border-b border-gray-200 px-6 py-3">
      {/* Botón menú (mobile) */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <button className="p-2 rounded-md hover:bg-[#48757d]">
              <Menu className="w-6 h-6 text-white" />
            </button>
          </SheetTrigger>

          <SheetContent side="left" className="p-0 w-64 bg-[#014452] text-white">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/20">
                <h2 className="text-lg font-bold">OpenLicit</h2>
              </div>

              <nav className="flex-1 px-4 py-4 space-y-2">
                {DASHBOARD_LINKS.map((link, index) => {
                  if (link.isDivider) return <hr key={index} className="border-white/20 my-2" />;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-3 py-2 rounded-md text-white hover:bg-[#48757d]"
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="px-4 py-4 border-t border-white/20">
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => LogoutUseCase.execute()}
                >
                  Cerrar sesión
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* logo */}
      <Link href="/dashboard">
        <h2 className="text-xl font-bold text-white cursor-pointer">OpenLicit</h2>
      </Link>

      {/* buscador escritorio */}
      <div className="hidden md:flex flex-1 px-6 justify-center">
        <Input placeholder="Buscar..." className="w-full max-w-2xl text-white" />
      </div>

      {/* iconos */}
      <div className="flex items-center space-x-4 ml-auto">
        <button className="p-2 rounded-full hover:bg-[#48757d]">
          <Bell className="w-5 h-5 text-white" />
        </button>
        <Link href="/company-profile">
          <button className="flex items-center space-x-1 p-2 rounded-full hover:bg-[#48757d]">
            <UserCircle className="w-6 h-6 text-white" />
            <span className="hidden md:inline text-sm text-white">Cuenta</span>
          </button>
        </Link>
      </div>
    </header>
  );
};
