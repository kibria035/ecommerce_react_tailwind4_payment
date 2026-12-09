
import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate, Navigate } from "react-router-dom";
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

    if (cartData.length === 0) {
        return <Navigate to="/cart" replace />;
    }

    const handleCard = (e) => {
        setCardDetails({
            ...cardDetails,
            [e.target.name]: e.target.value,
        });
    };

    const handlePayment = (e) => {
        e.preventDefault();

        // Validate demo card details
        if (paymentMethod === "card") {
            const cardNumber = cardDetails.number.replace(/\s/g, "");

            if (
                !cardDetails.holder.trim() ||
                !cardDetails.expiry.trim() ||
                !cardDetails.cvv.trim()
            ) {
                toast.error("Please enter all card information!");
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

            // Demo declined card
            if (cardNumber === "4000000000000002") {
                toast.error("Payment failed! Demo card declined.");
                return;
            }

            // Demo successful card
            if (cardNumber !== "4242424242424242") {
                toast.error("Invalid demo card! Use the test card.");
                return;
            }
        }

        // Create order only after successful demo payment
        const result = placeOrder();

        if (result.success) {
            toast.success("Payment successful! Your order is confirmed.");

            navigate("/order", { replace: true });
        } else {
            toast.error(result.message);
        }
    };

    return (
        <section className="min-h-screen bg-[#f0f9fb] px-4 py-10">
            <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-7">

                {/* PAYMENT FORM */}
                <form
                    onSubmit={handlePayment}
                    className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm"
                >
                    <h1 className="text-2xl font-bold text-gray-800">
                        Payment Details
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Select your payment method.
                    </p>

                    <div className="mt-6 space-y-5">

                        <label className="flex items-center gap-3 cursor-pointer rounded-lg border p-4">
                            <input
                                type="radio"
                                name="payment"
                                value="cod"
                                checked={paymentMethod === "cod"}
                                onChange={() => setPaymentMethod("cod")}
                            />
                            <span className="font-medium">
                                Cash on Delivery
                            </span>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer rounded-lg border p-4">
                            <input
                                type="radio"
                                name="payment"
                                value="card"
                                checked={paymentMethod === "card"}
                                onChange={() => setPaymentMethod("card")}
                            />
                            <span className="font-medium">
                                Debit Card
                            </span>
                        </label>

                        {paymentMethod === "card" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl bg-gray-50 p-5">

                                <input
                                    type="text"
                                    name="number"
                                    placeholder="16-digit Card Number"
                                    maxLength={16}
                                    value={cardDetails.number}
                                    onChange={handleCard}
                                    className="w-full rounded-lg border p-3 outline-none"
                                />

                                <input
                                    type="text"
                                    name="holder"
                                    placeholder="Card Holder Name"
                                    value={cardDetails.holder}
                                    onChange={handleCard}
                                    className="w-full rounded-lg border p-3 outline-none"
                                />

                                <input
                                    type="text"
                                    name="expiry"
                                    placeholder="MM/YY"
                                    maxLength={5}
                                    value={cardDetails.expiry}
                                    onChange={handleCard}
                                    className="w-full rounded-lg border p-3 outline-none"
                                />

                                <input
                                    type="password"
                                    name="cvv"
                                    placeholder="CVV"
                                    maxLength={4}
                                    value={cardDetails.cvv}
                                    onChange={handleCard}
                                    className="w-full rounded-lg border p-3 outline-none"
                                />

                                <div className="md:col-span-2 text-sm text-gray-500">
                                    <p className="font-semibold">
                                        Demo payment details
                                    </p>
                                    <p>Success: 4242424242424242</p>
                                    <p>Expiry: 12/29</p>
                                    <p>CVV: 123</p>
                                    <p className="mt-2">
                                        Declined: 4000000000000002
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="mt-7 w-full rounded-xl bg-[#49c0c9] px-5 py-3.5 font-bold text-white transition hover:bg-[#35aeb7]"
                    >
                        {paymentMethod === "cod"
                            ? "Confirm Order"
                            : "Pay Now"}
                    </button>
                </form>

                {/* ORDER SUMMARY */}
                <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-800">
                        Order Summary
                    </h2>

                    <div className="mt-5 space-y-3">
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
                                    {(Number(item.price) * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 space-y-3 border-t pt-4 text-sm">
                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>{currency}{subtotal.toFixed(2)}</span>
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
        </section>
    );
};

export default Payment;
