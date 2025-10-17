import { useAuthStore } from '@/storage/auth.store';

export const useAuth = () => {
  const { user, setUser } = useAuthStore();
  return { user, setUser };
};
