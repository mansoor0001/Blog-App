import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/api";
import toast from "react-hot-toast";
import { useAuth } from "../../context/authcontext/AuthProvider";

function Login() {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const submitHandler = async (e) => {
        e.preventDefault();

        if (!email.trim() || !password) {
            toast.error("Please enter email and password");
            return;
        }

        try {
            setLoading(true);

            const { data } = await api.post("/user/login", {
                email: email.trim(),
                password,
            });
            if (!data || !data.access) {
                toast.error("Invalid response from server. Please try again.");
                return;
            }

            setUser(data);

            toast.success("Logged in successfully");

            navigate("/admin/dashboard", {
                replace: true,
            });

        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                "Server busy, please try again later"
            );

            console.error("Login error:", error);

        } finally {
            setLoading(false);
        }
    };

    const handleWithoutLogin = () => {
        navigate("/", { replace: true });
    };

    return (
        <div className="h-screen flex justify-center items-center text-xs">
            <div className="bg-red500 p-5 rounded-xl shadow-xl border-1 border-gray-300">

                <div className="py-5 w-[300px]">
                    <h1 className="text-2xl text-center font-bold">
                        <span className="text-blue-600">Admin</span> Login
                    </h1>

                    <p className="w-[300px] mx-auto text-center">
                        Enter your credentials to access the admin panel
                    </p>
                </div>

                <div className="mb-5">
                    <form onSubmit={submitHandler} className="space-y-2">

                        <div className="flex flex-col">
                            <label htmlFor="email" className="text-gray-600">
                                Email
                            </label>

                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                name="email"
                                autoComplete="username"
                                required
                                placeholder="Your email id"
                                id="email"
                                className="px-2 py-2 outline-none border-2 border-white border-b-gray-300"
                            />
                        </div>

                        <div className="flex flex-col mt-7">
                            <label htmlFor="password" className="text-gray-600">
                                Password
                            </label>

                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                name="password"
                                autoComplete="current-password"
                                required
                                id="password"
                                placeholder="Your password"
                                className="px-2 py-2 outline-none border-2 border-white border-b-gray-300"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-blue-700 hover:bg-blue-600 disabled:opacity-50 w-full py-3 cursor-pointer rounded-md text-white font-semibold mt-5"
                            >
                                {loading ? "Logging in..." : "Login"}
                            </button>

                            <button
                                type="button"
                                onClick={handleWithoutLogin}
                                className="bg-green-700 hover:bg-green-600 w-full py-3 cursor-pointer rounded-md text-white font-semibold mt-5"
                            >
                                Continue Without Login
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;