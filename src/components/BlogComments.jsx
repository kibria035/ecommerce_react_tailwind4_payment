
import React from "react";
import {
    MessageCircle,
    Reply,
    CalendarDays,
} from "lucide-react";

import testimonials1 from "../assets/testimonials/testimonials-1.jpg";
import testimonials2 from "../assets/testimonials/testimonials-2.jpg";
import testimonials3 from "../assets/testimonials/testimonials-3.jpg";
import testimonials4 from "../assets/testimonials/testimonials-4.jpg";
import testimonials5 from "../assets/testimonials/testimonials-5.jpg";
import testimonials6 from "../assets/testimonials/testimonials-6.jpg";

const comments = [
    {
        id: 1,
        name: "Georgia Reader",
        avatar: testimonials1,
        date: "01 Jan, 2022",
        text: "Et rerum totam nisi. Molestiae vel quam dolorum vel voluptatem et et. Est ad aut sapiente quis molestiae est qui cum soluta.\nVero aut rerum vel. Rerum quos laboriosam placeat ex qui. Sint qui facilis et.",
        replies: [],
    },
    {
        id: 2,
        name: "Aron Alvarado",
        avatar: testimonials2,
        date: "01 Jan, 2022",
        text: "Ipsam tempora sequi voluptatem quis sapiente non. Autem itaque eveniet saepe. Officiis illo ut beatae.",
        replies: [
            {
                id: 3,
                name: "Lynda Small",
                avatar: testimonials3,
                date: "01 Jan, 2022",
                text: "Enim ipsa eum fugiat fuga repellat. Commodi quo quo dicta. Est ullam aspernatur ut vitae quia mollitia id non.",
                replies: [
                    {
                        id: 4,
                        name: "Sianna Ramsay",
                        avatar: testimonials4,
                        date: "01 Jan, 2022",
                        text: "Et dignissimos impedit nulla et quo distinctio ex nemo. Omnis quia dolores cupiditate et.",
                        replies: [],
                    },
                ],
            },
        ],
    },
    {
        id: 5,
        name: "Nolan Davidson",
        avatar: testimonials5,
        date: "01 Jan, 2022",
        text: "Distinctio nesciunt rerum reprehenderit sed. Iste omnis eius repellendus quia nihil ut accusantium tempore.",
        replies: [],
    },
    {
        id: 6,
        name: "Kay Duggan",
        avatar: testimonials6,
        date: "01 Jan, 2022",
        text: "Dolorem atque aut. Omnis doloremque blanditiis quia eum porro quis ut velit tempore.",
        replies: [],
    },
];

const Comment = ({ comment, level = 0 }) => (
    <div className={`${level > 0 ? "ml-4 sm:ml-8 border-l-2 border-[#49c0c9]/30 pl-4" : ""}`}>
        <div className="flex gap-4">
            <img
                src={comment.avatar}
                alt={comment.name}
                className="w-12 h-12 rounded-full object-cover shrink-0 ring-2 ring-[#49c0c9]/20"
            />

            <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                    <h5 className="font-semibold text-[#202b35]">
                        {comment.name}
                    </h5>

                    <button
                        type="button"
                        onClick={() => document.getElementById("comment-form")?.scrollIntoView({ behavior: "smooth" })}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#04474c] hover:text-[#49c0c9] transition"
                    >
                        <Reply size={15} />
                        Reply
                    </button>
                </div>

                <time className="flex items-center gap-1 text-xs text-gray-400 mt-1 mb-3">
                    <CalendarDays size={13} />
                    {comment.date}
                </time>

                <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">
                    {comment.text}
                </p>
            </div>
        </div>

        {comment.replies?.length > 0 && (
            <div className="mt-5 space-y-5">
                {comment.replies.map((reply) => (
                    <Comment
                        key={reply.id}
                        comment={reply}
                        level={level + 1}
                    />
                ))}
            </div>
        )}
    </div>
);

const BlogComments = () => {
    const totalComments = (items) =>
        items.reduce(
            (total, item) => total + 1 + totalComments(item.replies || []),
            0
        );

    return (
        <section id="blog-comments" className="py-10">
            <div className="border-b border-gray-200 pb-5 mb-6">
                <h4 className="flex items-center gap-2 text-2xl font-bold text-[#202b35]">
                    <MessageCircle className="text-[#49c0c9]" />
                    {totalComments(comments)} Comments
                </h4>
            </div>

            <div className="space-y-8">
                {comments.map((comment) => (
                    <Comment key={comment.id} comment={comment} />
                ))}
            </div>
        </section>
    );
};

export default BlogComments;
