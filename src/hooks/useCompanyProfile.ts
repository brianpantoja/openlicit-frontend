// src/hooks/useCompanyProfile.ts
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export type CompanyProfileData = {
  id?: number;
  name: string;
  sector: string;
  minContractValue: number;
  maxContractValue: number;
  riskLevel: 'low' | 'medium' | 'high';
  keywordsInclude: string[];
  keywordsExclude: string[];
};

// 🔹 Hook para crear o actualizar perfil
export const useCompanyProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CompanyProfileData) => {
      if (payload.id) {
        // Actualizar perfil existente
        const res = await axios.put(`/company/${payload.id}`, payload, { withCredentials: true });
        return res.data;
      } else {
        // Crear nuevo perfil
        const res = await axios.post('/company', payload, { withCredentials: true });
        return res.data;
      }
    },
    onSuccess: (data) => {
  // Invalidamos la query del perfil para refrescarlo
  queryClient.invalidateQueries({ queryKey: ['companyProfile'] });
  return data;
},
  });
};

// 🔹 Hook para obtener el perfil de la empresa
export const useCompanyProfileQuery = () => {
  return useQuery<CompanyProfileData, Error>({
    queryKey: ['companyProfile'],
    queryFn: async () => {
      const res = await axios.get('/company/me', { withCredentials: true });
      return res.data;
    },
    retry: false, // si falla, no hace reintentos
    refetchOnWindowFocus: false,
  });
};
