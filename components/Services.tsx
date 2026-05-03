"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { services } from "@/lib/data";

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="group relative bg-white/5 hover:bg-white/8 border border-white/10 hover:border-[#1A6B72] rounded-2xl p-6 cursor-default transition-all duration-300 hover:shadow-lg hover:shadow-teal-900/20"
      style={{
        backdropFilter: "blur(4px)",
      }}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_top_left,rgba(26,107,114,0.12),transparent_70%)]" />

      <div className="relative z-10">
        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
          {service.icon}
        </div>
        <h3
          className="text-xl font-heading font-semibold text-white mb-2 group-hover:text-[#C8A96E] transition-colors duration-200"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          {service.title}
        </h3>
        <p className="text-white/55 font-body text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="services" className="bg-[#0D1B2A] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#C8A96E] font-body text-xs tracking-widest uppercase mb-4">
            Nos Services
          </span>
          <h2
            className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Des soins complets pour{" "}
            <span className="text-[#1A6B72]">toute la famille</span>
          </h2>
          <p className="text-white/50 font-body text-base max-w-xl mx-auto leading-relaxed">
            Nous proposons une gamme complète de soins dentaires adaptés à
            chaque âge et chaque besoin.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
