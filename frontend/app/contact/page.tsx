"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const res = await fetch(`${API_URL}/api/contact`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", message: "" });
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error(error);
            setStatus("error");
        }
    };

    return (
        <main className="min-h-screen flex flex-col pt-24 pb-12">
            <Navbar />

            <div className="max-w-xl mx-auto px-6 w-full flex-grow flex flex-col justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-panel p-8 md:p-12 rounded-3xl border border-white/10"
                >
                    <h1 className="text-4xl font-bold tracking-tighter mb-2 text-center">
                        HIT US <span className="text-[#ff0099]">UP</span>
                    </h1>
                    <p className="text-center text-gray-400 mb-8">
                        Got questions? Wholesale orders? Let's talk.
                    </p>

                    {status === "success" ? (
                        <div className="text-center py-10">
                            <h3 className="text-2xl font-bold text-[#ccff00] mb-2">Message Sent! 🚀</h3>
                            <p className="text-gray-300">We'll get back to you ASAP.</p>
                            <button onClick={() => setStatus("idle")} className="mt-6 text-sm underline hover:text-[#ccff00]">Send another</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-black/50 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-[#ff0099] transition-colors text-white placeholder-gray-700"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-black/50 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-[#ff0099] transition-colors text-white placeholder-gray-700"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Message</label>
                                <textarea
                                    required
                                    rows={4}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-[#ff0099] transition-colors text-white placeholder-gray-700"
                                    placeholder="What's on your mind?"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="w-full py-4 bg-[#ff0099] text-white font-bold uppercase tracking-widest hover:bg-[#d60080] transition-colors rounded-lg flex justify-center items-center gap-2"
                            >
                                {status === "loading" ? "Sending..." : "Send Message"}
                            </button>

                            {status === "error" && (
                                <p className="text-red-500 text-center text-sm">Something went wrong. Please try again.</p>
                            )}
                        </form>
                    )}
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
