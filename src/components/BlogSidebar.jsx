
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Folder,
  Clock,
  Tag,
  ArrowRight,
} from "lucide-react";

const BlogSidebar = ({
  blogs = [],
  recentPosts = [],
  categories = [],
  tags = [],
  onSearch,
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.(searchTerm.trim());
  };

  return (
    <aside className="w-full lg:w-1/3">
      <div className="space-y-7">

        {/* Search */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-[#202b35] mb-5">
            Search Blogs
          </h3>

          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles..."
              className="w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#49c0c9] focus:ring-2 focus:ring-[#49c0c9]/20"
            />

            <button
              type="submit"
              aria-label="Search blogs"
              className="shrink-0 rounded-xl bg-[#04474c] px-4 text-white hover:bg-[#49c0c9] transition"
            >
              <Search size={19} />
            </button>
          </form>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-[#202b35] mb-5 flex items-center gap-2">
            <Folder className="text-[#49c0c9]" size={20} />
            Categories
          </h3>

          <ul className="space-y-3">
            {categories.map((category) => {
              const count = blogs.filter(
                (blog) => blog.category === category
              ).length;

              return (
                <li key={category}>



                  <Link
                    to="/blog"
                    className="flex justify-between items-center text-sm text-gray-600 hover:text-[#04474c] transition"
                  >
                    <span className="flex items-center gap-2">
                      <ArrowRight size={14} className="text-[#49c0c9]" />
                      {category}
                    </span>

                    <span className="bg-[#e5f6f7] text-[#04474c] px-3 py-1 rounded-full text-xs font-semibold">
                      {count}
                    </span>
                  </Link>

                </li>
              );
            })}
          </ul>
        </div>

        {/* Recent Posts */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-[#202b35] mb-5 flex items-center gap-2">
            <Clock className="text-[#49c0c9]" size={20} />
            Recent Posts
          </h3>

          <div className="space-y-5">
            {recentPosts.map((post) => (
              <div key={post.id} className="flex gap-4 group">
                <Link to={`/blog/${post.id}`} className="shrink-0">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-20 h-20 object-cover rounded-xl group-hover:scale-105 transition duration-300"
                  />
                </Link>

                <div className="min-w-0">
                  <Link
                    to={`/blog/${post.id}`}
                    className="text-sm font-semibold text-[#202b35] leading-6 hover:text-[#49c0c9] transition line-clamp-2"
                  >
                    {post.title}
                  </Link>

                  <time className="block text-xs text-gray-400 mt-2">
                    {post.date
                      ? new Date(post.date).toLocaleDateString("en-US")
                      : "Recent post"}
                  </time>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-[#202b35] mb-5 flex items-center gap-2">
            <Tag className="text-[#49c0c9]" size={20} />
            Tags
          </h3>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag}
                to={`/tag/${encodeURIComponent(tag)}`}
                className="px-4 py-2 rounded-full bg-[#e5f6f7] text-[#04474c] text-xs font-medium hover:bg-[#04474c] hover:text-white transition"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </aside>
  );
};

export default BlogSidebar;
