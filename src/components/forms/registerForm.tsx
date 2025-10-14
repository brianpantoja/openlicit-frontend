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
const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "El nombre es obligatorio")
      .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,50}$/, {
        message: "El nombre solo puede contener letras y espacios",
      }),

    phone: z.string().regex(/^[0-9]{10}$/, {
      message: "El teléfono debe tener solo números (10 dígitos)",
    }),

    email: z
      .string()
      .min(1, "El correo es obligatorio")
      .email("Correo inválido"),

    password: z
      .string()
      .min(6, "La contraseña debe tener al menos 6 caracteres")
      .max(30, "Máximo 30 caracteres"),

    confirm: z.string().min(6, "Debes confirmar la contraseña"),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Las contraseñas no coinciden",
    path: ["confirm"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export const RegisterForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");

  const methods = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const { register: registerField, handleSubmit, formState, getValues } = methods;
  const { errors, isSubmitting } = formState;

  // 🔹 mutation para registro
  const mutation = useMutation({
    mutationFn: async (data: RegisterFormData) => {
      const res = await api.post("/auth/register", {
        name: data.name,
        phone: data.phone,
        email: data.email,
        password: data.password,
      }, { withCredentials: true });
      return res.data;
    },
    onSuccess: async () => {
      try {
        // login automático
        await api.post("/auth/login", {
          email: getValues("email"),
          password: getValues("password"),
        }, { withCredentials: true });

        // verificar perfil de empresa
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
      setError(err.response?.data?.message || "Error en el registro");
    },
  });

  const onSubmit = (data: RegisterFormData) => {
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
              <img src="/images/openlicit.png" alt="Logo" className="h-25 mx-auto mb-2" />
              <h1 className="text-2xl font-bold text-gray-800">Crear cuenta</h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                <Input placeholder="Tu nombre" {...registerField("name")} />
                {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                <Input placeholder="Tu teléfono" {...registerField("phone")} />
                {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
                <Input placeholder="Correo" {...registerField("email")} />
                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                <Input type="password" placeholder="Contraseña" {...registerField("password")} />
                {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar contraseña</label>
                <Input type="password" placeholder="Repite tu contraseña" {...registerField("confirm")} />
                {errors.confirm && <p className="text-red-500 text-sm">{errors.confirm.message}</p>}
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
                {mutation.isPending ? "Registrando..." : "Registrarse"}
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
