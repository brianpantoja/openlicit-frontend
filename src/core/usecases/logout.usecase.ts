// src/core/usecases/logout.usecase.ts
import Cookies from "js-cookie";
import { AuthRepository } from "../repositories/auth.repository";
import { useAuthStore } from "@/storage/auth.store";

export const LogoutUseCase = {
  execute: async (): Promise<void> => {
    // Limpiar estado
    useAuthStore.getState().clearAuth();

    // Borrar cookie (si no es HTTP Only)
    Cookies.remove("secop_token");

    await AuthRepository.logout();
  },
};
