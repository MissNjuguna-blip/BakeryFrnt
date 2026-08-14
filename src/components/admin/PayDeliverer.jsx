import React, { useEffect, useMemo, useState } from "react";
import api from "../context/api/api";

const COMMISSION_RATE = 0.20;

const PayDeliverer = () => {
    const [deliverers, setDeliverers] = useState([]);
    const [orders, setOrders] = useState([]);

    const [selectedDelivererId, setSelectedDelivererId] = useState("");

    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // ==========================================
    // LOAD DELIVERERS + ORDERS
    // ==========================================

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError("");

                const [deliverersResponse, ordersResponse] =
                    await Promise.all([
                        api.get("admin/deliverer"),
                        api.get("orders/orders"),
                    ]);

                console.log("Deliverers:", deliverersResponse.data);
                console.log("Orders:", ordersResponse.data);

                const deliverersData = deliverersResponse.data;
                const ordersData = ordersResponse.data;

                setDeliverers(
                    Array.isArray(deliverersData)
                        ? deliverersData
                        : deliverersData.results || []
                );

                setOrders(
                    Array.isArray(ordersData)
                        ? ordersData
                        : ordersData.results || []
                );

            } catch (err) {
                console.error("Failed to load payment data:", err);

                setError(
                    err.response?.data?.error ||
                    err.response?.data?.detail ||
                    "Unable to load deliverers and orders."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // ==========================================
    // SELECTED DELIVERER
    // ==========================================

    const selectedDeliverer = useMemo(() => {
        return deliverers.find(
            (deliverer) =>
                String(deliverer.id) === String(selectedDelivererId)
        );
    }, [deliverers, selectedDelivererId]);

    // ==========================================
    // DELIVERER'S COMPLETED ORDERS
    // ==========================================

    const completedOrders = useMemo(() => {
        if (!selectedDelivererId) {
            return [];
        }

        return orders.filter((order) => {

            const belongsToDeliverer =
                String(order.deliverer) ===
                String(selectedDelivererId);

            const completed =
                order.status === "delivered";

            return belongsToDeliverer && completed;
        });

    }, [orders, selectedDelivererId]);

    // ==========================================
    // TOTAL VALUE OF COMPLETED ORDERS
    // ==========================================

    const completedOrderTotal = useMemo(() => {
        return completedOrders.reduce(
            (total, order) => {
                return total + Number(order.total_amount || 0);
            },
            0
        );
    }, [completedOrders]);

    // ==========================================
    // DELIVERER PAYMENT = 20%
    // ==========================================

    const amountToPay = useMemo(() => {
        return completedOrderTotal * COMMISSION_RATE;
    }, [completedOrderTotal]);

    // ==========================================
    // FORMAT MONEY
    // ==========================================

    const formatMoney = (amount) => {
        return Number(amount || 0).toLocaleString("en-KE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    };

    // ==========================================
    // PAY DELIVERER
    // ==========================================

    const handlePayDeliverer = async () => {

        setError("");
        setMessage("");

        if (!selectedDeliverer) {
            setError("Please select a deliverer.");
            return;
        }

        if (completedOrders.length === 0) {
            setError(
                "This deliverer has no completed orders to calculate payment from."
            );
            return;
        }

        if (amountToPay <= 0) {
            setError("The amount to pay must be greater than zero.");
            return;
        }

        const confirmed = window.confirm(
            `Pay ${selectedDeliverer.name} KSh ${formatMoney(
                amountToPay
            )} for ${completedOrders.length} completed order(s)?`
        );

        if (!confirmed) {
            return;
        }

        try {
            setPaying(true);

            const paymentData = {
                deliverer_id: selectedDeliverer.id,
                amount: amountToPay,
            };

            console.log("Sending deliverer payment:", paymentData);

            const response = await api.post(
                "payments/pay-deliverer/",
                paymentData
            );

            console.log(
                "Deliverer payment response:",
                response.data
            );

            setMessage(
                response.data?.CustomerMessage ||
                response.data?.customerMessage ||
                `Payment of KSh ${formatMoney(
                    amountToPay
                )} has been sent to ${selectedDeliverer.name}.`
            );

        } catch (err) {

            console.error(
                "Deliverer payment error:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.error ||
                err.response?.data?.detail ||
                "Failed to initiate deliverer payment."
            );

        } finally {
            setPaying(false);
        }
    };

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="text-center">

                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-green-600" />

                    <p className="mt-4 text-gray-600">
                        Loading deliverers and orders...
                    </p>

                </div>
            </div>
        );
    }

    // ==========================================
    // UI
    // ==========================================

    return (
        <div className="mx-auto max-w-5xl p-6">

            {/* HEADER */}

            <div className="mb-8">

                <h1 className="text-3xl font-bold text-gray-900">
                    Pay Deliverer
                </h1>

                <p className="mt-2 text-gray-500">
                    Deliverers receive 20% of the value of their
                    completed orders.
                </p>

            </div>

            {/* ERROR */}

            {error && (
                <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4">

                    <p className="font-medium text-red-700">
                        ⚠️ {error}
                    </p>

                </div>
            )}

            {/* SUCCESS */}

            {message && (
                <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4">

                    <p className="font-medium text-green-700">
                        ✅ {message}
                    </p>

                </div>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                {/* ======================================
                    DELIVERER SELECTION
                ====================================== */}

                <div className="rounded-2xl bg-white p-6 shadow-md lg:col-span-1">

                    <h2 className="mb-5 text-xl font-bold text-gray-800">
                        Select Deliverer
                    </h2>

                    <label
                        htmlFor="deliverer"
                        className="mb-2 block text-sm font-medium text-gray-700"
                    >
                        Deliverer
                    </label>

                    <select
                        id="deliverer"
                        value={selectedDelivererId}
                        onChange={(e) => {
                            setSelectedDelivererId(e.target.value);
                            setError("");
                            setMessage("");
                        }}
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                    >

                        <option value="">
                            -- Select deliverer --
                        </option>

                        {deliverers.map((deliverer) => (
                            <option
                                key={deliverer.id}
                                value={deliverer.id}
                            >
                                {deliverer.name}{" "}
                                {deliverer.phone
                                    ? `- ${deliverer.phone}`
                                    : ""}
                            </option>
                        ))}

                    </select>

                    {deliverers.length === 0 && (
                        <p className="mt-3 text-sm text-red-500">
                            No deliverers found.
                        </p>
                    )}

                    {/* SELECTED DELIVERER */}

                    {selectedDeliverer && (
                        <div className="mt-6 rounded-xl bg-gray-50 p-5">

                            <p className="text-xs uppercase text-gray-500">
                                Selected Deliverer
                            </p>

                            <p className="mt-1 text-lg font-bold text-gray-900">
                                {selectedDeliverer.name}
                            </p>

                            {selectedDeliverer.phone && (
                                <p className="mt-1 text-sm text-gray-600">
                                    📱 {selectedDeliverer.phone}
                                </p>
                            )}

                            {selectedDeliverer.email && (
                                <p className="mt-1 text-sm text-gray-600">
                                    ✉️ {selectedDeliverer.email}
                                </p>
                            )}

                        </div>
                    )}

                </div>

                {/* ======================================
                    PAYMENT CALCULATION
                ====================================== */}

                <div className="rounded-2xl bg-white p-6 shadow-md lg:col-span-2">

                    <h2 className="mb-6 text-xl font-bold text-gray-800">
                        Payment Calculation
                    </h2>

                    {!selectedDeliverer ? (

                        <div className="flex min-h-[250px] items-center justify-center rounded-xl bg-gray-50">

                            <div className="text-center">

                                <div className="text-5xl">
                                    🚚
                                </div>

                                <p className="mt-4 text-gray-500">
                                    Select a deliverer to calculate
                                    their payment.
                                </p>

                            </div>

                        </div>

                    ) : (

                        <>

                            {/* STATISTICS */}

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                                <div className="rounded-xl bg-blue-50 p-5">

                                    <p className="text-sm font-medium text-blue-600">
                                        Completed Orders
                                    </p>

                                    <p className="mt-2 text-3xl font-bold text-blue-900">
                                        {completedOrders.length}
                                    </p>

                                </div>

                                <div className="rounded-xl bg-purple-50 p-5">

                                    <p className="text-sm font-medium text-purple-600">
                                        Order Value
                                    </p>

                                    <p className="mt-2 text-2xl font-bold text-purple-900">
                                        KSh{" "}
                                        {formatMoney(
                                            completedOrderTotal
                                        )}
                                    </p>

                                </div>

                                <div className="rounded-xl bg-green-50 p-5">

                                    <p className="text-sm font-medium text-green-600">
                                        Deliverer Pay
                                    </p>

                                    <p className="mt-2 text-2xl font-bold text-green-900">
                                        KSh{" "}
                                        {formatMoney(amountToPay)}
                                    </p>

                                </div>

                            </div>

                            {/* CALCULATION */}

                            <div className="mt-6 rounded-xl border bg-gray-50 p-5">

                                <div className="flex justify-between py-3">

                                    <span className="text-gray-600">
                                        Completed order value
                                    </span>

                                    <span className="font-semibold">
                                        KSh{" "}
                                        {formatMoney(
                                            completedOrderTotal
                                        )}
                                    </span>

                                </div>

                                <div className="flex justify-between py-3">

                                    <span className="text-gray-600">
                                        Commission rate
                                    </span>

                                    <span className="font-semibold">
                                        20%
                                    </span>

                                </div>

                                <div className="my-2 border-t" />

                                <div className="flex justify-between py-3">

                                    <span className="text-lg font-bold">
                                        Amount to Pay
                                    </span>

                                    <span className="text-2xl font-bold text-green-600">
                                        KSh{" "}
                                        {formatMoney(
                                            amountToPay
                                        )}
                                    </span>

                                </div>

                            </div>

                            {/* COMPLETED ORDERS */}

                            <div className="mt-6">

                                <h3 className="mb-4 text-lg font-bold text-gray-800">
                                    Completed Orders
                                </h3>

                                {completedOrders.length === 0 ? (

                                    <div className="rounded-xl bg-yellow-50 p-5">

                                        <p className="font-medium text-yellow-700">
                                            No completed orders found
                                            for this deliverer.
                                        </p>

                                        <p className="mt-1 text-sm text-yellow-600">
                                            Orders must have a status
                                            of "delivered".
                                        </p>

                                    </div>

                                ) : (

                                    <div className="overflow-x-auto rounded-xl border">

                                        <table className="w-full">

                                            <thead className="bg-gray-50">

                                                <tr>

                                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">
                                                        Order
                                                    </th>

                                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">
                                                        Status
                                                    </th>

                                                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">
                                                        Order Value
                                                    </th>

                                                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600">
                                                        20%
                                                    </th>

                                                </tr>

                                            </thead>

                                            <tbody>

                                                {completedOrders.map(
                                                    (order) => {

                                                        const orderAmount =
                                                            Number(
                                                                order.total_amount ||
                                                                0
                                                            );

                                                        const commission =
                                                            orderAmount *
                                                            COMMISSION_RATE;

                                                        return (
                                                            <tr
                                                                key={
                                                                    order.id
                                                                }
                                                                className="border-t"
                                                            >

                                                                <td className="px-4 py-3 font-medium">
                                                                    #
                                                                    {
                                                                        order.id
                                                                    }
                                                                </td>

                                                                <td className="px-4 py-3">

                                                                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                                                        Delivered
                                                                    </span>

                                                                </td>

                                                                <td className="px-4 py-3 text-right">

                                                                    KSh{" "}
                                                                    {formatMoney(
                                                                        orderAmount
                                                                    )}

                                                                </td>

                                                                <td className="px-4 py-3 text-right font-semibold text-green-600">

                                                                    KSh{" "}
                                                                    {formatMoney(
                                                                        commission
                                                                    )}

                                                                </td>

                                                            </tr>
                                                        );
                                                    }
                                                )}

                                            </tbody>

                                        </table>

                                    </div>

                                )}

                            </div>

                            {/* PAY BUTTON */}

                            <button
                                type="button"
                                onClick={handlePayDeliverer}
                                disabled={
                                    paying ||
                                    completedOrders.length === 0 ||
                                    amountToPay <= 0
                                }
                                className="mt-6 w-full rounded-xl bg-green-600 py-4 text-lg font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                            >

                                {paying
                                    ? "Sending M-Pesa Payment..."
                                    : `Pay Deliverer KSh ${formatMoney(
                                          amountToPay
                                      )}`}

                            </button>

                        </>
                    )}

                </div>

            </div>

        </div>
    );
};

export default PayDeliverer;