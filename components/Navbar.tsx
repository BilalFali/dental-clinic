"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { clinicName, clinicSubtitle, contact } from "@/lib/data";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "À propos" },
  { href: "/#reviews", label: "Avis" },
  { href: "/#booking", label: "Rendez-vous" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          backgroundColor: scrolled ? "rgba(13,27,42,0.85)" : "rgba(13,27,42,1)",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(200,169,110,0.15)" : "1px solid transparent",
        }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-tight group">
              <span
                className="text-lg md:text-xl font-heading font-bold text-white group-hover:text-[#C8A96E] transition-colors duration-200"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                {clinicName}
              </span>
              <span className="text-xs text-[#C8A96E] font-body tracking-widest uppercase">
                {clinicSubtitle}
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-body text-white/80 hover:text-[#C8A96E] transition-colors duration-200 tracking-wide"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 bg-[#1A6B72] hover:bg-[#2a8a93] text-white text-sm font-body font-medium px-4 py-2 rounded-full transition-colors duration-200"
              >
                <Phone size={14} />
                Appeler
              </a>
            </nav>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2 rounded-md hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#0D1B2A] md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-white/10">
                <span
                  className="text-base font-heading font-bold text-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  {clinicName}
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/70 hover:text-white p-1"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex flex-col px-6 pt-8 gap-6">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      className="text-lg font-body text-white/80 hover:text-[#C8A96E] transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto px-6 pb-10 flex flex-col gap-3">
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center justify-center gap-2 bg-[#1A6B72] text-white font-body font-medium py-3 rounded-full"
                >
                  <Phone size={15} />
                  {contact.phone}
                </a>
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-600 text-white font-body font-medium py-3 rounded-full"
                >
                  💬 WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
