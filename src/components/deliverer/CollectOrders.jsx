import React, { useEffect, useState } from "react";
import api from "../context/api/api";
import { TypeAnimation } from "react-type-animation";

const CollectOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingOrder, setUpdatingOrder] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const FetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const res = await api.get("orders/orders");

            setOrders(
                Array.isArray(res.data)
                    ? res.data
                    : res.data.results || []
            );
        } catch (error) {
            console.error("Failed to fetch orders:", error);

            setError(
                error.response?.data?.detail ||
                    error.response?.data?.error ||
                    "Failed to fetch orders"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        FetchOrders();
    }, []);

    const markAsDelivered = async (orderId) => {
        const confirmed = window.confirm(
            "Are you sure you want to mark this order as delivered?"
        );

        if (!confirmed) {
            return;
        }

        try {
            setUpdatingOrder(orderId);
            setError("");
            setSuccess("");

            const deliveredAt = new Date().toISOString();

            const res = await api.patch(
                `orders/orders/${orderId}/`,
                {
                    status: "delivered",
                    delivered_at: deliveredAt,
                }
            );

            setOrders((currentOrders) =>
                currentOrders.map((order) =>
                    order.id === orderId
                        ? {
                              ...order,
                              ...res.data,
                              status: "delivered",
                              delivered_at: deliveredAt,
                          }
                        : order
                )
            );

            setSuccess(
                `Order #${orderId} has been marked as delivered.`
            );
        } catch (error) {
            console.error(
                "Failed to update delivery status:",
                error
            );

            setError(
                error.response?.data?.detail ||
                    error.response?.data?.error ||
                    "Failed to update the order."
            );
        } finally {
            setUpdatingOrder(null);
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case "pending":
                return "bg-yellow-100 text-yellow-700";

            case "received":
                return "bg-blue-100 text-blue-700";

            case "preparing":
                return "bg-purple-100 text-purple-700";

            case "ready":
                return "bg-orange-100 text-orange-700";

            case "delivered":
                return "bg-green-100 text-green-700";

            case "cancelled":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    const formatDate = (date) => {
        if (!date) {
            return "—";
        }

        return new Date(date).toLocaleDateString("en-KE", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatDateTime = (date) => {
        if (!date) {
            return "—";
        }

        return new Date(date).toLocaleString("en-KE", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const assignedOrders = orders.length;

    const completedDeliveries = orders.filter(
        (order) => order.status === "delivered"
    ).length;

    const pendingDeliveries = orders.filter(
        (order) =>
            order.status !== "delivered" &&
            order.status !== "cancelled"
    ).length;

    if (loading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center px-4">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-amber-700" />

                    <p className="mt-4 text-sm text-gray-500">
                        Loading orders...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full space-y-5 px-3 py-4 sm:space-y-6 sm:px-5 sm:py-5">

            {/* =========================
                HEADER
            ========================= */}
            <div className="px-1 sm:px-2">
                <TypeAnimation
                    sequence={[
                        "Orders Records",
                        2000,
                        "",
                        500,
                    ]}
                    wrapper="h2"
                    speed={50}
                    repeat={Infinity}
                    className="order-header text-lg font-semibold sm:text-xl"
                />
            </div>

            {/* =========================
                ALERTS
            ========================= */}
            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-3 sm:p-4">
                    <p className="text-sm font-medium text-red-700 sm:text-base">
                        {error}
                    </p>
                </div>
            )}

            {success && (
                <div className="rounded-xl border border-green-200 bg-green-50 p-3 sm:p-4">
                    <p className="text-sm font-medium text-green-700 sm:text-base">
                        {success}
                    </p>
                </div>
            )}

            {/* =========================
                STATISTICS
            ========================= */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">

                {/* Assigned */}
                <div className="rounded-2xl border-l-4 border-amber-800 bg-orange-50 p-4 shadow-lg sm:p-5">
                    <h1 className="dash-header text-sm font-normal sm:text-lg">
                        Assigned Orders
                    </h1>

                    <p className="mt-1 text-xl font-bold text-amber-900 sm:text-2xl">
                        {assignedOrders}
                    </p>
                </div>

                {/* Completed */}
                <div className="rounded-2xl border-l-4 border-green-800 bg-green-50 p-4 shadow-lg sm:p-5">
                    <h1 className="dash-header text-sm font-normal sm:text-lg">
                        Completed Deliveries
                    </h1>

                    <p className="mt-1 text-xl font-bold text-green-900 sm:text-2xl">
                        {completedDeliveries}
                    </p>
                </div>

                {/* Pending */}
                <div className="rounded-2xl border-l-4 border-yellow-800 bg-yellow-100 p-4 shadow-lg sm:p-5">
                    <h1 className="dash-header text-sm font-normal sm:text-lg">
                        Pending Deliveries
                    </h1>

                    <p className="mt-1 text-xl font-bold text-yellow-900 sm:text-2xl">
                        {pendingDeliveries}
                    </p>
                </div>
            </div>

            {/* =========================
                ORDERS
            ========================= */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-xl">

                {orders.length === 0 ? (
                    <div className="p-8 text-center sm:p-10">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-2xl sm:h-16 sm:w-16 sm:text-3xl">
                            📦
                        </div>

                        <h2 className="mt-4 text-base font-semibold text-gray-800 sm:text-lg">
                            No Orders Found
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            You currently have no assigned orders.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* ==================================
                            DESKTOP TABLE
                        ================================== */}
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-amber-100 to-amber-300">
                                    <tr className="border-b text-left">
                                        <th className="px-4 py-4">
                                            Order
                                        </th>

                                        <th className="px-4 py-4">
                                            Customer
                                        </th>

                                        <th className="px-4 py-4">
                                            Status
                                        </th>

                                        <th className="px-4 py-4">
                                            Address
                                        </th>

                                        <th className="px-4 py-4">
                                            Amount
                                        </th>

                                        <th className="px-4 py-4">
                                            Order Date
                                        </th>

                                        <th className="px-4 py-4">
                                            Delivered Date
                                        </th>

                                        <th className="px-4 py-4">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders.map((ord) => {
                                        const isDelivered =
                                            ord.status === "delivered";

                                        const isCancelled =
                                            ord.status === "cancelled";

                                        const isUpdating =
                                            updatingOrder === ord.id;

                                        return (
                                            <tr
                                                key={ord.id}
                                                className="border-b transition hover:bg-green-50"
                                            >
                                                <td className="px-4 py-4 font-semibold text-gray-800">
                                                    #{ord.id}
                                                </td>

                                                <td className="px-4 py-4">
                                                    <p className="font-medium text-gray-800">
                                                        {ord.customer_name ||
                                                            "Customer"}
                                                    </p>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyle(
                                                            ord.status
                                                        )}`}
                                                    >
                                                        {ord.status}
                                                    </span>
                                                </td>

                                                <td className="max-w-[220px] px-4 py-4">
                                                    <p className="truncate text-sm text-gray-600">
                                                        {ord.delivery_address ||
                                                            "No address"}
                                                    </p>
                                                </td>

                                                <td className="px-4 py-4 font-semibold text-gray-800">
                                                    KSh{" "}
                                                    {Number(
                                                        ord.total_amount || 0
                                                    ).toLocaleString(
                                                        "en-KE",
                                                        {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2,
                                                        }
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-600">
                                                    {formatDate(
                                                        ord.created_at
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-600">
                                                    {ord.delivered_at
                                                        ? formatDateTime(
                                                              ord.delivered_at
                                                          )
                                                        : "Not delivered"}
                                                </td>

                                                <td className="px-4 py-4">
                                                    {isDelivered ? (
                                                        <div className="flex items-center gap-2 text-sm font-medium text-green-700">
                                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100">
                                                                ✓
                                                            </span>

                                                            Delivered
                                                        </div>
                                                    ) : isCancelled ? (
                                                        <span className="text-sm font-medium text-red-600">
                                                            Cancelled
                                                        </span>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                markAsDelivered(
                                                                    ord.id
                                                                )
                                                            }
                                                            disabled={
                                                                isUpdating
                                                            }
                                                            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                                                        >
                                                            {isUpdating ? (
                                                                <span className="flex items-center gap-2">
                                                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />

                                                                    Updating...
                                                                </span>
                                                            ) : (
                                                                "Mark Delivered"
                                                            )}
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* ==================================
                            MOBILE CARDS
                        ================================== */}
                        <div className="space-y-4 p-3 md:hidden">
                            {orders.map((ord) => {
                                const isDelivered =
                                    ord.status === "delivered";

                                const isCancelled =
                                    ord.status === "cancelled";

                                const isUpdating =
                                    updatingOrder === ord.id;

                                return (
                                    <div
                                        key={ord.id}
                                        className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                                    >
                                        {/* Card Header */}
                                        <div className="flex items-center justify-between bg-gradient-to-r from-amber-100 to-amber-200 px-4 py-3">
                                            <div>
                                                <p className="text-xs font-medium text-gray-500">
                                                    Order
                                                </p>

                                                <p className="text-lg font-bold text-gray-800">
                                                    #{ord.id}
                                                </p>
                                            </div>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                                                    ord.status
                                                )}`}
                                            >
                                                {ord.status}
                                            </span>
                                        </div>

                                        {/* Card Body */}
                                        <div className="space-y-4 p-4">

                                            {/* Customer */}
                                            <div>
                                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                    Customer
                                                </p>

                                                <p className="mt-1 font-semibold text-gray-800">
                                                    {ord.customer_name ||
                                                        "Customer"}
                                                </p>
                                            </div>

                                            {/* Address */}
                                            <div>
                                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                    Delivery Address
                                                </p>

                                                <p className="mt-1 break-words text-sm text-gray-600">
                                                    {ord.delivery_address ||
                                                        "No address"}
                                                </p>
                                            </div>

                                            {/* Amount + Date */}
                                            <div className="grid grid-cols-2 gap-4 border-y border-gray-100 py-3">
                                                <div>
                                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                        Amount
                                                    </p>

                                                    <p className="mt-1 font-bold text-gray-800">
                                                        KSh{" "}
                                                        {Number(
                                                            ord.total_amount ||
                                                                0
                                                        ).toLocaleString(
                                                            "en-KE",
                                                            {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2,
                                                            }
                                                        )}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                        Order Date
                                                    </p>

                                                    <p className="mt-1 text-sm text-gray-600">
                                                        {formatDate(
                                                            ord.created_at
                                                        )}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Delivered Date */}
                                            <div>
                                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                    Delivered
                                                </p>

                                                {ord.delivered_at ? (
                                                    <p className="mt-1 text-sm font-medium text-green-700">
                                                        {formatDateTime(
                                                            ord.delivered_at
                                                        )}
                                                    </p>
                                                ) : (
                                                    <p className="mt-1 text-sm text-gray-400">
                                                        Not delivered
                                                    </p>
                                                )}
                                            </div>

                                            {/* Action */}
                                            <div className="pt-1">
                                                {isDelivered ? (
                                                    <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                                                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100">
                                                            ✓
                                                        </span>

                                                        Delivered
                                                    </div>
                                                ) : isCancelled ? (
                                                    <div className="w-full rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-600">
                                                        Cancelled
                                                    </div>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            markAsDelivered(
                                                                ord.id
                                                            )
                                                        }
                                                        disabled={
                                                            isUpdating
                                                        }
                                                        className="flex w-full items-center justify-center rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 active:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                                                    >
                                                        {isUpdating ? (
                                                            <span className="flex items-center gap-2">
                                                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />

                                                                Updating...
                                                            </span>
                                                        ) : (
                                                            "Mark Delivered"
                                                        )}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </div>

            {/* =========================
                INFORMATION
            ========================= */}
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 sm:p-4">
                <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-lg sm:text-xl">
                        ℹ️
                    </span>

                    <div>
                        <h3 className="text-sm font-semibold text-amber-900 sm:text-base">
                            Delivery instructions
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-amber-800 sm:text-sm">
                            Once you have handed the order to the
                            customer, click{" "}
                            <strong>Mark Delivered</strong>.
                            The system will record the delivery time
                            automatically.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CollectOrders;