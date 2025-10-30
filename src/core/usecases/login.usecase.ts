// src/core/usecases/login.usecase.ts
import { AuthRepository } from '@/core/repositories/auth.repository';
import { User } from '@/core/types/user';
import { AxiosError } from 'axios';

export const LoginUseCase = {
  execute: async (email: string, password: string): Promise<{user: User, access_token: string}> => {
    try {
      const response = await AuthRepository.login({ email, password });
      
      if (!response.data.user || !response.data.access_token) {
        throw new Error('Credenciales inválidas');
      }
      
      return {
        user: response.data.user,
        access_token: response.data.access_token
      };
    } catch (error: unknown) {
      const err = error as AxiosError;

      // Manejar error 401 específicamente
      if (err.response?.status === 401) {
        throw new Error('Usuario o contraseña incorrectos');
      }
      console.log('Error completo:', err);
      console.log('response:', err.response);
      // Para otros errores
      throw new Error(err.message || 'Error al iniciar sesión');
    }
  },
};