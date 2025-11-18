// src/core/usecases/logout.usecase.ts
import { AuthRepository } from "../repositories/auth.repository";
import { useAuthStore } from "@/storage/auth.store";

export const LogoutUseCase = {
  execute: async (): Promise<void> => {
    try {
      // Limpiar store ANTES de redirigir
      useAuthStore.getState().clearAuth();
      
      //  Llamar al backend para logout
      await AuthRepository.logout();
      
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      // Asegurar limpieza incluso si hay error
      useAuthStore.getState().clearAuth();
    } finally {
      // Redirigir después de limpiar TODO
      window.location.replace('/login');
    }
  },
};
