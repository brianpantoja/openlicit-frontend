'use client';

import { ReactNode } from 'react';
import { ProtectedRoute } from '../../components/layout/ProtectedRoute'; 
import { DashboardLayout } from '../../components/layout/DashboardLayout';  

export default function DashboardRootLayout({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        {children}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
