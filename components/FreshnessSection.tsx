"use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";

interface FreshnessSectionProps {
    product: Product;
}

export default function FreshnessSection({ product }: FreshnessSectionProps) {
    return (
        <section className="py-24 px-6 bg-gray-50">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        {product.freshnessSection.title}
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-pink-500 mx-auto mb-8 rounded-full" />
                    <p className="text-xl text-gray-600 leading-relaxed">
                        {product.freshnessSection.description}
                    </p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {product.features.map((feature, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="font-semibold text-gray-900">{feature}</h3>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
