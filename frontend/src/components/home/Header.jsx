import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/QuickBlog-Assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import AuthProvider, { useAuth } from '../../context/authcontext/AuthProvider'
import axios from 'axios';
import toast from 'react-hot-toast';

function Header({ title }) {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  console.log("title :", title);



  const handleUser = () => {

    
    if (!title && user) {
      navigate("/admin/dashboard");
    }
     if (!title && !user) {
      navigate("/admin/login")
    }
    if(!title && !user) {
      navigate("/")
    }
    if (title.toLowerCase() === "login" && user) {
      navigate("/admin/dashboard");
    }
    if (title.toLowerCase() === "logout" && user) {
      handleLogout();
      navigate("/");
    }
    if (title.toLowerCase() === "login" && !user) {
      navigate("/admin/login")
    }

  }

  const handleLogout = async () => {

    try {
      const config = {
        headers: {
          "Content-Type": "Application/json",
          "Authorization": `Bearer ${user?.access}`
        }
      }
      const API_URL = "http://localhost:8000/api";

      const { data } = await axios.post(`${API_URL}/user/logout`, {}, config);
      if (data) {
        localStorage.removeItem("user");
        setUser("");
        console.log("I am working here");
        
        navigate("/");
        toast.success("Loggedout successfully");

      }
    } catch (error) {
      console.log("Something went wrong at logging out :", error);

    }
  }

  return (
    <>
      <div className='flex items-center justify-between py-4 w-full' >
        <div className=''>
          <Link to="/">
            <img
              src={assets.logo}
              alt="Logo"
              style={{ width: "130px" }}
            />
          </Link>
        </div>
        <div>
          <div
            onClick={() => handleUser()}
            className='flex bg-[#4F46E5] py-2 px-5 gap-2 items-center text-white text-[10px] rounded-full hover:bg-[#6F48F8] cursor-pointer transition-all'>
            {
              user ? (user && title === "Login" ? "Dashboard" : (!title ? "Dashboard" :"Logout" )  )

                : "Login"

            }
            <img
              src={assets.arrow}
              alt="arrow"
              style={{ width: "10px" }}
            />
          </div>
        </div>
      </div>

    </>
  )
}

export default Header