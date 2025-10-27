// src/core/usecases/logout.usecase.ts
'use client';

import { AuthRepository } from "../repositories/auth.repository";

export const LogoutUseCase = {
  execute: async (): Promise<void> => {
    try {
      await AuthRepository.logout();
     window.location.href = '/login';
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  },
};
