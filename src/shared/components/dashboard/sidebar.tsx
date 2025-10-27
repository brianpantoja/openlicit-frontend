// src/shared/components/dashboard/sidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/shared/ui/button';
import { DASHBOARD_LINKS } from '@/shared/constants/dashboard-links';
import { useAuthStore } from '@/storage/auth.store';
import { LogoutUseCase } from '@/core/usecases/logout.usecase';
import { useRouter } from 'next/navigation';

export const Sidebar = () => {
  const { setUser } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      await LogoutUseCase.execute();
      setUser(null);
      router.replace('/login');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <aside className="hidden md:flex w-80 bg-gradient-to-b from-[#014452] to-teal-800 flex-col shadow-xl">

      {/* Navegación */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {DASHBOARD_LINKS.map((link, index) => {
          if (link.isDivider) {
            return <hr key={index} className="border-teal-600 my-4" />;
          }
          
          const isActive = pathname === link.href;
          
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-teal-600 text-white shadow-lg' 
                  : 'text-teal-100 hover:bg-teal-700 hover:text-white'
              }`}
            >
              <span className="font-medium">{link.label}</span>
              {isActive && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer del Sidebar - Solo botón de logout */}
      <div className="px-4 py-6 border-t border-teal-600">
        <Button 
          variant="secondary" 
          className="w-full bg-white/10 hover:bg-white/20 text-white border-white/20"
          onClick={handleLogout}
        >
          Cerrar sesión
        </Button>
      </div>
    </aside>
  );
};
