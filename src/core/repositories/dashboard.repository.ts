import { DashboardService } from '@/core/services/dashboard.service';

export const DashboardRepository = {
  getDashboardData: async () => {
    return await DashboardService.fetchDashboardData();
  },
};
