"use client";

import { MotionValue, motion, useTransform } from "framer-motion";
import { Product } from "@/data/products";

interface ProductTextOverlaysProps {
    product: Product;
    scrollYProgress: MotionValue<number>;
}

export default function ProductTextOverlays({ product, scrollYProgress }: ProductTextOverlaysProps) {
    // Section 1
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    // Section 2
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.2, 0.3, 0.5], [50, 0, -50]);

    // Section 3
    const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.5, 0.6, 0.8], [50, 0, -50]);

    // Section 4
    const opacity4 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
    const y4 = useTransform(scrollYProgress, [0.8, 0.9], [50, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
            {/* Section 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute text-center px-4"
            >
                <h1 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-900 mb-4 tracking-tighter">
                    {product.section1.title}
                </h1>
                <p className="text-xl md:text-3xl font-light text-gray-600">
                    {product.section1.subtitle}
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute text-center max-w-4xl px-4"
            >
                <h2 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
                    {product.section2.title}
                </h2>
                <p className="text-lg md:text-2xl text-gray-600 font-medium">
                    {product.section2.subtitle}
                </p>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute text-center max-w-4xl px-4"
            >
                <h2 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
                    {product.section3.title}
                </h2>
                <p className="text-lg md:text-2xl text-gray-600 font-medium">
                    {product.section3.subtitle}
                </p>
            </motion.div>

            {/* Section 4 */}
            <motion.div
                style={{ opacity: opacity4, y: y4 }}
                className="absolute text-center max-w-4xl px-4"
            >
                <h2 className="text-5xl md:text-8xl font-black text-gray-800 tracking-tighter">
                    {product.section4.title}
                </h2>
            </motion.div>
        </div>
    );
}
