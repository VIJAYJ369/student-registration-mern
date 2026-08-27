import axios from "axios";

// Base URL of the backend Express server
const API_BASE_URL = "http://localhost:5000/api/students";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const getAllStudents = (search = "") =>
  api.get(search ? `/?search=${encodeURIComponent(search)}` : "/");

export const getStudent = (id) => api.get(`/${id}`);

export const createStudent = (data) => api.post("/", data);

export const updateStudent = (id, data) => api.put(`/${id}`, data);

export const deleteStudent = (id) => api.delete(`/${id}`);

export default api;
