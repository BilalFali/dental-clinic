"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";
import { team, clinicAdvantages, clinicFullName } from "@/lib/data";

function TeamCard({ member, index }: { member: (typeof team)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-teal-900/10 transition-shadow duration-500"
    >
      <div className="relative h-72 overflow-hidden">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/80 via-[#0D1B2A]/20 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5">
          <h3
            className="text-2xl font-heading font-bold text-white"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            {member.name}
          </h3>
          <p className="text-[#C8A96E] font-body text-sm mt-0.5">{member.title}</p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-gray-600 font-body text-sm leading-relaxed">{member.description}</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const advantagesRef = useRef(null);
  const advantagesInView = useInView(advantagesRef, { once: true, margin: "-60px" });

  return (
    <section id="about" className="bg-ivory py-24 lg:py-32 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse,rgba(26,107,114,0.06),transparent_70%)]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse,rgba(200,169,110,0.08),transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#C8A96E] font-body text-xs tracking-widest uppercase mb-4">
            Notre Équipe
          </span>
          <h2
            className="text-4xl sm:text-5xl font-heading font-bold text-[#0D1B2A] mb-4"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Des professionnels{" "}
            <span className="text-[#1A6B72]">dévoués</span>
          </h2>
          <p className="text-gray-500 font-body text-base max-w-xl mx-auto leading-relaxed">
            Notre équipe de dentistes qualifiés met son expertise et sa passion
            au service de votre santé bucco-dentaire.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-20">
          {team.map((member, i) => (
            <TeamCard key={member.name} member={member} index={i} />
          ))}
        </div>

        {/* Advantages */}
        <motion.div
          ref={advantagesRef}
          initial={{ opacity: 0, y: 30 }}
          animate={advantagesInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-[#0D1B2A] rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(26,107,114,0.2),transparent_60%)]" />
          <div className="relative z-10">
            <span className="inline-block text-[#C8A96E] font-body text-xs tracking-widest uppercase mb-4">
              Pourquoi Nous Choisir
            </span>
            <h3
              className="text-3xl sm:text-4xl font-heading font-bold text-white mb-8"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              L&apos;excellence au cœur de {clinicFullName}
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {clinicAdvantages.map((adv, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={advantagesInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1A6B72]/30 flex items-center justify-center mt-0.5">
                    <Check size={13} className="text-[#C8A96E]" />
                  </div>
                  <span className="text-white/80 font-body text-sm leading-relaxed">{adv}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
