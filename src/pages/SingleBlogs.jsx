
import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { blogs } from "../assets/data";

import CommentForm from "../components/CommentForm";
import BlogComments from "../components/BlogComments";
import BlogSidebar from "../components/BlogSidebar";
import Breadcrums from "../components/Breadcrums";

import {
    CalendarDays,
    UserRound,
    MessageCircle,
    ArrowLeft,
    Tag,
} from "lucide-react";

const SingleBlogs = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Find current blog
    const blog = blogs.find((b) => String(b.id) === String(id));

    // Sidebar data
    const categories = [...new Set(blogs.map((b) => b.category).filter(Boolean))];

    const recentPosts = [...blogs]
        .filter((b) => String(b.id) !== String(id))
        .slice(-5)
        .reverse();

    const tags = [
        ...new Set(blogs.flatMap((b) => b.tags || [])),
    ];

    // Search blog by title
    const handleSearch = (query) => {
        if (!query.trim()) return;

        const matchedBlog = blogs.find((b) =>
            b.title?.toLowerCase().includes(query.toLowerCase())
        );

        if (matchedBlog) {
            navigate(`/blog/${matchedBlog.id}`);
        } else {
            alert("No matching blog found.");
        }
    };

    if (!blog) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-3xl font-bold text-[#04474c] mb-3">
                    Blog Not Found
                </h2>
                <p className="text-gray-500 mb-6">
                    Sorry, the blog you are looking for does not exist.
                </p>
                <Link
                    to="/blogs"
                    className="bg-[#04474c] text-white px-6 py-3 rounded-full hover:bg-[#49c0c9] transition"
                >
                    Back to Blogs
                </Link>
            </div>
        );
    }

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 mt-20">
            <Breadcrums
                paths={[
                    { name: "Blogs", link: "/blogs" },
                ]}
                title={blog.title}
            />

            <div className="flex flex-col lg:flex-row gap-10 mt-8">

                {/* Blog Content */}
                <div className="w-full lg:w-2/3 min-w-0">
                    <article className="bg-white">

                        <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full max-h-[480px] object-cover rounded-2xl mb-7"
                        />

                        <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500 mb-5">
                            <span className="flex items-center gap-2">
                                <UserRound size={16} className="text-[#49c0c9]" />
                                {blog.name || "GMK-Eshop"}
                            </span>

                            <span className="flex items-center gap-2">
                                <CalendarDays size={16} className="text-[#49c0c9]" />
                                {blog.date || "Recent"}
                            </span>

                            <span className="flex items-center gap-2">
                                <MessageCircle size={16} className="text-[#49c0c9]" />
                                {blog.Comments ?? 0} Comments
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-[#202b35] leading-tight mb-6">
                            {blog.title}
                        </h1>

                        <div className="w-20 h-1 bg-[#49c0c9] rounded-full mb-7" />

                        <div className="prose prose-lg max-w-none text-gray-600 leading-8">
                            <p>{blog.description}</p>

                            {blog.quote && (
                                <blockquote className="border-l-4 border-[#49c0c9] bg-[#e5f6f7] px-6 py-4 rounded-r-xl text-[#04474c]">
                                    {blog.quote}
                                </blockquote>
                            )}

                            {blog.description1 && (
                                <>
                                    {blog.image1 && (
                                        <img
                                            src={blog.image1}
                                            alt={`${blog.title} illustration`}
                                            className="w-full rounded-xl my-7"
                                        />
                                    )}

                                    <p>{blog.description1}</p>
                                </>
                            )}
                        </div>

                        {/* Category and Tags */}
                        <div className="mt-10 border-y border-gray-100 py-5 flex flex-wrap gap-4 items-center text-sm">
                            <span className="flex items-center gap-2 text-[#04474c] font-semibold">
                                <Tag size={16} />
                                Category:
                            </span>

                            <span className="bg-[#e5f6f7] text-[#04474c] px-4 py-2 rounded-full">
                                {blog.category || "General"}
                            </span>

                            {blog.tags?.map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-gray-100 text-gray-600 px-4 py-2 rounded-full"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <Link
                            to="/blogs"
                            className="inline-flex items-center gap-2 mt-8 text-[#04474c] font-semibold hover:text-[#49c0c9] transition"
                        >
                            <ArrowLeft size={18} />
                            Back to Blogs
                        </Link>
                    </article>

                    {/* Comments */}
                    <BlogComments />

                    {/* Comment Form */}
                    <CommentForm />
                </div>

                {/* Sidebar */}
                <BlogSidebar
                    blogs={blogs}
                    recentPosts={recentPosts}
                    categories={categories}
                    tags={tags}
                    onSearch={handleSearch}
                />

            </div>
        </main>
    );
};

export default SingleBlogs;
