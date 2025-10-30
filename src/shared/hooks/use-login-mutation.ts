// src/shared/hooks/use-login-mutation.ts
import { useMutation } from '@tanstack/react-query';
import { LoginUseCase } from '@/core/usecases/login.usecase';
import { useAuthStore } from '@/storage/auth.store';
import { useRouter } from 'next/navigation';

export const useLoginMutation = () => {
  const { setUser } = useAuthStore();
  const router = useRouter();

  return useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const result = await LoginUseCase.execute(credentials.email, credentials.password);
      
      if (!result) {
        throw new Error('Usuario o contraseña incorrectos');
      }
      
      return result;
    },
    onSuccess: (result) => {
      const { user } = result;
      setUser(user);
      router.push('/dashboard');
    },
    onError: (error: Error) => {
      console.error('Error en login:', error);
    }
  });
};
