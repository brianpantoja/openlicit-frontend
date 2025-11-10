import React from 'react';
import clsx from 'clsx';

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx('bg-teal-50 shadow rounded-2xl border border-gray-100', className)}>
      {children}
    </div>
  );
}