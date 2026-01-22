"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

type MenuItem = {
    id: number;
    name: string;
    price: string;
    description: string;
    image: string;
    tags: string[];
};

export default function Menu() {
    const [items, setItems] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);

    // Use environment variable for API URL or default to localhost
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

    useEffect(() => {
        fetch(`${API_URL}/api/menu`)
            .then((res) => res.json())
            .then((data) => {
                setItems(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to fetch menu:", err);
                setLoading(false);
            });
    }, [API_URL]);

    return (
        <main className="min-h-screen flex flex-col pt-24 pb-12">
            <Navbar />

            <div className="max-w-7xl mx-auto px-6 w-full">
                <h1 className="text-5xl font-bold tracking-tighter mb-12 text-center">
                    OUR <span className="text-[#00ffff]">MENU</span>
                </h1>

                {loading ? (
                    <div className="text-center text-xl animate-pulse">Loading the catch... 🎣</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {items.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-panel p-6 rounded-2xl group hover:border-[#00ffff]/50 transition-all hover:-translate-y-1"
                            >
                                <div className="h-48 bg-gray-900 rounded-xl mb-4 overflow-hidden relative">
                                    {/* Placeholder for real images */}
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-700 font-mono text-xs">
                                        [IMG: {item.image}]
                                    </div>
                                    <div className="absolute top-2 right-2 flex gap-1">
                                        {item.tags.map(tag => (
                                            <span key={tag} className="px-2 py-1 bg-[#ccff00] text-black text-[10px] font-bold uppercase rounded-sm">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-2xl font-bold">{item.name}</h3>
                                    <span className="text-xl font-mono text-[#00ffff]">{item.price}</span>
                                </div>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                    {item.description}
                                </p>

                                <button className="w-full py-3 border border-white/20 hover:bg-[#00ffff] hover:text-black font-bold uppercase tracking-wider transition-all rounded-lg">
                                    Add to Cart
                                </button>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}
