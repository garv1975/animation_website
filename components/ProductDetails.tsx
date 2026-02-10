"use client";

import { motion } from "framer-motion";
import { Product } from "@/data/products";
import Image from "next/image";

interface ProductDetailsProps {
    product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
    return (
        <section className="py-24 px-6 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
                >
                    {/* Placeholder for details image, usually a lifestyle shot */}
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300">
                        <span className="text-lg">Lifestyle Image ({product.id})</span>
                    </div>
                    {/* If real images existed:
          <Image
            src={`${product.folderPath}/details.jpg`}
            alt={product.detailsSection.imageAlt}
            fill
            className="object-cover"
          />
          */}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <span className="inline-block px-4 py-2 rounded-full border border-gray-200 text-sm font-medium text-gray-500 mb-6">
                        Original Source
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        {product.detailsSection.title}
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-8">
                        {product.detailsSection.description}
                    </p>

                    <div className="grid grid-cols-3 gap-6">
                        {product.stats.map((stat, idx) => (
                            <div key={idx} className="bg-gray-50 p-4 rounded-2xl text-center">
                                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.val}</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
