"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, Navigation } from "lucide-react";
import { contact, clinicFullName } from "@/lib/data";

function FacebookIcon({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const contactMethods = [
  {
    icon: Phone,
    label: "Téléphone",
    value: contact.phone,
    href: `tel:${contact.phone.replace(/\s/g, "")}`,
    color: "bg-[#1A6B72]",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Envoyez un message",
    href: `https://wa.me/${contact.whatsapp}`,
    color: "bg-green-600",
    external: true,
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    value: "DA Dental Clinic",
    href: contact.facebookUrl,
    color: "bg-blue-600",
    external: true,
  },
  {
    icon: Navigation,
    label: "Itinéraire",
    value: "Google Maps",
    href: contact.googleMapsUrl,
    color: "bg-red-500",
    external: true,
  },
];

export default function Booking() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const cardsRef = useRef(null);
  const cardsInView = useInView(cardsRef, { once: true, margin: "-60px" });

  return (
    <section id="booking" className="bg-[#0D1B2A] py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(26,107,114,0.15),transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#C8A96E] font-body text-xs tracking-widest uppercase mb-4">
            Rendez-vous
          </span>
          <h2
            className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Prenez rendez-vous <span className="text-[#1A6B72]">facilement</span>
          </h2>
          <p className="text-white/50 font-body text-base max-w-xl mx-auto leading-relaxed">
            Contactez-nous par téléphone ou WhatsApp pour planifier votre consultation.
          </p>
        </motion.div>

        <div ref={cardsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {contactMethods.map((method, i) => (
            <motion.a
              key={method.label}
              href={method.href}
              target={method.external ? "_blank" : undefined}
              rel={method.external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 30 }}
              animate={cardsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col items-center text-center bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#1A6B72]/50 rounded-2xl p-6 transition-all duration-300"
            >
              <div className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <method.icon size={20} className="text-white" />
              </div>
              <h3 className="text-white font-body font-semibold text-sm mb-1">{method.label}</h3>
              <p className="text-white/50 font-body text-xs">{method.value}</p>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#1A6B72]/20 flex items-center justify-center">
                <MapPin size={18} className="text-[#1A6B72]" />
              </div>
              <div>
                <h4 className="text-white font-body font-semibold text-sm mb-1">Adresse</h4>
                <p className="text-white/50 font-body text-sm">{contact.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#C8A96E]/20 flex items-center justify-center">
                <Clock size={18} className="text-[#C8A96E]" />
              </div>
              <div>
                <h4 className="text-white font-body font-semibold text-sm mb-1">Horaires</h4>
                <p className="text-white/50 font-body text-sm">{contact.hours}</p>
                {contact.fridayClosed && (
                  <p className="text-red-400/70 font-body text-xs mt-1">Vendredi : Fermé</p>
                )}
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#1A6B72]/20 flex items-center justify-center">
                <Phone size={18} className="text-[#1A6B72]" />
              </div>
              <div>
                <h4 className="text-white font-body font-semibold text-sm mb-1">Téléphone</h4>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="text-white/50 hover:text-[#C8A96E] font-body text-sm transition-colors">
                  {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
