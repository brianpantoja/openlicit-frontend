import { cookies } from "next/headers";
import { LoginForm } from "@/shared/components/forms/login-form";
import ClientLoginWrapper from "./components/client-wrapper";

export default async function LoginPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("secop_token")?.value || null;

  return (
    <main className="relative flex items-center justify-center h-screen w-full overflow-hidden bg-[url('/images/FONDO_IA.jpg')] bg-cover bg-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Contenido */}
      <div className="relative z-10 w-full max-w-md p-4">
        {/* Client wrapper que maneja redirección + limpieza */}
        <ClientLoginWrapper token={token} />

        {/* Formulario */}
        <LoginForm />
      </div>
    </main>
  );
}
