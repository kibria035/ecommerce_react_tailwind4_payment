
import React, { useState } from "react";
import {
    ArrowRight,
    Flame,
    Play,
    Video,
    X,
} from "lucide-react";

import bg from "../assets/bg.png";
import img1_mobile from "../assets/img1_mobile.jpg";
import bannervideo from "../assets/bannervideo.mp4";

const Hero = () => {
    const [videoOpen, setVideoOpen] = useState(false);

    return (
        <>
            <section
                id="home"
                className="relative min-h-[500px] w-full overflow-hidden bg-[#bce8ed] sm:min-h-[700px] lg:min-h-[calc(100vh-68px)]"
            >

                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src={bg}
                        alt="Fashion background"
                        className="h-full w-full object-cover object-center"
                    />
                </div>

                {/* Background Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#bce8ed]/95 via-[#bce8ed]/75 to-transparent" />

                <div className="relative z-10 mx-auto min-h-[650px] max-w-[1440px] px-5 sm:min-h-[700px] sm:px-8 md:px-10 lg:min-h-[calc(100vh-68px)]">

                    {/* Promotional Card */}
                    <div className="absolute left-5 top-7 w-[165px] rounded-[15px] bg-white p-[9px] shadow-sm sm:left-8 sm:top-9 sm:w-[190px] md:left-10 md:w-[208px]">

                        <div className="relative h-[110px] overflow-hidden rounded-[17px] bg-[#c9b7a7] sm:h-[130px] md:h-[145px]">


                            <img
                                src={img1_mobile}
                                alt="Fashion collection"
                                className="h-full w-full object-cover"
                            />

                            {/* Play Button */}
                            <button
                                type="button"
                                onClick={() => setVideoOpen(true)}
                                aria-label="Play fashion video"
                                className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#49c0c9] text-white shadow-md transition hover:scale-110"
                            >
                                <Play size={15} fill="white" />
                            </button>

                        </div>

                        {/* Card Description */}
                        <p className="mt-2 text-[9px] leading-[13px] text-[#858585] sm:text-[10px] sm:leading-[14px] md:text-[11px] md:leading-[15px]">

                            <strong className="font-bold text-[#686868]">
                                UNLOCK
                            </strong>{" "}

                            your best look, one click at a time, Your style upgrade starts
                            here, shop today!

                        </p>

                    </div>


                    {/* Hero Content */}
                    <div className="absolute bottom-9 left-5 right-5 max-w-[690px] sm:bottom-12 sm:left-8 sm:right-8 md:bottom-10 md:left-10 md:right-auto lg:bottom-[100px]">

                        {/* Subtitle */}
                        <div className="mb-2 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide text-[#64bdc3] sm:text-[14px] md:text-[15px]">

                            MODERN COLLECTION

                            <Flame
                                size={18}
                                fill="#64bdc3"
                                strokeWidth={1.5}
                            />

                        </div>

                        {/* Heading */}
                        <h1 className="max-w-[680px] text-[32px] font-medium leading-[1.2] tracking-[-1.2px] text-[#41474b] sm:text-[40px] md:text-[45px] lg:text-[48px] lg:leading-[1.28]">

                            Every Click Brings You Closer

                            <br className="hidden sm:block" />

                            To Perfection Shop Now!

                        </h1>

                        {/* CTA Button */}
                        <a
                            href="#collection"
                            className="mt-5 inline-flex items-center gap-3 rounded-full bg-white py-[5px] pl-[16px] pr-[5px] text-[10px] font-medium text-[#454545] shadow-sm transition-all duration-300 hover:shadow-lg sm:pl-[18px] sm:text-[11px]"
                        >

                            Check Our modern Collection

                            <span className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-[#49c0c9] text-white transition hover:bg-[#35aeb7] sm:h-[37px] sm:w-[37px]">

                                <ArrowRight size={20} />

                            </span>

                        </a>

                    </div>

                </div>

            </section >


            {/* ================= VIDEO MODAL ================= */}
            {
                videoOpen && (
                    <div
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 sm:p-6"
                        onClick={() => setVideoOpen(false)}
                    >

                        <div
                            className="relative w-full max-w-[850px] overflow-hidden rounded-xl bg-black shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >

                            {/* Close Button */}
                            <button
                                type="button"
                                onClick={() => setVideoOpen(false)}
                                aria-label="Close video"
                                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-[#49c0c9]"
                            >
                                <X size={22} />
                            </button>

                            {/* Responsive MP4 Video */}
                            <video
                                src={bannervideo}
                                controls
                                autoPlay
                                playsInline
                                className="aspect-video max-h-[80vh] w-full object-contain"
                            >
                                Your browser does not support HTML5 video.
                            </video>

                        </div>

                    </div>
                )
            }

        </>
    );
};

export default Hero;
