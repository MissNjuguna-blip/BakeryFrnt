import React, { useEffect, useState } from "react";
import api from "../context/api/api";

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState({});
  const [orders, setOrders] = useState([]);
  const [payments, setPayments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // GET DASHBOARD
  // =========================

  const fetchDashboard = async () => {
    try {
        const response = await api.get("admin/dashboard/");

        console.log("Dashboard response:", response.data);

        setDashboard(response.data);

        return response.data;
    } catch (error) {
        console.error(
            "Dashboard error:",
            error.response?.status,
            error.response?.data
        );

        throw error;
    }
};


const fetchOrders = async () => {
    try {
        const response = await api.get("orders/orders/");

        console.log("Orders response:", response.data);

        if (Array.isArray(response.data)) {
            setOrders(response.data);
        } else {
            setOrders(response.data.results || []);
        }

        return response.data;
    } catch (error) {
        console.error(
            "Orders error:",
            error.response?.status,
            error.response?.data
        );

        throw error;
    }
};


const fetchPayments = async () => {
    try {
        const response = await api.get("payments/payments/");

        console.log("Payments response:", response.data);

        if (Array.isArray(response.data)) {
            setPayments(response.data);
        } else {
            setPayments(response.data.results || []);
        }

        return response.data;
    } catch (error) {
        console.error(
            "Payments error:",
            error.response?.status,
            error.response?.data
        );

        throw error;
    }
};


useEffect(() => {
    const loadDashboard = async () => {
        setLoading(true);
        setError("");

        try {
            await Promise.all([
                fetchDashboard(),
                fetchOrders(),
                fetchPayments(),
            ]);
        } catch (error) {
            console.error("Dashboard loading failed:", error);

            setError(
                error.response?.data?.detail ||
                "One or more dashboard requests failed."
            );
        } finally {
            setLoading(false);
        }
    };

    loadDashboard();
}, []);

  // =========================
  // ORDER STATISTICS
  // =========================

  const pendingOrders = orders.filter(
    (order) => order.status === "pending"
  ).length;

  const processingOrders = orders.filter(
    (order) => order.status === "processing"
  ).length;

  const receivedOrders = orders.filter(
    (order) => order.status === "received"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "delivered"
  ).length;

  // =========================
  // PAYMENT STATISTICS
  // =========================

  const pendingPayments = payments.filter(
    (payment) => payment.status === "pending"
  ).length;

  const processingPayments = payments.filter(
    (payment) => payment.status === "processing"
  ).length;

  const paidPayments = payments.filter(
    (payment) => payment.status === "paid"
  ).length;

  const failedPayments = payments.filter(
    (payment) => payment.status === "failed"
  ).length;

  // =========================
  // REVENUE
  // =========================

  const totalRevenue = payments
    .filter((payment) => payment.status === "paid")
    .reduce((total, payment) => {
      return total + Number(payment.amount || 0);
    }, 0);

  // =========================
  // PAYMENT METHODS
  // =========================

  const mpesaPayments = payments.filter(
    (payment) => payment.method === "mpesa"
  ).length;

  const cashPayments = payments.filter(
    (payment) => payment.method === "cash"
  ).length;

  const cardPayments = payments.filter(
    (payment) => payment.method === "card"
  ).length;

  // =========================
  // FORMAT MONEY
  // =========================

  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
    }).format(Number(amount || 0));
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">

        <div className="text-center">

          <div className="text-5xl mb-4">
            📊
          </div>

          <h2 className="text-xl font-bold text-gray-700">
            Loading dashboard...
          </h2>

          <p className="text-gray-500 mt-2">
            Please wait while we get your data.
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">

      {/* =========================
          ERROR
      ========================= */}

      {error && (
        <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg mb-6">

          <div className="flex items-center gap-2">

            <span>
              ⚠️
            </span>

            <p>
              {error}
            </p>

          </div>

        </div>
      )}

      {/* =========================
          HEADER
      ========================= */}

      <div className="bg-white rounded-xl shadow-md p-5 mb-6">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <div>

            <p className="text-sm text-blue-600 font-semibold mb-1">
              ADMIN DASHBOARD
            </p>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">

              Welcome back,{" "}

              {dashboard?.user?.admin || "Admin"}

              {" "}👋

            </h1>

            <p className="text-gray-500 mt-2">
              Here's what's happening with your bakery today.
            </p>

          </div>

          {/* STAFF INFORMATION */}

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">

            <div className="flex items-center gap-3">

              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl">
                👤
              </div>

              <div>

                <p className="text-sm text-gray-500">
                  Staff / Admin
                </p>

                <p className="font-bold text-gray-800">
                  {dashboard?.user?.admin || "Admin"}
                </p>

                <p className="text-xs text-gray-500">
                  {dashboard?.user?.last_login
                    ? `Last login: ${new Date(
                        dashboard.user.last_login
                      ).toLocaleString()}`
                    : "Last login: N/A"}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =========================
          MAIN STATISTICS
      ========================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

        {/* CUSTOMERS */}

        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-blue-500">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-gray-500">
                Customers
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {dashboard?.customers || 0}
              </h2>

            </div>

            <div className="bg-blue-100 text-blue-600 text-2xl p-3 rounded-xl">
              👥
            </div>

          </div>

        </div>

        {/* DELIVERERS */}

        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-purple-500">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-gray-500">
                Deliverers
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {dashboard?.deliverers || 0}
              </h2>

            </div>

            <div className="bg-purple-100 text-purple-600 text-2xl p-3 rounded-xl">
              🚚
            </div>

          </div>

        </div>

        {/* ORDERS */}

        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-orange-500">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-gray-500">
                Total Orders
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {dashboard?.orders || orders.length}
              </h2>

            </div>

            <div className="bg-orange-100 text-orange-600 text-2xl p-3 rounded-xl">
              🛒
            </div>

          </div>

        </div>

        {/* PRODUCTS */}

        <div className="bg-white rounded-xl shadow-md p-5 border-l-4 border-green-500">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-gray-500">
                Products
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {dashboard?.products || 0}
              </h2>

            </div>

            <div className="bg-green-100 text-green-600 text-2xl p-3 rounded-xl">
              🍰
            </div>

          </div>

        </div>

      </div>

      {/* =========================
          ORDER OVERVIEW
      ========================= */}

      <div className="mb-8">

        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Order Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {/* PENDING */}

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 shadow-sm">

            <div className="flex justify-between">

              <div>

                <p className="text-yellow-700 font-medium">
                  Pending Orders
                </p>

                <h2 className="text-3xl font-bold text-yellow-800 mt-2">
                  {pendingOrders}
                </h2>

              </div>

              <span className="text-3xl">
                ⏳
              </span>

            </div>

          </div>

          {/* PROCESSING */}

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 shadow-sm">

            <div className="flex justify-between">

              <div>

                <p className="text-blue-700 font-medium">
                  Processing Orders
                </p>

                <h2 className="text-3xl font-bold text-blue-800 mt-2">
                  {processingOrders}
                </h2>

              </div>

              <span className="text-3xl">
                👨‍🍳
              </span>

            </div>

          </div>

          {/* RECEIVED */}

          <div className="bg-green-50 border border-green-200 rounded-xl p-5 shadow-sm">

            <div className="flex justify-between">

              <div>

                <p className="text-green-700 font-medium">
                  Received Orders
                </p>

                <h2 className="text-3xl font-bold text-green-800 mt-2">
                  {receivedOrders}
                </h2>

              </div>

              <span className="text-3xl">
                📦
              </span>

            </div>

          </div>

          {/* DELIVERED */}

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 shadow-sm">

            <div className="flex justify-between">

              <div>

                <p className="text-purple-700 font-medium">
                  Delivered Orders
                </p>

                <h2 className="text-3xl font-bold text-purple-800 mt-2">
                  {deliveredOrders}
                </h2>

              </div>

              <span className="text-3xl">
                ✅
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =========================
          PAYMENT OVERVIEW
      ========================= */}

      <div className="mb-8">

        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Payment Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {/* PENDING */}

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 shadow-sm">

            <div className="flex justify-between">

              <div>

                <p className="text-yellow-700 font-medium">
                  Pending Payments
                </p>

                <h2 className="text-3xl font-bold text-yellow-800 mt-2">
                  {pendingPayments}
                </h2>

              </div>

              <span className="text-3xl">
                ⏳
              </span>

            </div>

          </div>

          {/* PROCESSING */}

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 shadow-sm">

            <div className="flex justify-between">

              <div>

                <p className="text-orange-700 font-medium">
                  Processing Payments
                </p>

                <h2 className="text-3xl font-bold text-orange-800 mt-2">
                  {processingPayments}
                </h2>

              </div>

              <span className="text-3xl">
                💳
              </span>

            </div>

          </div>

          {/* PAID */}

          <div className="bg-green-50 border border-green-200 rounded-xl p-5 shadow-sm">

            <div className="flex justify-between">

              <div>

                <p className="text-green-700 font-medium">
                  Paid Payments
                </p>

                <h2 className="text-3xl font-bold text-green-800 mt-2">
                  {paidPayments}
                </h2>

              </div>

              <span className="text-3xl">
                ✅
              </span>

            </div>

          </div>

          {/* FAILED */}

          <div className="bg-red-50 border border-red-200 rounded-xl p-5 shadow-sm">

            <div className="flex justify-between">

              <div>

                <p className="text-red-700 font-medium">
                  Failed Payments
                </p>

                <h2 className="text-3xl font-bold text-red-800 mt-2">
                  {failedPayments}
                </h2>

              </div>

              <span className="text-3xl">
                ❌
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =========================
          REVENUE + PAYMENT METHODS
      ========================= */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

        {/* REVENUE */}

        <div className="bg-white rounded-xl shadow-md p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Total Revenue
          </h2>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">

            <p className="text-green-700">
              Successful Payments
            </p>

            <h2 className="text-4xl font-bold text-green-800 mt-2">
              {formatMoney(totalRevenue)}
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Revenue from paid payments
            </p>

          </div>

        </div>

        {/* METHODS */}

        <div className="bg-white rounded-xl shadow-md p-6">

          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Payment Methods
          </h2>

          <div className="space-y-3">

            {/* MPESA */}

            <div className="flex items-center justify-between bg-green-50 rounded-lg p-4">

              <div className="flex items-center gap-3">

                <span className="text-2xl">
                  📱
                </span>

                <span className="font-semibold text-gray-700">
                  M-Pesa
                </span>

              </div>

              <span className="font-bold text-green-700">
                {mpesaPayments}
              </span>

            </div>

            {/* CASH */}

            <div className="flex items-center justify-between bg-yellow-50 rounded-lg p-4">

              <div className="flex items-center gap-3">

                <span className="text-2xl">
                  💵
                </span>

                <span className="font-semibold text-gray-700">
                  Cash
                </span>

              </div>

              <span className="font-bold text-yellow-700">
                {cashPayments}
              </span>

            </div>

            {/* CARD */}

            <div className="flex items-center justify-between bg-blue-50 rounded-lg p-4">

              <div className="flex items-center gap-3">

                <span className="text-2xl">
                  💳
                </span>

                <span className="font-semibold text-gray-700">
                  Card
                </span>

              </div>

              <span className="font-bold text-blue-700">
                {cardPayments}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* =========================
          RECENT PAYMENTS
      ========================= */}

      <div className="bg-white rounded-xl shadow-md overflow-hidden">

        <div className="p-5 border-b border-gray-200">

          <h2 className="text-xl font-bold text-gray-800">
            Recent Payments
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Latest payment transactions
          </p>

        </div>

        {payments.length === 0 ? (

          <div className="p-10 text-center">

            <div className="text-5xl mb-4">
              💳
            </div>

            <h3 className="text-lg font-semibold text-gray-700">
              No payments found
            </h3>

            <p className="text-gray-500 mt-1">
              No payment transactions are available.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-50">

                <tr>

                  <th className="text-left p-4 text-sm font-semibold text-gray-500">
                    Payment
                  </th>

                  <th className="text-left p-4 text-sm font-semibold text-gray-500">
                    Customer
                  </th>

                  <th className="text-left p-4 text-sm font-semibold text-gray-500">
                    Order
                  </th>

                  <th className="text-left p-4 text-sm font-semibold text-gray-500">
                    Method
                  </th>

                  <th className="text-left p-4 text-sm font-semibold text-gray-500">
                    Amount
                  </th>

                  <th className="text-left p-4 text-sm font-semibold text-gray-500">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {payments.slice(0, 5).map((payment) => (

                  <tr
                    key={payment.id}
                    className="border-t hover:bg-gray-50"
                  >

                    {/* PAYMENT */}

                    <td className="p-4">

                      <p className="font-semibold text-gray-800">
                        #{payment.id}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {payment.transaction_id ||
                          "No transaction ID"}
                      </p>

                    </td>

                    {/* CUSTOMER */}

                    <td className="p-4">

                      <p className="font-semibold text-gray-800">
                        {payment.customer_name ||
                          "Unknown customer"}
                      </p>

                      <p className="text-xs text-gray-500">
                        {payment.customer_email ||
                          "No email"}
                      </p>

                    </td>

                    {/* ORDER */}

                    <td className="p-4">

                      <p className="font-semibold text-gray-800">
                        Order #{payment.order}
                      </p>

                    </td>

                    {/* METHOD */}

                    <td className="p-4">

                      {payment.method === "mpesa" && (
                        <span className="text-green-700 font-medium">
                          📱 M-Pesa
                        </span>
                      )}

                      {payment.method === "cash" && (
                        <span className="text-yellow-700 font-medium">
                          💵 Cash
                        </span>
                      )}

                      {payment.method === "card" && (
                        <span className="text-blue-700 font-medium">
                          💳 Card
                        </span>
                      )}

                      {!payment.method && (
                        <span className="text-gray-500">
                          Unknown
                        </span>
                      )}

                    </td>

                    {/* AMOUNT */}

                    <td className="p-4">

                      <span className="font-bold text-gray-800">
                        {formatMoney(payment.amount)}
                      </span>

                    </td>

                    {/* STATUS */}

                    <td className="p-4">

                      <span
                        className={`
                          px-3
                          py-1
                          rounded-full
                          text-xs
                          font-semibold
                          ${
                            payment.status === "paid"
                              ? "bg-green-100 text-green-700"
                              : payment.status === "processing"
                              ? "bg-orange-100 text-orange-700"
                              : payment.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : payment.status === "failed"
                              ? "bg-red-100 text-red-700"
                              : "bg-gray-100 text-gray-700"
                          }
                        `}
                      >
                        {payment.status || "Unknown"}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
};

export default AdminDashboard;