import { useMutation } from "@tanstack/react-query";
import { LoginUseCase } from "@/core/usecases/login.usecase";
import { useAuthStore } from "@/storage/auth.store";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export const useLoginMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      // LIMPIAR ANTES DE LOGIN
      const { user, access_token } = useAuthStore.getState();
      if (user || access_token) {
        console.log("🔄 Cleaning residual state before login");
        useAuthStore.getState().logout();
      }

      // Ejecutar login y retornar el resultado
      return await LoginUseCase.execute(
        credentials.email,
        credentials.password
      );
    },
    onSuccess: (result) => {
      // actualia manualmente el store para asegurar consistencia
      if (result && result.user && result.access_token) {
        useAuthStore.getState().setUser(result.user);
        useAuthStore.getState().setAccessToken(result.access_token);

        // Verificar que se actualizó
        const updatedState = useAuthStore.getState();
      }
      Cookies.set("secop_token", result.access_token, { expires: 7, path: "" });
      router.push("/dashboard");
    },
    onError: (error: Error) => {
      console.error("❌ Error en login:", error);
    },
  });
};
