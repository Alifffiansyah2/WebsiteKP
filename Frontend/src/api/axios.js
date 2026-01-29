import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});


// Interceptor untuk nambahin token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // ambil token dari localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export const login = (data) => API.post("/auth/login", data);
export const register = (data) => API.post("/auth/register", data);
export const fetchSurat = () => API.get("/surat");
export const submitPengajuan = (data) => API.post("/pengajuan", data);
export const fetchPengajuan = () => API.get("/pengajuan");
export const submitInputKP = (data) => API.post("/inputkp", data);
export const fetchInputKP = () => API.get("/inputkp");

export default API;

