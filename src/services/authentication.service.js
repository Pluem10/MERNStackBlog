import api from "./api";
const API_UPL = import.meta.env.VITE_AUTH_URL || "/users";
import TokenService from "./token.service";

// ฟังก์ชันสมัครสมาชิก
const register = async (username, password) => {
  return await api.post(API_UPL + "/register", { username, password });
};

// ฟังก์ชันล็อกอิน
const login = async (username, password) => {
  const response = await api.post(API_UPL + "/login", { username, password });
  const { status, data } = response;
  if (status === 200) {
    if (data.accessToken) {
      TokenService.setUser(data);
    }
  }
  return response;
};

const logout = () => {
  TokenService.removeUser();
};
const AuthService = {
  register,
  login,
  logout,
};

export default AuthService;
