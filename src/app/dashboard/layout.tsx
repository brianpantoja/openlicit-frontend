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
}
