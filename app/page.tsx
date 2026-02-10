"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductDetails from "@/components/ProductDetails";
import FreshnessSection from "@/components/FreshnessSection";
import BuyNowSection from "@/components/BuyNowSection";
import { cn } from "@/lib/utils";

export default function Home() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const product = products[currentIndex];

    useEffect(() => {
        // Reset scroll when product changes
        window.scrollTo(0, 0);
    }, [currentIndex]);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % products.length);
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
    };

    return (
        <main className="min-h-screen relative selection:bg-orange-500 selection:text-white">
            <Navbar />

            <AnimatePresence mode="wait">
                <motion.div
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Scrollable Content */}
                    <ProductBottleScroll product={product} />

                    <div className="bg-white relative z-10">
                        <ProductDetails product={product} />
                        <FreshnessSection product={product} />
                        <BuyNowSection product={product} />

                        {/* Next Flavor Call to Action */}
                        <div className="py-24 px-6 bg-white text-center">
                            <button
                                onClick={handleNext}
                                className="group relative inline-flex items-center justify-center px-12 py-6 overflow-hidden font-bold text-white transition-all duration-300 bg-black rounded-full hover:scale-105 active:scale-95 active:ring-2 active:ring-offset-2 active:ring-black"
                            >
                                <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-purple-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out"></span>
                                <span className="relative flex items-center gap-3">
                                    Next Flavor: {products[(currentIndex + 1) % products.length].name}
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            <Footer />

            {/* Persistence Navigation */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-white/10 backdrop-blur-md border border-white/20 p-1 rounded-full shadow-2xl flex items-center gap-1">
                {products.map((p, idx) => (
                    <button
                        key={p.id}
                        onClick={() => setCurrentIndex(idx)}
                        className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                            currentIndex === idx
                                ? "bg-white text-black shadow-sm"
                                : "text-gray-500 hover:text-white hover:bg-white/10"
                        )}
                    >
                        {p.name}
                    </button>
                ))}
            </div>

            {/* Floating Navigation Arrows */}
            <button
                onClick={handlePrev}
                className="fixed left-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:scale-110 transition-all duration-300"
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            <button
                onClick={handleNext}
                className="fixed right-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:scale-110 transition-all duration-300"
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>

        </main>
    );
}
