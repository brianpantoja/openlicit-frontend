import { api } from '@/core/api/axios';

export const DashboardService = {
  fetchDashboardData: async () => {
    try {
      const response = await api.get('/dashboard');
      return response.data;
    } catch (error) {
      console.error('Error al obtener dashboard data:', error);
      throw new Error('No se pudo obtener la información del dashboard.');
    }
  },
};
