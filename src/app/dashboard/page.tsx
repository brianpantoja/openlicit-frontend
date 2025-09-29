'use client';
import { useEffect, useState } from 'react';
import { getDashboardData } from '../../lib/api';
import{ ProtectedRoute } from '../../components/layout/ProtectedRoute';

export default function DashboardPage() {
  const [data, setData] = useState<{ stats: { totalUsers: number; activeUsers: number } } | null>(null);

  useEffect(() => {
    getDashboardData().then(setData);
  }, []);

  if (!data) return <p>Cargando...</p>;

  return (
    <ProtectedRoute>
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>
      <p>Total Users: {data.stats.totalUsers}</p>
      <p>Active Users: {data.stats.activeUsers}</p>
    </div>
    </ProtectedRoute>
  );
}
