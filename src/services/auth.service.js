import api from "@/lib/axios";

export async function registerUser(form) {
  const { data } = await api.post("/auth/register", form);
  return data;
}

export async function loginUser(form) {
  const { data } = await api.post("/auth/login", form);
  return data;
}

export async function logoutUser() {
  const { data } = await api.post("/auth/logout");
  return data;
}

export async function getMe() {
  const { data } = await api.get("/auth/me");
  return data;
}