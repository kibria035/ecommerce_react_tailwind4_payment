
import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Star, ShoppingBag, ArrowUpRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const ProductSlider = ({ products }) => {

    const handleViewDetails = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1.2}
            pagination={{ clickable: true }}
            autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            }}
            breakpoints={{
                480: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                640: {
                    slidesPerView: 2.5,
                    spaceBetween: 18,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
                1280: {
                    slidesPerView: 5,
                    spaceBetween: 22,
                },
            }}
            className="product-swiper !pb-12"
        >

            {products.map((product) => (
                <SwiperSlide key={product._id}>

                    {/* Product Card */}
                    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#49c0c9]/40 hover:shadow-[0_15px_35px_rgba(4,71,76,0.12)]">

                        {/* Product Image */}
                        <Link
                            to={`/product/${product._id}`}
                            onClick={handleViewDetails}
                            className="relative block overflow-hidden bg-[#f0f8f8] p-5"
                        >
                            <div className="flex h-[220px] items-center justify-center sm:h-[235px]">
                                <img
                                    src={
                                        Array.isArray(product.image)
                                            ? product.image[0]
                                            : product.image
                                    }
                                    alt={product.name || "Product"}
                                    loading="lazy"
                                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>

                            {/* Category Badge */}
                            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#04474c] shadow-sm">
                                {product.category}
                            </span>

                            {/* Hover Icon */}
                            <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-[#04474c] text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                <ArrowUpRight size={19} />
                            </div>
                        </Link>

                        {/* Product Details */}
                        <div className="flex flex-1 flex-col p-4">

                            {/* Product Name */}
                            <Link
                                to={`/product/${product._id}`}
                                onClick={handleViewDetails}
                            >
                                <h3 className="line-clamp-1 text-[14px] font-bold text-[#202b35] transition-colors duration-300 hover:text-[#04474c]">
                                    {product.name}
                                </h3>
                            </Link>

                            {/* Price and Rating */}
                            <div className="mt-3 flex items-center justify-between gap-2">

                                <p className="text-lg font-extrabold text-[#04474c]">
                                    ${Number(product.price).toFixed(2)}
                                </p>

                                <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#e5f6f7] px-2.5 py-1 text-xs font-semibold text-[#04474c]">
                                    <Star
                                        size={13}
                                        fill="#49c0c9"
                                        stroke="#49c0c9"
                                    />
                                    4.8
                                </div>

                            </div>

                            {/* Description */}
                            <p className="mt-3 line-clamp-2 min-h-[36px] text-xs leading-5 text-gray-500">
                                {product.description}
                            </p>

                            {/* View Details Button */}
                            <Link
                                to={`/product/${product._id}`}
                                onClick={handleViewDetails}
                                className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-[#04474c] px-3 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#49c0c9] hover:shadow-md"
                            >
                                <ShoppingBag size={16} />
                                View Details
                            </Link>

                        </div>
                    </div>

                </SwiperSlide>
            ))}

        </Swiper>
    );
};

export default ProductSlider;

