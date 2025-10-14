import { useState, useEffect } from 'react';

export const useLicitacionesPorEmpresa = (companyId: number, page = 1, limit = 10) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLicitaciones = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/licitaciones/por-empresa/${companyId}?page=${page}&limit=${limit}`);
        if (!res.ok) throw new Error('Error al obtener las licitaciones');
        const json = await res.json();
        setData(json);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLicitaciones();
  }, [companyId, page, limit]);

  return { data, loading, error };
};
