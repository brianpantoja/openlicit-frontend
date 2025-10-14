'use client';

import { useState } from 'react';
import { useLicitacionesPorEmpresa } from '@/shared/hooks/useLicitacionesPorEmpresa';
import { LicitacionCard } from '@/shared/ui/licitacionCard';
import { useAuth } from '@/providers/useAuth';

const DashboardLicitacionesPage = () => {
  const { user} = useAuth(); // 🔹 obtenemos user y fetchUser por si queremos refrescar
  const company = user?.company;         // 🔹 company viene de user
  const companyId = company?.id;

  const [page, setPage] = useState(1);
  const limit = 10;

  // 🔹 Solo llamar al hook si companyId existe
  const { data, loading, error } = companyId
    ? useLicitacionesPorEmpresa(companyId, page, limit)
    : { data: null, loading: false, error: null };

  // 🔹 Mensaje mientras cargamos user o empresa
  if (!user) return <p>Cargando usuario...</p>;
  if (!companyId) return <p>No se encontró la empresa asociada al usuario.</p>;
  if (loading) return <p>Cargando licitaciones...</p>;
  if (error) return <p>Error: {error}</p>;

  const totalPages = data ? Math.ceil(data.totalProcesos / limit) : 1;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Licitaciones recomendadas</h1>

      {data.procesos.length === 0 && <p>No hay licitaciones disponibles</p>}

      <div className="grid gap-4">
        {data.procesos.map((licitacion: any) => (
          <LicitacionCard key={licitacion.id} licitacion={licitacion} />
        ))}
      </div>

      {/* Paginación */}
      <div className="flex justify-between mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Anterior
        </button>

        <span>
          Página {page} de {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default DashboardLicitacionesPage;
