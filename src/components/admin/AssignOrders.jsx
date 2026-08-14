import React, { useEffect, useState } from "react";
import api from "../context/api/api";

const AssignOrders = () => {
  const [orders, setOrders] = useState([]);
  const [deliverers, setDeliverers] = useState([]);
  const [selectedDeliverers, setSelectedDeliverers] = useState({});
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(null);

  // =========================
  // FETCH ORDERS
  // =========================
  const FetchOrders = async () => {
    try {
      const res = await api.get("orders/orders");
      console.log("Orders:", res.data);
      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  // =========================
  // FETCH DELIVERERS
  // =========================
  const FetchDeliverers = async () => {
    try {
      const res = await api.get("admin/deliverer");
      console.log("Deliverers:", res.data);
      setDeliverers(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchOrders();
    FetchDeliverers();
  }, []);

  // =========================
  // SELECT DELIVERER
  // =========================
  const handleDelivererChange = (orderId, delivererId) => {
    setSelectedDeliverers((prev) => ({
      ...prev,
      [orderId]: delivererId,
    }));
  };

  // =========================
  // ASSIGN ORDER
  // =========================
  const handleAssign = async (orderId) => {
    const delivererId = selectedDeliverers[orderId];

    if (!delivererId) {
      alert("Please select a deliverer.");
      return;
    }

    try {
      setAssigning(orderId);

      const res = await api.post(
        `admin/orders/${orderId}/assign/`,
        {
          deliverer_id: Number(delivererId),
        }
      );

      console.log(res.data);

      alert("Deliverer assigned successfully!");

      // Refresh orders
      await FetchOrders();

      // Remove selected deliverer from this order
      setSelectedDeliverers((prev) => {
        const updated = { ...prev };
        delete updated[orderId];
        return updated;
      });

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.error ||
        "Failed to assign deliverer."
      );

    } finally {
      setAssigning(null);
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-8">

        <h1 className="dash-header text-4xl md:text-5xl font-bold">
          Assign Orders
        </h1>

        <p className="text-gray-500 mt-2">
          Assign customer orders to available deliverers.
        </p>

      </div>

      {/* Orders */}
      <div className="max-w-6xl mx-auto space-y-5">

        {orders.length === 0 ? (

          <div className="bg-white rounded-xl shadow p-8 text-center">
            <p className="text-gray-500">
              No orders available.
            </p>
          </div>

        ) : (

          orders.map((order) => (

            <div
              key={order.id}
              className="bg-white rounded-xl shadow-md p-5"
            >

              {/* Order header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">

                <div>

                  <h2 className="text-xl font-bold text-amber-900">
                    Order #{order.id}
                  </h2>

                  <p className="text-gray-500">
                    Customer: {order.user?.username || "Customer"}
                  </p>

                </div>

                <div>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium
                      ${
                        order.deliverer
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }
                    `}
                  >
                    {order.deliverer
                      ? "Assigned"
                      : "Awaiting Deliverer"}
                  </span>

                </div>

              </div>

              {/* Order details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">

                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500">
                    Total Amount
                  </p>

                  <p className="text-lg font-bold text-amber-800">
                    KES {order.total_amount}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">

                  <p className="text-sm text-gray-500">
                    Status
                  </p>

                  <p className="text-lg font-semibold">
                    {order.status}
                  </p>

                </div>

                <div className="bg-gray-50 rounded-lg p-4">

                  <p className="text-sm text-gray-500">
                    Deliverer
                  </p>

                  <p className="text-lg font-semibold">
                    {order.deliverer?.name || "Not assigned"}
                  </p>

                </div>

              </div>

              {/* Assignment */}
              {!order.deliverer && (

                <div className="border-t pt-5">

                  <label className="block mb-2 font-medium text-gray-700">
                    Select Deliverer
                  </label>

                  <div className="flex flex-col md:flex-row gap-3">

                    <select
                      value={
                        selectedDeliverers[order.id] || ""
                      }
                      onChange={(e) =>
                        handleDelivererChange(
                          order.id,
                          e.target.value
                        )
                      }
                      className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >

                      <option value="">
                        Select a deliverer
                      </option>

                      {deliverers
                        .filter(
                          (deliverer) =>
                            deliverer.available !== false
                        )
                        .map((deliverer) => (

                          <option
                            key={deliverer.id}
                            value={deliverer.id}
                          >
                            {deliverer.name} (
                            {deliverer.username})
                          </option>

                        ))}

                    </select>

                    <button
                      onClick={() =>
                        handleAssign(order.id)
                      }
                      disabled={assigning === order.id}
                      className="bg-amber-800 text-white px-6 py-3 rounded-lg hover:bg-amber-900 disabled:bg-gray-400 transition"
                    >
                      {assigning === order.id
                        ? "Assigning..."
                        : "Assign Order"}
                    </button>

                  </div>

                </div>

              )}

              {/* Already assigned */}
              {order.deliverer && (

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">

                  <p className="text-green-700 font-medium">
                    ✓ Assigned to{" "}
                    {order.deliverer.name}
                  </p>

                </div>

              )}

            </div>

          ))

        )}

      </div>

    </div>
  );
};

export default AssignOrders;