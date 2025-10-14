'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/axios";

// 🔹 componentes shadcn
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Loader2 } from "lucide-react"; // icono de spinner

// ------------------- SCHEMA -------------------
const loginSchema = z.object({
  email: z.string().min(1, "El correo es obligatorio").email("Correo inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");

  const methods = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { register: registerField, handleSubmit, formState } = methods;
  const { errors, isSubmitting } = formState;

  // 🔹 mutation para login
  const mutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      const res = await api.post("/auth/login", data, { withCredentials: true });
      return res.data;
    },
    onSuccess: async () => {
      try {
        // después de login, ir a dashboard o company-register
        const companyRes = await api.get("/company/me", { withCredentials: true });
        if (!companyRes.data || Object.keys(companyRes.data).length === 0) {
          router.push("/company-register");
        } else {
          router.push("/company-profile");
        }
      } catch (err: any) {
        console.error(err);
        router.push("/company-register");
      }
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || "Error al iniciar sesión");
    },
  });

  const onSubmit = (data: LoginFormData) => {
    setError("");
    mutation.mutate(data);
  };

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen flex items-center justify-center bg-[url('/images/FONDO_IA.jpg')] bg-cover bg-center p-4">
        <div className="fixed inset-0 bg-black/80"></div>
        <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm shadow-xl relative z-10">
          <CardContent className="p-8 pt-1 pb-4">
            <div className="text-center mb-6">
              <img
                src="/images/openlicit.png"
                alt="Logo"
                className="h-25 mx-auto mb-2"
              />
              <h1 className="text-2xl font-bold text-gray-800">Iniciar sesión</h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Correo electrónico
                </label>
                <Input placeholder="Correo" {...registerField("email")} />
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
                  {...registerField("password")}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm">{errors.password.message}</p>
                )}
              </div>

              {(error || mutation.isError) && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full bg-[#014452] hover:bg-[#03636a] text-white flex items-center justify-center gap-2"
                disabled={isSubmitting || mutation.isPending}
              >
                {mutation.isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                {mutation.isPending ? "Iniciando sesión..." : "Iniciar sesión"}
              </Button>
            </form>

            <p className="text-sm text-center text-gray-600 mt-6">
              ¿No tienes cuenta?{" "}
              <Link href="/register" className="text-[#014452] hover:underline">
                Regístrate
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </FormProvider>
  );
};
