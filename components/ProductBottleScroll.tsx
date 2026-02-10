"use client";

import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";

interface ProductBottleScrollProps {
    product: Product;
}

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
    return (
        <div className="relative min-h-screen">
            <div
                className="relative h-screen w-full overflow-hidden"
                style={{
                    background: `linear-gradient(to bottom, ${product.themeColor}10, #ffffff, ${product.themeColor}05)`
                }}
            >
                <video
                    className="absolute inset-0 w-full h-full object-cover"
                    src={`${product.folderPath}/bottle-animation.mp4`}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                />
                {/* Static text overlay - you can customize this */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                    <h1 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-900 mb-4 tracking-tighter">
                        {product.section1.title}
                    </h1>
                    <p className="text-xl md:text-3xl font-light text-gray-600">
                        {product.section1.subtitle}
                    </p>
                </div>
            </div>
        </div>
    );
}
