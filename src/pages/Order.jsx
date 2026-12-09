import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link, Navigate } from "react-router-dom";

const Order = () => {
    const { order, currency } = useContext(ShopContext);

    if (!order) {
        return <Navigate to="/cart" replace />;
    }

    return (
        <div className="mx-auto max-w-5xl px-4 py-10">

            {/* SUCCESS MESSAGE */}
            <div className="mb-8 rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl text-white">
                    ✓
                </div>

                <h1 className="text-3xl font-bold text-green-700">
                    Thank You for Your Order!
                </h1>

                <p className="mt-3 text-gray-600">
                    Your order has been successfully placed.
                </p>
            </div>

            {/* ORDER INFORMATION */}
            <div className="rounded-2xl border bg-white p-6 shadow-sm">

                <h2 className="mb-5 text-xl font-bold">
                    Order Information
                </h2>

                <div className="space-y-3 text-sm">
                    <p>
                        <strong>Order Number:</strong> #{order.orderNumber}
                    </p>

                    <p>
                        <strong>Order Date:</strong> {order.orderDate}
                    </p>

                    <p>
                        <strong>Order Status:</strong>{" "}
                        <span className="font-semibold text-green-600">
                            {order.status}
                        </span>
                    </p>

                    <p>
                        <strong>Payment Method:</strong>{" "}
                        {order.paymentMethod}
                    </p>

                    {order.paymentMethod === "Debit Card" && (
                        <>
                            <p>
                                <strong>Card Holder:</strong>{" "}
                                {order.cardHolder}
                            </p>

                            <p>
                                <strong>Card Number:</strong>{" "}
                                **** **** **** {order.cardLast4}
                            </p>

                            <p className="text-xs text-gray-500">
                                Only the last four digits are displayed.
                            </p>
                        </>
                    )}

                    {order.paymentMethod === "Cash on Delivery" && (
                        <p className="font-medium text-blue-600">
                            Please pay when your order is delivered.
                        </p>
                    )}
                </div>

                {/* SHIPPING INFORMATION */}
                <h2 className="mb-4 mt-8 text-xl font-bold">
                    Shipping Information
                </h2>

                <div className="space-y-2 text-gray-600">
                    <p>{order.shippingInformation.address}</p>
                    <p>{order.shippingInformation.city}</p>
                    <p>{order.shippingInformation.zip}</p>
                </div>

                {/* PRODUCTS */}
                <h2 className="mb-4 mt-8 text-xl font-bold">
                    Products Ordered
                </h2>

                <div className="space-y-4">
                    {order.products.map((item, index) => {
                        const image = Array.isArray(item.image)
                            ? item.image[0]
                            : item.image || item.images?.[0];

                        return (
                            <div
                                key={`${item._id}-${index}`}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-gray-50 p-4"
                            >
                                <div className="flex items-center gap-4">
                                    <img
                                        src={image}
                                        alt={item.name || item.title}
                                        className="h-20 w-20 rounded-lg bg-white object-contain"
                                    />

                                    <div>
                                        <p className="font-semibold">
                                            {item.name || item.title}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Quantity: {item.quantity}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Color: {item.color} | Size: {item.size}
                                        </p>
                                    </div>
                                </div>

                                <p className="font-semibold">
                                    {currency}
                                    {(Number(item.price) * Number(item.quantity)).toFixed(2)}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* TOTAL */}
                <div className="mt-8 space-y-3 border-t pt-5">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{currency}{Number(order.subtotal).toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between">
                        <span>Shipping Fee</span>
                        <span>{currency}{Number(order.shippingFee).toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between border-t pt-4 text-xl font-bold">
                        <span>Total</span>
                        <span className="text-green-600">
                            {currency}{Number(order.totalPrice).toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-4">
                <Link
                    to="/order-tracking"
                    className="inline-flex items-center justify-center rounded-full bg-[#04474c] px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#49c0c9] hover:shadow-lg"
                >
                    Order Tracking
                </Link>
                <Link
                    to="/product"
                    className="rounded-full bg-[#49c0c9] px-8 py-3 text-white transition hover:bg-[#35aeb7]"
                >
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
};

export default Order;