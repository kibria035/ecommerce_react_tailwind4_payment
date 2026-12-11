
import React, { useContext, useEffect, useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { getWishlist } from "../utils/wishlist";

import {
    Search,
    ShoppingBag,
    UserRound,
    Menu,
    X,
    Heart,
} from "lucide-react";

import { ShopContext } from "../context/ShopContext";

const Header = () => {

    const [wishlistCount, setWishlistCount] = useState(0);

    useEffect(() => {
        const updateWishlistCount = () => {
            setWishlistCount(getWishlist().length);
        };

        updateWishlistCount();

        window.addEventListener("wishlistUpdated", updateWishlistCount);

        return () => {
            window.removeEventListener("wishlistUpdated", updateWishlistCount);
        };
    }, []);
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const { getCartCount, products } = useContext(ShopContext);

    const cartCount = getCartCount();

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Collection", href: "/collection" },
        { name: "Testimonials", href: "/testimonials" },
        { name: "Blog", href: "/blog" },
        { name: "Contact", href: "/contact" },
    ];

    const handleClick = () => {
        setMenuOpen(false);
        setSearchOpen(false);
    };

    // Search products by name or title
    const filteredProducts = useMemo(() => {
        if (!searchTerm.trim()) return [];

        return products
            .filter((product) => {
                const productName = (
                    product.name || product.title || ""
                ).toLowerCase();

                return productName.includes(searchTerm.toLowerCase());
            })
            .slice(0, 6);
    }, [products, searchTerm]);

    const getProductImage = (product) => {
        if (Array.isArray(product.image)) {
            return product.image[0];
        }

        return product.image || product.images?.[0] || "";
    };

    return (
        <>
            {/* FIXED HEADER */}
            <header className="fixed left-0 top-0 z-[100] w-full border-b border-gray-100 bg-white px-4 shadow-sm sm:px-6 lg:px-10">

                <nav className="relative mx-auto flex h-[68px] max-w-[1440px] items-center justify-between">

                    {/* LOGO */}
                    <Link to="/" className="inline-block text-3xl font-extrabold tracking-tight text-[#04474c]">
                        GMK<span className="text-[#49c0c9]">-Eshop</span>
                    </Link>


                    {/* DESKTOP NAVIGATION */}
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

                    {/* RIGHT ACTIONS */}
                    <div className="flex items-center gap-3 sm:gap-5">

                        {/* SEARCH BUTTON */}
                        <button
                            type="button"
                            onClick={() => {
                                setSearchOpen(!searchOpen);
                                setMenuOpen(false);
                                setSearchTerm("");
                            }}
                            aria-label="Search products"
                            className={`transition ${searchOpen
                                ? "text-[#49c0c9]"
                                : "text-[#414141] hover:text-[#49c0c9]"
                                }`}
                        >
                            {searchOpen ? (
                                <X size={21} strokeWidth={2.5} />
                            ) : (
                                <Search size={21} strokeWidth={2.5} />
                            )}
                        </button>


                        {/* WISHLIST */}
                        <Link
                            to="/wishlist"
                            onClick={handleClick}
                            aria-label="Wishlist"
                            className="relative text-[#414141] transition duration-300 hover:text-[#49c0c9]"
                        >
                            <Heart
                                size={22}
                                strokeWidth={2.4}
                                className="transition-transform duration-300 hover:scale-110"
                            />

                            <span className="absolute -right-2 -top-3 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#49c0c9] px-1 text-[10px] font-bold text-white">
                                {wishlistCount}
                            </span>
                        </Link>


                        {/* SHOPPING BAG */}
                        <Link
                            to="/cart"
                            onClick={handleClick}
                            aria-label="Shopping cart"
                            className="relative text-[#414141] transition hover:text-[#49c0c9]"
                        >
                            <ShoppingBag size={22} strokeWidth={2.4} />

                            <span className="absolute -right-2 -top-3 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#49c0c9] px-1 text-[10px] font-bold text-white">
                                {cartCount}
                            </span>
                        </Link>

                        {/* LOGIN */}
                        <Link
                            to="/login"
                            onClick={handleClick}
                            className="hidden items-center gap-2 rounded-full bg-[#f1fafb] px-5 py-[11px] text-sm font-medium text-[#414141] transition hover:bg-[#e3f5f6] sm:flex"
                        >
                            Login
                            <UserRound size={17} />
                        </Link>

                        {/* MOBILE MENU BUTTON */}
                        <button
                            type="button"
                            onClick={() => {
                                setMenuOpen(!menuOpen);
                                setSearchOpen(false);
                            }}
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            className="rounded-lg p-2 text-[#414141] transition hover:bg-[#f1fafb] lg:hidden"
                        >
                            {menuOpen ? (
                                <X size={25} />
                            ) : (
                                <Menu size={25} />
                            )}
                        </button>
                    </div>

                </nav>

                {/* LIVE PRODUCT SEARCH */}
                {searchOpen && (
                    <div className="absolute left-0 top-full w-full border-t border-gray-100 bg-white px-4 py-4 shadow-lg sm:px-6">

                        <div className="mx-auto max-w-3xl">
                            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 transition focus-within:border-[#49c0c9] focus-within:ring-2 focus-within:ring-[#49c0c9]/20">
                                <Search
                                    size={20}
                                    className="shrink-0 text-[#49c0c9]"
                                />

                                <input
                                    type="text"
                                    autoFocus
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    placeholder="Search products by name..."
                                    className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                                />

                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchTerm("")}
                                        className="text-sm font-medium text-gray-500 hover:text-[#49c0c9]"
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>

                            {/* SEARCH RESULTS */}
                            {searchTerm.trim() && (
                                <div className="mt-3 max-h-[350px] overflow-y-auto rounded-xl border border-gray-100 bg-white">

                                    {filteredProducts.length > 0 ? (
                                        filteredProducts.map((product) => (
                                            <Link
                                                key={product._id}
                                                to={`/product/${product._id}`}
                                                onClick={handleClick}
                                                className="flex items-center gap-4 border-b border-gray-100 p-3 transition last:border-0 hover:bg-[#f1fafb]"
                                            >
                                                <img
                                                    src={getProductImage(product)}
                                                    alt={product.name || product.title}
                                                    className="h-14 w-14 rounded-lg bg-gray-50 object-contain"
                                                />

                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate text-sm font-semibold text-gray-800">
                                                        {product.name || product.title}
                                                    </p>

                                                    <p className="mt-1 text-sm font-medium text-[#49c0c9]">
                                                        ${Number(product.price || 0).toFixed(2)}
                                                    </p>
                                                </div>

                                                <span className="text-xs font-medium text-gray-400">
                                                    View
                                                </span>
                                            </Link>
                                        ))
                                    ) : (
                                        <div className="p-6 text-center">
                                            <Search
                                                size={28}
                                                className="mx-auto mb-2 text-gray-300"
                                            />

                                            <p className="font-semibold text-gray-700">
                                                No products found
                                            </p>

                                            <p className="mt-1 text-sm text-gray-500">
                                                Try another product name.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {!searchTerm.trim() && (
                                <p className="mt-3 text-center text-xs text-gray-400">
                                    Enter a product name to search.
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {/* MOBILE NAVIGATION */}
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

            {/* SPACE FOR FIXED HEADER */}
            <div className="h-[68px]" />
        </>
    );
};

export default Header;
