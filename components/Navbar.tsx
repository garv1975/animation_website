"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 shadow-lg",
                scrolled
                    ? "bg-white/95 backdrop-blur-xl border-b border-gray-200"
                    : "bg-white/90 backdrop-blur-md"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    {/* Custom SVG Icon (Abstract Lightning/Banana) */}
                    <div className="w-10 h-10 relative bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl p-2 group-hover:scale-110 transition-transform duration-300 shadow-md">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-full h-full text-white"
                        >
                            <path
                                d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="currentColor"
                                className="drop-shadow-sm"
                            />
                        </svg>
                    </div>
                    <span className="font-bold text-2xl tracking-tight text-gray-900 group-hover:text-orange-600 transition-colors">
                        Nano Banana
                    </span>
                </Link>

                <button className="relative px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 text-white bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 hover:shadow-xl hover:shadow-orange-500/50 hover:scale-105 active:scale-95 overflow-hidden group">
                    <span className="relative z-10 flex items-center gap-2">
                        Order Now
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
            </div>
        </motion.nav>
    );
}
