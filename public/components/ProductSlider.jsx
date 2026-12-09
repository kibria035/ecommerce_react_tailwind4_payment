
import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Star } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const ProductSlider = ({ products }) => {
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
                    <div className="group h-full overflow-hidden rounded-[12px] bg-white shadow-[0_5px_18px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                        {/* Product Image */}
                        <div className="h-[220px] overflow-hidden rounded-[10px] bg-[#d3d3d5] sm:h-[235px]">
                            <Link to={`/product/${product._id}`}>

                                <img
                                    src={product.image?.[0]}
                                    alt={product.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />


                            </Link>


                        </div>

                        {/* Product Details */}
                        <div className="p-[10px]">

                            {/* Name */}
                            <h3 className="truncate text-[13px] font-semibold text-[#41474b] sm:text-[14px]">
                                {product.name}
                            </h3>

                            {/* Price and Rating */}
                            <div className="mt-2 flex items-center justify-between gap-2">

                                <p className="text-[13px] font-bold text-[#414141]">
                                    ${Number(product.price).toFixed(2)}
                                </p>

                                <div className="flex shrink-0 items-center gap-1 text-[12px] font-medium text-[#414141]">
                                    <Star
                                        size={15}
                                        fill="#49c0c9"
                                        stroke="#49c0c9"
                                    />
                                    4.8
                                </div>

                            </div>

                            {/* Description */}
                            <p className="mt-2 line-clamp-2 min-h-[36px] text-[12px] leading-[17px] text-[#858585]">
                                {product.description}
                            </p>

                        </div>

                    </div>

                </SwiperSlide>
            ))}

        </Swiper>
    );
};

export default ProductSlider;
