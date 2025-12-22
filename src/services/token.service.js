import { Cookies } from "react-cookie";
const cookie = new Cookies();

// สร้างฟังก์ชันดึงAccessToken จากCookiesเพื่อใช้งาน
//ที่ใส่ ? เพราะอาจจะไม่มี user ก็ได้ไม่งั้นจะ error
const getAcessToken = () => {
  const user = getUser();
  return user?.accessToken;
};

// สร้างฟังก์ชันดึงข้อมูลUser จากCookiesเพื่อใช้งาน
const getUser = () => {
  const user = cookie.get("user");
  return user;
};

// สร้างฟังก์ชันลบข้อมูลผู้ใช้ ออกจากCookies
const removeUser = () => {
  cookie.remove("user", { path: "/" });
};
// สร้างฟังก์ชันเก็บข้อมูลผู้ใช้ ลงในCookies
const setUser = (user) => {
  if (user) {
    cookie.set(
      "user",
      JSON.stringify({
        id: user.id,
        username: user.username,
        accessToken: user.accessToken,
      }),
      {
        path: "/",
        expires: new Date(Date.now() + 86400), // 1 day 24*60*60*1000
      }
    );
  } else {
    removeUser();
  }
};

const TokenService = {
  getAcessToken,
  getUser,
  removeUser,
  setUser,
};

export default TokenService;
