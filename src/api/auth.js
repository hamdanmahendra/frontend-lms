import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getCaptcha = () => API.get("/auth/captcha");

export const registerApi = (data) =>
  API.post("/auth/register", data);

export const loginApi = (data) =>
  API.post("/auth/login", data);

export const verifyOtpApi = (data) =>
  API.post("/auth/verify-otp", data);

export default API;