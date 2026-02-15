import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";
const Navbar = () => {
  const location = useLocation();
  const { pathname } = location;
  // const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const name = localStorage.getItem("user") ?? "";
  const role = localStorage.getItem("role") ?? "";
  console.log(pathname);
  const handleLogout = () => {
    axios
      .get("http://localhost:8080/api/v1/logout", {}, { withCredentials: true })
      .then(() => {
        localStorage.clear();
        navigate("/login");
      });
  };

  return (
    <div className="h-[10%] border-b flex py-3 justify-between items-center">
      <div className="ml-8">
        <Link to="/">Logo</Link>
      </div>
      <div className="mr-8 flex gap-10">
        <div className="mr-8 flex gap-10">
          {name ? (
            <>
              <h3>
                Welcome, <span className="font-semibold">{name}</span>
              </h3>
              <h5>
                {role === "admin" && <Link to="/allUser">Admin Panel</Link>}
              </h5>
              <button onClick={handleLogout} className="text-red-500">
                Logout
              </button>
            </>
          ) : location.pathname === "/login" ? (
            <Link to="/register">Register</Link>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
