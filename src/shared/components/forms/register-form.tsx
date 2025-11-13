"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Image from "next/image";
import * as z from "zod";
import { useAuthStore } from "@/storage/auth.store";

// UI
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Card, CardContent } from "@/shared/ui/card";
import Link from "next/link";
import { Loader2 } from "lucide-react";

// --- esquema zod ---
const registerSchema = z
  .object({
    name: z.string().min(2, "El nombre es obligatorio"),
    phone: z.string().min(6, "El teléfono es obligatorio"),
    email: z.string().email("Correo inválido"),
    password: z.string().min(6, "Mínimo 6 caracteres"),
    confirmPassword: z.string().min(6, "Mínimo 6 caracteres"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export const RegisterForm = () => {
  const router = useRouter();
  const methods = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const { register: registerAuth } = useAuthStore();
  const [error, setError] = useState("");

  const onSubmit = async (data: RegisterFormData) => {
    setError("");
    try {
      // limpiar el estado antes del register
      const { user, access_token } = useAuthStore.getState();
      if (user || access_token) {
        console.log('🔄 Cleaning residual state before register');
        useAuthStore.getState().logout();
      }

      // Usar el método register del store
      await registerAuth({
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
      });
      
      router.push("/company-register");
    } catch (err: unknown) {
      // Manejar errores de forma type-safe
      const errorMessage =
        err instanceof Error ? err.message : "Error al registrar usuario";

      if (errorMessage.includes("correo electrónico")) {
        setError("Ya existe un usuario con este correo electrónico");
      } else if (errorMessage.includes("número de teléfono")) {
        setError("Ya existe un usuario con este número de teléfono");
      } else if (errorMessage.includes("usuario ya existe")) {
        setError("Ya existe un usuario con este correo electrónico");
      } else {
        setError(errorMessage);
      }
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen w-full overflow-x-hidden flex items-center justify-center bg-[url('/images/FONDO_IA.jpg')] bg-cover bg-center p-4 relative">
        <div className="fixed inset-0 bg-black/80"></div>

        <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm shadow-xl relative z-10">
          <CardContent className="p-8 pt-1 pb-4">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-2">
                <Image
                  src="/images/openlicit.png"
                  alt="Logo"
                  width={120} 
                  height={120} 
                  className="object-contain"
                  priority
                />
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Crear cuenta</h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre completo
                </label>
                <Input placeholder="Tu nombre" {...register("name")} />
                {errors.name && (
                  <p className="text-red-500 text-sm">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Teléfono
                </label>
                <Input placeholder="Tu teléfono" {...register("phone")} />
                {errors.phone && (
                  <p className="text-red-500 text-sm">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Correo electrónico
                </label>
                <Input placeholder="Correo" {...register("email")} />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contraseña
                </label>
                <Input
                  type="password"
                  placeholder="Contraseña"
                  {...register("password")}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirmar contraseña
                </label>
                <Input
                  type="password"
                  placeholder="Repite tu contraseña"
                  {...register("confirmPassword")}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full bg-[#014452] hover:bg-[#03636a] text-white flex items-center justify-center gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {isSubmitting ? "Registrando..." : "Registrarse"}
              </Button>
            </form>

            <p className="text-sm text-center text-gray-600 mt-6">
              ¿Ya tienes una cuenta?{" "}
              <Link href="/login" className="text-[#014452] hover:underline">
                Inicia sesión
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </FormProvider>
  );
};
