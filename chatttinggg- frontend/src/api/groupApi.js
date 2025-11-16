import { api } from "./axiosInstance";
export const getGroups = () => api.get("/groups");
export const createGroup = (data) => api.post("/groups", data);