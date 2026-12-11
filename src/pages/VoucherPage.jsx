
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    ArrowLeft,
    TicketPercent,
    ChevronDown,
    ChevronUp,
    Check,
    Home,
} from "lucide-react";

const megaVouchers = [
    { id: 1, discount: "10% OFF", title: "Fashion | Health & Beauty", minSpend: 249, date: "11/12/2026 - 20/12/2026" },
    { id: 2, discount: "8% OFF", title: "Upto Tk.50 Off", minSpend: 349, date: "11/12/2026 - 20/12/2026" },
    { id: 3, discount: "8% OFF", title: "Upto Tk.150 Off", minSpend: 749, date: "11/12/2026 - 20/12/2026" },
    { id: 4, discount: "8% OFF", title: "Upto Tk.400 Off", minSpend: 1499, date: "11/12/2026 - 20/12/2026" },
    { id: 5, discount: "12% OFF", title: "Electronics & Accessories", minSpend: 1999, date: "11/12/2026 - 20/12/2026" },
];

const shippingVouchers = [
    { id: 6, discount: "৳45", title: "Selected Sellers", minSpend: 99, date: "01/12/2026 - 31/12/2026", quantity: "x2" },
    { id: 7, discount: "৳60", title: "Save on Delivery", minSpend: 199, date: "01/12/2026 - 31/12/2026", quantity: "x2" },
    { id: 8, discount: "৳80", title: "Free Delivery", minSpend: 399, date: "01/12/2026 - 31/12/2026", quantity: "x2" },
];

