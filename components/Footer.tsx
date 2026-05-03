"use client";

import Link from "next/link";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { clinicName, clinicSubtitle, clinicFullName, contact, services } from "@/lib/data";

const quickLinks = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "À propos", href: "/#about" },
  { label: "Avis", href: "/#reviews" },
  { label: "Contact", href: "/#booking" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070f1a] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(26,107,114,0.08),transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex flex-col leading-tight group mb-4">
              <span
                className="text-xl font-heading font-bold text-white group-hover:text-[#C8A96E] transition-colors"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                {clinicName}
              </span>
              <span className="text-xs text-[#C8A96E] font-body tracking-widest uppercase">
                {clinicSubtitle}
              </span>
            </Link>
            <p className="text-white/40 font-body text-sm leading-relaxed mt-3 max-w-xs">
              Des soins dentaires de qualité supérieure dans un environnement moderne et bienveillant.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#1A6B72] flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#1A6B72] flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-body font-semibold text-white mb-5 tracking-wide uppercase">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-[#C8A96E] font-body text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-body font-semibold text-white mb-5 tracking-wide uppercase">
              Services
            </h4>
            <ul className="space-y-3">
              {services.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <Link
                    href="/#services"
                    className="text-white/50 hover:text-[#C8A96E] font-body text-sm transition-colors duration-200"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-body font-semibold text-white mb-5 tracking-wide uppercase">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#1A6B72] mt-0.5 flex-shrink-0" />
                <span className="text-white/50 font-body text-sm">{contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-[#1A6B72] mt-0.5 flex-shrink-0" />
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="text-white/50 hover:text-[#C8A96E] font-body text-sm transition-colors"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-[#C8A96E] mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-white/50 font-body text-sm block">{contact.hours}</span>
                  {contact.fridayClosed && (
                    <span className="text-red-400/60 font-body text-xs">Vendredi : Fermé</span>
                  )}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 font-body text-xs">
            © {currentYear} {clinicFullName}. Tous droits réservés.
          </p>
          <a
            href={contact.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/30 hover:text-[#C8A96E] font-body text-xs transition-colors"
          >
            <ExternalLink size={12} />
            Voir sur Google Maps
          </a>
        </div>
      </div>
    </footer>
  );
}
