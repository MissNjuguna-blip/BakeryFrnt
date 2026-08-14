import React, { useEffect, useState } from "react";
import api from "../context/api/api";

const ViewOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");

  // ------------------------------------
  // FETCH ORDERS
  // ------------------------------------

  const fetchOrders = async () => {
    try {
      const res = await api.get("orders/orders/");
      console.log(res.data);

      setOrders(res.data);
    } catch (error) {
      console.log(error);
      setError("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ------------------------------------
  // STATUS COLORS
  // ------------------------------------

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";

      case "received":
        return "bg-blue-100 text-blue-700";

      case "preparing":
        return "bg-orange-100 text-orange-700";

      case "ready":
        return "bg-green-100 text-green-700";

      case "out_for_delivery":
        return "bg-purple-100 text-purple-700";

      case "delivered":
        return "bg-green-200 text-green-800";

      case "cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // ------------------------------------
  // FORMAT STATUS
  // ------------------------------------

  const formatStatus = (status) => {
    if (!status) return "Unknown";

    return status
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  // ------------------------------------
  // FILTER ORDERS
  // ------------------------------------

  const filteredOrders =
    statusFilter === "All"
      ? orders
      : orders.filter(
          (order) =>
            order.status?.toLowerCase() ===
            statusFilter.toLowerCase()
        );

  // ------------------------------------
  // TOTAL SALES
  // ------------------------------------

  const totalSales = orders.reduce(
    (total, order) =>
      total + Number(order.total_amount || 0),
    0
  );

  // ------------------------------------
  // ORDER COUNTS
  // ------------------------------------

  const pendingOrders = orders.filter(
    (order) =>
      order.status?.toLowerCase() === "pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order) =>
      order.status?.toLowerCase() === "delivered"
  ).length;

  // ------------------------------------
  // LOADING
  // ------------------------------------

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <p className="text-lg text-amber-800">
          Loading orders...
        </p>
      </div>
    );
  }

  // ------------------------------------
  // UI
  // ------------------------------------

  return (
    <div className="min-h-screen bg-amber-50 p-4 md:p-8">

      {/* HEADER */}

      <div className="max-w-7xl mx-auto mb-8">

        <h1 className="text-4xl font-bold text-amber-900">
          Order Management
        </h1>

        <p className="text-gray-600 mt-2">
          View and manage bakery customer orders.
        </p>

      </div>


      {/* ERROR */}

      {error && (
        <div className="max-w-7xl mx-auto mb-6 bg-red-100 text-red-700 p-4 rounded-xl">
          {error}
        </div>
      )}


      {/* STATISTICS */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

        {/* TOTAL ORDERS */}

        <div className="bg-white rounded-2xl shadow p-5 border-l-4 border-amber-700">

          <p className="text-gray-500 text-sm">
            Total Orders
          </p>

          <h2 className="text-3xl font-bold text-amber-900 mt-2">
            {orders.length}
          </h2>

        </div>


        {/* PENDING */}

        <div className="bg-white rounded-2xl shadow p-5 border-l-4 border-yellow-500">

          <p className="text-gray-500 text-sm">
            Pending Orders
          </p>

          <h2 className="text-3xl font-bold text-yellow-700 mt-2">
            {pendingOrders}
          </h2>

        </div>


        {/* DELIVERED */}

        <div className="bg-white rounded-2xl shadow p-5 border-l-4 border-green-500">

          <p className="text-gray-500 text-sm">
            Delivered
          </p>

          <h2 className="text-3xl font-bold text-green-700 mt-2">
            {deliveredOrders}
          </h2>

        </div>


        {/* SALES */}

        <div className="bg-white rounded-2xl shadow p-5 border-l-4 border-purple-500">

          <p className="text-gray-500 text-sm">
            Total Sales
          </p>

          <h2 className="text-2xl font-bold text-purple-700 mt-2">
            KES {totalSales.toLocaleString()}
          </h2>

        </div>

      </div>


      {/* FILTER BAR */}

      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow p-5 mb-6">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>

            <h2 className="text-xl font-bold text-amber-900">
              Customer Orders
            </h2>

            <p className="text-gray-500 text-sm">
              {filteredOrders.length} orders displayed
            </p>

          </div>


          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            className="border border-gray-300 rounded-xl px-4 py-2 bg-white focus:ring-2 focus:ring-amber-500 outline-none"
          >

            <option value="All">
              All Orders
            </option>

            <option value="pending">
              Pending
            </option>

            <option value="received">
              Received
            </option>

            <option value="preparing">
              Preparing
            </option>

            <option value="ready">
              Ready
            </option>

            <option value="out_for_delivery">
              Out for Delivery
            </option>

            <option value="delivered">
              Delivered
            </option>

            <option value="cancelled">
              Cancelled
            </option>

          </select>

        </div>

      </div>


      {/* ORDERS */}

      <div className="max-w-7xl mx-auto">

        {filteredOrders.length === 0 ? (

          <div className="bg-white rounded-2xl shadow p-12 text-center">

            <h3 className="text-xl font-semibold text-gray-700">
              No orders found
            </h3>

            <p className="text-gray-500 mt-2">
              There are currently no orders matching this filter.
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {filteredOrders.map((order) => (

              <div
                key={order.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
              >

                {/* ORDER HEADER */}

                <div className="bg-amber-800 text-white p-5">

                  <div className="flex justify-between items-start">

                    <div>

                      <p className="text-amber-200 text-sm">
                        Order
                      </p>

                      <h2 className="text-2xl font-bold">
                        #{order.id}
                      </h2>

                    </div>


                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                        order.status
                      )}`}
                    >
                      {formatStatus(order.status)}
                    </span>

                  </div>

                </div>


                {/* ORDER CONTENT */}

                <div className="p-5">

                  {/* CUSTOMER */}

                  <div className="mb-5">

                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Customer
                    </p>

                    <p className="text-lg font-semibold text-gray-800">
                      {order.customer_name}
                    </p>

                  </div>


                  {/* ITEMS */}

                  <div className="border-t pt-4">

                    <p className="text-xs uppercase tracking-wide text-gray-400 mb-3">
                      Order Items
                    </p>


                    <div className="space-y-3">

                      {order.items?.map((item) => (

                        <div
                          key={item.id}
                          className="flex justify-between items-center bg-gray-50 rounded-lg p-3"
                        >

                          <div>

                            <p className="font-medium text-gray-800">
                              {item.product_name ||
                                item.product?.name ||
                                "Product"}
                            </p>

                            <p className="text-sm text-gray-500">
                              Quantity: {item.quantity}
                            </p>

                          </div>


                          <p className="font-semibold text-amber-800">
                            KES{" "}
                            {Number(
                              item.price ||
                                item.subtotal ||
                                0
                            ).toLocaleString()}
                          </p>

                        </div>

                      ))}

                    </div>

                  </div>


                  {/* DELIVERY ADDRESS */}

                  <div className="border-t mt-5 pt-4">

                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Delivery Address
                    </p>

                    <p className="text-gray-700 mt-1">
                      {order.delivery_address ||
                        "Pickup"}
                    </p>

                  </div>


                  {/* DATE */}

                  <div className="border-t mt-5 pt-4">

                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Order Date
                    </p>

                    <p className="text-gray-700 mt-1">

                      {order.created_at
                        ? new Date(
                            order.created_at
                          ).toLocaleString()
                        : "N/A"}

                    </p>

                  </div>


                  {/* TOTAL */}

                  <div className="border-t mt-5 pt-5 flex justify-between items-center">

                    <div>

                      <p className="text-gray-500 text-sm">
                        Order Total
                      </p>

                      <p className="text-2xl font-bold text-amber-900">
                        KES{" "}
                        {Number(
                          order.total_amount || 0
                        ).toLocaleString()}
                      </p>

                    </div>


                    <button
                      onClick={() =>
                        setSelectedOrder(order)
                      }
                      className="bg-amber-800 text-white px-5 py-2.5 rounded-xl hover:bg-amber-900 transition"
                    >
                      View Details
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>


      {/* -------------------------------- */}
      {/* ORDER DETAILS MODAL */}
      {/* -------------------------------- */}

      {selectedOrder && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

            {/* MODAL HEADER */}

            <div className="bg-amber-800 text-white p-6 flex justify-between items-center">

              <div>

                <p className="text-amber-200 text-sm">
                  Order Details
                </p>

                <h2 className="text-2xl font-bold">
                  Order #{selectedOrder.id}
                </h2>

              </div>


              <button
                onClick={() =>
                  setSelectedOrder(null)
                }
                className="text-white text-2xl hover:text-amber-200"
              >
                ×
              </button>

            </div>


            {/* MODAL BODY */}

            <div className="p-6 space-y-6">

              {/* CUSTOMER */}

              <div>

                <p className="text-sm text-gray-400">
                  Customer
                </p>

                <p className="font-semibold text-lg">
                  {selectedOrder.customer_name}
                </p>

              </div>


              {/* ITEMS */}

              <div>

                <p className="text-sm text-gray-400 mb-3">
                  Items
                </p>

                <div className="space-y-3">

                  {selectedOrder.items?.map(
                    (item) => (

                      <div
                        key={item.id}
                        className="flex justify-between bg-gray-50 p-4 rounded-lg"
                      >

                        <div>

                          <p className="font-semibold">
                            {item.product_name ||
                              item.product?.name ||
                              "Product"}
                          </p>

                          <p className="text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>

                        </div>

                        <p className="font-semibold text-amber-800">
                          KES{" "}
                          {Number(
                            item.price ||
                              item.subtotal ||
                              0
                          ).toLocaleString()}
                        </p>

                      </div>

                    )
                  )}

                </div>

              </div>


              {/* DELIVERY */}

              <div className="bg-amber-50 rounded-xl p-4">

                <p className="text-sm text-gray-500">
                  Delivery Address
                </p>

                <p className="font-medium text-gray-800 mt-1">
                  {selectedOrder.delivery_address ||
                    "Pickup"}
                </p>

              </div>


              {/* STATUS */}

              <div>

                <p className="text-sm text-gray-500">
                  Current Status
                </p>

                <span
                  className={`inline-block mt-2 px-4 py-2 rounded-full ${getStatusStyle(
                    selectedOrder.status
                  )}`}
                >
                  {formatStatus(
                    selectedOrder.status
                  )}
                </span>

              </div>


              {/* TOTAL */}

              <div className="border-t pt-5 flex justify-between">

                <span className="text-lg font-semibold">
                  Total
                </span>

                <span className="text-2xl font-bold text-amber-900">
                  KES{" "}
                  {Number(
                    selectedOrder.total_amount || 0
                  ).toLocaleString()}
                </span>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default ViewOrders;