
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Heart, ShoppingBag } from "lucide-react";

import "swiper/css";

import SectionTitle from "./SectionTitle";
import { rankingData } from "../assets/homeData";
import {
    addWishlist,
    isWishlisted,
    removeWishlist,
} from "../utils/wishlist";

const TopRanking = () => {
    const [wishlist, setWishlist] = useState([]);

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

    return (
        <section className="w-full px-5 py-10 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-[1440px]">

                <SectionTitle
                    title="Top Ranking"
                    highlight="BEST SELLERS"
                    action="View All"
                    link="/top-ranking"
                />

                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={16}
                    slidesPerView={2}
                    loop={rankingData.length > 6}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        640: { slidesPerView: 3 },
                        768: { slidesPerView: 4 },
                        1024: { slidesPerView: 5 },
                        1280: { slidesPerView: 6 },
                    }}
                    className="mt-6"
                >
                    {rankingData.map((product, index) => {
                        const id = String(product._id || product.id);
                        const liked = wishlist.includes(id);

                        return (
                            <SwiperSlide key={id}>
                                <div className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                                    <div className="relative overflow-hidden bg-gray-100">
                                        <Link to={`/top-ranking-details/${id}`}>
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="h-44 w-full object-cover transition duration-500 group-hover:scale-110"
                                            />
                                        </Link>

                                        <span className="absolute left-2 top-2 rounded-md bg-teal-600 px-2 py-1 text-xs font-bold text-white">
                                            Rank #{index + 1}
                                        </span>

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

                                        <Link
                                            to={`/top-ranking-details/${id}`}
                                            aria-label="View product details"
                                            className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-md transition hover:scale-110 hover:bg-teal-600 hover:text-white"
                                        >
                                            <ShoppingBag size={17} />
                                        </Link>
                                    </div>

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
                            </SwiperSlide>
                        );
                    })}
                </Swiper>
            </div>
        </section>
    );
};

export default TopRanking;
