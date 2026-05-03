"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Phone, ChevronDown } from "lucide-react";
import { contact, stats } from "@/lib/data";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0D1B2A]">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B2A] via-[#0f2235] to-[#0D1B2A]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(26,107,114,0.15),transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-80px)] py-16">
          {/* Left — Text */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={item} className="inline-flex w-fit">
              <span className="inline-flex items-center gap-2 bg-[#1A6B72]/20 border border-[#1A6B72]/40 text-[#C8A96E] text-xs font-body font-medium px-4 py-2 rounded-full tracking-widest uppercase">
                Cabinet Dentaire · M'sila, Algérie
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={item}
              className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold text-white leading-[1.05]"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Votre sourire,{" "}
              <span className="text-[#C8A96E]">notre expertise</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={item}
              className="text-white/60 font-body text-base sm:text-lg leading-relaxed max-w-md"
            >
              Des soins dentaires de qualité supérieure dans un environnement
              moderne et bienveillant. Votre santé bucco-dentaire est entre de
              bonnes mains.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} className="flex flex-wrap gap-4">
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 bg-[#1A6B72] hover:bg-[#2a8a93] text-white font-body font-semibold px-6 py-3.5 rounded-full transition-all duration-200 shadow-lg shadow-teal-900/30"
              >
                <Phone size={16} />
                Prendre RDV
              </a>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-body font-semibold px-6 py-3.5 rounded-full border border-white/20 transition-all duration-200"
              >
                💬 WhatsApp
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={item}
              className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/10"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span
                    className="text-2xl font-heading font-bold text-[#C8A96E]"
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs text-white/50 font-body tracking-wide">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/50 aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=1000&fit=crop"
                alt="Cabinet Dentaire Dechoucha & Amroune"
                fill
                className="object-cover"
                priority
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/40 via-transparent to-transparent" />
            </div>

            {/* Floating review card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
              className="absolute -left-10 bottom-24 bg-white rounded-2xl p-4 shadow-2xl shadow-black/30 w-52"
              style={{
                animation: "float 4s ease-in-out infinite",
              }}
            >
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-[#0D1B2A] text-xs font-body font-semibold">4.9 / 5</p>
              <p className="text-gray-500 text-xs font-body mt-0.5">59 avis Google</p>
              <div className="mt-2 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs text-gray-500 font-body">Vérifié Google</span>
              </div>
            </motion.div>

            {/* Decorative ring */}
            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full border border-[#C8A96E]/20" />
            <div className="absolute -top-3 -right-3 w-20 h-20 rounded-full border border-[#1A6B72]/30" />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-1"
      >
        <span className="text-xs font-body tracking-widest uppercase">Découvrir</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
}
