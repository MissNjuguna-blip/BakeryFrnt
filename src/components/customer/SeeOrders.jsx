import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../context/api/api";

const SeeOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [expandedOrder, setExpandedOrder] = useState(null);

    const navigate = useNavigate();

    const FetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const { data } = await api.get("orders/orders");

            console.log("Orders:", data);

            setOrders(
                Array.isArray(data)
                    ? data
                    : data.results || []
            );
        } catch (error) {
            console.log(error);

            setError(
                error.response?.data?.detail ||
                error.response?.data?.error ||
                "Failed to load your orders."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        FetchOrders();
    }, []);

    // --------------------------------
    // Helpers
    // --------------------------------

    const toggleOrder = (orderId) => {
        setExpandedOrder((current) =>
            current === orderId ? null : orderId
        );
    };

    const formatMoney = (amount) => {
        return Number(amount || 0).toLocaleString("en-KE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-KE", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatDateTime = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleString("en-KE", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    };

    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case "pending":
                return "bg-yellow-100 text-yellow-700 border-yellow-200";

            case "received":
                return "bg-blue-100 text-blue-700 border-blue-200";

            case "preparing":
                return "bg-orange-100 text-orange-700 border-orange-200";

            case "ready":
                return "bg-purple-100 text-purple-700 border-purple-200";

            case "delivered":
                return "bg-green-100 text-green-700 border-green-200";

            case "cancelled":
                return "bg-red-100 text-red-700 border-red-200";

            default:
                return "bg-gray-100 text-gray-600 border-gray-200";
        }
    };

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case "pending":
                return "⏳";

            case "received":
                return "📦";

            case "preparing":
                return "👨‍🍳";

            case "ready":
                return "✅";

            case "delivered":
                return "🚚";

            case "cancelled":
                return "❌";

            default:
                return "📋";
        }
    };

    // --------------------------------
    // Loading
    // --------------------------------

    if (loading) {
        return (
            <div className="min-h-screen bg-[#fffaf5] px-4 py-10">

                <div className="mx-auto max-w-6xl">

                    <div className="mb-8">
                        <div className="h-9 w-48 animate-pulse rounded-lg bg-gray-200" />
                        <div className="mt-3 h-4 w-72 animate-pulse rounded bg-gray-200" />
                    </div>

                    <div className="space-y-5">

                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="rounded-2xl bg-white p-6 shadow-sm"
                            >
                                <div className="flex gap-4">
                                    <div className="h-14 w-14 animate-pulse rounded-xl bg-gray-200" />

                                    <div className="flex-1">
                                        <div className="h-5 w-40 animate-pulse rounded bg-gray-200" />
                                        <div className="mt-3 h-4 w-24 animate-pulse rounded bg-gray-200" />
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        );
    }

    // --------------------------------
    // Error
    // --------------------------------

    if (error) {
        return (
            <div className="min-h-screen bg-[#fffaf5] px-4 py-10">

                <div className="mx-auto max-w-xl">

                    <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl">
                            ⚠️
                        </div>

                        <h2 className="mt-5 text-xl font-bold text-red-800">
                            Unable to load orders
                        </h2>

                        <p className="mt-2 text-sm text-red-600">
                            {error}
                        </p>

                        <button
                            onClick={FetchOrders}
                            className="mt-6 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                        >
                            Try Again
                        </button>

                    </div>

                </div>

            </div>
        );
    }

    // --------------------------------
    // Empty
    // --------------------------------

    if (orders.length === 0) {
        return (
            <div className="min-h-screen bg-[#fffaf5] px-4 py-10">

                <div className="mx-auto max-w-6xl">

                    {/* Header */}

                    <div className="mb-10 flex items-center gap-4">

                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-amber-700 shadow-sm transition hover:bg-amber-100"
                        >
                            <i className="bi bi-arrow-left text-xl"></i>
                        </button>

                        <div>
                            <h1 className="text-3xl font-extrabold text-amber-950">
                                My Orders
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                Track your bakery orders and deliveries.
                            </p>
                        </div>

                    </div>

                    {/* Empty */}

                    <div className="rounded-3xl border border-amber-100 bg-white p-12 text-center shadow-sm">

                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-amber-50 text-5xl">
                            🛍️
                        </div>

                        <h2 className="mt-6 text-2xl font-bold text-gray-900">
                            No orders yet
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-gray-500">
                            You haven't placed any orders yet.
                            Explore our delicious bakery products
                            and place your first order.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/customer-dashboard/products")
                            }
                            className="mt-7 rounded-xl bg-amber-700 px-7 py-3 font-semibold text-white shadow-lg shadow-amber-700/20 transition hover:-translate-y-1 hover:bg-amber-800"
                        >
                            Browse Products
                        </button>

                    </div>

                </div>
            </div>
        );
    }

    // --------------------------------
    // Orders
    // --------------------------------

    return (
        <div className="min-h-screen bg-[#fffaf5] px-4 py-8 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Header */}

                <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex items-center gap-4">

                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-amber-700 shadow-sm transition hover:bg-amber-100"
                        >
                            <i className="bi bi-arrow-left text-xl"></i>
                        </button>

                        <div>
                            <h1 className="text-3xl font-extrabold text-amber-950">
                                My Orders
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                View and track all your bakery orders.
                            </p>
                        </div>

                    </div>

                    <div className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">
                        {orders.length}{" "}
                        {orders.length === 1 ? "Order" : "Orders"}
                    </div>

                </div>

                {/* Orders */}

                <div className="space-y-5">

                    {orders.map((order) => {

                        const isExpanded =
                            expandedOrder === order.id;

                        const items = order.items || [];

                        const isPaid =
                            order.payment_status === "paid" ||
                            order.is_paid === true;

                        return (
                            <div
                                key={order.id}
                                className="overflow-hidden rounded-3xl border border-amber-100 bg-white shadow-sm transition hover:shadow-lg"
                            >

                                {/* Order Header */}

                                <div
                                    onClick={() =>
                                        toggleOrder(order.id)
                                    }
                                    className="cursor-pointer p-5 sm:p-6"
                                >

                                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                                        {/* Order info */}

                                        <div className="flex items-start gap-4">

                                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-2xl">
                                                🧁
                                            </div>

                                            <div>

                                                <div className="flex flex-wrap items-center gap-2">

                                                    <h2 className="text-lg font-bold text-gray-900">
                                                        Order #{order.id}
                                                    </h2>

                                                    <span
                                                        className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                                                            order.status
                                                        )}`}
                                                    >
                                                        {getStatusIcon(
                                                            order.status
                                                        )}{" "}
                                                        {order.status}
                                                    </span>

                                                </div>

                                                <p className="mt-1 text-sm text-gray-500">
                                                    Placed on{" "}
                                                    {formatDateTime(
                                                        order.created_at
                                                    )}
                                                </p>

                                            </div>

                                        </div>

                                        {/* Amount */}

                                        <div className="flex items-center justify-between gap-6 lg:justify-end">

                                            <div className="lg:text-right">

                                                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                                    Total
                                                </p>

                                                <p className="mt-1 text-xl font-extrabold text-amber-700">
                                                    KSh{" "}
                                                    {formatMoney(
                                                        order.total_amount
                                                    )}
                                                </p>

                                            </div>

                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-gray-500">
                                                <i
                                                    className={`bi ${
                                                        isExpanded
                                                            ? "bi-chevron-up"
                                                            : "bi-chevron-down"
                                                    }`}
                                                ></i>
                                            </div>

                                        </div>

                                    </div>

                                    {/* Quick details */}

                                    <div className="mt-5 grid gap-4 border-t border-gray-100 pt-5 sm:grid-cols-3">

                                        <div className="flex items-start gap-3">

                                            <span className="text-lg">
                                                📍
                                            </span>

                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Delivery address
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-gray-700">
                                                    {order.delivery_address ||
                                                        "No address"}
                                                </p>
                                            </div>

                                        </div>

                                        <div className="flex items-start gap-3">

                                            <span className="text-lg">
                                                📦
                                            </span>

                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Items
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-gray-700">
                                                    {items.length}{" "}
                                                    {items.length === 1
                                                        ? "item"
                                                        : "items"}
                                                </p>
                                            </div>

                                        </div>

                                        <div className="flex items-start gap-3">

                                            <span className="text-lg">
                                                🚚
                                            </span>

                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    Delivery
                                                </p>

                                                <p className="mt-1 text-sm font-medium capitalize text-gray-700">
                                                    {order.status}
                                                </p>
                                            </div>

                                        </div>

                                    </div>

                                </div>

                                {/* Expanded section */}

                                {isExpanded && (
                                    <div className="border-t border-amber-100 bg-[#fffaf5] p-5 sm:p-6">

                                        {/* Order timeline */}

                                        <div className="mb-7 rounded-2xl bg-white p-5 shadow-sm">

                                            <h3 className="font-bold text-gray-900">
                                                Order Progress
                                            </h3>

                                            <div className="mt-5 grid grid-cols-4 gap-2">

                                                {[
                                                    "pending",
                                                    "preparing",
                                                    "ready",
                                                    "delivered",
                                                ].map(
                                                    (
                                                        status,
                                                        index
                                                    ) => {

                                                        const statuses = [
                                                            "pending",
                                                            "preparing",
                                                            "ready",
                                                            "delivered",
                                                        ];

                                                        const currentIndex =
                                                            statuses.indexOf(
                                                                order.status
                                                            );

                                                        const active =
                                                            index <=
                                                            currentIndex;

                                                        return (
                                                            <div
                                                                key={status}
                                                                className="text-center"
                                                            >

                                                                <div
                                                                    className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm ${
                                                                        active
                                                                            ? "bg-amber-600 text-white"
                                                                            : "bg-gray-100 text-gray-400"
                                                                    }`}
                                                                >
                                                                    {index +
                                                                        1}
                                                                </div>

                                                                <p
                                                                    className={`mt-2 text-xs capitalize ${
                                                                        active
                                                                            ? "font-semibold text-amber-700"
                                                                            : "text-gray-400"
                                                                    }`}
                                                                >
                                                                    {status}
                                                                </p>

                                                            </div>
                                                        );
                                                    }
                                                )}

                                            </div>

                                        </div>

                                        {/* Items */}

                                        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                                            <div className="border-b border-gray-100 p-5">

                                                <h3 className="font-bold text-gray-900">
                                                    Order Items
                                                </h3>

                                                <p className="mt-1 text-sm text-gray-500">
                                                    Everything included in
                                                    this order.
                                                </p>

                                            </div>

                                            {items.length === 0 ? (

                                                <div className="p-8 text-center text-sm text-gray-500">
                                                    No item details available.
                                                </div>

                                            ) : (

                                                <div className="divide-y divide-gray-100">

                                                    {items.map(
                                                        (item) => (
                                                            <div
                                                                key={
                                                                    item.id
                                                                }
                                                                className="flex gap-4 p-5"
                                                            >

                                                                {/* Image */}

                                                                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100">

                                                                    {item.product_image ? (

                                                                        <img
                                                                            src={
                                                                                item.product_image
                                                                            }
                                                                            alt={
                                                                                item.product_name ||
                                                                                "Product"
                                                                            }
                                                                            className="h-full w-full object-cover"
                                                                        />

                                                                    ) : (

                                                                        <div className="flex h-full w-full items-center justify-center text-2xl">
                                                                            🥐
                                                                        </div>

                                                                    )}

                                                                </div>

                                                                {/* Details */}

                                                                <div className="min-w-0 flex-1">

                                                                    <h4 className="font-semibold text-gray-900">
                                                                        {
                                                                            item.product_name
                                                                        }
                                                                    </h4>

                                                                    <p className="mt-1 text-sm text-gray-500">
                                                                        KSh{" "}
                                                                        {formatMoney(
                                                                            item.unit_price
                                                                        )}{" "}
                                                                        ×{" "}
                                                                        {
                                                                            item.quantity
                                                                        }
                                                                    </p>

                                                                </div>

                                                                {/* Subtotal */}

                                                                <div className="text-right">

                                                                    <p className="font-bold text-gray-900">
                                                                        KSh{" "}
                                                                        {formatMoney(
                                                                            item.subtotal
                                                                        )}
                                                                    </p>

                                                                </div>

                                                            </div>
                                                        )
                                                    )}

                                                </div>

                                            )}

                                            {/* Total */}

                                            <div className="border-t bg-gray-50 p-5">

                                                <div className="flex items-center justify-between">

                                                    <span className="font-semibold text-gray-700">
                                                        Order Total
                                                    </span>

                                                    <span className="text-xl font-extrabold text-amber-700">
                                                        KSh{" "}
                                                        {formatMoney(
                                                            order.total_amount
                                                        )}
                                                    </span>

                                                </div>

                                            </div>

                                        </div>

                                        {/* Delivery information */}

                                        <div className="mt-5 grid gap-4 md:grid-cols-2">

                                            <div className="rounded-2xl bg-white p-5 shadow-sm">

                                                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                                    Delivery Address
                                                </p>

                                                <p className="mt-2 font-medium text-gray-800">
                                                    {order.delivery_address ||
                                                        "—"}
                                                </p>

                                            </div>

                                            <div className="rounded-2xl bg-white p-5 shadow-sm">

                                                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                                    Delivered At
                                                </p>

                                                <p className="mt-2 font-medium text-gray-800">
                                                    {order.delivered_at
                                                        ? formatDateTime(
                                                              order.delivered_at
                                                          )
                                                        : "Not delivered yet"}
                                                </p>

                                            </div>

                                        </div>

                                        {/* Actions */}

                                        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">

                                            {!isPaid &&
                                                order.status !==
                                                    "cancelled" &&
                                                order.status !==
                                                    "delivered" && (

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            navigate(
                                                                "/customer-dashboard/payment",
                                                                {
                                                                    state: {
                                                                        order,
                                                                    },
                                                                }
                                                            )
                                                        }
                                                        className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white shadow-lg shadow-green-600/20 transition hover:-translate-y-0.5 hover:bg-green-700"
                                                    >
                                                        💳 Pay Now
                                                    </button>

                                                )}

                                            {order.status ===
                                                "delivered" && (

                                                <div className="rounded-xl bg-green-50 px-5 py-3 text-sm font-semibold text-green-700">
                                                    ✓ Order delivered
                                                </div>

                                            )}

                                        </div>

                                    </div>
                                )}

                            </div>
                        );
                    })}

                </div>

            </div>

        </div>
    );
};

export default SeeOrders;