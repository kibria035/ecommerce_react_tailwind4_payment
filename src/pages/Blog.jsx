
import React from "react";
import { blogs } from "../assets/data";
import { useNavigate } from "react-router-dom";
import Breadcrums from "../components/Breadcrums";
import {
    ArrowRight,
    CalendarDays,
    BookOpen,
} from "lucide-react";

const Blog = () => {
    const navigate = useNavigate();

    return (
        <section
            id="blogs"
            className="min-h-screen w-full bg-[#f8fafc] px-5 py-12 sm:px-8 lg:px-10"
        >
            <div className="mx-auto max-w-[1440px]">

                {/* Breadcrumb */}
                <Breadcrums
                    paths={[
                        { name: "Blogs", link: "/blogs" }
                    ]}
                    title="Our Blogs"
                />

                {/* Section Heading */}
                <div className="mb-10 mt-8 flex flex-col items-start text-left">

                    <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e5f6f7] px-5 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#49aeb8]">
                        <BookOpen size={15} />
                        Latest News & Articles
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-[#202b35] sm:text-4xl">
                        Explore Our{" "}
                        <span className="text-[#49b8c1]">Blogs</span>
                    </h2>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                        Discover the latest trends, helpful tips, product
                        updates and inspiring stories from GMK.
                    </p>

                    <div className="mt-5 h-1 w-96 rounded-full bg-gradient-to-r from-[#04474c] to-[#49c0c9]" />
                </div>

                {/* Blog Count */}
                <div className="mb-6 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-[#202b35]">
                        Latest Articles
                    </h3>

                    <span className="rounded-full bg-[#e5f6f7] px-4 py-2 text-xs font-semibold text-[#04474c]">
                        {blogs.length} Articles
                    </span>
                </div>

                {/* Blog Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                    {blogs.slice(0, 15).map((blog) => (

                        <article
                            key={blog.id}
                            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                        >

                            {/* Image */}
                            <div className="group relative h-56 overflow-hidden">

                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                                {/* Category */}
                                <span className="absolute left-4 top-4 rounded-full bg-[#04474c] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-md">
                                    {blog.category}
                                </span>

                            </div>

                            {/* Blog Content */}
                            <div className="p-5">

                                {/* Date */}
                                <div className="mb-3 flex items-center gap-2 text-xs text-gray-400">
                                    <CalendarDays
                                        size={14}
                                        className="text-[#49b8c1]"
                                    />
                                    <span>
                                        {blog.date || "Latest Article"}
                                    </span>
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

                                {/* Continue Reading */}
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

                {/* Empty State */}
                {blogs.length === 0 && (
                    <div className="rounded-2xl bg-white py-20 text-center shadow-sm">
                        <BookOpen
                            size={45}
                            className="mx-auto mb-4 text-[#49c0c9]"
                        />
                        <h3 className="text-xl font-bold text-[#202b35]">
                            No Blogs Found
                        </h3>
                        <p className="mt-2 text-sm text-gray-500">
                            New articles will be available soon.
                        </p>
                    </div>
                )}

            </div>
        </section>
    );
};

export default Blog;
