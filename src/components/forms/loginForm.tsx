// src/components/forms/LoginForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuthStore } from '@/stores/auth.store';
import { useMutation } from '@tanstack/react-query';
import { api } from '@/lib/axios'; // tu axios configurado

// 🔹 componentes shadcn
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

// 🔹 esquema de validación
const loginSchema = z.object({
  email: z.string().email('Correo inválido'),
  password: z.string().min(1, 'La contraseña es requerida'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginForm = () => {
  const router = useRouter();
  const { setUser } = useAuthStore(); // para guardar user en zustand
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  // mutation con react-query + axios
  const mutation = useMutation({
    mutationFn: (data: LoginFormData) => api.post('/auth/login', data, { withCredentials: true }),
    onSuccess: async () => {
      try {
        const res = await api.get('/auth/me', { withCredentials: true });
        setUser(res.data);
        router.push('/dashboard');
      } catch (err: any) {
        setError('No se pudo obtener la información del usuario');
      }
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    },
  });

  const onSubmit = (data: LoginFormData) => {
    setError('');
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('/images/FONDO_IA.jpg')] bg-cover bg-center p-4">
      <div className="fixed inset-0 bg-black/80"></div>
      <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm shadow-xl relative z-10">
        <CardContent className="p-8 pt-2 pb-8">
          {/* Logo + título */}
          <div className="text-center mb-6">
            <img src="/images/openlicit.png" alt="Logo" className="h-25 mx-auto mb-2" />
            <h1 className="text-2xl font-bold text-gray-800">Inicia sesión</h1>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
              <Input placeholder="Ingresa tu correo" {...register('email')} />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
              <Input type="password" placeholder="Ingresa tu contraseña" {...register('password')} />
              {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
            </div>

            {(error) && <p className="text-red-500 text-sm text-center">{error}</p>}

            <Button
              type="submit"
              className="w-full bg-[#014452] hover:bg-[#03636a] text-white"
              disabled={isSubmitting || mutation.isPending}
            >
              {mutation.isPending ? 'Iniciando...' : 'Iniciar sesión'}
            </Button>
          </form>

          <p className="text-sm text-center text-gray-600 mt-6">
            ¿No tienes una cuenta?{' '}
            <Link href="/register" className="text-[#014452] hover:underline">
              Regístrate
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
