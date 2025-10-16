import { api } from '@/core/api/axios';

export const DashboardService = {
  fetchDashboardData: async () => {
    const res = await api.get('/dashboard', { withCredentials: true });
    return res.data;
  },
};
