
import React from "react";
import { assets } from "../../assets/QuickBlog-Assets/assets";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/authcontext/AuthProvider";
import api from "../../utils/api";
import toast from "react-hot-toast";

function Header() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin/");

  const handleLogout = async () => {
    try {
      await api.post(
        "/user/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${user?.access}`,
          },
        }
      );
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      setUser(null);
      toast.success("Logged out successfully");
      navigate("/", { replace: true });
    }
  };

  const handleButtonClick = () => {
    if (!user) {
      navigate("/admin/login");
    } else if (isAdminPage) {
      handleLogout();
    } else {
      navigate("/admin/dashboard");
    }
  };

  const buttonText = !user
    ? "Login"
    : isAdminPage
      ? "Logout"
      : "Dashboard";

  return (
    <div className="flex items-center justify-between py-4 w-full">
      <Link to="/">
        <img
          src={assets.logo}
          alt="Logo"
          style={{ width: "130px" }}
        />
      </Link>

      <button
        type="button"
        onClick={handleButtonClick}
        className="flex bg-[#4F46E5] py-2 px-5 gap-2 items-center text-white text-[10px] rounded-full hover:bg-[#6F48F8] cursor-pointer transition-all"
      >
        {buttonText}
        <img
          src={assets.arrow}
          alt="arrow"
          style={{ width: "10px" }}
        />
      </button>
    </div>
  );
}

export default Header;
