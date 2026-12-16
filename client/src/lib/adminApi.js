import axios from "axios";
const base = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const adminApi = (key) =>
  axios.create({
    baseURL: `${base}/content`,
    headers: { Authorization: `Bearer ${key}` },
  });
export const verifyAdminKey = (key) =>
  axios.post(
    `${base}/content/verify`,
    {},
    { headers: { Authorization: `Bearer ${key}` } },
  );

export const contentApiBase = `${base}/content`;
