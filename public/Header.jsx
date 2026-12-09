
import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
    Search,
    ShoppingBag,
    UserRound,
    Menu,
    X,
} from "lucide-react";

import { ShopContext } from "../context/ShopContext";

const Header = () => {

    const [menuOpen, setMenuOpen] = useState(false);

    const { getCartCount } = useContext(ShopContext);

    const cartCount = getCartCount();

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Collection", href: "/collection" },
        { name: "Testimonials", href: "/testimonials" },
        { name: "Blogs", href: "/blogs" },
        { name: "Contact", href: "/contact" },
    ];

    const handleClick = () => {
        setMenuOpen(false);
    };

    return (
        <header className="relative z-50 w-full rounded-b-[18px] border border-gray-100 bg-white px-4 sm:px-6 lg:px-10">

            <nav className="relative mx-auto flex h-[68px] max-w-[1440px] items-center justify-between">

                {/* Logo */}
                <Link
                    to="/"
                    onClick={handleClick}
                    className="shrink-0 text-[25px] font-bold tracking-tight text-[#414141] sm:text-[27px]"
                >
                    Outfit<span className="text-[#49c0c9]">ro</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-gray-200 bg-white p-1 lg:flex">

                    {navLinks.map((link) => (

                        <NavLink
                            key={link.name}
                            to={link.href}
                            end={link.href === "/"}
                            className={({ isActive }) =>
                                `whitespace-nowrap rounded-full px-5 py-[10px] text-sm transition-all duration-300 ${isActive
                                    ? "bg-[#49c0c9] font-semibold text-white shadow-sm"
                                    : "font-medium text-[#454545] hover:bg-gray-100"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>

                    ))}

                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-3 sm:gap-5">

                    {/* Search */}
                    <Link
                        to="/collection"
                        aria-label="Search products"
                        className="text-[#414141] transition hover:text-[#49c0c9]"
                    >
                        <Search size={20} strokeWidth={2.7} />
                    </Link>

                    {/* Cart */}
                    <Link
                        to="/cart"
                        onClick={() => navigate('/place-order')
                        aria-label="Shopping cart"
                        className="relative text-[#414141] transition hover:text-[#49c0c9]"
                    >
                        <ShoppingBag size={21} strokeWidth={2.4} />

                        <span className="absolute -right-2 -top-3 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#49c0c9] px-1 text-[10px] font-bold text-white">
                            {cartCount}
                        </span>
                    </Link>

                    {/* Login */}
                    <Link
                        to="/login"
                        className="hidden items-center gap-2 rounded-full bg-[#f1fafb] px-6 py-[11px] text-sm font-medium text-[#414141] transition hover:bg-[#e3f5f6] sm:flex"
                    >
                        Login
                        <UserRound size={17} strokeWidth={1.8} />
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        className="rounded-lg p-2 text-[#414141] transition hover:bg-[#f1fafb] lg:hidden"
                    >
                        {menuOpen
                            ? <X size={25} />
                            : <Menu size={25} />
                        }
                    </button>

                </div>

            </nav>

            {/* Mobile Dropdown */}
            <div
                className={`grid transition-all duration-300 ease-in-out lg:hidden ${menuOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                    }`}
            >
                <div className="overflow-hidden">

                    <div className="flex flex-col gap-1 border-t border-gray-100 py-4">

                        {navLinks.map((link) => (

                            <NavLink
                                key={link.name}
                                to={link.href}
                                end={link.href === "/"}
                                onClick={handleClick}
                                className={({ isActive }) =>
                                    `rounded-xl px-4 py-3 text-sm font-medium transition ${isActive
                                        ? "bg-[#49c0c9] text-white"
                                        : "text-[#454545] hover:bg-[#f1fafb]"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>

                        ))}

                        {/* Mobile Login */}
                        <Link
                            to="/login"
                            onClick={handleClick}
                            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#f1fafb] px-4 py-3 text-sm font-medium text-[#414141] sm:hidden"
                        >
                            Login
                            <UserRound size={17} />
                        </Link>

                    </div>

                </div>
            </div>

        </header>
    );
};

export default Header;