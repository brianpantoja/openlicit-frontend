'use client';

import { Card, CardContent } from '@/shared/ui/card';

export default function DashboardPage() {
  return (
    <div className="w-full flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold text-[#014452] mb-6">Bienvenido al Dashboard</h1>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Placeholder cards */}
        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold">Sección 1</h2>
            <p>Contenido temporal</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold">Sección 2</h2>
            <p>Contenido temporal</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
