
import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
    const navigate = useNavigate();

    const handleSpecialtyClick = (specialty) => {
        navigate("/landing-gallery", {
            state: {
                intent: specialty,
            },
        });
    };
    return (
        <div className="min-h-screen bg-[#fffaf5] text-[#3b2417]">
        
            <nav className="fixed left-0 right-0 top-0 z-50 border-b border-[#ead9c8]/60 bg-[#fffaf5]/90 backdrop-blur-md">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
                    {/* Logo */}
                    <div
                        className="flex cursor-pointer items-center gap-3"
                        onClick={() => navigate("/landing-gallery")}
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8b451f] text-2xl shadow-md">
                            🥐
                        </div>
                        <div>
                            <h1 className="font-serif text-xl font-bold tracking-wide text-[#5b2c18]">
                                Sweet Crumbs
                            </h1>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-[#a56a42]">
                                Artisan Bakery
                            </p>
                        </div>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden items-center gap-8 md:flex">
                        <a
                            href="#home"
                            className="text-sm font-medium text-[#5b2c18] transition hover:text-[#b5651d]"
                        >
                            Home
                        </a>

                        <a
                            href="#about"
                            className="text-sm font-medium text-[#6f4a36] transition hover:text-[#b5651d]"
                        >About</a>
                        <a
                            href="#specialties"
                            className="text-sm font-medium text-[#6f4a36] transition hover:text-[#b5651d]"
                        >
                            Our Specialties
                        </a>
                        <a
                            href="#contact"
                            className="text-sm font-medium text-[#6f4a36] transition hover:text-[#b5651d]"
                        >
                            Contact
                        </a>
                    </div>
                    {/* Login */}
                    <button
                        onClick={() => navigate("/login")}
                        className="rounded-full bg-[#8b451f] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#6f3518] hover:shadow-lg"
                    >
                        Log In
                    </button>
                    <button
                        onClick={() => navigate("/signup")}
                        className="rounded-full bg-[#8b451f] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#6f3518] hover:shadow-lg"
                    >
                        Sign Up
                    </button>
                </div>
            </nav>
            
            <section
                id="home"
                className="relative overflow-hidden pt-28"
            >
                {/* Background decoration */}
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#f4d7b5]/40 blur-3xl" />
                <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#e9b98c]/30 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">

                    {/* Hero text */}
                    <div className="max-w-2xl">

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e5c6a9] bg-[#fff4e8] px-4 py-2">
                            <span className="text-lg">
                                ✨
                            </span>

                            <span className="text-xs font-bold uppercase tracking-widest text-[#8b451f]">
                                Freshly baked every day
                            </span>
                        </div>

                        <h1 className="font-serif text-5xl font-bold leading-[1.05] text-[#432719] sm:text-6xl lg:text-7xl">
                            Baked with
                            <span className="block text-[#b5651d]">
                                love & butter.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-[#765642]">
                            Discover delicious artisan breads, beautiful
                            cakes, buttery pastries, and sweet treats
                            freshly prepared for you every day.
                        </p>

                        {/* Buttons */}
                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">

                            <button
                                onClick={() => navigate("/landing-gallery")}
                                className="rounded-full bg-[#8b451f] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#8b451f]/20 transition hover:-translate-y-1 hover:bg-[#6f3518]"
                            >
                                Explore Our Bakery
                                <span className="ml-2">
                                    →
                                </span>
                            </button>

                            <a
                                href="#specialties"
                                className="rounded-full border-2 border-[#8b451f] px-7 py-3.5 text-center font-semibold text-[#8b451f] transition hover:bg-[#8b451f] hover:text-white"
                            >
                                View Specialties
                            </a>

                        </div>

                        {/* Trust indicators */}
                        <div className="mt-10 flex flex-wrap gap-8 border-t border-[#e6d5c5] pt-7">

                            <div>
                                <p className="font-serif text-2xl font-bold text-[#5b2c18]">
                                    10+
                                </p>

                                <p className="text-sm text-[#856a57]">
                                    Years Baking
                                </p>
                            </div>

                            <div>
                                <p className="font-serif text-2xl font-bold text-[#5b2c18]">
                                    50+
                                </p>

                                <p className="text-sm text-[#856a57]">
                                    Fresh Products
                                </p>
                            </div>

                            <div>
                                <p className="font-serif text-2xl font-bold text-[#5b2c18]">
                                    5k+
                                </p>

                                <p className="text-sm text-[#856a57]">
                                    Happy Customers
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Hero visual */}
                    <div className="relative flex min-h-[450px] items-center justify-center">

                        {/* Main circle */}
                        <div className="absolute h-[360px] w-[360px] rounded-full bg-[#f3d2b0] sm:h-[440px] sm:w-[440px]" />

                        <div className="relative flex h-[330px] w-[330px] items-center justify-center rounded-full bg-gradient-to-br from-[#c9793e] to-[#713516] shadow-2xl sm:h-[400px] sm:w-[400px]">

                            <div className="text-center text-white">
                                <div className="text-8xl drop-shadow-lg sm:text-9xl">
                                    🥐
                                </div>

                                <p className="mt-3 font-serif text-2xl font-bold">
                                    Freshly Baked
                                </p>

                                <p className="mt-1 text-sm text-[#f9dfc8]">
                                    Every morning
                                </p>
                            </div>
                        </div>

                        {/* Floating cards */}
                        <div className="absolute left-0 top-16 rounded-2xl border border-white/80 bg-white p-4 shadow-xl sm:left-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff0df] text-2xl">
                                    🍰
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Customer favorite
                                    </p>

                                    <p className="font-bold text-[#5b2c18]">
                                        Celebration Cakes
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute bottom-14 right-0 rounded-2xl border border-white/80 bg-white p-4 shadow-xl sm:right-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-2xl">
                                    ⭐
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Loved by customers
                                    </p>

                                    <p className="font-bold text-[#5b2c18]">
                                        4.9 / 5 Rating
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Decorative dots */}
                        <div className="absolute right-4 top-5 text-3xl text-[#b5651d]">
                            ✦
                        </div>

                        <div className="absolute bottom-5 left-10 text-2xl text-[#d89b68]">
                            ✦
                        </div>

                    </div>
                </div>
            </section>

            {/* =========================
                FEATURES
            ========================= */}
            <section className="bg-white py-16">
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <div className="grid gap-6 md:grid-cols-3">

                        <div className="rounded-3xl bg-[#fff7ef] p-7 transition hover:-translate-y-1 hover:shadow-lg">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5ddc4] text-3xl">
                                🌾
                            </div>

                            <h3 className="font-serif text-xl font-bold text-[#4d2b1c]">
                                Quality Ingredients
                            </h3>

                            <p className="mt-2 leading-7 text-[#806653]">
                                We carefully select quality ingredients
                                to make every bite taste exceptional.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-[#fff7ef] p-7 transition hover:-translate-y-1 hover:shadow-lg">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5ddc4] text-3xl">
                                🔥
                            </div>

                            <h3 className="font-serif text-xl font-bold text-[#4d2b1c]">
                                Freshly Baked
                            </h3>

                            <p className="mt-2 leading-7 text-[#806653]">
                                Our bakers prepare fresh products every
                                day so you can enjoy them at their best.
                            </p>
                        </div>

                        <div className="rounded-3xl bg-[#fff7ef] p-7 transition hover:-translate-y-1 hover:shadow-lg">
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5ddc4] text-3xl">
                                🚚
                            </div>

                            <h3 className="font-serif text-xl font-bold text-[#4d2b1c]">
                                Easy Delivery
                            </h3>

                            <p className="mt-2 leading-7 text-[#806653]">
                                Order your favorite treats online and
                                have them delivered right to your door.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* =========================
                ABOUT
            ========================= */}
            <section
                id="about"
                className="bg-[#fffaf5] py-20"
            >
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">

                    {/* Visual */}
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-4">

                            <div className="flex h-64 items-center justify-center rounded-[2rem] bg-[#d99a66] text-8xl shadow-lg">
                                🍞
                            </div>

                            <div className="mt-10 flex h-64 items-center justify-center rounded-[2rem] bg-[#f2d0ad] text-8xl shadow-lg">
                                🧁
                            </div>

                            <div className="-mt-6 flex h-64 items-center justify-center rounded-[2rem] bg-[#e7b27f] text-8xl shadow-lg">
                                🍪
                            </div>

                            <div className="flex h-64 items-center justify-center rounded-[2rem] bg-[#f5dfc7] text-8xl shadow-lg">
                                🎂
                            </div>

                        </div>
                    </div>

                    {/* Content */}
                    <div>
                        <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#b5651d]">
                            Our Story
                        </span>

                        <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#432719] sm:text-5xl">
                            More than a bakery,
                            <span className="block text-[#b5651d]">
                                it's a little happiness.
                            </span>
                        </h2>

                        <p className="mt-6 leading-8 text-[#765642]">
                            At Sweet Crumbs, we believe good food has the
                            power to make ordinary moments special.
                            That's why every loaf, pastry, cake, and cookie
                            is made with care.
                        </p>

                        <p className="mt-4 leading-8 text-[#765642]">
                            From your morning coffee companion to the cake
                            that makes your celebration unforgettable,
                            we're here to make every occasion a little
                            sweeter.
                        </p>

                        <button
                            onClick={() => navigate("/landing-gallery")}
                            className="mt-7 rounded-full bg-[#8b451f] px-7 py-3 font-semibold text-white transition hover:bg-[#6f3518]"
                        >
                            Discover Our Menu →
                        </button>
                    </div>

                </div>
            </section>

            {/* =========================
                SPECIALTIES
            ========================= */}
            <section
                id="specialties"
                className="bg-white py-20"
            >
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <div className="mx-auto max-w-2xl text-center">
                        <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#b5651d]">
                            Fresh from the oven
                        </span>

                        <h2 className="mt-3 font-serif text-4xl font-bold text-[#432719]">
                            Our Specialties
                        </h2>

                        <p className="mt-4 leading-7 text-[#765642]">
                            Something delicious for every craving.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {/* Artisan Pastries */}
                        <button
                            type="button"
                            onClick={() =>
                                handleSpecialtyClick({
                                    category: "Pastries",
                                    title: "Artisan Pastries",
                                })
                            }
                            className="group overflow-hidden rounded-3xl border border-[#ead9c8] bg-[#fffaf5] text-left shadow-sm transition hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#b5651d]"
                        >
                            <div className="flex h-52 items-center justify-center bg-[#f7dfc5] text-8xl transition duration-300 group-hover:scale-105">
                                🥐
                            </div>

                            <div className="p-5">
                                <h3 className="font-serif text-xl font-bold">
                                    Artisan Pastries
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#806653]">
                                    Buttery, flaky and freshly baked.
                                </p>

                                <p className="mt-4 font-bold text-[#b5651d]">
                                    From KSh 150
                                </p>

                                <p className="mt-3 text-sm font-semibold text-[#8b451f] opacity-0 transition group-hover:opacity-100">
                                    Explore pastries →
                                </p>
                            </div>
                        </button>

                        {/* Celebration Cakes */}
                        <button
                            type="button"
                            onClick={() =>
                                handleSpecialtyClick({
                                    category: "Cakes",
                                    title: "Celebration Cakes",
                                })
                            }
                            className="group overflow-hidden rounded-3xl border border-[#ead9c8] bg-[#fffaf5] text-left shadow-sm transition hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#b5651d]"
                        >
                            <div className="flex h-52 items-center justify-center bg-[#f4d3bd] text-8xl transition duration-300 group-hover:scale-105">
                                🎂
                            </div>

                            <div className="p-5">
                                <h3 className="font-serif text-xl font-bold">
                                    Celebration Cakes
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#806653]">
                                    Beautiful cakes for special moments.
                                </p>

                                <p className="mt-4 font-bold text-[#b5651d]">
                                    From KSh 1,500
                                </p>

                                <p className="mt-3 text-sm font-semibold text-[#8b451f] opacity-0 transition group-hover:opacity-100">
                                    Explore cakes →
                                </p>
                            </div>
                        </button>

                        {/* Cookies */}
                        <button
                            type="button"
                            onClick={() =>
                                handleSpecialtyClick({
                                    category: "Desserts",
                                    title: "Cookies",
                                })
                            }
                            className="group overflow-hidden rounded-3xl border border-[#ead9c8] bg-[#fffaf5] text-left shadow-sm transition hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#b5651d]"
                        >
                            <div className="flex h-52 items-center justify-center bg-[#f7e2c6] text-8xl transition duration-300 group-hover:scale-105">
                                🍪
                            </div>

                            <div className="p-5">
                                <h3 className="font-serif text-xl font-bold">
                                    Cookies
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#806653]">
                                    Golden, crunchy and irresistibly sweet.
                                </p>

                                <p className="mt-4 font-bold text-[#b5651d]">
                                    From KSh 100
                                </p>

                                <p className="mt-3 text-sm font-semibold text-[#8b451f] opacity-0 transition group-hover:opacity-100">
                                    Explore cookies →
                                </p>
                            </div>
                        </button>

                        {/* Fresh Bread */}
                        <button
                            type="button"
                            onClick={() =>
                                handleSpecialtyClick({
                                    category: "Bakery",
                                    title: "Fresh Bread",
                                })
                            }
                            className="group overflow-hidden rounded-3xl border border-[#ead9c8] bg-[#fffaf5] text-left shadow-sm transition hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#b5651d]"
                        >
                            <div className="flex h-52 items-center justify-center bg-[#ead4bd] text-8xl transition duration-300 group-hover:scale-105">
                                🍞
                            </div>

                            <div className="p-5">
                                <h3 className="font-serif text-xl font-bold">
                                    Fresh Bread
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#806653]">
                                    Soft, warm and baked fresh every morning.
                                </p>

                                <p className="mt-4 font-bold text-[#b5651d]">
                                    From KSh 120
                                </p>

                                <p className="mt-3 text-sm font-semibold text-[#8b451f] opacity-0 transition group-hover:opacity-100">
                                    Explore bread →
                                </p>
                            </div>
                        </button>

                    </div>

                    <div className="mt-10 text-center">
                        <button
                            onClick={() => navigate("/landing-gallery")}
                            className="rounded-full border-2 border-[#8b451f] px-8 py-3 font-semibold text-[#8b451f] transition hover:bg-[#8b451f] hover:text-white"
                        >
                            See All Products
                        </button>
                    </div>

                </div>
            </section>

            {/* =========================
                CTA
            ========================= */}
            <section className="px-5 py-16 lg:px-8">
                <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#713516] via-[#8b451f] to-[#b5651d] px-6 py-14 text-center text-white shadow-2xl sm:px-12">

                    <div className="mx-auto max-w-2xl">

                        <div className="mb-5 text-5xl">
                            🧁
                        </div>

                        <h2 className="font-serif text-3xl font-bold sm:text-4xl">
                            Ready for something delicious?
                        </h2>

                        <p className="mt-4 leading-7 text-[#f7dfca]">
                            Browse our freshly baked treats and place
                            your order today. Your next favorite dessert
                            is only a few clicks away.
                        </p>

                        {/* <button
                            onClick={() => navigate("/order")}
                            className="mt-7 rounded-full bg-white px-8 py-3.5 font-bold text-[#713516] shadow-lg transition hover:-translate-y-1 hover:bg-[#fff6ed]"
                        >
                            Order Now
                            <span className="ml-2">
                                →
                            </span>
                        </button>
 */}
                    </div>
                </div>
            </section>

            {/* =========================
                CONTACT
            ========================= */}
            <section
                id="contact"
                className="bg-[#fff4e8] py-16"
            >
                <div className="mx-auto max-w-7xl px-5 lg:px-8">

                    <div className="grid gap-10 md:grid-cols-3">

                        <div>
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8b451f] text-xl">
                                    🥐
                                </div>

                                <div>
                                    <h3 className="font-serif text-xl font-bold">
                                        Sweet Crumbs
                                    </h3>

                                    <p className="text-xs uppercase tracking-widest text-[#a56a42]">
                                        Artisan Bakery
                                    </p>
                                </div>
                            </div>

                            <p className="mt-5 max-w-sm text-sm leading-7 text-[#765642]">
                                Freshly baked happiness, made with love
                                and delivered to your doorstep.
                            </p>
                        </div>

                        <div>
                            <h3 className="font-serif text-lg font-bold">
                                Visit Us
                            </h3>

                            <div className="mt-4 space-y-3 text-sm text-[#765642]">
                                <p>📍 Nairobi, Kenya</p>
                                <p>📞 +254 700 000 000</p>
                                <p>✉️ hello@sweetcrumbs.com</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-serif text-lg font-bold">
                                Opening Hours
                            </h3>

                            <div className="mt-4 space-y-3 text-sm text-[#765642]">
                                <p className="flex justify-between">
                                    <span>Monday - Friday</span>
                                    <span className="font-semibold">
                                        7AM - 8PM
                                    </span>
                                </p>

                                <p className="flex justify-between">
                                    <span>Saturday</span>
                                    <span className="font-semibold">
                                        8AM - 8PM
                                    </span>
                                </p>

                                <p className="flex justify-between">
                                    <span>Sunday</span>
                                    <span className="font-semibold">
                                        9AM - 5PM
                                    </span>
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* =========================
                FOOTER
            ========================= */}
            <footer className="border-t border-[#ead9c8] bg-[#fffaf5] py-6">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-sm text-[#806653] sm:flex-row lg:px-8">

                    <p>
                        © {new Date().getFullYear()} Sweet Crumbs Bakery.
                        All rights reserved.
                    </p>

                    <p>
                        Made with ❤️ and lots of butter.
                    </p>

                </div>
            </footer>

        </div>
    );
};

export default LandingPage;

