import React, { useEffect, useState } from "react";
import api from "../context/api/api";
import { useNavigate } from "react-router-dom";

const Order = () => {
    const navigate = useNavigate();

    const [cart, setCart] = useState([]);

    const [formData, setFormData] = useState({
        delivery_address: "",
        delivery_date: "",
        delivery_method: "Pickup",
        cake_message: "",
        special_instructions: "",
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const savedCart =
            JSON.parse(localStorage.getItem("cart")) || [];

        setCart(savedCart);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const increaseQuantity = (id) => {
        const updatedCart = cart.map((item) =>
            item.id === id
                ? {
                    ...item,
                    quantity: item.quantity + 1,
                }
                : item
        );

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );
    };

    const decreaseQuantity = (id) => {
        const updatedCart = cart
            .map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity - 1,
                    }
                    : item
            )
            .filter(item => item.quantity > 0);

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );
    };

    const removeItem = (id) => {
        const updatedCart = cart.filter(
            item => item.id !== id
        );

        setCart(updatedCart);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedCart)
        );
    };

    const totalAmount = cart.reduce(
        (total, item) =>
            total +
            Number(item.price) * Number(item.quantity),
        0
    );

    const handleSubmit = async (e) => {
      e.preventDefault();

      if (cart.length === 0) {
          alert("Your cart is empty.");
          return;
      }

      if (!formData.delivery_address.trim()) {
          alert("Please enter a delivery address.");
          return;
      }

      try {
          setLoading(true);

          const orderData = {
              delivery_address: formData.delivery_address,
              items: cart.map((item) => ({
                  product: item.id,
                  quantity: Number(item.quantity),
              })),
          };

          console.log("Sending order:", orderData);

          const res = await api.post(
              "orders/orders/",
              orderData
          );

          console.log("Created order:", res.data);

          // Make sure the backend actually returned an ID
          if (!res.data?.id) {
              console.error("Backend did not return order ID:", res.data);
              alert("Order was created but no order ID was returned.");
              return;
          }

          // Save order ID so Payment can recover it after refresh
          localStorage.setItem(
              "pendingOrderId",
              String(res.data.id)
          );

          // Clear cart only AFTER order was successfully created
          localStorage.removeItem("cart");

          // Go to payment
          navigate("/customer-dashboard/payment", {
              state: {
                  orderId: res.data.id,
              },
          });

      } catch (error) {
          console.error(
              "Order creation error:",
              error.response?.data || error
          );

          alert(
              error.response?.data?.detail ||
              JSON.stringify(error.response?.data) ||
              "Unable to place order."
          );
      } finally {
          setLoading(false);
      }
  };

    return (
        <div className="min-h-screen bg-amber-50 px-4 py-8">

            <div className="mx-auto max-w-4xl">

                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-amber-900">
                        Place Your Order
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Freshly baked treats made with love.
                    </p>
                </div>


                {/* CART */}
                <div className="mb-8 rounded-xl bg-white p-6 shadow-lg">

                    <h2 className="mb-6 text-2xl font-bold text-amber-800">
                        Your Order
                    </h2>

                    {cart.length === 0 ? (
                        <div className="py-10 text-center">
                            <p className="text-gray-500">
                                Your cart is empty.
                            </p>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/customer-dashboard/gallery")
                                }
                                className="mt-4 rounded-lg bg-amber-900 px-6 py-3 text-white"
                            >
                                Browse Products
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">

                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center gap-4 rounded-lg border p-4"
                                >

                                    {item.image && (
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="h-20 w-20 rounded-lg object-cover"
                                        />
                                    )}

                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900">
                                            {item.name}
                                        </h3>

                                        <p className="text-amber-700">
                                            KSh{" "}
                                            {Number(
                                                item.price
                                            ).toLocaleString()}
                                        </p>
                                    </div>


                                    {/* QUANTITY */}
                                    <div className="flex items-center gap-3">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                decreaseQuantity(
                                                    item.id
                                                )
                                            }
                                            className="h-8 w-8 rounded bg-gray-200"
                                        >
                                            -
                                        </button>

                                        <span className="font-semibold">
                                            {item.quantity}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                increaseQuantity(
                                                    item.id
                                                )
                                            }
                                            className="h-8 w-8 rounded bg-amber-200"
                                        >
                                            +
                                        </button>

                                    </div>


                                    {/* SUBTOTAL */}
                                    <div className="w-28 text-right font-bold">
                                        KSh{" "}
                                        {(
                                            Number(item.price) *
                                            Number(item.quantity)
                                        ).toLocaleString()}
                                    </div>


                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeItem(item.id)
                                        }
                                        className="text-red-600"
                                    >
                                        Remove
                                    </button>

                                </div>
                            ))}


                            {/* TOTAL */}
                            <div className="mt-6 border-t pt-5">
                                <div className="flex justify-between">
                                    <span className="text-xl font-semibold">
                                        Total
                                    </span>

                                    <span className="text-2xl font-bold text-green-600">
                                        KSh{" "}
                                        {totalAmount.toLocaleString()}
                                    </span>
                                </div>
                            </div>

                        </div>
                    )}
                </div>


                {/* ORDER DETAILS */}
                {cart.length > 0 && (
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-xl bg-white p-8 shadow-lg"
                    >

                        <h2 className="mb-8 text-2xl font-bold text-amber-800">
                            Order Details
                        </h2>


                        {/* DELIVERY DATE */}
                        <div className="mb-5">
                            <label className="mb-2 block font-medium">
                                Pickup / Delivery Date
                            </label>

                            <input
                                type="date"
                                name="delivery_date"
                                value={
                                    formData.delivery_date
                                }
                                onChange={handleChange}
                                className="w-full rounded-lg border px-4 py-3"
                            />
                        </div>


                        {/* DELIVERY METHOD */}
                        <div className="mb-5">

                            <label className="mb-3 block font-medium">
                                Delivery Method
                            </label>

                            <div className="flex gap-6">

                                <label>
                                    <input
                                        type="radio"
                                        name="delivery_method"
                                        value="Pickup"
                                        checked={
                                            formData.delivery_method ===
                                            "Pickup"
                                        }
                                        onChange={handleChange}
                                    />

                                    <span className="ml-2">
                                        Pickup
                                    </span>
                                </label>


                                <label>
                                    <input
                                        type="radio"
                                        name="delivery_method"
                                        value="Home Delivery"
                                        checked={
                                            formData.delivery_method ===
                                            "Home Delivery"
                                        }
                                        onChange={handleChange}
                                    />

                                    <span className="ml-2">
                                        Home Delivery
                                    </span>
                                </label>

                            </div>
                        </div>


                        {/* ADDRESS */}
                        <div className="mb-5">

                            <label className="mb-2 block font-medium">
                                Delivery Address
                            </label>

                            <input
                                type="text"
                                name="delivery_address"
                                value={
                                    formData.delivery_address
                                }
                                onChange={handleChange}
                                placeholder="Enter your delivery location"
                                className="w-full rounded-lg border px-4 py-3"
                            />

                        </div>


                        {/* CAKE MESSAGE */}
                        <div className="mb-5">

                            <label className="mb-2 block font-medium">
                                Message on Cake
                            </label>

                            <input
                                type="text"
                                name="cake_message"
                                value={
                                    formData.cake_message
                                }
                                onChange={handleChange}
                                placeholder="Happy Birthday Sarah!"
                                className="w-full rounded-lg border px-4 py-3"
                            />

                        </div>


                        {/* SPECIAL INSTRUCTIONS */}
                        <div className="mb-6">

                            <label className="mb-2 block font-medium">
                                Special Instructions
                            </label>

                            <textarea
                                rows="4"
                                name="special_instructions"
                                value={
                                    formData.special_instructions
                                }
                                onChange={handleChange}
                                placeholder="Any special instructions..."
                                className="w-full rounded-lg border px-4 py-3"
                            />

                        </div>


                        {/* FINAL TOTAL */}
                        <div className="mb-6 rounded-lg bg-amber-100 p-5">

                            <div className="flex justify-between">

                                <span className="text-xl font-bold text-amber-900">
                                    Order Total
                                </span>

                                <span className="text-2xl font-bold text-green-700">
                                    KSh{" "}
                                    {totalAmount.toLocaleString()}
                                </span>

                            </div>

                        </div>


                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-amber-900 p-4 text-lg font-semibold text-white hover:bg-amber-800 disabled:bg-gray-400"
                        >
                            {loading
                                ? "Placing Order..."
                                : "Place Order & Continue to Payment"}
                        </button>

                    </form>
                )}

            </div>
        </div>
    );
};

export default Order;