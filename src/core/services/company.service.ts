import { api } from '@/core/api/axios';
import { Company } from '@/core/types/company';

export const CompanyService = {
  // 🔹 Obtener empresa del usuario logueado
  getCompany: async (): Promise<Company> => {
    const res = await api.get('/company/me', { withCredentials: true });
    return res.data;
  },

  // 🔹 Crear empresa
  createCompany: async (payload: Company): Promise<Company> => {
    const res = await api.post('/company', payload, { withCredentials: true });
    return res.data;
  },

  // 🔹 Actualizar montos de la empresa
  updateCompany: async (payload: { minContractValue: number; maxContractValue: number }): Promise<Company> => {
    const res = await api.put('/company', payload, { withCredentials: true });
    return res.data;
  },
};
