// src/app/dashboard/layout.tsx
'use client';

import { ReactNode } from 'react';
import { Header } from '@/shared/components/dashboard/header';
import { Sidebar } from '@/shared/components/dashboard/sidebar';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50">
      <Header />
      
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}