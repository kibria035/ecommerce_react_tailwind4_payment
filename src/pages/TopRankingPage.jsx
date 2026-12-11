
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";

import { rankingData } from "../assets/homeData";
import {
    addWishlist,
    isWishlisted,
    removeWishlist,
} from "../utils/wishlist";

const PRODUCTS_PER_PAGE = 12;

const TopRankingPage = () => {
    const [wishlist, setWishlist] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        const update = () => {
            setWishlist(
                rankingData
                    .filter((product) =>
                        isWishlisted(product._id || product.id)
                    )
                    .map((product) =>
                        String(product._id || product.id)
                    )
            );
        };

        update();
        window.addEventListener("wishlistUpdated", update);

        return () =>
            window.removeEventListener("wishlistUpdated", update);
    }, []);

    const toggleWishlist = (product) => {
        const id = String(product._id || product.id);

        if (isWishlisted(id)) {
            removeWishlist(id);
        } else {
            addWishlist(product);
        }
    };

    const totalPages = Math.ceil(
        rankingData.length / PRODUCTS_PER_PAGE
    );

    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

    const currentProducts = rankingData.slice(
        startIndex,
        startIndex + PRODUCTS_PER_PAGE
    );

    const changePage = (page) => {
        setCurrentPage(page);
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <section className="w-full bg-[#f0f9fb] px-5 py-10 sm:px-8 md:py-12 lg:px-10">
            <div className="mx-auto max-w-[1440px]">

                {/* Banner */}
                <div className="mb-8 rounded-2xl bg-gradient-to-r from-teal-700 to-cyan-600 p-8 text-white">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest">
                        Popular Products
                    </p>

                    <h1 className="text-3xl font-bold sm:text-4xl">
                        Top Ranking
                    </h1>

                    <p className="mt-3 text-sm text-white/80">
                        Explore our most popular and best-selling products.
                    </p>
                </div>

                {/* Heading */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-800">
                        All Top Ranking Products
                    </h2>

                    <span className="text-sm text-gray-500">
                        {rankingData.length} Products
                    </span>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

                    {currentProducts.map((product) => {
                        const id = String(product._id || product.id);
                        const liked = wishlist.includes(id);

                        const rank =
                            rankingData.findIndex(
                                (item) =>
                                    String(item._id || item.id) === id
                            ) + 1;

                        return (
                            <div
                                key={id}
                                className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                            >
                                {/* Image */}
                                <div className="relative overflow-hidden bg-gray-100">
                                    <Link to={`/top-ranking-details/${id}`}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="h-44 w-full object-cover transition duration-500 group-hover:scale-110"
                                        />
                                    </Link>

                                    <span className="absolute left-2 top-2 rounded-md bg-teal-600 px-2 py-1 text-xs font-bold text-white">
                                        Rank #{rank}
                                    </span>

                                    {/* Wishlist */}
                                    <button
                                        type="button"
                                        onClick={() => toggleWishlist(product)}
                                        aria-label="Toggle wishlist"
                                        className={`absolute right-2 top-2 rounded-full bg-white p-2 shadow ${liked
                                                ? "text-red-500"
                                                : "text-gray-500"
                                            }`}
                                    >
                                        <Heart
                                            size={18}
                                            fill={
                                                liked
                                                    ? "currentColor"
                                                    : "none"
                                            }
                                        />
                                    </button>

                                    {/* Shopping Bag */}
                                    <Link
                                        to={`/top-ranking-details/${id}`}
                                        aria-label="View product details"
                                        className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-md transition hover:scale-110 hover:bg-teal-600 hover:text-white"
                                    >
                                        <ShoppingBag size={17} />
                                    </Link>
                                </div>

                                {/* Product Info */}
                                <div className="p-3">
                                    <Link to={`/top-ranking-details/${id}`}>
                                        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-800 hover:text-teal-600">
                                            {product.name}
                                        </h3>
                                    </Link>

                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                        <span className="font-bold text-teal-700">
                                            ৳{product.price}
                                        </span>

                                        <span className="text-xs text-gray-400 line-through">
                                            ৳{product.oldPrice}
                                        </span>
                                    </div>

                                    <p className="mt-1 text-xs font-semibold text-red-500">
                                        {product.sold || 0} Sold
                                    </p>

                                    <Link
                                        to={`/top-ranking-details/${id}`}
                                        className="mt-3 block rounded-lg bg-teal-600 py-2 text-center text-xs font-semibold text-white transition hover:bg-teal-700"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">

                        <button
                            type="button"
                            onClick={() =>
                                changePage(Math.max(currentPage - 1, 1))
                            }
                            disabled={currentPage === 1}
                            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-teal-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map((page) => (
                            <button
                                key={page}
                                type="button"
                                onClick={() => changePage(page)}
                                className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold transition ${currentPage === page
                                        ? "bg-teal-600 text-white"
                                        : "border border-gray-300 bg-white text-gray-700 hover:bg-teal-600 hover:text-white"
                                    }`}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            type="button"
                            onClick={() =>
                                changePage(
                                    Math.min(currentPage + 1, totalPages)
                                )
                            }
                            disabled={currentPage === totalPages}
                            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-teal-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                )}

                <p className="mt-4 text-center text-sm text-gray-500">
                    Showing {currentProducts.length} of {rankingData.length} products
                </p>
            </div>
        </section>
    );
};

export default TopRankingPage;
