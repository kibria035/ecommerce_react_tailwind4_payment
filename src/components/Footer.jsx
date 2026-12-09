
import React from "react";
import {
    FaLocationDot,
    FaPhone,
    FaEnvelope,
    FaArrowRight,
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaXTwitter,
} from "react-icons/fa6";

import { Link } from "react-router-dom";
import { BsInstagram } from "react-icons/bs";

const Footer = () => {
    return (
        <footer className="bg-[#f8fafc] text-gray-600">

            {/* Top Contact Section */}
            <div className="bg-[#04474c] px-5 py-10 sm:px-8 lg:px-10">
                <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 lg:flex-row lg:items-center">

                    <div className="max-w-md">
                        <h3 className="text-2xl font-bold text-white sm:text-3xl">
                            We're Always Here to{" "}
                            <span className="text-[#49c0c9]">Help!</span>
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-gray-200">
                            Have questions about our products or orders?
                            Our friendly support team is ready to help you.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">

                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#49c0c9]">
                                <FaLocationDot size={19} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-white">Location</h4>
                                <p className="text-xs text-gray-300">
                                    Mirpur, Dhaka, Bangladesh
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#49c0c9]">
                                <FaPhone size={18} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-white">Phone</h4>
                                <p className="text-xs text-gray-300">
                                    +880 1912 43210
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#49c0c9]">
                                <FaEnvelope size={19} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-white">Email Support</h4>
                                <p className="text-xs text-gray-300">
                                    support@gmk.com
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">

                {/* Brand Information */}
                <div className="max-w-sm">

                    <Link to="/" className="inline-block text-3xl font-extrabold tracking-tight text-[#04474c]">
                        GMK<span className="text-[#49c0c9]">-Eshop</span>
                    </Link>

                    <p className="mt-5 text-sm leading-7 text-gray-500">
                        Your trusted online shopping destination.
                        Discover quality products, amazing deals and
                        a better shopping experience with GMK-Eshop.
                    </p>

                    {/* Social Media */}
                    <div className="mt-6 flex items-center gap-3">

                        {[
                            { icon: FaFacebookF, link: "#", label: "Facebook" },
                            { icon: FaInstagram, link: "#", label: "Instagram" },
                            { icon: FaXTwitter, link: "#", label: "Twitter" },
                            { icon: FaPhone, link: "#", label: "Phone" },
                        ].map((social) => {
                            const Icon = social.icon;

                            return (
                                <a
                                    key={social.label}
                                    href={social.link}
                                    aria-label={social.label}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#04474c] transition-all duration-300 hover:border-[#04474c] hover:bg-[#04474c] hover:text-white"
                                >
                                    <Icon size={17} />
                                </a>
                            );
                        })}

                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="mb-6 text-lg font-bold text-[#202b35]">
                        Quick Links
                        <span className="mt-2 block h-1 w-10 rounded-full bg-[#49c0c9]" />
                    </h4>

                    <ul className="space-y-4 text-sm">
                        <li>
                            <Link to="/" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/product" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                All Products
                            </Link>
                        </li>
                        <li>
                            <Link to="/clothing" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                Clothing
                            </Link>
                        </li>
                        <li>
                            <Link to="/cosmetics" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                Cosmetics
                            </Link>
                        </li>
                        <li>
                            <Link to="/electronics" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                Electronics
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Customer Service */}
                <div>
                    <h4 className="mb-6 text-lg font-bold text-[#202b35]">
                        Customer Service
                        <span className="mt-2 block h-1 w-10 rounded-full bg-[#49c0c9]" />
                    </h4>

                    <ul className="space-y-4 text-sm">
                        <li>
                            <Link to="/contact" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                Contact Us
                            </Link>
                        </li>
                        <li>
                            <Link to="/blogs" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                Our Blogs
                            </Link>
                        </li>
                        <li>
                            <Link to="/cart" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                Shopping Cart
                            </Link>
                        </li>
                        <li>
                            <Link to="/myorders" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                My Orders
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="transition hover:pl-2 hover:text-[#49b8c1]">
                                About Us
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h4 className="mb-6 text-lg font-bold text-[#202b35]">
                        Newsletter
                        <span className="mt-2 block h-1 w-10 rounded-full bg-[#49c0c9]" />
                    </h4>

                    <p className="mb-5 text-sm leading-6 text-gray-500">
                        Subscribe to receive updates about new products
                        and exclusive offers.
                    </p>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            alert("Thank you for subscribing!");
                        }}
                        className="flex overflow-hidden rounded-full border border-gray-200 bg-white p-1 focus-within:border-[#49c0c9]"
                    >
                        <input
                            type="email"
                            required
                            placeholder="Your email address"
                            className="min-w-0 flex-1 px-3 text-xs text-gray-700 outline-none"
                        />

                        <button
                            type="submit"
                            aria-label="Subscribe"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#04474c] text-white transition hover:bg-[#49c0c9]"
                        >
                            <FaArrowRight size={15} />
                        </button>
                    </form>

                    <p className="mt-3 text-xs text-gray-400">
                        We respect your privacy. No spam!
                    </p>
                </div>

            </div>

            {/* Copyright */}
            <div className="border-t border-gray-200 bg-white px-5 py-5 sm:px-8 lg:px-10">
                <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 text-center sm:flex-row">

                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()}{" "}
                        <span className="font-bold text-[#04474c]">
                            GMK-Eshop
                        </span>
                        . All rights reserved.
                    </p>

                    <div className="flex flex-wrap justify-center gap-5 text-xs text-gray-500">
                        <Link to="/privacy-policy" className="transition hover:text-[#49c0c9]">
                            Privacy Policy
                        </Link>
                        <Link to="/terms" className="transition hover:text-[#49c0c9]">
                            Terms & Conditions
                        </Link>
                        <Link to="/contact" className="transition hover:text-[#49c0c9]">
                            Support
                        </Link>
                    </div>

                </div>
            </div>

        </footer>
    );
};

export default Footer;
