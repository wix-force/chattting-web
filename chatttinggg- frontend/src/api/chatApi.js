import { api } from "./axiosInstance";
export const getMessages = (type, id) => api.get(`/messages/${type}/${id}`);
export const sendMessageApi = (payload) => api.post("/messages", payload);