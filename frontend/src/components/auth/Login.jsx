import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
import toast from 'react-hot-toast';
import { useAuth } from '../../context/authcontext/AuthProvider';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const {setUser} = useAuth();

    const submitHandler = async (e) => {
        e.preventDefault();
        const API_URL = "http://localhost:8000/api"
        try {
            const config = {
                headers: {
                    "Content-Type": "Application/json"
                }
            }
            const { data } = await axios.post(`${API_URL}/user/login`, { email, password }, config);
            if(data) {
                localStorage.setItem("user",JSON.stringify(data));
                setUser(data)
                navigate("/admin/dashboard");
                
                toast.success("Loggedin successfully");
            }

        } catch (error) {
            toast.error(error?.response?.data?.message || "Server busy, please try again later");
            console.log("Something went wrong at login.js :", error);

        }
    }
    return (
        <>
            <div className='h-screen flex justify-center items-center text-xs'>
                <div className='bg-red500 p-5 rounded-xl shadow-xl border-1 border-gray-300'>
                    <div className='py-5 w-[300px]'>
                        <h1 className='text-2xl text-center font-bold'> <span className='text-blue-600'>Admin</span> Login</h1>
                        <p className='w-[300px] mx-auto text-center'>Enter your credentials to access the admin panel</p>
                    </div>
                    <div className='mb-5'>
                        <form className='space-y-2'>
                            <div className='flex flex-col'>

                                <label
                                    htmlFor=""
                                    className='text-gray-600'

                                >Email</label>
                                <input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email"
                                    name=""
                                    placeholder='Your email id'
                                    id="email"
                                    className='px-2 py-2 outline-none border-2 border-white border-b-gray-300'
                                />
                            </div>
                            <div className='flex flex-col mt-7'>
                                <label htmlFor="" className='text-gray-600'>Password</label>
                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    name=""
                                    id="password"
                                    placeholder='Your password'
                                    className='px-2 py-2 outline-none border-2 border-white border-b-gray-300'

                                />
                            </div>

                            <div>
                                <button
                                    onClick={submitHandler}
                                    className='bg-blue-700 hover:bg-blue-600 w-full py-3 cursor-pointer rounded-md text-white font-semibold mt-5'>
                                    Login
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login