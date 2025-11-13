/* // src/core/interceptors/auth-interceptor.ts
import { AxiosError, AxiosResponse } from 'axios';
import { useAuthStore } from '@/storage/auth.store';

export const authErrorInterceptor = {
  onRejected: (error: AxiosError): Promise<AxiosError> => {
    if (error.response?.status === 401) {
      // Token expirado o inválido - limpiar estado de autenticación
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  },
  
  onFulfilled: (response: AxiosResponse): AxiosResponse => {
    return response;
  },
};
 */