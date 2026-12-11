
import React from "react";
import { useNavigate } from "react-router-dom";

import {
  Gift,
  Truck,
  Ticket,
  ChevronRight,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const vouchers = [
  { id: 1, title: "7% OFF", subtitle: "Voucher Max", icon: Ticket, color: "text-rose-600" },
  { id: 2, title: "৳50", subtitle: "Free Shipping", icon: Truck, color: "text-teal-600" },
  { id: 3, title: "Special Gift", subtitle: "Shopping Rewards", icon: Gift, color: "text-orange-600" },
  { id: 4, title: "10% OFF", subtitle: "Mega Discount", icon: Ticket, color: "text-purple-600" },
  { id: 5, title: "৳100", subtitle: "Delivery Voucher", icon: Truck, color: "text-teal-600" },
  { id: 6, title: "Gift Box", subtitle: "Special Rewards", icon: Gift, color: "text-orange-600" },
  { id: 7, title: "15% OFF", subtitle: "Shopping Voucher", icon: Ticket, color: "text-rose-600" },
  { id: 8, title: "৳80", subtitle: "Free Shipping", icon: Truck, color: "text-teal-600" },
  { id: 9, title: "Bonus Gift", subtitle: "Shopping Rewards", icon: Gift, color: "text-orange-600" },
];

export default function ClaimVouchers() {
  const navigate = useNavigate();

  // Navigate to Voucher Page
  const goToVoucherPage = () => {
    navigate("/voucher");
  };

  return (
    <section className="my-6 w-full overflow-hidden rounded-xl border border-orange-200 bg-gradient-to-r from-orange-100 via-orange-50 to-rose-100 p-4 sm:p-6">

      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between gap-2">

        <h2 className="text-lg font-extrabold text-gray-900 sm:text-2xl">
          Claim Vouchers to Save More!
        </h2>

        <button
          onClick={goToVoucherPage}
          className="flex shrink-0 items-center text-xs font-semibold text-orange-600 transition hover:text-pink-600 sm:text-sm"
        >
          More Vouchers
          <ChevronRight size={18} />
        </button>

      </div>

      {/* Swiper Slider */}
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1}
        spaceBetween={12}
        loop={true}
        speed={900}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          480: {
            slidesPerView: 2,
            spaceBetween: 12,
          },
          640: {
            slidesPerView: 3,
            spaceBetween: 14,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 14,
          },
          1280: {
            slidesPerView: 5,
            spaceBetween: 16,
          },
        }}
        grabCursor={true}
        className="claim-voucher-swiper"
      >

        {vouchers.map((voucher) => {
          const Icon = voucher.icon;

          return (
            <SwiperSlide key={voucher.id}>

              <div className="flex h-[125px] items-center justify-between gap-2 rounded-xl border border-dashed border-orange-200 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:h-[135px] sm:p-4">

                {/* Voucher Content */}
                <div className="min-w-0 flex-1">

                  <h3 className={`truncate text-lg font-black sm:text-xl ${voucher.color}`}>
                    {voucher.title}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-xs text-gray-500 sm:text-sm">
                    {voucher.subtitle}
                  </p>

                  {/* Collect Button */}
                  <button
                    onClick={goToVoucherPage}
                    className="mt-3 rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 px-3 py-2 text-xs font-bold text-white transition duration-300 hover:scale-105 hover:shadow-md sm:text-sm"
                  >
                    Collect
                  </button>

                </div>

                {/* Voucher Icon */}
                <Icon
                  className={`${voucher.color} shrink-0`}
                  size={28}
                />

              </div>

            </SwiperSlide>
          );
        })}

      </Swiper>

    </section>
  );
}
