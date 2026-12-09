
import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogs } from "../assets/data";
import { ArrowLeft } from "lucide-react";

const BlogDetails = () => {
    const { id } = useParams();

    const blog = blogs.find(
        (item) => String(item._id) === String(id)
    );

    if (!blog) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#f0f9fb]">
                <h2 className="text-2xl font-bold text-[#41474b]">
                    Blog Not Found
                </h2>
                <Link
                    to="/"
                    className="mt-5 rounded-full bg-[#49c0c9] px-6 py-3 text-white"
                >
                    Back Home
                </Link>
            </div>
        );
    }

    return (
        <section className="min-h-screen bg-white px-5 py-12">
            <div className="mx-auto max-w-5xl">

                <Link
                    to="/#home"
                    className="mb-7 inline-flex items-center gap-2 text-sm text-[#49c0c9]"
                >
                    <ArrowLeft size={18} />
                    Back Home
                </Link>

                <img
                    src={blog.image}
                    alt={blog.title}
                    className="h-[250px] w-full rounded-2xl object-cover sm:h-[450px]"
                />

                <h1 className="mt-7 text-3xl font-bold text-[#41474b]">
                    {blog.title}
                </h1>

                <p className="mt-3 text-sm text-[#49c0c9]">
                    {blog.category}
                </p>

                <p className="mt-6 whitespace-pre-line text-base leading-8 text-[#858585]">
                    {blog.description}
                </p>

            </div>
        </section>
    );
};

export default BlogDetails;

