"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";
import { LoginUseCase } from "@/core/usecases/login.usecase";
import { FetchUserUseCase } from "@/core/usecases/fetchUser.usecase";
import { useAuthStore } from "@/storage/auth.store";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Card, CardContent } from "@/shared/ui/card";
import Link from "next/link";
import Cookies from "js-cookie";

// ------------------- SCHEMA -------------------
const loginSchema = z.object({
  email: z.string().min(1, "El correo es obligatorio").email("Correo inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const { setUser } = useAuthStore();

  const methods = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { register, handleSubmit, formState } = methods;
  const { errors, isSubmitting } = formState;

  const onSubmit = async (data: LoginFormData) => {
    setError("");
    try {
      // 1️⃣ Ejecutar login (genera cookie de sesión)
      const user = await LoginUseCase.execute(data.email, data.password);
      console.log(user);
      // 2️⃣ Obtener el usuario autenticado

      // 3️⃣ Guardar usuario en el store global
      setUser(user);
      Cookies.set("token", user.access_token);

      // 4️⃣ Redirigir
      router.push("/dashboard");
    } catch (err: any) {
      console.error(err);
      setError(err.message?.data?.message || "Error al iniciar sesión");
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="relative min-h-screen flex items-center justify-center bg-[url('/images/FONDO_IA.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 w-full max-w-md mx-auto px-6">
          <Card className="bg-white/95 backdrop-blur-md shadow-2xl border border-white/30">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <img
                  src="/images/openlicit.png"
                  alt="Logo"
                  className="h-20 mx-auto mb-3"
                />
                <h1 className="text-2xl font-bold text-gray-800">
                  Iniciar sesión
                </h1>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Correo electrónico
                  </label>
                  <Input placeholder="Correo" {...register("email")} />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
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
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {error && (
                  <p className="text-red-500 text-sm text-center">{error}</p>
                )}

                <Button
                  type="submit"
                  className="w-full bg-[#014452] hover:bg-[#03636a] text-white flex items-center justify-center gap-2 transition-all duration-200"
                  disabled={isSubmitting}
                >
                  {isSubmitting && (
                    <Loader2 className="w-4 h-4 animate-spin-slow" />
                  )}
                  {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
                </Button>
              </form>

              <p className="text-sm text-center text-gray-600 mt-6">
                ¿No tienes cuenta?{" "}
                <Link
                  href="/register"
                  className="text-[#014452] hover:underline"
                >
                  Regístrate
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </FormProvider>
  );
};
