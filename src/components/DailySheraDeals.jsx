
import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Heart, ShoppingBag } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

import SectionTitle from "./SectionTitle";
import { dailyDeals } from "../assets/homeData";

import {
    addWishlist,
    isWishlisted,
    removeWishlist,
} from "../utils/wishlist";

const DailySheraDeals = () => {

    const [wishlist, setWishlist] = React.useState([]);

    // Wishlist Update
    React.useEffect(() => {

        const update = () => {
            setWishlist(
                dailyDeals
                    .filter((product) =>
                        isWishlisted(String(product._id || product.id))
                    )
                    .map((product) =>
                        String(product._id || product.id)
                    )
            );
        };

        update();

        window.addEventListener("wishlistUpdated", update);

        return () => {
            window.removeEventListener("wishlistUpdated", update);
        };

    }, []);

    // Toggle Wishlist
    const handleWishlist = (product) => {

        const id = String(product._id || product.id);

        if (isWishlisted(id)) {
            removeWishlist(id);
        } else {
            addWishlist(product);
        }
    };

    // Add To Cart - Open Product Details
    const handleAddToCart = (id) => {
        window.location.href = `/daily-details/${id}`;
    };

    return (
        <section
            id="collection"
            className="w-full bg-[#f0f9fb] px-5 py-10 sm:px-8 md:py-12 lg:px-10"
        >

            {/* Section Title */}
            <div className="mb-6">
                <SectionTitle
                    title="Daily Shera Deals"
                    highlight="CHOICE"
                    action="12.12 Shop Now | Free Gift!"
                    link="/daily-shera-deals"
                />
            </div>

            {/* Product Slider */}
            <Swiper
                modules={[Autoplay]}
                loop={dailyDeals.length > 6}
                speed={800}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: false,
                    waitForTransition: true,
                }}
                spaceBetween={14}
                slidesPerView={2}
                breakpoints={{
                    480: {
                        slidesPerView: 2,
                    },
                    640: {
                        slidesPerView: 3,
                    },
                    768: {
                        slidesPerView: 4,
                    },
                    1024: {
                        slidesPerView: 5,
                    },
                    1280: {
                        slidesPerView: 6,
                    },
                }}
                grabCursor={true}
                className="product-swiper !pb-3"
            >

                {dailyDeals.map((product) => {

                    const id = String(product._id || product.id);
                    const liked = wishlist.includes(id);

                    return (
                        <SwiperSlide key={id}>

                            <div className="group relative overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

                                {/* Product Image */}
                                <div className="relative overflow-hidden bg-gray-50">

                                    <Link to={`/daily-details/${id}`}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            loading="lazy"
                                            className="h-44 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-52"
                                        />
                                    </Link>

                                    {/* Discount Badge */}
                                    <span className="absolute left-2 top-2 rounded-md bg-red-500 px-2 py-1 text-xs font-bold text-white">
                                        -{product.discount}%
                                    </span>

                                    {/* Add To Cart Button */}
                                    <button
                                        type="button"
                                        onClick={() => handleAddToCart(id)}
                                        aria-label="View product to add to cart"
                                        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-md transition duration-300 hover:scale-110 hover:bg-teal-600 hover:text-white"
                                    >
                                        <ShoppingBag size={17} />
                                    </button>

                                    {/* Wishlist Button */}
                                    <button
                                        type="button"
                                        onClick={() => handleWishlist(product)}
                                        className={`absolute right-2 top-12 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md transition duration-300 hover:scale-110 ${liked
                                            ? "text-red-500"
                                            : "text-gray-500 hover:text-red-500"
                                            }`}
                                        aria-label={
                                            liked
                                                ? "Remove from wishlist"
                                                : "Add to wishlist"
                                        }
                                    >
                                        <Heart
                                            size={19}
                                            fill={liked ? "currentColor" : "none"}
                                        />
                                    </button>

                                    {/* View Details Button */}
                                    <Link
                                        to={`/daily-details/${id}`}
                                        className="absolute bottom-3 left-1/2 flex -translate-x-1/2 translate-y-12 items-center gap-2 whitespace-nowrap rounded-full bg-teal-600 px-4 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                                    >
                                        <ShoppingBag size={15} />
                                        View Details
                                    </Link>

                                </div>

                                {/* Product Info */}
                                <div className="p-3">

                                    <Link to={`/daily-details/${id}`}>
                                        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-800 transition hover:text-teal-600">
                                            {product.name}
                                        </h3>
                                    </Link>

                                    {/* Price */}
                                    <div className="mt-3 flex flex-wrap items-center gap-2">

                                        <span className="text-base font-bold text-teal-700">
                                            ৳{product.price}
                                        </span>

                                        <span className="text-xs text-gray-400 line-through">
                                            ৳{product.oldPrice}
                                        </span>

                                    </div>

                                    {/* Savings */}
                                    <p className="mt-1 text-xs font-medium text-red-500">
                                        Save ৳{product.oldPrice - product.price}
                                    </p>

                                </div>

                            </div>

                        </SwiperSlide>
                    );

                })}

            </Swiper>

        </section>
    );
};

export default DailySheraDeals;

