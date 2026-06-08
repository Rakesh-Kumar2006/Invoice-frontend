import axios from "axios";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

// 🔥 ADD THIS (MOST IMPORTANT FIX)
API.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");

    console.log("TOKEN 👉", token); // debug

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});
 
export default API; 