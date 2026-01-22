import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";


export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ccff00] opacity-10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#00ffff] opacity-10 blur-[100px] rounded-full pointer-events-none" />

        <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 z-10">
          CATCH <br /> <span className="text-[#ccff00]">THE</span> WAVE
        </h1>
        <p className="mt-6 text-xl text-gray-400 max-w-lg z-10">
          Premium seafood delivered with a cyber-edge. Fresh, sustainable, and straight up delicious.
        </p>

        <div className="mt-10 flex gap-4 z-10">
          <Link href="/menu" className="group px-8 py-3 bg-[#ccff00] text-black font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-[#bbe000] transition-all">
            View Menu <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/contact" className="px-8 py-3 border border-white/20 hover:bg-white/5 font-bold uppercase tracking-widest transition-all">
            Contact Us
          </Link>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="bg-[#ccff00] text-black py-4 overflow-hidden -rotate-1 transform origin-left">
        <div className="whitespace-nowrap animate-marquee flex gap-10 text-2xl font-bold uppercase tracking-widest">
          <span>Fresh Catch Daily</span> • <span>Ocean to Plate</span> • <span>Sustainable Sourcing</span> • <span>Premium Quality</span> • <span>Fresh Catch Daily</span> • <span>Ocean to Plate</span>
        </div>
      </div>

      {/* Features / Bento Grid vibe */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="glass-panel p-8 rounded-2xl h-[300px] flex flex-col justify-end group hover:border-[#ccff00]/50 transition-colors">
            <h3 className="text-3xl font-bold mb-2">Sustainable</h3>
            <p className="text-gray-400">We care about the ocean fam. 100% ethically sourced.</p>
          </div>
          <div className="glass-panel p-8 rounded-2xl h-[300px] flex flex-col justify-end group hover:border-[#00ffff]/50 transition-colors md:col-span-2 bg-gradient-to-br from-[#0a0a0f] to-[#111122]">
            <h3 className="text-3xl font-bold mb-2">Next Level Freshness</h3>
            <p className="text-gray-400">From the dock to your door in less than 24 hours.</p>
          </div>
          <div className="glass-panel p-8 rounded-2xl h-[300px] flex flex-col justify-end group hover:border-[#ff0099]/50 transition-colors md:col-span-3 lg:col-span-3 text-center items-center justify-center border-dashed border-2 border-white/10">
            <h3 className="text-4xl md:text-6xl font-bold text-gray-800 uppercase">Just Good Food</h3>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
