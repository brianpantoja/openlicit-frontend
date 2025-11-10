// src/app/dashboard/layout.tsx
'use client';
import { ReactNode } from 'react';
import { Header } from '@/shared/components/dashboard/header';
import { Sidebar } from '@/shared/components/dashboard/sidebar';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isProcessPage = pathname?.includes('/dashboard/process');
  
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50">
      <Header />
      
      <div className="flex flex-1">
        {!isProcessPage && <Sidebar />}
        <main className={`flex-1 overflow-y-auto ${isProcessPage ? 'p-0' : 'p-8'}`}>
          <div className={`${isProcessPage ? 'w-full h-full' : 'max-w-7xl mx-auto'}`}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
