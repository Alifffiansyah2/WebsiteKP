import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend kamu
});

// Register user
export const register = async (userData) => {
  const res = await API.post("/auth/register", userData);
  return res.data;
};

// Login user
export const login = async (credentials) => {
  const res = await API.post("/auth/login", credentials);
  if (res.data.token) {
    localStorage.setItem("token", res.data.token); // simpan token di localStorage
  }
  return res.data;
};

// Logout user
export const logout = async () => {
  const token = localStorage.getItem("token");
  const res = await API.post(
    "/auth/logout",
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  localStorage.removeItem("token");
  return res.data;
};
