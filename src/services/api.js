import axios from "axios";
import TokenService from "./token.service";

// การ import ตัวแปรจาก .env มาใช้งาน
const baseURL = import.meta.env.BASE_URL || "http://localhost:5000/api/v1";

const instance = axios.create({
  baseURL,
});

instance.interceptors.request.use((config) => {
  const token = TokenService.getAcessToken();
  // เพิ่ม token เข้าไปใน header ของ request ที่เติม s เพราะส่งหลายตัว
  if (token) {
    config.headers["x-access-token"] = token;
  }
  return config;
});

export default instance;
