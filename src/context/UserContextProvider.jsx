import { useState, useEffect } from "react";
import { UserContext } from "./UserContext.jsx";
import TokenService from "../services/TokenService.jsx";

export const UserContextProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState({ getUser });
  const logIn = (user) => setUserInfo(user);
  const logOut = () => {
    setUserInfo(null);
    TokenService.removeToken();
  };
  function getUser() {
    const savedUser = TokenService.getUser() || null;
    return savedUser;
  }
  // ใช้ useEffect เพื่อเก็บข้อมูล userInfo ลงใน Cookies เมื่อมีการเปลี่ยนแปลงผู้ใช้ เพราะเราต้องการให้ข้อมูลผู้ใช้เป็นปัจจุบันเสมอ
  useEffect(() => {
    TokenService.setUserInfo.setUser(userInfo);
  }, [userInfo]);

  return (
    <UserContext.Provider value={{ userInfo, logIn, logOut }}>
      {children}
    </UserContext.Provider>
  );
};
