// src/core/api/axios.ts
import axios from 'axios';
/* import { authErrorInterceptor } from '@/core/interceptors/auth-interceptor'; */

export const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_BASE_URL}/`,
  withCredentials: true,
});

/* api.interceptors.response.use(
  authErrorInterceptor.onFulfilled,
  authErrorInterceptor.onRejected
);
 */