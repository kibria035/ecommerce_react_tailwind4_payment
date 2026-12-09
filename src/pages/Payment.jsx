
import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

const Payment = () => {
    const navigate = useNavigate();

    const {
        cartData,
        currency,
        subtotal,
        delivery_charges,
        totalPrice,
        paymentMethod,
        setPaymentMethod,
        placeOrder,
    } = useContext(ShopContext);

    const [cardDetails, setCardDetails] = useState({
        number: "",
        holder: "",
        expiry: "",
        cvv: "",
    });

    const [loading, setLoading] = useState(false);

    const handleCard = (e) => {
        const { name, value } = e.target;

        setCardDetails((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePayment = (e) => {
        e.preventDefault();

        if (loading) return;

        if (!cartData || cartData.length === 0) {
            toast.error("Your shopping cart is empty!");
            return;
        }

        let paymentInfo = {
            paymentMethod: "Cash on Delivery",
            cardLast4: "",
            cardHolder: "",
        };

        // Debit card validation
        if (paymentMethod === "card") {
            const cardNumber = cardDetails.number.replace(/\s/g, "");

            if (
                !cardDetails.holder.trim() ||
                !cardDetails.expiry.trim() ||
                !cardDetails.cvv.trim()
            ) {
                toast.error("Please complete all card information!");
                return;
            }

            if (!/^\d{16}$/.test(cardNumber)) {
                toast.error("Card number must contain 16 digits!");
                return;
            }

            if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiry)) {
                toast.error("Enter expiry in MM/YY format!");
                return;
            }

            if (!/^\d{3,4}$/.test(cardDetails.cvv)) {
                toast.error("Please enter a valid CVV!");
                return;
            }

            // Demo card validation only
            if (cardNumber === "4000000000000002") {
                toast.error("Demo card declined. Please try another card.");
                return;
            }

            if (cardNumber !== "4242424242424242") {
                toast.error("Invalid demo card. Please use the test card.");
                return;
            }

            paymentInfo = {
                paymentMethod: "Debit Card",
                cardLast4: cardNumber.slice(-4),
                cardHolder: cardDetails.holder.trim(),
            };
        }

        setLoading(true);

        try {
            // Create order using ShopContext
            const result = placeOrder(paymentInfo);

            if (!result || !result.success) {
                toast.error(
                    result?.message || "Unable to place your order."
                );
                setLoading(false);
                return;
            }

            toast.success(
                paymentInfo.paymentMethod === "Cash on Delivery"
                    ? "Order placed successfully! Cash on Delivery selected."
                    : "Payment successful! Your order is confirmed."
            );

            // Navigate to the order confirmation page
            navigate("/order", { replace: true });
        } catch (error) {
            console.error("Order error:", error);
            toast.error("Something went wrong. Please try again.");
            setLoading(false);
        }
    };

    if (!cartData || cartData.length === 0) {
        return (
            <div className="mx-auto max-w-xl px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-gray-800">
                    Your cart is empty
                </h2>
                <Link
                    to="/collection"
                    className="mt-6 inline-block rounded-lg bg-[#49c0c9] px-6 py-3 font-semibold text-white"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <section className="min-h-screen bg-[#f0f9fb] px-4 py-10">
            <div className="mx-auto max-w-5xl">

                {/* THREE CHECKOUT STEPS */}
                <div className="mb-8 flex items-center justify-center">
                    {[
                        { number: 1, label: "Cart" },
                        { number: 2, label: "Details" },
                        { number: 3, label: "Payment" },
                    ].map((step, index) => (
                        <React.Fragment key={step.number}>
                            <div className="flex flex-col items-center">
                                <div
                                    className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-white ${step.number <= 3
                                            ? "bg-[#49c0c9]"
                                            : "bg-gray-300"
                                        }`}
                                >
                                    {step.number}
                                </div>
                                <span className="mt-2 text-sm font-semibold text-[#279da7]">
                                    {step.label}
                                </span>
                            </div>

                            {index !== 2 && (
                                <div className="mx-3 mb-6 h-1 w-16 rounded bg-[#49c0c9] sm:w-28" />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">

                    {/* PAYMENT FORM */}
                    <form
                        onSubmit={handlePayment}
                        className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2"
                    >
                        <h1 className="text-2xl font-bold text-gray-800">
                            Payment Details
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Select your preferred payment method.
                        </p>

                        <div className="mt-6 space-y-4">

                            {/* CASH ON DELIVERY */}
                            <label
                                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${paymentMethod === "cod"
                                        ? "border-[#49c0c9] bg-[#49c0c9]/10"
                                        : "border-gray-200 hover:border-gray-400"
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="payment"
                                    value="cod"
                                    checked={paymentMethod === "cod"}
                                    onChange={() => setPaymentMethod("cod")}
                                    className="accent-[#49c0c9]"
                                />

                                <div>
                                    <p className="font-semibold text-gray-800">
                                        Cash on Delivery
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Pay when your order arrives.
                                    </p>
                                </div>
                            </label>

                            {/* DEBIT CARD */}
                            <label
                                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${paymentMethod === "card"
                                        ? "border-[#49c0c9] bg-[#49c0c9]/10"
                                        : "border-gray-200 hover:border-gray-400"
                                    }`}
                            >
                                <input
                                    type="radio"
                                    name="payment"
                                    value="card"
                                    checked={paymentMethod === "card"}
                                    onChange={() => setPaymentMethod("card")}
                                    className="accent-[#49c0c9]"
                                />

                                <div>
                                    <p className="font-semibold text-gray-800">
                                        Debit / Credit Card
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Pay using your demo card details.
                                    </p>
                                </div>
                            </label>

                            {/* CARD FIELDS */}
                            {paymentMethod === "card" && (
                                <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-5 md:grid-cols-2">
                                    <input
                                        type="text"
                                        name="number"
                                        placeholder="16-digit Card Number"
                                        maxLength={16}
                                        inputMode="numeric"
                                        value={cardDetails.number}
                                        onChange={handleCard}
                                        className="rounded-lg border p-3 outline-none focus:border-[#49c0c9] md:col-span-2"
                                    />

                                    <input
                                        type="text"
                                        name="holder"
                                        placeholder="Card Holder Name"
                                        value={cardDetails.holder}
                                        onChange={handleCard}
                                        className="rounded-lg border p-3 outline-none focus:border-[#49c0c9] md:col-span-2"
                                    />

                                    <input
                                        type="text"
                                        name="expiry"
                                        placeholder="MM/YY"
                                        maxLength={5}
                                        value={cardDetails.expiry}
                                        onChange={handleCard}
                                        className="rounded-lg border p-3 outline-none focus:border-[#49c0c9]"
                                    />

                                    <input
                                        type="password"
                                        name="cvv"
                                        placeholder="CVV"
                                        maxLength={4}
                                        value={cardDetails.cvv}
                                        onChange={handleCard}
                                        className="rounded-lg border p-3 outline-none focus:border-[#49c0c9]"
                                    />

                                    <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800 md:col-span-2">
                                        <p className="font-bold">
                                            Demo Card Information
                                        </p>
                                        <p>Card: 4242424242424242</p>
                                        <p>Expiry: 12/29</p>
                                        <p>CVV: 123</p>
                                        <p className="mt-2">
                                            Declined card: 4000000000000002
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-7 w-full rounded-xl bg-[#49c0c9] px-5 py-3.5 font-bold text-white transition hover:bg-[#35aeb7] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading
                                ? "Processing..."
                                : paymentMethod === "cod"
                                    ? "Confirm Order"
                                    : "Pay Now"}
                        </button>
                    </form>

                    {/* ORDER SUMMARY */}
                    <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-800">
                            Order Summary
                        </h2>

                        <div className="mt-5 space-y-4">
                            {cartData.map((item) => (
                                <div
                                    key={`${item._id}-${item.color}-${item.size}`}
                                    className="flex justify-between gap-3 text-sm"
                                >
                                    <span className="text-gray-600">
                                        {item.name || item.title} × {item.quantity}
                                    </span>

                                    <span className="font-semibold">
                                        {currency}
                                        {(
                                            Number(item.price) *
                                            Number(item.quantity)
                                        ).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-5 space-y-3 border-t pt-4 text-sm">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>
                                    {currency}{subtotal.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>
                                    {delivery_charges === 0
                                        ? "Free"
                                        : `${currency}${delivery_charges.toFixed(2)}`}
                                </span>
                            </div>

                            <div className="flex justify-between border-t pt-4 text-lg font-bold">
                                <span>Total</span>
                                <span className="text-[#49c0c9]">
                                    {currency}{totalPrice.toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Payment;
