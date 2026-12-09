
import React from "react";
import {
    MapPin,
    Mail,
    Phone,
    Send,
    Clock,
    MessageCircle,
} from "lucide-react";

import Breadcrums from "../components/Breadcrums";

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Your message has been submitted successfully!");
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] px-4 py-12 sm:py-16">

            <div className="mx-auto max-w-7xl">

                <Breadcrums />

                {/* Page Heading */}
                <div className="mb-10 mt-6 text-center">
                    <span className="inline-block rounded-full bg-[#e5f6f7] px-5 py-2 text-sm font-semibold text-[#04474c]">
                        Contact Us
                    </span>

                    <h2 className="mt-4 text-3xl font-bold text-[#202b35] sm:text-4xl lg:text-5xl">
                        Get in Touch with{" "}
                        <span className="text-[#49c0c9]">GMK-Eshop</span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                        Have a question or need support? We'd love to hear
                        from you. Our team is always ready to help.
                    </p>
                </div>

                {/* Contact Main Card */}
                <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">

                    <div className="grid grid-cols-1 lg:grid-cols-5">

                        {/* Contact Information */}
                        <div className="relative overflow-hidden bg-[#04474c] p-7 text-white sm:p-10 lg:col-span-2">

                            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#49c0c9]/20" />
                            <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#49c0c9]/20" />

                            <div className="relative z-10">

                                <span className="text-sm font-semibold uppercase tracking-widest text-[#49c0c9]">
                                    Contact Information
                                </span>

                                <h3 className="mt-3 text-3xl font-bold">
                                    Let's Talk
                                </h3>

                                <p className="mt-4 leading-7 text-white/70">
                                    Have a question about our products or
                                    services? Contact us using the information
                                    below.
                                </p>

                                <div className="mt-10 space-y-7">

                                    {/* Address */}
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#49c0c9]">
                                            <MapPin size={23} />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">Our Address</h4>
                                            <p className="mt-1 text-sm leading-6 text-white/70">
                                                Mirpur, Dhaka-1216, Bangladesh
                                            </p>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#49c0c9]">
                                            <Mail size={23} />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">Email Address</h4>
                                            <p className="mt-1 text-sm text-white/70">
                                                support@gmk.com
                                            </p>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#49c0c9]">
                                            <Phone size={23} />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">Phone Number</h4>
                                            <p className="mt-1 text-sm text-white/70">
                                                +880 1912 43210
                                            </p>
                                        </div>
                                    </div>

                                    {/* Working Hours */}
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#49c0c9]">
                                            <Clock size={23} />
                                        </div>

                                        <div>
                                            <h4 className="font-semibold">Working Hours</h4>
                                            <p className="mt-1 text-sm text-white/70">
                                                Saturday - Thursday
                                            </p>
                                            <p className="text-sm text-white/70">
                                                9:00 AM - 8:00 PM
                                            </p>
                                        </div>
                                    </div>

                                </div>

                                {/* Bottom Message */}
                                <div className="mt-12 rounded-2xl border border-white/10 bg-white/10 p-5">
                                    <div className="flex items-center gap-3">
                                        <MessageCircle className="text-[#49c0c9]" size={25} />
                                        <h4 className="font-semibold">
                                            Need Help?
                                        </h4>
                                    </div>

                                    <p className="mt-2 text-sm leading-6 text-white/70">
                                        Send us a message and our support team
                                        will get back to you.
                                    </p>
                                </div>

                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="p-7 sm:p-10 lg:col-span-3">

                            <h3 className="text-2xl font-bold text-[#202b35]">
                                Send Us a Message
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                Fill out the form below and we'll contact you soon.
                            </p>

                            <form onSubmit={handleSubmit} className="mt-8 space-y-6">

                                {/* Name */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                        Your Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter your full name"
                                        required
                                        className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] px-4 py-3.5 text-sm text-[#202b35] outline-none transition focus:border-[#49c0c9] focus:bg-white focus:ring-4 focus:ring-[#49c0c9]/10"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        required
                                        className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] px-4 py-3.5 text-sm text-[#202b35] outline-none transition focus:border-[#49c0c9] focus:bg-white focus:ring-4 focus:ring-[#49c0c9]/10"
                                    />
                                </div>

                                {/* Subject */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                        Subject
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="How can we help you?"
                                        required
                                        className="w-full rounded-xl border border-gray-200 bg-[#f8fafc] px-4 py-3.5 text-sm text-[#202b35] outline-none transition focus:border-[#49c0c9] focus:bg-white focus:ring-4 focus:ring-[#49c0c9]/10"
                                    />
                                </div>

                                {/* Message */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#202b35]">
                                        Your Message
                                    </label>

                                    <textarea
                                        rows="5"
                                        placeholder="Write your message here..."
                                        required
                                        className="w-full resize-none rounded-xl border border-gray-200 bg-[#f8fafc] px-4 py-3.5 text-sm text-[#202b35] outline-none transition focus:border-[#49c0c9] focus:bg-white focus:ring-4 focus:ring-[#49c0c9]/10"
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#04474c] px-6 py-4 font-semibold text-white shadow-lg shadow-[#04474c]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#49c0c9] hover:shadow-xl sm:w-auto"
                                >
                                    Send Message
                                    <Send size={18} />
                                </button>

                            </form>
                        </div>

                    </div>
                </div>

                {/* Bottom Information */}
                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">

                    <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                        <Mail className="mx-auto text-[#49c0c9]" size={30} />
                        <h4 className="mt-3 font-bold text-[#202b35]">
                            Email Support
                        </h4>
                        <p className="mt-2 text-sm text-gray-500">
                            We're happy to answer your questions.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                        <Phone className="mx-auto text-[#49c0c9]" size={30} />
                        <h4 className="mt-3 font-bold text-[#202b35]">
                            Call Us Anytime
                        </h4>
                        <p className="mt-2 text-sm text-gray-500">
                            Speak directly with our support team.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                        <MessageCircle className="mx-auto text-[#49c0c9]" size={30} />
                        <h4 className="mt-3 font-bold text-[#202b35]">
                            Customer Care
                        </h4>
                        <p className="mt-2 text-sm text-gray-500">
                            Your satisfaction is our priority.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Contact;





