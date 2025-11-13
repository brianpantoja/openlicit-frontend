// src/shared/hooks/use-colombia-locations.ts - CORREGIDO
import { useState, useEffect, useCallback } from 'react';
import { api } from '@/core/api/axios';

interface ColombiaLocation {
  department: string;
  municipalities: string[];
}

interface LocationsResponse {
  locations: ColombiaLocation[];
}

export const useColombiaLocations = () => {
  const [locations, setLocations] = useState<ColombiaLocation[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllLocations = async () => {
    try {
      setLoading(true);
      const { data } = await api.get<LocationsResponse>('/locations/colombia');
      setLocations(data.locations);
      setDepartments(data.locations.map((loc: ColombiaLocation) => loc.department));
    } catch (err) {
      setError('Error al cargar las ubicaciones');
      console.error('Error fetching locations:', err);
    } finally {
      setLoading(false);
    }
  };


  const getMunicipalitiesByDepartment = useCallback(async (department: string): Promise<string[]> => {
    if (!department) return [];
    
    try {
      const { data } = await api.get<string[]>(`/locations/municipalities?department=${encodeURIComponent(department)}`);
      return data;
    } catch (err) {
      console.error('Error al cargar municipios:', err);
      return [];
    }
  }, []); 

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
