"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Fish } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: "Home", href: "/" },
        { name: "Menu", href: "/menu" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 glass-panel border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <Fish className="w-8 h-8 text-[#ccff00] group-hover:rotate-12 transition-transform" />
                    <span className="text-2xl font-bold tracking-tighter">
                        SN <span className="text-[#ccff00]">SEA</span> FOODS
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex gap-8 items-center">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="relative text-sm font-medium uppercase tracking-widest hover:text-[#ccff00] transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link href="/menu" className="px-6 py-2 bg-[#ccff00] text-black font-bold uppercase text-sm tracking-wide hover:bg-[#bbe000] transition-colors skew-x-[-10deg]">
                        <span className="block skew-x-[10deg]">Order Now</span>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-[#0a0a0f] border-b border-white/10 md:hidden flex flex-col items-center py-10 gap-6"
                    >
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-xl font-bold uppercase tracking-wider hover:text-[#ccff00]"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
