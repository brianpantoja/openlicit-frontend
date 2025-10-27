import { DashboardService } from '@/core/services/dashboard.service';

export const DashboardRepository = {
  getDashboardData: async () => {
    try {
      return await DashboardService.fetchDashboardData();
    } catch (error) {
      console.error('Error obteniendo datos del dashboard:', error);
      throw error;
    }
  },
};