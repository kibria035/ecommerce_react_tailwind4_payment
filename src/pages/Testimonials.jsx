
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import {
    RotateCcw,
    Truck,
    ShieldCheck,
    Headset,
    Quote,
    Star,
    ArrowLeft,
    ArrowRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import testimonials1 from "../assets/testimonials/testimonials-1.jpg";
import testimonials2 from "../assets/testimonials/testimonials-2.jpg";
import testimonials3 from "../assets/testimonials/testimonials-3.jpg";
import testimonials4 from "../assets/testimonials/testimonials-4.jpg";
import testimonials5 from "../assets/testimonials/testimonials-5.jpg";
import testimonials6 from "../assets/testimonials/testimonials-6.jpg";

const testimonialImages = [
    testimonials1,
    testimonials2,
    testimonials3,
    testimonials4,
    testimonials5,
    testimonials6,
];

const testimonials = [
    {
        id: 1,
        name: "John Smith",
        position: "Marketing Manager",
        company: "Creative Studio",
        date: "December 05, 2026",
        image: testimonialImages[0],
        message:
            "Amazing shopping experience! The product quality was excellent, and the delivery was faster than expected. I will definitely shop here again.",
    },
    {
        id: 2,
        name: "Sarah Johnson",
        position: "Business Owner",
        company: "Sarah Fashion",
        date: "December 04, 2026",
        image: testimonialImages[1],
        message:
            "I am very happy with my purchase. The website is easy to use, the prices are reasonable, and customer service was very helpful.",
    },
    {
        id: 3,
        name: "Michael Brown",
        position: "Software Engineer",
        company: "Tech Solutions",
        date: "December 03, 2026",
        image: testimonialImages[2],
        message:
            "Great product quality and a smooth checkout process. My order arrived safely and exactly as described. Highly recommended!",
    },
    {
        id: 4,
        name: "Emily Davis",
        position: "Designer",
        company: "Design House",
        date: "December 02, 2026",
        image: testimonialImages[3],
        message:
            "The products are beautiful and the service is excellent. I really appreciate the fast delivery and secure payment process.",
    },
    {
        id: 5,
        name: "David Wilson",
        position: "Entrepreneur",
        company: "Wilson Group",
        date: "November 30, 2026",
        image: testimonialImages[4],
        message:
            "A reliable online store with great products. The ordering process was simple, and everything arrived in perfect condition.",
    },
    {
        id: 6,
        name: "Sophia Martinez",
        position: "Content Creator",
        company: "Media House",
        date: "November 28, 2026",
        image: testimonialImages[5],
        message:
            "Excellent customer support and a wonderful shopping experience. I love the product collection and will order again.",
    },
    {
        id: 7,
        name: "James Anderson",
        position: "Accountant",
        company: "Anderson Ltd.",
        date: "November 26, 2026",
        image: testimonialImages[0],
        message:
            "Good prices, quality products, and timely delivery. Everything was handled professionally from ordering to delivery.",
    },
    {
        id: 8,
        name: "Olivia Taylor",
        position: "Teacher",
        company: "Bright Academy",
        date: "November 24, 2026",
        image: testimonialImages[1],
        message:
            "I had a wonderful experience. The website is simple to navigate, and I received exactly what I ordered.",
    },
    {
        id: 9,
        name: "Daniel Thomas",
        position: "Developer",
        company: "Digital World",
        date: "November 22, 2026",
        image: testimonialImages[2],
        message:
            "Fast service and excellent product quality. The secure checkout made shopping easy and comfortable.",
    },
    {
        id: 10,
        name: "Ava Robinson",
        position: "Fashion Blogger",
        company: "Style Point",
        date: "November 20, 2026",
        image: testimonialImages[3],
        message:
            "Beautiful products and a fantastic shopping experience. I am impressed with the packaging and delivery service.",
    },
    {
        id: 11,
        name: "William Clark",
        position: "Manager",
        company: "Clark Enterprises",
        date: "November 18, 2026",
        image: testimonialImages[4],
        message:
            "Excellent value for money. The ordering process was straightforward, and the customer service team was very responsive.",
    },
    {
        id: 12,
        name: "Isabella Lewis",
        position: "Photographer",
        company: "Lewis Studio",
        date: "November 16, 2026",
        image: testimonialImages[5],
        message:
            "I absolutely love my purchase. The product looks exactly like the pictures, and the delivery was very quick.",
    },
    {
        id: 13,
        name: "Benjamin Walker",
        position: "Consultant",
        company: "Walker Consulting",
        date: "November 14, 2026",
        image: testimonialImages[0],
        message:
            "A great place to shop online. Quality products, easy returns, and a reliable delivery service make this store special.",
    },
    {
        id: 14,
        name: "Mia Hall",
        position: "Student",
        company: "University Student",
        date: "November 12, 2026",
        image: testimonialImages[1],
        message:
            "Very satisfied with my order. The website is user-friendly, and I received my products earlier than expected.",
    },
    {
        id: 15,
        name: "Alexander Young",
        position: "Business Analyst",
        company: "Young Technologies",
        date: "November 10, 2026",
        image: testimonialImages[2],
        message:
            "Wonderful service from start to finish. I appreciate the product quality, secure payment, and helpful support team.",
    },
];

const benefits = [
    {
        icon: RotateCcw,
        title: "Easy Returns",
        description: "Hassle-free returns within 7 days.",
    },
    {
        icon: Truck,
        title: "Fast Delivery",
        description: "Quick and reliable delivery to your door.",
    },
    {
        icon: ShieldCheck,
        title: "Secure Payment",
        description: "Safe and protected payment options.",
    },
    {
        icon: Headset,
        title: "24/7 Support",
        description: "We're always here to help you.",
    },
];

const Testimonials = () => {
    return (
        <section className="bg-[#f8fafc] py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="mb-3 inline-block rounded-full bg-[#e5f6f7] px-5 py-2 text-sm font-semibold text-[#04474c]">
                        Customer Reviews
                    </span>

                    <h2 className="text-3xl font-bold text-[#202b35] sm:text-4xl lg:text-5xl">
                        What Our Customers <span className="text-[#49c0c9]">Say</span>
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
                        Discover what our happy customers say about their shopping
                        experience with GMK-Eshop.
                    </p>
                </div>

                {/* Swiper */}
                <div className="relative">
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={24}
                        slidesPerView={1}
                        navigation={{
                            prevEl: ".testimonial-prev",
                            nextEl: ".testimonial-next",
                        }}
                        pagination={{
                            clickable: true,
                            el: ".testimonial-pagination",
                        }}
                        autoplay={{
                            delay: 4500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop={true}
                        breakpoints={{
                            640: {
                                slidesPerView: 1,
                            },
                            768: {
                                slidesPerView: 2,
                            },
                            1024: {
                                slidesPerView: 3,
                            },
                            1280: {
                                slidesPerView: 4,
                            },
                        }}
                        className="!pb-14"
                    >
                        {testimonials.map((item) => (
                            <SwiperSlide key={item.id} className="h-auto">
                                <div className="group flex h-full min-h-[330px] flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#49c0c9] hover:shadow-xl">

                                    <div className="mb-5 flex items-center justify-between">
                                        <div className="flex gap-1 text-amber-400">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={16}
                                                    fill="currentColor"
                                                />
                                            ))}
                                        </div>

                                        <Quote
                                            size={32}
                                            className="text-[#49c0c9]/40 transition group-hover:text-[#49c0c9]"
                                        />
                                    </div>

                                    <p className="flex-1 text-sm leading-7 text-gray-600">
                                        "{item.message}"
                                    </p>

                                    <div className="my-5 h-px bg-gray-100" />

                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e5f6f7] text-lg font-bold text-[#04474c]">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="h-14 w-14 rounded-full border-2 border-[#49c0c9] object-cover shadow-md"
                                                loading="lazy"
                                            />
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="truncate text-sm font-bold text-[#202b35]">
                                                {item.name}
                                            </h3>

                                            <p className="truncate text-xs text-[#49c0c9]">
                                                {item.position}
                                            </p>

                                            <p className="truncate text-xs text-gray-500">
                                                {item.company}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-4 text-xs text-gray-400">
                                        {item.date}
                                    </p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Slider Controls */}
                    <div className="mt-2 flex items-center justify-center gap-5">
                        <button
                            type="button"
                            className="testimonial-prev flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-[#04474c] shadow-sm transition hover:border-[#04474c] hover:bg-[#04474c] hover:text-white"
                            aria-label="Previous testimonials"
                        >
                            <ArrowLeft size={19} />
                        </button>

                        <div className="testimonial-pagination !static !w-auto" />

                        <button
                            type="button"
                            className="testimonial-next flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-[#04474c] shadow-sm transition hover:border-[#04474c] hover:bg-[#04474c] hover:text-white"
                            aria-label="Next testimonials"
                        >
                            <ArrowRight size={19} />
                        </button>
                    </div>
                </div>

                {/* Benefits */}
                <div className="mt-20 rounded-3xl bg-[#04474c] px-6 py-10 sm:px-10 lg:py-12">
                    <div className="mb-10 text-center">
                        <span className="text-sm font-semibold uppercase tracking-[3px] text-[#49c0c9]">
                            Why Choose Us
                        </span>

                        <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                            Shopping Made Easy & Secure
                        </h2>

                        <p className="mt-3 text-sm text-white/70">
                            Enjoy a better shopping experience with our customer-first services.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={index}
                                    className="group text-center"
                                >
                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#49c0c9] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#49c0c9] group-hover:text-white">
                                        <Icon size={30} strokeWidth={1.8} />
                                    </div>

                                    <h3 className="text-lg font-bold text-white">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-white/65">
                                        {benefit.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Testimonials;
