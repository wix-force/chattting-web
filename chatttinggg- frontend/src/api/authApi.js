import { api } from "./axiosInstance";
export const loginApi = (data) => api.post("/auth/login", data);
export const registerApi = (data) => api.post("/auth/register", data);
export const meApi = () => api.get("/auth/me");