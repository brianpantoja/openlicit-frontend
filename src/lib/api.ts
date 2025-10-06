import { api } from "./axios";

export async function getDashboardData() {
  const res = await api.get("/dashboard");
  return res.data;
}

export async function getUsers() {
  const res = await api.get("/dashboard/users");
  return res.data;
}
export async function loginApi(email: string, password: string) {
  await api.post("/auth/login", { email, password }, { withCredentials: true });
  const res = await api.get("/auth/me", { withCredentials: true });
  return res.data;
}

export async function logoutApi() {
  await api.post("/auth/logout", {}, { withCredentials: true });
}

export async function fetchUserApi() {
  const res = await api.get("/auth/me", { withCredentials: true });
  return res.data;
}

export async function getCompany() {
  const res = await api.get("/company/me", { withCredentials: true });
  return res.data;
}
