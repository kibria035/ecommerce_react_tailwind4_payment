
import React from "react";
import { blogs } from "../assets/data";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";

const Blog = () => {
    const navigate = useNavigate();

    return (
        <section
            id="blogs"
            className="w-full bg-[#f8fafc] px-5 py-16 sm:px-8 lg:px-10"
        >
            <div className="mx-auto max-w-[1440px]">

                {/* Section Heading */}
                <div className="mb-10 flex flex-col items-center text-center">
                    <span className="mb-3 rounded-full bg-[#e5f6f7] px-5 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#49aeb8]">
                        Latest News & Articles
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#202b35] sm:text-4xl">
                        Explore Our{" "}
                        <span className="text-[#49b8c1]">Blogs</span>
                    </h2>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                        Discover the latest trends, helpful tips, product
                        updates and inspiring stories from GMK.
                    </p>

                    <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#04474c] to-[#49c0c9]" />
                </div>

                {/* Blog Cards */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

                    {blogs.slice(0, 4).map((blog) => (
                        <article
                            key={blog.id}
                            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                        >

                            {/* Blog Image */}
                            <div className="relative h-56 overflow-hidden">

                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Image Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70" />

                                {/* Category */}
                                <span className="absolute left-4 top-4 rounded-full bg-[#04474c] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-md">
                                    {blog.category}
                                </span>

                            </div>

                            {/* Blog Content */}
                            <div className="p-5">

                                {/* Date */}
                                <div className="mb-3 flex items-center gap-2 text-xs text-gray-400">
                                    <CalendarDays size={14} className="text-[#49b8c1]" />
                                    <span>{blog.date || "Latest Article"}</span>
                                </div>

                                {/* Title */}
                                <h3 className="mb-3 line-clamp-2 text-lg font-bold leading-7 text-[#263238] transition-colors duration-300 group-hover:text-[#49b8c1]">
                                    {blog.title}
                                </h3>

                                {/* Description */}
                                <p className="line-clamp-3 text-sm leading-6 text-gray-500">
                                    {blog.description ||
                                        "Discover useful information, exciting updates and helpful insights from GMK."}
                                </p>

                                {/* Read More */}
                                <button
                                    onClick={() => navigate(`/blog/${blog.id}`)}
                                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#04474c] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#49c0c9] hover:shadow-lg"
                                >
                                    Continue Reading

                                    <ArrowRight
                                        size={15}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </button>

                            </div>
                        </article>
                    ))}

                </div>

                {/* View All Blogs */}
                <div className="mt-12 flex justify-center">
                    <button
                        onClick={() => navigate("/blogs")}
                        className="group inline-flex items-center gap-3 rounded-full border-2 border-[#04474c] px-7 py-3 text-sm font-semibold text-[#04474c] transition-all duration-300 hover:bg-[#04474c] hover:text-white"
                    >
                        View All Blogs

                        <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </button>
                </div>

            </div>
        </section>
    );
};

export default Blog;
{/* Blog Image */ }
<div className="group relative h-56 overflow-hidden">

    <img
        src={blog.image}
        alt={blog.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
    />

    {/* Dark Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

    {/* Category Badge */}
    <span className="absolute left-4 top-4 rounded-full bg-[#04474c] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-md">
        {blog.category}
    </span>

</div>

Primary

#04474c


Accent

#49c0c9


Background

#f8fafc


Heading

#202b35