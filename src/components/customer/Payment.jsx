import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../context/api/api";

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [phone, setPhone] = useState("");

    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Order ID passed from the order page
    const orderId =
    location.state?.orderId ||
    localStorage.getItem("pendingOrderId");

    useEffect(() => {
        if (orderId) {
            fetchOrder();
        } else {
            setError("No order was selected for payment.");
            setLoading(false);
        }
    }, [orderId]);

    const fetchOrder = async () => {
        try {
            setLoading(true);
            setError("");

            console.log("Fetching order ID:", orderId);

            const response = await api.get(
                `orders/orders/${orderId}/`
            );

            console.log("Order received:", response.data);

            setOrder(response.data);

        } catch (err) {

            console.error(
                "Error fetching order:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.detail ||
                err.response?.data?.error ||
                "Unable to load the order."
            );

        } finally {
            setLoading(false);
        }
    };

    const formatMoney = (amount) => {
        return Number(amount || 0).toLocaleString("en-KE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    };

    const handlePayment = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        if (!order) {
            setError("No order selected.");
            return;
        }

        if (!phone.trim()) {
            setError("Please enter your M-Pesa phone number.");
            return;
        }

        const cleanPhone = phone.trim();

        const phoneRegex =
            /^(?:0?7\d{8}|2547\d{8}|\+2547\d{8})$/;

        if (!phoneRegex.test(cleanPhone)) {
            setError(
                "Please enter a valid Kenyan phone number, e.g. 0712345678."
            );
            return;
        }

        try {
            setPaying(true);

            const response = await api.post(
                "payments/pay-order/",
                {
                    order_id: order.id,
                    phone: phone,
                }
            );

            console.log("M-Pesa response:", response.data);

            setMessage(
                response.data?.CustomerMessage ||
                    response.data?.customerMessage ||
                    "M-Pesa payment request sent. Please check your phone and enter your M-Pesa PIN."
            );

            setPhone("");
        } catch (err) {
            console.error("Payment error:", err);

            setError(
                err.response?.data?.error ||
                    err.response?.data?.detail ||
                    "Unable to initiate M-Pesa payment."
            );
        } finally {
            setPaying(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-amber-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-green-600" />

                    <p className="mt-4 text-gray-600">
                        Loading order...
                    </p>
                </div>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="min-h-screen bg-amber-50 px-6 py-10">
                <div className="mx-auto max-w-2xl">
                    <button
                        onClick={() => navigate(-1)}
                        className="mb-8 inline-flex items-center gap-2 rounded-lg bg-amber-900 px-5 py-3 font-semibold text-white hover:bg-amber-800"
                    >
                        ← Back to Order
                    </button>

                    <div className="rounded-2xl bg-white p-8 text-center shadow-xl">
                        <div className="text-5xl">⚠️</div>

                        <h2 className="mt-4 text-2xl font-bold text-gray-900">
                            Unable to load order
                        </h2>

                        <p className="mt-2 text-gray-600">
                            {error || "No order was selected."}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-amber-50">

            {/* Header */}
            <section className="bg-amber-900 py-8 text-white">
                <div className="mx-auto max-w-5xl px-6">

                    <button
                        onClick={() => navigate(-1)}
                        className="mb-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-amber-900 shadow-md transition hover:bg-amber-50"
                    >
                        ← Back to Order
                    </button>

                    <div className="text-center">
                        <h1 className="text-3xl font-bold sm:text-4xl">
                            Complete Your Order
                        </h1>

                        <p className="mt-2 text-amber-100">
                            Order #{order.id}
                        </p>
                    </div>
                </div>
            </section>

            {/* Main */}
            <main className="mx-auto max-w-2xl px-6 py-10">

                {/* Amount at the top */}
                <div className="mb-6 rounded-2xl bg-white p-6 text-center shadow-xl">

                    <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
                        Amount to Pay
                    </p>

                    <p className="mt-2 text-4xl font-bold text-green-700">
                        KSh {formatMoney(order.total_amount)}
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                        Order #{order.id}
                    </p>
                </div>

                {/* Error */}
                {error && (
                    <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4">
                        <p className="font-medium text-red-700">
                            {error}
                        </p>
                    </div>
                )}

                {/* Success */}
                {message && (
                    <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4">
                        <p className="font-semibold text-green-700">
                            {message}
                        </p>

                        <p className="mt-2 text-sm text-green-600">
                            Check your phone and complete the M-Pesa
                            payment using your PIN.
                        </p>
                    </div>
                )}

                {/* M-Pesa Payment Form */}
                <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">

                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-green-700">
                            M-Pesa Payment
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Enter the phone number that should receive
                            the M-Pesa payment prompt.
                        </p>
                    </div>

                    {/* Amount */}
                    <div className="mb-6 rounded-xl bg-green-50 p-5">
                        <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-700">
                                Order Total
                            </span>

                            <span className="text-2xl font-bold text-green-700">
                                KSh {formatMoney(order.total_amount)}
                            </span>
                        </div>
                    </div>

                    <form onSubmit={handlePayment}>

                        {/* Phone */}
                        <div className="mb-5">
                            <label
                                htmlFor="phone"
                                className="mb-2 block font-medium text-gray-700"
                            >
                                M-Pesa Phone Number
                            </label>

                            <input
                                id="phone"
                                type="tel"
                                value={phone}
                                onChange={(e) =>
                                    setPhone(e.target.value)
                                }
                                placeholder="0712345678"
                                disabled={paying}
                                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-lg outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
                            />

                            <p className="mt-2 text-sm text-gray-500">
                                Example: 0712345678 or 254712345678
                            </p>
                        </div>

                        {/* Pay button */}
                        <button
                            type="submit"
                            disabled={paying}
                            className="w-full rounded-xl bg-green-600 py-4 text-lg font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                        >
                            {paying
                                ? "Sending M-Pesa Prompt..."
                                : `Pay KSh ${formatMoney(
                                      order.total_amount
                                  )}`}
                        </button>

                    </form>

                    {/* Information */}
                    <div className="mt-6 rounded-xl bg-gray-50 p-4">
                        <p className="text-center text-sm text-gray-600">
                            📱 After clicking the button, an M-Pesa
                            prompt will be sent to your phone.
                        </p>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default Payment;