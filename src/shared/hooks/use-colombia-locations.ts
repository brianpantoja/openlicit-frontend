// src/shared/hooks/use-colombia-locations.ts
import { useState, useEffect } from 'react';
import { api } from '@/core/api/axios';

export const useColombiaLocations = () => {
  const [locations, setLocations] = useState<any[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllLocations = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/locations/colombia');
      setLocations(data.locations);
      setDepartments(data.locations.map((loc: any) => loc.department));
    } catch (err) {
      setError('Error al cargar las ubicaciones');
      console.error('Error fetching locations:', err);
    } finally {
      setLoading(false);
    }
  };

  const getMunicipalitiesByDepartment = async (department: string): Promise<string[]> => {
    try {
      const { data } = await api.get(`/locations/municipalities?department=${encodeURIComponent(department)}`);
      return data;
    } catch (err) {
      console.error('Error al cargar municipios:', err);
      return [];
    }
  };

  useEffect(() => {
    fetchAllLocations();
  }, []);

  return {
    locations,
    departments,
    loading,
    error,
    getMunicipalitiesByDepartment,
    refetch: fetchAllLocations
  };
};
