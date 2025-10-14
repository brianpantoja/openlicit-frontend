// src/core/services/user.service.ts

const API_URL = 'http://localhost:3001'; // ✅ URL base del backend NestJS

export const UserService = {
  async loginUser(email: string, password: string) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      credentials: 'include', // 🔥 necesario si usas cookies
    });

    if (!res.ok) throw new Error('Error en el inicio de sesión');
    return res.json();
  },

  async logoutUser() {
    const res = await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });

    if (!res.ok) throw new Error('Error al cerrar sesión');
  },

  async fetchCurrentUser() {
    const res = await fetch(`${API_URL}/auth/me`, {
      credentials: 'include',
    });

    if (!res.ok) throw new Error('No autenticado');
    return res.json();
  },

  async getDashboardData() {
    const res = await fetch(`${API_URL}/dashboard`, {
      credentials: 'include',
    });

    if (!res.ok) throw new Error('Error al cargar datos del dashboard');
    return res.json();
  },

  async registerUser(data: { name: string; email: string; password: string; phone?: string }) {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });

    if (!res.ok) throw new Error('Error en el registro');
    return res.json();
  },
};
