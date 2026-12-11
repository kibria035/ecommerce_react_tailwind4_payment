
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Star, ShoppingBag, ArrowUpRight } from "lucide-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";

const menuItems = [
    { id: "for-you", name: "For You", icon: "🔥" },
    { id: "voucher", name: "Voucher Max", icon: "🎟️" },
    { id: "delivery", name: "Fast Delivery", icon: "🚚" },
    { id: "daily", name: "Daily Deals", icon: "🛒" },
    { id: "warranty", name: "Warranty", icon: "🛡️" },
    { id: "condition", name: "Condition", icon: "⭐" },
    { id: "for-you", name: "For You", icon: "🔥" },
    { id: "voucher", name: "Voucher Max", icon: "🎟️" },
    { id: "delivery", name: "Fast Delivery", icon: "🚚" },
    { id: "daily", name: "Daily Deals", icon: "🛒" },
    { id: "warranty", name: "Warranty", icon: "🛡️" },
    { id: "condition", name: "Condition", icon: "⭐" },
];

export default function ForYouSection() {
    const [active, setActive] = useState("for-you");

    return (

        <section className="w-full bg-white py-4">
            <div className="mx-auto flex w-full max-w-[1400px] items-center gap-2 px-4">

                {/* Fixed For You - 100px */}
                <button
                    onClick={() => setActive("for-you")}
                    className={`flex h-[80px] w-[130px] px-1 shrink-0 items-center justify-center gap-1 rounded-xl text-sm font-bold transition-all ${active === "for-you"
                        ? "bg-orange-50 text-orange-600"
                        : "bg-gray-100 text-gray-600"
                        }`}
                >
                    <span className="text-xl">🔥</span>
                    <span className="text-2xl">For You</span>
                </button>

                {/* Swiper Slider */}
                <div className="relative min-w-0 flex-1">
                    <Swiper
                        modules={[Autoplay]}
                        slidesPerView="auto"
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        freeMode={true}
                        spaceBetween={10}
                        grabCursor={true}
                        className="for-you-swiper"
                    > {menuItems
                        .filter((item) => item.id !== "for-you")
                        .map((item) => (
                            <SwiperSlide
                                key={item.id}
                                className="!w-[135px] sm:!w-[150px]"
                            >
                                <button
                                    onClick={() => setActive(item.id)}
                                    className={`flex h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 text-sm font-semibold transition-all sm:text-base ${active === item.id
                                        ? "bg-orange-50 text-orange-600"
                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                        }`}
                                >
                                    <span className="text-xl">
                                        {item.icon}
                                    </span>
                                    {item.name}
                                </button>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                </div>
            </div>
        </section>

    );
}
