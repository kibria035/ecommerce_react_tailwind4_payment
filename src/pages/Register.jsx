
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    UserRound,
    Mail,
    Lock,
    Phone,
    Eye,
    EyeOff,
    UserPlus,
} from "lucide-react";
import Breadcrums from "../components/Breadcrums";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.currentTarget;
        const password = form.password.value;
        const confirmPassword = form.confirmPassword.value;

        if (password !== confirmPassword) {
            alert("Password and confirm password do not match!");
            return;
        }

        alert("Registration form submitted successfully!");
        // Connect your registration API here.
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] px-4 py-12">
            <div className="mx-auto max-w-7xl">


                <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-gray-100 bg-white p-7 shadow-xl sm:p-10">

                    <div className="mb-8 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e5f6f7] text-[#04474c]">
                            <UserPlus size={32} />
                        </div>

                        <span className="mt-5 inline-block rounded-full bg-[#e5f6f7] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#04474c]">
                            Create Account
                        </span>

                        <h1 className="mt-4 text-3xl font-bold text-[#202b35] sm:text-4xl">
                            Join GMK-Eshop
                        </h1>

                        <p className="mt-3 text-sm text-gray-500">
                            Create your account and start shopping today.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        {/* Username */}
                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                Username
                            </label>

                            <div className="relative">
                                <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                                <input
                                    type="text"
                                    name="username"
                                    placeholder="Enter your username"
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#49c0c9] focus:ring-4 focus:ring-[#49c0c9]/10"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="example@gmail.com"
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#49c0c9] focus:ring-4 focus:ring-[#49c0c9]/10"
                                />
                            </div>
                        </div>

                        {/* Mobile */}
                        <div className="sm:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                Mobile Number
                            </label>

                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                                <input
                                    type="tel"
                                    name="mobile"
                                    placeholder="+880 1XXXXXXXXX"
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#49c0c9] focus:ring-4 focus:ring-[#49c0c9]/10"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                Password
                            </label>

                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Password"
                                    minLength={8}
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] py-3.5 pl-11 pr-10 text-sm outline-none transition focus:border-[#49c0c9] focus:ring-4 focus:ring-[#49c0c9]/10"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                Confirm Password
                            </label>

                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="Confirm password"
                                    minLength={8}
                                    required
                                    className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] py-3.5 pl-11 pr-10 text-sm outline-none transition focus:border-[#49c0c9] focus:ring-4 focus:ring-[#49c0c9]/10"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    aria-label="Toggle confirm password visibility"
                                >
                                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Terms */}
                        <div className="sm:col-span-2">
                            <label className="flex items-start gap-3 text-sm text-gray-500">
                                <input
                                    type="checkbox"
                                    required
                                    className="mt-1 accent-[#04474c]"
                                />
                                <span>
                                    I agree to the Terms & Conditions and Privacy Policy.
                                </span>
                            </label>
                        </div>

                        {/* Submit */}
                        <div className="sm:col-span-2">
                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#04474c] py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#49c0c9] hover:shadow-lg"
                            >
                                Create My Account
                                <UserPlus size={19} />
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-sm text-gray-500">
                            Already have an account?{" "}
                            <Link to="/login" className="font-bold text-[#04474c] hover:text-[#49c0c9]">
                                Login Now
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
