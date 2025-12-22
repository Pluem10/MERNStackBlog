

import { UserContext } from "../context/UserContext";
import { useContext } from "react";

const Header = () => {
  const { userInfo, logOut } = useContext(UserContext);
  const username = userInfo?.username;

  return (
    <>
      <div className="navbar-start">
        <a className="btn btn-ghost normal-case text-xl" href="/">
          MERN Blog
        </a>
      </div>
      <div className="navbar-center hidden lg:flex"></div>
      <div className="navbar-end space-x-2">
        {username ? (
          <>
            <span className="px-2">Hi, {username}</span>
            <button className="btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <a className="btn" href="/login">
              Login
            </a>
            <a className="btn" href="/register">
              Register
            </a>
          </>
        )}
      </div>
    </>
  );
};

export default Header;
