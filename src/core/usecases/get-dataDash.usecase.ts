import { DashboardRepository } from '@/core/repositories/dashboard.repository';

export const GetDashboardDataUseCase = {
  execute: async () => {
    return await DashboardRepository.getDashboardData();
  },
};
