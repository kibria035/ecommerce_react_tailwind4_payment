
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    Package,
    Truck,
    CheckCircle2,
    Clock,
    MapPin,
    ShoppingBag,
    ArrowLeft,
    ArrowRight,
    CreditCard,
    CalendarDays,
    ClipboardList,
} from "lucide-react";

const trackingSteps = [
    {
        title: "Order Placed",
        description: "Your order has been received.",
        icon: ClipboardList,
    },
    {
        title: "Confirmed",
        description: "Your order has been confirmed.",
        icon: CheckCircle2,
    },
    {
        title: "Shipped",
        description: "Your package is on its way.",
        icon: Package,
    },
    {
        title: "Out for Delivery",
        description: "Your package is arriving soon.",
        icon: Truck,
    },
    {
        title: "Delivered",
        description: "Your order has been delivered.",
        icon: CheckCircle2,
    },
];

const OrderTracking = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Receive the actual order from the previous page
    const order = location.state?.order;

    if (!order) {
        return (
            <section className="min-h-[70vh] flex items-center justify-center px-4 py-20">
                <div className="max-w-md text-center">
                    <div className="w-20 h-20 mx-auto rounded-full bg-[#e5f6f7] flex items-center justify-center mb-5">
                        <Package size={38} className="text-[#04474c]" />
                    </div>

                    <h2 className="text-2xl font-bold text-[#202b35] mb-3">
                        No Order Found
                    </h2>

                    <p className="text-gray-500 mb-6">
                        Please open your order from the order confirmation page to track
                        its delivery.
                    </p>

                    <Link
                        to="/myorders"
                        className="inline-flex items-center gap-2 bg-[#04474c] text-white px-6 py-3 rounded-xl hover:bg-[#49c0c9] transition"
                    >
                        My Orders <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        );
    }

    const products = order.products || order.items || (
        order.product ? [order.product] : []
    );

    const status = String(order.status || "Processing").toLowerCase();

    const statusIndex = trackingSteps.findIndex(
        (step) => step.title.toLowerCase() === status
    );

    const currentStep = statusIndex === -1 ? 0 : statusIndex;

    const totalAmount =
        order.totalAmount ?? order.total ?? order.amount ?? 0;

    const orderNumber = order.orderNumber || order.orderId || order.id || "N/A";

    const orderDate = order.createdAt || order.date;

    const isCancelled = status === "cancelled";

    return (
        <main className="min-h-screen bg-[#f8fafc] pt-28 pb-16 px-4">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm text-[#49c0c9] font-semibold mb-2">
                            GMK-ESHOP / ORDER TRACKING
                        </p>

                        <h1 className="text-3xl md:text-4xl font-bold text-[#202b35]">
                            Track Your Order
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Follow your package from order confirmation to delivery.
                        </p>
                    </div>

                    <Link
                        to="/myorders"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#04474c] hover:text-[#49c0c9] transition"
                    >
                        <ArrowLeft size={17} />
                        My Orders
                    </Link>
                </div>

                {/* Order Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-11 h-11 rounded-xl bg-[#e5f6f7] flex items-center justify-center">
                                <ClipboardList className="text-[#04474c]" />
                            </div>
                            <span className="text-sm text-gray-500">Order Number</span>
                        </div>
                        <h3 className="text-xl font-bold text-[#202b35] break-all">
                            #{orderNumber}
                        </h3>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-11 h-11 rounded-xl bg-[#e5f6f7] flex items-center justify-center">
                                <CreditCard className="text-[#04474c]" />
                            </div>
                            <span className="text-sm text-gray-500">Total Amount</span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#04474c]">
                            ${Number(totalAmount).toFixed(2)}
                        </h3>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-11 h-11 rounded-xl bg-[#e5f6f7] flex items-center justify-center">
                                <CalendarDays className="text-[#04474c]" />
                            </div>
                            <span className="text-sm text-gray-500">Order Date</span>
                        </div>
                        <h3 className="text-lg font-bold text-[#202b35]">
                            {orderDate
                                ? new Date(orderDate).toLocaleDateString("en-US")
                                : "Not available"}
                        </h3>
                    </div>

                </div>

                {/* Tracking Progress */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-9 mb-8">
                    <div className="flex flex-wrap justify-between items-center gap-3 mb-9">
                        <div>
                            <h2 className="text-xl md:text-2xl font-bold text-[#202b35]">
                                Delivery Progress
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">
                                Your current order status
                            </p>
                        </div>

                        <span
                            className={`px-4 py-2 rounded-full text-sm font-semibold ${isCancelled
                                    ? "bg-red-100 text-red-600"
                                    : "bg-[#e5f6f7] text-[#04474c]"
                                }`}
                        >
                            {order.status || "Processing"}
                        </span>
                    </div>

                    {isCancelled ? (
                        <div className="bg-red-50 text-red-600 rounded-xl p-5">
                            Your order has been cancelled.
                        </div>
                    ) : (
                        <div className="relative">
                            <div className="hidden md:block absolute top-6 left-[10%] right-[10%] h-1 bg-gray-200" />

                            <div
                                className="hidden md:block absolute top-6 left-[10%] h-1 bg-[#49c0c9] transition-all duration-500"
                                style={{
                                    width: `${(currentStep / (trackingSteps.length - 1)) * 80}%`,
                                }}
                            />

                            <div className="relative grid grid-cols-1 md:grid-cols-5 gap-7 md:gap-3">
                                {trackingSteps.map((step, index) => {
                                    const Icon = step.icon;
                                    const completed = index <= currentStep;

                                    return (
                                        <div
                                            key={step.title}
                                            className="flex md:flex-col items-center md:text-center gap-4 md:gap-3"
                                        >
                                            <div
                                                className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center z-10 ${completed
                                                        ? "bg-[#04474c] text-white"
                                                        : "bg-gray-100 text-gray-400"
                                                    }`}
                                            >
                                                <Icon size={21} />
                                            </div>

                                            <div>
                                                <h4
                                                    className={`font-semibold text-sm ${completed
                                                            ? "text-[#04474c]"
                                                            : "text-gray-400"
                                                        }`}
                                                >
                                                    {step.title}
                                                </h4>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    {completed ? "Completed" : "Pending"}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Product Details */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="text-xl font-bold text-[#202b35] mb-6 flex items-center gap-2">
                            <ShoppingBag className="text-[#49c0c9]" />
                            Ordered Products
                        </h2>

                        {products.length > 0 ? (
                            <div className="space-y-5">
                                {products.map((product, index) => {
                                    const name =
                                        product.name ||
                                        product.productName ||
                                        product.title ||
                                        "Product";

                                    const quantity = Number(product.quantity || 1);

                                    const price = Number(
                                        product.price || product.amount || 0
                                    );

                                    const image =
                                        product.image || product.thumbnail;

                                    return (
                                        <div
                                            key={product.id || product._id || index}
                                            className="flex items-center gap-4 border-b border-gray-100 pb-5 last:border-0 last:pb-0"
                                        >
                                            {image ? (
                                                <img
                                                    src={image}
                                                    alt={name}
                                                    className="w-20 h-20 rounded-xl object-cover bg-gray-50"
                                                />
                                            ) : (
                                                <div className="w-20 h-20 rounded-xl bg-[#e5f6f7] flex items-center justify-center">
                                                    <Package className="text-[#04474c]" />
                                                </div>
                                            )}

                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-semibold text-[#202b35]">
                                                    {name}
                                                </h3>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    Quantity: {quantity}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    Unit price: ${price.toFixed(2)}
                                                </p>
                                            </div>

                                            <p className="font-bold text-[#04474c]">
                                                ${(price * quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-gray-500">
                                Product details are not available.
                            </p>
                        )}
                    </div>

                    {/* Order Information */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
                        <h2 className="text-xl font-bold text-[#202b35] mb-6">
                            Order Information
                        </h2>

                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Order ID</span>
                                <span className="font-semibold text-[#202b35]">
                                    #{orderNumber}
                                </span>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Payment</span>
                                <span className="font-semibold text-[#04474c]">
                                    {order.paymentMethod || "Not specified"}
                                </span>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Payment Status</span>
                                <span className="font-semibold text-[#04474c]">
                                    {order.paymentStatus || "Pending"}
                                </span>
                            </div>

                            <div className="flex justify-between gap-3">
                                <span className="text-gray-500">Delivery Status</span>
                                <span className="font-semibold text-[#04474c]">
                                    {order.status || "Processing"}
                                </span>
                            </div>

                            <div className="border-t border-gray-100 pt-4">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-[#202b35]">
                                        Total Amount
                                    </span>
                                    <span className="text-xl font-bold text-[#04474c]">
                                        ${Number(totalAmount).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {order.shippingAddress && (
                            <div className="mt-6 pt-5 border-t border-gray-100">
                                <h3 className="font-semibold text-[#202b35] flex items-center gap-2 mb-3">
                                    <MapPin size={17} className="text-[#49c0c9]" />
                                    Delivery Address
                                </h3>

                                <p className="text-sm text-gray-500 leading-6">
                                    {typeof order.shippingAddress === "string"
                                        ? order.shippingAddress
                                        : [
                                            order.shippingAddress.address,
                                            order.shippingAddress.city,
                                            order.shippingAddress.postalCode,
                                        ]
                                            .filter(Boolean)
                                            .join(", ")}
                                </p>
                            </div>
                        )}
                    </div>

                </div>

                {/* Bottom Button */}
                <div className="mt-8 flex flex-wrap gap-4">
                    <button
                        onClick={() => navigate("/myorders")}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#04474c] text-[#04474c] font-semibold hover:bg-[#e5f6f7] transition"
                    >
                        <ArrowLeft size={17} />
                        Back to My Orders
                    </button>

                    <Link
                        to="/collection"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#04474c] text-white font-semibold hover:bg-[#49c0c9] transition"
                    >
                        Continue Shopping
                        <ArrowRight size={17} />
                    </Link>
                </div>

            </div>
        </main>
    );
};

export default OrderTracking;
