
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShoppingBag } from "lucide-react";
import Breadcrums from "../components/Breadcrums";

const Login = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Login form submitted successfully!");
        // Connect your authentication API here.
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] px-4 py-12">
            <div className="mx-auto max-w-7xl">


                <div className="mx-auto mt-8 grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

                    {/* Left Side */}
                    <div className="relative flex flex-col justify-center overflow-hidden bg-[#04474c] p-8 text-white sm:p-12">
                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#49c0c9]/20" />
                        <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#49c0c9]/20" />

                        <div className="relative z-10">
                            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#49c0c9]">
                                <ShoppingBag size={34} />
                            </div>

                            <h2 className="text-3xl font-bold sm:text-4xl">
                                Welcome Back!
                            </h2>

                            <p className="mt-5 leading-7 text-white/70">
                                Sign in to your GMK-Eshop account and enjoy
                                a simple, secure, and convenient shopping
                                experience.
                            </p>

                            <div className="mt-10 space-y-4 text-sm text-white/80">
                                <p>✓ Discover your favorite products</p>
                                <p>✓ Track your orders easily</p>
                                <p>✓ Enjoy a personalized shopping experience</p>
                            </div>
                        </div>
                    </div>

                    {/* Login Form */}
                    <div className="p-7 sm:p-12">
                        <div className="mb-8">
                            <span className="rounded-full bg-[#e5f6f7] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#04474c]">
                                Account Login
                            </span>

                            <h1 className="mt-5 text-3xl font-bold text-[#202b35]">
                                Sign In
                            </h1>

                            <p className="mt-2 text-sm text-gray-500">
                                Please enter your account details below.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                    Email or Username
                                </label>

                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                                    <input
                                        type="text"
                                        placeholder="Enter email or username"
                                        required
                                        className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#49c0c9] focus:ring-4 focus:ring-[#49c0c9]/10"
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label className="text-sm font-semibold text-[#202b35]">
                                        Password
                                    </label>

                                    <Link to="/forgot-password" className="text-xs font-semibold text-[#49c0c9] hover:text-[#04474c]">
                                        Forgot Password?
                                    </Link>
                                </div>

                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        required
                                        className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-[#49c0c9] focus:ring-4 focus:ring-[#49c0c9]/10"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#04474c]"
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#04474c] py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#49c0c9] hover:shadow-lg"
                            >
                                Login to Account
                                <ArrowRight size={19} />
                            </button>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-sm text-gray-500">
                                Don't have an account?{" "}
                                <Link to="/register" className="font-bold text-[#04474c] hover:text-[#49c0c9]">
                                    Create Account
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
