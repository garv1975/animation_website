import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-16 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-pink-500">
                        Nano Banana
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Revolutionizing hydration with science, nature, and pure aesthetics.
                        Freshness you can feel.
                    </p>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-gray-200">Shop</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><Link href="/" className="hover:text-orange-400 transition-colors">Cream Mango</Link></li>
                        <li><Link href="/" className="hover:text-orange-400 transition-colors">Dutch Chocolate</Link></li>
                        <li><Link href="/" className="hover:text-orange-400 transition-colors">Ruby Pomegranate</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-gray-200">Support</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><Link href="/" className="hover:text-orange-400 transition-colors">FAQ</Link></li>
                        <li><Link href="/" className="hover:text-orange-400 transition-colors">Shipping & Returns</Link></li>
                        <li><Link href="/" className="hover:text-orange-400 transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-gray-200">Stay Fresh</h4>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-gray-800 border border-gray-700 text-white text-sm px-4 py-2 rounded-lg focus:outline-none focus:border-orange-500 w-full"
                        />
                        <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg text-white text-sm font-medium transition-colors">
                            Join
                        </button>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
                © {new Date().getFullYear()} Nano Banana. All rights reserved. Future of Freshness.
            </div>
        </footer>
    );
}
