
import React from "react";
import { ArrowRight } from "lucide-react";
import { blogs } from "../assets/data";

const Blogs = () => {
    return (
        <section
            id="blogs"
            className="w-full bg-white px-5 py-12 sm:px-8 md:py-14 lg:px-10"
        >

            <div className="mx-auto max-w-[1440px]">

                {/* Heading */}
                <div className="mb-8">

                    <h2 className="text-[25px] font-semibold tracking-tight text-[#41474b] sm:text-[27px]">
                        Our Expert <span className="font-normal text-[#70c2ca]">Blogs</span>
                    </h2>

                    <p className="mt-3 max-w-[360px] text-[13px] leading-[18px] text-[#858585]">
                        Discover the best deals on top-quality products,
                        Crafted to elevate your everyday experience.
                    </p>

                </div>

                {/* Blog Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

                    {blogs.map((blog, index) => (

                        <article
                            key={index}
                            className="group relative h-[190px] overflow-hidden rounded-[15px] border-[7px] border-[#f0f9fb] bg-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:h-[190px] lg:h-[190px]"
                        >

                            {/* Blog Image */}
                            <img
                                src={blog.image}
                                alt={blog.title}
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Dark Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                            {/* Blog Content */}
                            <div className="absolute inset-x-0 bottom-0 z-10 p-3 sm:p-3.5">

                                <h3 className="line-clamp-2 text-[13px] font-semibold leading-[18px] text-white sm:text-[14px]">
                                    {blog.title}
                                </h3>

                                <p className="mt-1 text-[12px] font-medium text-white/90">
                                    {blog.category}
                                </p>

                                <a
                                    href={`/blog/${index + 1}`}
                                    className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-sm transition hover:bg-[#49c0c9]"
                                >
                                    continue reading
                                    <ArrowRight
                                        size={13}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </a>

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </section >
    );
};

export default Blogs;
