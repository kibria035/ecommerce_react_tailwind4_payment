
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { shopCategories } from "../../data/homeData";

export default function ShopNow() {
  return (
    <section className="my-5 overflow-hidden rounded-xl bg-white p-3 sm:p-5">
      <div className="mb-4 rounded-lg bg-gray-800 px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        🛡️ Safe Payment
        <span className="mx-3 text-gray-500">|</span>
        🚚 Fast Delivery
        <span className="mx-3 text-gray-500">|</span>
        ↩️ Free Return
      </div>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={10}
        slidesPerView={3}
        breakpoints={{
          480: { slidesPerView: 4 },
          640: { slidesPerView: 5 },
          768: { slidesPerView: 6 },
          1024: { slidesPerView: 7 },
        }}
      >
        {shopCategories.map((item) => (
          <SwiperSlide key={item.id}>
            <button className="flex min-h-28 w-full flex-col items-center justify-center gap-2 rounded-xl bg-orange-50 p-3 text-center transition hover:bg-orange-100">
              <span className="text-3xl">{item.icon}</span>
              <span className="text-xs font-semibold text-gray-800 sm:text-sm">
                {item.name}
              </span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
