
import React, { useEffect, useState } from "react";
import { ArrowRight, Sparkles, Clock, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

const SectionTitle = ({
    title,
    highlight,
    action,
    link = "/daily-shera-deals",
    countdown = false,
}) => {

    const [now, setNow] = useState(new Date());

    // Countdown target: 12 December 2026, midnight
    const targetDate = new Date("2026-12-12T00:00:00+06:00").getTime();

    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        const updateTime = () => {
            setNow(new Date());

            const difference = targetDate - Date.now();
            setTimeLeft(Math.max(0, difference));
        };

        updateTime();

        const timer = setInterval(updateTime, 1000);

        return () => clearInterval(timer);
    }, []);

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
    const seconds = Math.floor((timeLeft / 1000) % 60);

    const formattedDate = now.toLocaleDateString("en-BD", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });

    const formattedTime = now.toLocaleTimeString("en-BD", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
    });

    return (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

            {/* Section Title */}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                {/* Icon + Title */}
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                        <Sparkles size={21} />
                    </div>

                    <div className="min-w-0">
                        <h2 className="flex flex-wrap items-center gap-2 text-xl font-bold text-gray-900 sm:text-2xl">
                            {title}

                            {highlight && (
                                <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-bold uppercase tracking-wide text-red-500">
                                    {highlight}
                                </span>
                            )}
                        </h2>

                        {action && (
                            <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
                                {action}
                            </p>
                        )}
                    </div>
                </div>

                {/* Current Date & Time */}
                <div className="flex flex-wrap items-center gap-2 sm:ml-auto sm:gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-2.5 py-2 text-xs font-medium text-gray-600 sm:text-sm">
                        <CalendarDays size={15} className="shrink-0 text-teal-600" />
                        <span>{formattedDate}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-2.5 py-2 text-xs font-medium text-gray-600 sm:text-sm">
                        <Clock size={15} className="shrink-0 text-teal-600" />
                        <span className="tabular-nums">{formattedTime}</span>
                    </span>
                </div>
            </div>


            {/* Right Side */}
            <div className="flex flex-wrap items-center gap-3">

                {/* Countdown */}
                {countdown && (
                    <div className="flex  text-4xl items-center gap-2">

                        <span className="hidden text-2xl font-semibold text-red-500 sm:block">
                            Ends In:
                        </span>

                        {[
                            { label: "Days", value: days },
                            { label: "Hrs", value: hours },
                            { label: "Min", value: minutes },
                            { label: "Sec", value: seconds },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="min-w-11 rounded-lg bg-gray-900 px-2 py-2 text-center text-white"
                            >
                                <div className="text-base font-bold tabular-nums">
                                    {String(item.value).padStart(2, "0")}
                                </div>
                                <div className="text-[9px] text-gray-300">
                                    {item.label}
                                </div>
                            </div>
                        ))}

                    </div>
                )}

                {/* View All */}
                <Link
                    to={link}
                    className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-teal-600 px-4 py-2 text-xs font-semibold text-teal-700 transition-all duration-300 hover:bg-teal-600 hover:text-white sm:text-sm"
                >
                    View All
                    <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </Link>

            </div>

        </div>
    );
};

export default SectionTitle;
