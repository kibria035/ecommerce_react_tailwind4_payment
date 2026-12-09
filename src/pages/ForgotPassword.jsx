
import React from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, KeyRound, Send } from "lucide-react";
import Breadcrums from "../components/Breadcrums";

const ForgotPassword = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("If an account exists for this email, password reset instructions will be sent.");
        // Connect your password reset API here.
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] px-4 py-12">
            <div className="mx-auto max-w-7xl">


                <div className="mx-auto mt-8 max-w-lg rounded-3xl border border-gray-100 bg-white p-7 text-center shadow-xl sm:p-10">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#e5f6f7] text-[#04474c]">
                        <KeyRound size={38} />
                    </div>

                    <span className="mt-6 inline-block rounded-full bg-[#e5f6f7] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#04474c]">
                        Password Recovery
                    </span>

                    <h1 className="mt-5 text-3xl font-bold text-[#202b35]">
                        Forgot Password?
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-gray-500">
                        Don't worry! Enter your registered email address
                        and we'll help you reset your password.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 text-left">

                        <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                            <input
                                type="email"
                                placeholder="Enter your registered email"
                                required
                                className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#49c0c9] focus:ring-4 focus:ring-[#49c0c9]/10"
                            />
                        </div>

                        <button
                            type="submit"
                            className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-[#04474c] py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#49c0c9] hover:shadow-lg"
                        >
                            Send Reset Instructions
                            <Send size={18} />
                        </button>
                    </form>

                    <Link
                        to="/login"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#04474c] transition hover:text-[#49c0c9]"
                    >
                        <ArrowLeft size={17} />
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
