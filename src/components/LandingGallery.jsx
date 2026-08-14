import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import api from "./context/api/api";

const LandingGallery = () => {
    const navigate = useNavigate();

    const [selectedImage, setSelectedImage] = useState(null);
    const [checkingAuth, setCheckingAuth] = useState(false);

    const images = [
        {
            id: 1,
            src: "/bakery1.jpg",
            title: "Freshly Baked",
            category: "Bakery",
        },
        {
            id: 2,
            src: "/bakery2.jpg",
            title: "Sweet Moments",
            category: "Cakes",
        },
        {
            id: 3,
            src: "/bakery3.jpg",
            title: "Golden Croissants",
            category: "Pastries",
        },
        {
            id: 4,
            src: "/bakery4.jpg",
            title: "Morning Delight",
            category: "Breakfast",
        },
        {
            id: 5,
            src: "/bakery5.jpg",
            title: "Birthday Treats",
            category: "Celebrations",
        },
        {
            id: 6,
            src: "/bakery6.jpg",
            title: "Chocolate Heaven",
            category: "Desserts",
        },
        {
            id: 7,
            src: "/bakery7.jpg",
            title: "Baked With Love",
            category: "Specials",
        },
        {
            id: 8,
            src: "/bakery8.jpg",
            title: "Our Signature",
            category: "Bakery",
        },
        {
            id: 9,
            src: "/bakery9.jpg",
            title: "Strawberry Goodness",
            category: "Bakery",
        },
    ];

    /*
     * ==========================================
     * HANDLE PRODUCT INTENT
     * ==========================================
     *
     * Visitor clicks a bakery product.
     *
     * 1. Check whether the user is authenticated.
     * 2. If authenticated -> product page.
     * 3. If not authenticated -> login.
     *
     */

    const handleProductIntent = async (image) => {
        try {
            setCheckingAuth(true);

            /*
             * Your api instance should already attach the
             * access token from localStorage.
             *
             * Change "auth/my-profile/" to the actual endpoint
             * you use for checking the logged-in user.
             */

            const response = await api.get("core/auth/me");

            if (response.status === 200) {
                // User is logged in.
                navigate(`/products/${image.id}`);
            }
        } catch (error) {
            console.log("User is not authenticated.");

            /*
             * Remember what product the user wanted.
             * After login you can redirect them to it.
             */
            localStorage.setItem(
                "intended_product",
                JSON.stringify({
                    id: image.id,
                    title: image.title,
                })
            );

            navigate("/login");
        } finally {
            setCheckingAuth(false);
        }
    };

    return (
        <section className="relative overflow-hidden bg-[#fffaf5] px-4 py-20 sm:px-6 lg:px-10">

            {/* Decorative background */}
            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />

            <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-orange-200/30 blur-3xl" />

            {/* Back button */}
            <button
                type="button"
                onClick={() => navigate(-1)}
                className="ml-10 shrink-0 text-5xl transition hover:scale-110 hover:text-orange-500"
                aria-label="Go back"
            >
                <i className="bi bi-arrow-left-circle-fill"></i>
            </button>

            <div className="relative mx-auto max-w-7xl">

                {/* Header */}
                <div className="mx-auto mb-14 max-w-2xl text-center">

                    <motion.span
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-block rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold tracking-wide text-amber-800"
                    >
                        OUR BAKERY
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mt-4 text-4xl font-extrabold tracking-tight text-amber-950 sm:text-5xl"
                    >
                        Baked With
                        <span className="text-orange-500"> Love</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-5 text-base leading-7 text-gray-600 sm:text-lg"
                    >
                        Take a peek inside our bakery. From warm pastries
                        to beautifully decorated cakes, every treat is made
                        fresh with care.
                    </motion.p>

                    <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-orange-400" />
                </div>

                {/* Gallery */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {images.map((image, index) => (
                        <motion.div
                            key={image.id}

                            initial={{
                                opacity: 0,
                                y: 30,
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}

                            viewport={{
                                once: true,
                                amount: 0.15,
                            }}

                            transition={{
                                duration: 0.5,
                                delay: index * 0.08,
                            }}

                            whileHover={{
                                y: -8,
                            }}

                            onClick={() => handleProductIntent(image)}

                            className={`group relative cursor-pointer overflow-hidden rounded-3xl bg-gray-200 shadow-lg ${
                                index === 0 || index === 5
                                    ? "lg:row-span-2 lg:h-[520px]"
                                    : "h-[250px]"
                            }`}
                        >

                            {/* Image */}
                            <img
                                src={image.src}
                                alt={image.title}
                                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                            />

                            {/* Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />

                            {/* Content */}
                            <div className="absolute inset-x-0 bottom-0 p-5">

                                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                                    {image.category}
                                </span>

                                <h3 className="mt-1 text-xl font-bold text-white">
                                    {image.title}
                                </h3>

                                <div className="mt-3 flex items-center gap-2 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                    Order this product
                                    <span>→</span>
                                </div>

                            </div>

                            {/* Intent indicator */}
                            <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-2 text-xs font-bold text-amber-800 opacity-0 shadow-md transition group-hover:opacity-100">
                                View Product
                            </div>

                            {/* Hover border */}
                            <div className="pointer-events-none absolute inset-0 rounded-3xl border-2 border-transparent transition duration-500 group-hover:border-amber-300/60" />

                        </motion.div>
                    ))}

                </div>

                {/* Loading overlay */}
                {checkingAuth && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">

                        <div className="rounded-2xl bg-white px-8 py-6 text-center shadow-2xl">

                            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-amber-600" />

                            <p className="mt-4 font-medium text-gray-700">
                                Checking your account...
                            </p>

                        </div>

                    </div>
                )}

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-14 text-center"
                >

                    <p className="text-gray-600">
                        Something delicious is always coming out of our oven.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                        className="mt-5 rounded-full bg-amber-700 px-7 py-3 font-semibold text-white shadow-lg shadow-amber-700/20 transition hover:-translate-y-1 hover:bg-amber-800"
                    >
                        Order Now
                    </button>

                </motion.div>

            </div>
        </section>
    );
};

export default LandingGallery;