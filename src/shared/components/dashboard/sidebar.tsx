'use client';

import Link from 'next/link';
import { Button } from '@/shared/ui/button';
import { DASHBOARD_LINKS } from '@/shared/constants/dashboardLinks';
import { useAuthStore } from '@/storage/auth.store'; // ✅ importa tu store de autenticación
import { useRouter } from 'next/navigation';
import { LogoutUseCase } from '@/core/usecases/logout.usecase';
import Cookies from "js-cookie";

export const Sidebar = () => {
  const { setUser } = useAuthStore(); // solo necesitamos actualizar el estado
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await LogoutUseCase.execute();
      setUser(null);
      Cookies.remove('token')
       window.location.replace('/login');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };


  return (
    <aside className="hidden md:flex w-64 bg-[#014452] flex-col">
      <nav className="flex-1 px-4 py-6 space-y-2">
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
        <Button variant="secondary" className="w-full" onClick={handleLogout}>
          Cerrar sesión
        </Button>
      </div>
    </aside>
  );
};
