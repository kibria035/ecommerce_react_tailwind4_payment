
import React, { useContext } from "react";
import { Link } from "react-router-dom";

import {
    ArrowLeft,
    ArrowRight,
    Minus,
    Plus,
    Trash2,
    ShoppingBag,
    Truck,
    ShieldCheck,
} from "lucide-react";

import { ShopContext } from "../context/ShopContext";

const Cart = () => {
    const {
        cartData,
        currency,
        subtotal,
        delivery_charges,
        totalPrice,
        getCartCount,
        updateQuantity,
    } = useContext(ShopContext);

    // Increase quantity
    const increaseQuantity = (id, color, size, quantity) => {
        updateQuantity(id, color, size, quantity + 1);
    };

    // Decrease quantity
    const decreaseQuantity = (id, color, size, quantity) => {
        if (quantity > 1) {
            updateQuantity(id, color, size, quantity - 1);
        }
    };

    // Remove product
    const removeItem = (id, color, size) => {
        updateQuantity(id, color, size, 0);
    };

    // Empty cart
    if (!cartData || cartData.length === 0) {
        return (
            <section className="flex min-h-[75vh] items-center justify-center bg-[#f0f9fb] px-5 py-12">
                <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#e8f7f8] text-[#49c0c9]">
                        <ShoppingBag size={35} />
                    </div>

                    <h2 className="mt-5 text-2xl font-bold text-[#41474b]">
                        Your Cart Is Empty
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-[#858585]">
                        Looks like you haven't added anything to your cart yet.
                        Discover our latest collection and find your favorite products.
                    </p>

                    <Link
                        to="/collection"
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#49c0c9] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#35aeb7]"
                    >
                        Continue Shopping
                        <ArrowRight size={17} />
                    </Link>

                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-[#f0f9fb] px-4 py-10 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-[1250px]">

                {/* Page Heading */}
                <div className="mb-8">

                    <Link
                        to="/collection"
                        className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#858585] transition hover:text-[#49c0c9]"
                    >
                        <ArrowLeft size={17} />
                        Continue Shopping
                    </Link>

                    <h1 className="text-3xl font-bold text-[#41474b]">
                        Shopping{" "}
                        <span className="font-normal text-[#49c0c9]">
                            Cart
                        </span>
                    </h1>

                    <p className="mt-2 text-sm text-[#858585]">
                        You have {getCartCount()} items in your shopping cart.
                    </p>

                </div>

                {/* Cart Layout */}
                <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_350px]">

                    {/* Cart Products */}
                    <div className="space-y-4">

                        {cartData.map((item) => (

                            <div
                                key={`${item._id}-${item.color}-${item.size}`}
                                className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                            >

                                {/* Product Image */}
                                <div className="h-28 w-full shrink-0 overflow-hidden rounded-lg bg-[#d3d3d5] sm:w-28">

                                    <img
                                        src={item.image || item.images?.[0]}
                                        alt={item.name || item.title}
                                        className="h-full w-full object-cover"
                                    />

                                </div>

                                {/* Product Information */}
                                <div className="min-w-0 flex-1">

                                    <h3 className="truncate text-base font-semibold text-[#41474b]">
                                        {item.name || item.title}
                                    </h3>

                                    <p className="mt-2 text-sm text-[#858585]">
                                        Color:{" "}
                                        <span className="font-medium text-[#41474b]">
                                            {item.color}
                                        </span>
                                    </p>

                                    <p className="mt-1 text-sm text-[#858585]">
                                        Size:{" "}
                                        <span className="font-medium text-[#41474b]">
                                            {item.size}
                                        </span>
                                    </p>

                                    <p className="mt-2 text-base font-bold text-[#49c0c9]">
                                        {currency}{Number(item.price).toFixed(2)}
                                    </p>

                                    <p className="mt-1 text-xs text-[#858585]">
                                        Item Total: {currency}
                                        {(Number(item.price) * item.quantity).toFixed(2)}
                                    </p>

                                </div>

                                {/* Quantity and Remove */}
                                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">

                                    {/* Quantity */}
                                    <div className="flex h-10 items-center overflow-hidden rounded-lg border border-[#dcebed]">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                decreaseQuantity(
                                                    item._id,
                                                    item.color,
                                                    item.size,
                                                    item.quantity
                                                )
                                            }
                                            aria-label="Decrease quantity"
                                            className="flex h-full w-10 items-center justify-center text-[#41474b] transition hover:bg-[#e8f7f8] hover:text-[#49c0c9]"
                                        >
                                            <Minus size={15} />
                                        </button>

                                        <span className="flex h-full min-w-10 items-center justify-center border-x border-[#dcebed] text-sm font-semibold text-[#41474b]">
                                            {item.quantity}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                increaseQuantity(
                                                    item._id,
                                                    item.color,
                                                    item.size,
                                                    item.quantity
                                                )
                                            }
                                            aria-label="Increase quantity"
                                            className="flex h-full w-10 items-center justify-center text-[#41474b] transition hover:bg-[#e8f7f8] hover:text-[#49c0c9]"
                                        >
                                            <Plus size={15} />
                                        </button>

                                    </div>

                                    {/* Remove */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeItem(
                                                item._id,
                                                item.color,
                                                item.size
                                            )
                                        }
                                        className="flex items-center gap-1 text-xs font-medium text-red-400 transition hover:text-red-600"
                                    >
                                        <Trash2 size={15} />
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* Order Summary */}
                    <div className="rounded-xl bg-white p-6 shadow-sm lg:sticky lg:top-6">

                        <h2 className="text-xl font-bold text-[#41474b]">
                            Order Summary
                        </h2>

                        <div className="my-5 border-t border-gray-100" />

                        {/* Total Items */}
                        <div className="flex justify-between text-sm text-[#858585]">
                            <span>Total Items</span>
                            <span className="font-semibold text-[#41474b]">
                                {getCartCount()}
                            </span>
                        </div>

                        {/* Subtotal */}
                        <div className="mt-4 flex justify-between text-sm text-[#858585]">
                            <span>Subtotal</span>
                            <span className="font-semibold text-[#41474b]">
                                {currency}{subtotal.toFixed(2)}
                            </span>
                        </div>

                        {/* Shipping */}
                        <div className="mt-4 flex justify-between text-sm text-[#858585]">
                            <span>Shipping</span>
                            <span className="font-semibold text-[#41474b]">
                                {delivery_charges === 0
                                    ? "Free"
                                    : `${currency}${delivery_charges.toFixed(2)}`
                                }
                            </span>
                        </div>

                        <div className="my-5 border-t border-gray-100" />

                        {/* Total */}
                        <div className="flex justify-between">

                            <span className="text-base font-bold text-[#41474b]">
                                Total
                            </span>

                            <span className="text-xl font-bold text-[#49c0c9]">
                                {currency}{totalPrice.toFixed(2)}
                            </span>

                        </div>

                        {/* Proceed to Order Place */}
                        <Link
                            to="/place-order"
                            className="w-full flex items-center justify-center gap-2 bg-[#04474c] text-white py-3.5 px-6 rounded-xl font-semibold text-sm hover:bg-[#49c0c9] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                        >
                            Proceed to Checkout
                            <ArrowRight size={18} />
                        </Link>

                        {/* Trust Information */}
                        <div className="mt-6 space-y-3 border-t border-gray-100 pt-5 text-xs text-[#858585]">

                            <p className="flex items-center gap-2">
                                <Truck size={17} className="text-[#49c0c9]" />
                                Free delivery on orders over $500
                            </p>

                            <p className="flex items-center gap-2">
                                <ShieldCheck size={17} className="text-[#49c0c9]" />
                                Secure shopping experience
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Cart;
