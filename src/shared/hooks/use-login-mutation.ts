// src/shared/hooks/use-login-mutation.ts
import { useMutation } from '@tanstack/react-query';
import { LoginUseCase } from '@/core/usecases/login.usecase';
import { useAuthStore } from '@/storage/auth.store';
import { useRouter } from 'next/navigation';

export const useLoginMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      // LIMPIAR ANTES DE LOGIN
      const { user, access_token } = useAuthStore.getState();
      if (user || access_token) {
        console.log('🔄 Cleaning residual state before login');
        useAuthStore.getState().logout();
      }
      
      // Ejecutar login y retornar el resultado
      return await LoginUseCase.execute(credentials.email, credentials.password);
    },
    onSuccess: (result) => {
      //  DEBUG: Ver qué retorna el login
      console.log('🔍 LOGIN RESULT:', result);
      console.log('🔍 USER:', result?.user);
      console.log('🔍 TOKEN:', result?.access_token);
      console.log('🔍 USER TYPE:', typeof result?.user);
      console.log('🔍 USER KEYS:', result?.user ? Object.keys(result.user) : 'No user');
      
      // actualia manualmente el store para asegurar consistencia
      if (result && result.user && result.access_token) {
        console.log('🔄 Updating store with user data...');
        useAuthStore.getState().setUser(result.user);
        useAuthStore.getState().setAccessToken(result.access_token);
        
        // Verificar que se actualizó
        const updatedState = useAuthStore.getState();
        console.log('✅ Store after update - User:', updatedState.user);
        console.log('✅ Store after update - Token:', updatedState.access_token);
      } else {
        console.log('❌ Missing user or token in result');
        console.log('❌ User exists:', !!result?.user);
        console.log('❌ Token exists:', !!result?.access_token);
      }
      
      router.push('/dashboard');
    },
    onError: (error: Error) => {
      console.error('❌ Error en login:', error);
    }
  });
};
