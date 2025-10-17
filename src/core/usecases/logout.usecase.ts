// src/core/usecases/logout.usecase.ts
'use client';

import { UserRepository } from "../repositories/user.repository";
import { redirect } from "next/navigation";

export async function logoutUseCase(): Promise<void> {
  try {
    await UserRepository.logout();
    window.location.href = "/login"; // ✅ redirige manualmente al login
  } catch (error) {
    console.error("Error al cerrar sesión:", error);
  }
}
