// src/app/dashboard/layout.tsx
'use client';
import { ReactNode } from 'react';

/* import { ReactNode, useEffect, useState } from 'react'; */
import { DashboardLayout } from '../../components/layout/DashboardLayout';
/* import { useAuthStore } from '../../stores/auth.store'; */
/* import { useRouter } from 'next/navigation'; */

export default function DashboardRootLayout({ children }: { children: ReactNode }) {
  /* const { user, fetchUser } = useAuthStore();
  const [loading, setLoading] = useState(true); */
 /*  const router = useRouter(); */

 /*  useEffect(() => {
    const init = async () => {
      await fetchUser();
      setLoading(false);
    };
    init();
  }, [fetchUser]); */

  // 🔹 Redirección al login si no hay usuario
  /* useEffect(() => {
    if (!loading && !user) {
      router.push('/login'); // ✅ dentro de useEffect
    }
  }, [user, loading, router]);
 */
 /*  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-gray-600">Cargando...</p>
      </div>
    );
  } */

  return <DashboardLayout>{children}</DashboardLayout>;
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