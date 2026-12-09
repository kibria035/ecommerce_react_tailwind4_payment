
import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import { useNavigate, Navigate, Link } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    UserRound,
    MapPin,
    ShoppingBag,
} from "lucide-react";

const OrderPlace = () => {
    const navigate = useNavigate();

    const {
        cartData,
        currency,
        subtotal,
        totalPrice,
        delivery_charges,

        billingInfo,
        setBillingInfo,

        shippingInfo,
        setShippingInfo,

        billingToggle,
        setBillingToggle,

        shippingToggle,
        setShippingToggle,
    } = useContext(ShopContext);

    // Redirect to cart if empty
    if (!cartData || cartData.length === 0) {
        return <Navigate to="/cart" replace />;
    }

    // Handle billing input
    const handleBilling = (e) => {
        const { name, value } = e.target;

        setBillingInfo((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle shipping input
    const handleShipping = (e) => {
        const { name, value } = e.target;

        setShippingInfo((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Validate billing and shipping
    const handleContinuePayment = (e) => {
        e.preventDefault();

        // Billing validation
        if (
            !billingInfo.name.trim() ||
            !billingInfo.email.trim() ||
            !billingInfo.phone.trim()
        ) {
            toast.error("Please complete billing information!");
            setBillingToggle(true);
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(billingInfo.email)) {
            toast.error("Please enter a valid email address!");
            setBillingToggle(true);
            return;
        }

        // Shipping validation
        if (
            !shippingInfo.address.trim() ||
            !shippingInfo.city.trim() ||
            !shippingInfo.zip.trim()
        ) {
            toast.error("Please complete shipping information!");
            setShippingToggle(true);
            return;
        }

        // Go to separate payment page
        navigate("/payment");
    };

    return (
        <section className="min-h-screen bg-[#f0f9fb] px-4 py-10 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-[1250px]">

                {/* PAGE HEADING */}

                <div className="mb-8">

                    <Link
                        to="/cart"
                        className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#49c0c9]"
                    >
                        <ArrowLeft size={17} />
                        Back to Cart
                    </Link>

                    <h1 className="text-3xl font-bold text-[#41474b]">
                        Checkout{" "}
                        <span className="font-normal text-[#49c0c9]">
                            Information
                        </span>
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Complete your billing and shipping details.
                    </p>

                </div>

                {/* CHECKOUT STEPS */}

                <div className="mb-8 grid grid-cols-3 gap-3">

                    <div className="rounded-xl border-2 border-[#49c0c9] bg-white p-3 text-center">
                        <span className="text-sm font-bold text-[#49c0c9]">
                            01
                        </span>
                        <p className="mt-1 text-xs font-semibold text-gray-700 sm:text-sm">
                            Information
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-3 text-center">
                        <span className="text-sm font-bold text-gray-400">
                            02
                        </span>
                        <p className="mt-1 text-xs font-semibold text-gray-500 sm:text-sm">
                            Payment
                        </p>
                    </div>

                    <div className="rounded-xl border bg-white p-3 text-center">
                        <span className="text-sm font-bold text-gray-400">
                            03
                        </span>
                        <p className="mt-1 text-xs font-semibold text-gray-500 sm:text-sm">
                            Confirmation
                        </p>
                    </div>

                </div>

                <form onSubmit={handleContinuePayment}>

                    <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_350px]">

                        {/* LEFT SECTION */}

                        <div className="space-y-6">

                            {/* BILLING INFORMATION */}

                            <div className="rounded-2xl border bg-white p-5 shadow-sm">

                                <div
                                    onClick={() =>
                                        setBillingToggle(!billingToggle)
                                    }
                                    className="mb-4 flex cursor-pointer items-center justify-between"
                                >

                                    <div className="flex items-center gap-3">

                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8f7f8] text-[#49c0c9]">
                                            <UserRound size={20} />
                                        </div>

                                        <div>
                                            <h2 className="text-lg font-bold text-[#41474b]">
                                                Billing Information
                                            </h2>

                                            <p className="text-xs text-gray-500">
                                                Enter your personal details
                                            </p>
                                        </div>

                                    </div>

                                    <span className="text-xl text-[#49c0c9]">
                                        {billingToggle ? "⌃" : "⌄"}
                                    </span>

                                </div>

                                {billingToggle && (

                                    <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 md:grid-cols-2">

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-600">
                                                Full Name
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Enter your name"
                                                value={billingInfo.name}
                                                onChange={handleBilling}
                                                autoComplete="name"
                                                className="w-full rounded-lg border bg-white p-3 text-sm outline-none transition focus:border-[#49c0c9]"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-600">
                                                Email Address
                                            </label>

                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Enter your email"
                                                value={billingInfo.email}
                                                onChange={handleBilling}
                                                autoComplete="email"
                                                className="w-full rounded-lg border bg-white p-3 text-sm outline-none transition focus:border-[#49c0c9]"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="mb-2 block text-sm font-medium text-gray-600">
                                                Phone Number
                                            </label>

                                            <input
                                                type="tel"
                                                name="phone"
                                                placeholder="Enter your phone number"
                                                value={billingInfo.phone}
                                                onChange={handleBilling}
                                                autoComplete="tel"
                                                className="w-full rounded-lg border bg-white p-3 text-sm outline-none transition focus:border-[#49c0c9]"
                                            />
                                        </div>

                                    </div>
                                )}

                            </div>

                            {/* SHIPPING INFORMATION */}

                            <div className="rounded-2xl border bg-white p-5 shadow-sm">

                                <div
                                    onClick={() =>
                                        setShippingToggle(!shippingToggle)
                                    }
                                    className="mb-4 flex cursor-pointer items-center justify-between"
                                >

                                    <div className="flex items-center gap-3">

                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8f7f8] text-[#49c0c9]">
                                            <MapPin size={20} />
                                        </div>

                                        <div>
                                            <h2 className="text-lg font-bold text-[#41474b]">
                                                Shipping Information
                                            </h2>

                                            <p className="text-xs text-gray-500">
                                                Enter your delivery address
                                            </p>
                                        </div>

                                    </div>

                                    <span className="text-xl text-[#49c0c9]">
                                        {shippingToggle ? "⌃" : "⌄"}
                                    </span>

                                </div>

                                {shippingToggle && (

                                    <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 md:grid-cols-2">

                                        <div className="md:col-span-2">
                                            <label className="mb-2 block text-sm font-medium text-gray-600">
                                                Full Address
                                            </label>

                                            <input
                                                type="text"
                                                name="address"
                                                placeholder="Enter your full address"
                                                value={shippingInfo.address}
                                                onChange={handleShipping}
                                                autoComplete="street-address"
                                                className="w-full rounded-lg border bg-white p-3 text-sm outline-none transition focus:border-[#49c0c9]"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-600">
                                                City
                                            </label>

                                            <input
                                                type="text"
                                                name="city"
                                                placeholder="Enter city"
                                                value={shippingInfo.city}
                                                onChange={handleShipping}
                                                autoComplete="address-level2"
                                                className="w-full rounded-lg border bg-white p-3 text-sm outline-none transition focus:border-[#49c0c9]"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-600">
                                                Zip Code
                                            </label>

                                            <input
                                                type="text"
                                                name="zip"
                                                placeholder="Enter zip code"
                                                value={shippingInfo.zip}
                                                onChange={handleShipping}
                                                autoComplete="postal-code"
                                                className="w-full rounded-lg border bg-white p-3 text-sm outline-none transition focus:border-[#49c0c9]"
                                            />
                                        </div>

                                    </div>
                                )}

                            </div>

                            {/* CONTINUE BUTTON */}

                            <div className="flex flex-col justify-between gap-4 sm:flex-row">

                                <Link
                                    to="/cart"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                                >
                                    <ArrowLeft size={17} />
                                    Back to Cart
                                </Link>

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#49c0c9] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#35aeb7]"
                                >
                                    Continue to Payment
                                    <ArrowRight size={17} />
                                </button>

                            </div>

                        </div>

                        {/* RIGHT SECTION - ORDER SUMMARY */}

                        <div className="lg:sticky lg:top-24">

                            <div className="rounded-2xl border bg-white p-5 shadow-sm">

                                <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-[#41474b]">
                                    <ShoppingBag
                                        size={21}
                                        className="text-[#49c0c9]"
                                    />
                                    Order Summary
                                </h2>

                                {/* PRODUCTS */}

                                <div className="max-h-[400px] space-y-4 overflow-y-auto">

                                    {cartData.map((item, index) => (

                                        <div
                                            key={`${item._id}-${item.color}-${item.size}-${index}`}
                                            className="flex items-center gap-3 border-b border-gray-100 pb-4"
                                        >

                                            <img
                                                src={item.image || item.images?.[0]}
                                                alt={item.name || item.title}
                                                className="h-16 w-16 rounded-lg bg-gray-100 object-contain"
                                            />

                                            <div className="min-w-0 flex-1">

                                                <h3 className="truncate text-sm font-semibold text-[#41474b]">
                                                    {item.name || item.title}
                                                </h3>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    {item.color} / {item.size}
                                                </p>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    Quantity: {item.quantity}
                                                </p>

                                            </div>

                                            <p className="text-sm font-semibold text-[#41474b]">
                                                {currency}
                                                {(Number(item.price) * item.quantity).toFixed(2)}
                                            </p>

                                        </div>

                                    ))}

                                </div>

                                {/* PRICE SUMMARY */}

                                <div className="mt-5 space-y-4">

                                    <div className="flex justify-between text-sm text-gray-500">
                                        <span>Subtotal</span>

                                        <span className="font-semibold text-[#41474b]">
                                            {currency}{subtotal.toFixed(2)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between text-sm text-gray-500">
                                        <span>Shipping Fee</span>

                                        <span className="font-semibold text-[#41474b]">
                                            {delivery_charges === 0
                                                ? "Free"
                                                : `${currency}${delivery_charges.toFixed(2)}`}
                                        </span>
                                    </div>

                                    <div className="border-t border-gray-100 pt-4">

                                        <div className="flex justify-between">
                                            <span className="text-base font-bold text-[#41474b]">
                                                Total
                                            </span>

                                            <span className="text-xl font-bold text-[#49c0c9]">
                                                {currency}{totalPrice.toFixed(2)}
                                            </span>
                                        </div>

                                    </div>

                                </div>

                                {/* DELIVERY MESSAGE */}

                                <div className="mt-6 rounded-xl bg-[#e8f7f8] p-4 text-center text-xs text-[#359da5]">
                                    Secure checkout and reliable delivery.
                                </div>

                            </div>

                        </div>

                    </div>

                </form>

            </div>

        </section>
    );
};

export default OrderPlace;
