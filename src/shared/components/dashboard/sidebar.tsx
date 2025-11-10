// src/shared/components/dashboard/sidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DASHBOARD_LINKS } from '@/shared/constants/dashboard-links';

export const Sidebar = () => {
  const pathname = usePathname();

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
    </aside>
  );
};
