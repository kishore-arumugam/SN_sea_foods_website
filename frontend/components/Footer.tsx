import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-black py-12 border-t border-white/10 mt-auto">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-bold tracking-tighter mb-2">
                        SN <span className="text-[#ccff00]">SEA</span> FOODS
                    </h2>
                    <p className="text-gray-400 text-sm">
                        © 2026 SN Sea Foods. All rights reserved. <br />
                        Freshness straight from the ocean to your plate.
                    </p>
                </div>

                <div className="flex gap-6">
                    <a href="#" className="hover:text-[#ccff00] transition-colors"><Instagram /></a>
                    <a href="#" className="hover:text-[#ccff00] transition-colors"><Twitter /></a>
                    <a href="#" className="hover:text-[#ccff00] transition-colors"><Facebook /></a>
                </div>
            </div>
        </footer>
    );
}
