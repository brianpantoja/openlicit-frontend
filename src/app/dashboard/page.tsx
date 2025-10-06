'use client';
import { useEffect, useState } from 'react';
import { getDashboardData } from '../../lib/api';
import { useAuthStore } from '@/stores/auth.store';

export default function DashboardPage() {
  const [data, setData] = useState<{ stats: { totalUsers: number; activeUsers: number } } | null>(null);
  const { user, fetchUser } = useAuthStore();

  useEffect(() => {
    // al montar, nos aseguramos de tener el user
    fetchUser();

    // pedimos los datos del dashboard
    getDashboardData().then(setData).catch(() => {
      setData(null);
    });
  }, [fetchUser]);

  if (!user) {
    return <p className="p-6">No estás autenticado. Redirigiendo...</p>;
  }

  if (!data) {
    return <p className="p-6">Cargando datos del dashboard...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="space-y-2">
        <p>Total Users: {data.stats.totalUsers}</p>
        <p>Active Users: {data.stats.activeUsers}</p>
      </div>
    </div>
  );
}