"use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";

interface BuyNowSectionProps {
    product: Product;
}

export default function BuyNowSection({ product }: BuyNowSectionProps) {
    return (
        <section className="py-24 px-6 bg-white border-t border-gray-100">
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 bg-gray-900 rounded-[2.5rem] p-8 md:p-16 overflow-hidden relative">
                {/* Background Gradients */}
                <div
                    className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-500/20 to-purple-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"
                />
                <div
                    className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-500/10 to-teal-500/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"
                />

                <div className="flex-1 space-y-8 relative z-10 text-center md:text-left">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        Ready to taste the future?
                    </h2>
                    <div className="space-y-4">
                        {product.buyNowSection.processingParams.map((param, idx) => (
                            <div key={idx} className="flex items-center gap-3 text-gray-300 justify-center md:justify-start">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                {param}
                            </div>
                        ))}
                    </div>
                    <div className="text-gray-400 text-sm max-w-md">
                        <p className="mb-2">🚚 {product.buyNowSection.deliveryPromise}</p>
                        <p>🛡️ {product.buyNowSection.returnPolicy}</p>
                    </div>
                </div>

                <div className="w-full md:w-auto bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center relative z-10 min-w-[300px]">
                    <div className="text-gray-300 text-sm mb-2">{product.buyNowSection.unit}</div>
                    <div className="text-5xl font-bold text-white mb-6">{product.buyNowSection.price}</div>
                    <button className="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-orange-500/25 transition-all outline-none ring-2 ring-transparent focus:ring-orange-500">
                        Add to Cart
                    </button>
                </div>
            </div>
        </section>
    );
}