function VoucherCard({ voucher, shipping = false, collected, onCollect }) {
    return (
        <div className="relative flex min-h-[165px] w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">

            {/* Discount Area */}
            <div className="relative flex w-[38%] shrink-0 flex-col items-center justify-center border-r border-dashed border-gray-200 px-2 text-center">

                <span className={`absolute left-0 top-0 rounded-br-xl rounded-tl-xl px-2 py-1 text-[10px] font-bold text-white ${shipping
                        ? "bg-teal-500"
                        : "bg-gradient-to-r from-orange-500 to-pink-600"
                    }`}>
                    {shipping ? "FREE" : "GMK VOUCHER"}
                </span>

                <h2 className={`mt-4 text-xl font-extrabold sm:text-2xl ${shipping ? "text-teal-500" : "text-pink-600"
                    }`}>
                    {voucher.discount}
                </h2>

                <p className="mt-2 text-[10px] text-gray-600 sm:text-xs">
                    Min. Spend
                </p>

                <strong className="text-xs text-gray-800">
                    ৳{voucher.minSpend}
                </strong>
            </div>

            {/* Voucher Details */}
            <div className="relative flex min-w-0 flex-1 flex-col justify-between p-3">

                <div className={`pointer-events-none absolute right-1 top-1 text-sm font-black opacity-[0.06] sm:text-lg ${shipping ? "text-teal-600" : "text-pink-600"
                    }`}>
                    GMK-SHOP
                </div>

                {voucher.quantity && (
                    <span className="absolute right-0 top-0 rounded-bl-lg bg-teal-500 px-2 py-1 text-[10px] font-bold text-white">
                        {voucher.quantity}
                    </span>
                )}

                <span className={`absolute right-2 top-6 text-[10px] ${shipping ? "text-teal-600" : "text-pink-600"
                    }`}>
                    T&C
                </span>

                <h3 className="relative z-10 pr-5 text-sm font-bold leading-snug text-gray-800 sm:text-base">
                    {voucher.title}
                </h3>

                <div className="mt-3 space-y-2">
                    <p className="text-[9px] text-gray-500 sm:text-[11px]">
                        {voucher.date}
                    </p>

                    <button
                        onClick={() => onCollect(voucher.id)}
                        disabled={collected}
                        className={`flex w-full items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-bold text-white transition sm:text-sm ${collected
                                ? "cursor-not-allowed bg-gray-400"
                                : shipping
                                    ? "bg-teal-500 hover:bg-teal-600"
                                    : "bg-pink-600 hover:bg-pink-700"
                            }`}
                    >
                        {collected ? (
                            <>
                                <Check size={14} />
                                Collected
                            </>
                        ) : shipping ? (
                            `Collect ${voucher.quantity || ""}`
                        ) : (
                            "Collect"
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function VoucherPage() {
    const navigate = useNavigate();

    const [collected, setCollected] = useState([]);
    const [showAll, setShowAll] = useState(false);

    const collectVoucher = (id) => {
        setCollected((prev) =>
            prev.includes(id) ? prev : [...prev, id]
        );
    };

    const collectAll = (vouchers) => {
        setCollected((prev) => [
            ...new Set([...prev, ...vouchers.map((v) => v.id)]),
        ]);
    };

    const visibleVouchers = showAll
        ? megaVouchers
        : megaVouchers.slice(0, 4);

    return (
        <main className="min-h-screen w-full bg-[#f7f7fa] pb-10">

            {/* Header */}
            <header className="sticky top-0 z-30 flex min-h-[72px] items-center justify-between bg-orange-500 px-3 text-black shadow-sm sm:px-7">

                <div className="flex items-center gap-2 sm:gap-3">

                    <button
                        onClick={() => navigate("/")}
                        aria-label="Go homepage"
                        className="rounded-full p-2 transition hover:bg-orange-400"
                    >
                        <ArrowLeft size={25} />
                    </button>

                    <h1 className="text-xl font-extrabold sm:text-3xl">
                        GMK-shop
                    </h1>

                    <span className="hidden text-lg font-semibold sm:block">
                        | Voucher Center
                    </span>
                </div>

                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-1 rounded-lg bg-white/90 px-3 py-2 text-xs font-bold text-orange-600 transition hover:bg-white sm:px-4 sm:text-sm"
                >
                    <Home size={17} />
                    <span>Go Homepage</span>
                </button>
            </header>

            <div className="mx-auto max-w-[1400px] space-y-7 px-3 py-5 sm:px-6">

                {/* Mega Saving Vouchers */}
                <section className="rounded-2xl bg-gradient-to-r from-pink-50 to-white p-4 sm:p-5">

                    <div className="mb-6 flex items-center justify-between gap-2">

                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-pink-100 bg-pink-500 text-white sm:h-12 sm:w-12">
                                <TicketPercent size={23} />
                            </div>

                            <h2 className="text-base font-extrabold text-gray-900 sm:text-2xl">
                                Mega Saving Vouchers
                            </h2>
                        </div>

                        <button
                            onClick={() => collectAll(megaVouchers)}
                            className="shrink-0 rounded-lg border border-pink-400 bg-white px-3 py-2 text-xs font-bold text-pink-600 transition hover:bg-pink-50 sm:px-5 sm:text-sm"
                        >
                            Collect all
                        </button>
                    </div>

                    <h3 className="mb-4 text-base font-bold text-gray-800 sm:text-xl">
                        Platform Wide GMK-shop Vouchers
                    </h3>

                    {/* Responsive Grid: 2 / 3 / 4 */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">

                        {visibleVouchers.map((voucher) => (
                            <VoucherCard
                                key={voucher.id}
                                voucher={voucher}
                                collected={collected.includes(voucher.id)}
                                onCollect={collectVoucher}
                            />
                        ))}

                    </div>

                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="mt-6 flex w-full items-center justify-center gap-2 py-3 text-sm font-semibold text-gray-600 transition hover:text-pink-600 sm:text-base"
                    >
                        {showAll ? "View less" : "View more"}

                        {showAll ? (
                            <ChevronUp size={19} />
                        ) : (
                            <ChevronDown size={19} />
                        )}
                    </button>
                </section>

                {/* Free Shipping Vouchers */}
                <section className="rounded-2xl bg-gradient-to-r from-teal-50 via-white to-cyan-50 p-4 sm:p-5">

                    <div className="mb-6 flex items-center justify-between gap-2">

                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-teal-100 bg-teal-500 text-white sm:h-12 sm:w-12">
                                🚚
                            </div>

                            <h2 className="text-base font-extrabold text-gray-900 sm:text-2xl">
                                Free Shipping Vouchers
                            </h2>
                        </div>

                        <button
                            onClick={() => collectAll(shippingVouchers)}
                            className="shrink-0 rounded-lg border border-teal-400 bg-white px-3 py-2 text-xs font-bold text-teal-600 transition hover:bg-teal-50 sm:px-5 sm:text-sm"
                        >
                            Collect all
                        </button>
                    </div>

                    {/* Responsive Grid: 2 / 3 / 4 */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">

                        {shippingVouchers.map((voucher) => (
                            <VoucherCard
                                key={voucher.id}
                                voucher={voucher}
                                shipping
                                collected={collected.includes(voucher.id)}
                                onCollect={collectVoucher}
                            />
                        ))}

                    </div>
                </section>

            </div>
        </main>
    );
}
