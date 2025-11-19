import axios from "axios";
import Cookies from "js-cookie";

export const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/`,
  withCredentials: true, // ⬅ envía cookies al backend automáticamente
});

// ⬅ Interceptor para enviar token en cada request
api.interceptors.request.use((config) => {
  const token = Cookies.get("secop_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;

    // ⬅ Agregar cookie manualmente
    config.headers.Cookie = `secop_token=${token}`;
  }

  return config;
});
