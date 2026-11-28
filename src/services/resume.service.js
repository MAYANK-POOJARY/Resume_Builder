import api from "@/lib/axios";

export async function getResumes() {
  const { data } = await api.get("/resumes");
  return data;
}

export async function createResume(payload) {
  const { data } = await api.post("/resumes", payload);
  return data;
}

export async function getResume(id) {
  const { data } = await api.get(`/resumes/${id}`);
  return data;
}

export async function updateResume(id, payload) {
  const { data } = await api.patch(`/resumes/${id}`, payload);
  return data;
}

export async function deleteResume(id) {
  const { data } = await api.delete(`/resumes/${id}`);
  return data;
}