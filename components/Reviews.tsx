"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";
import { reviews, contact } from "@/lib/data";

function ReviewCard({
  review,
  index,
}: {
  review: (typeof reviews)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
      className="group relative bg-white rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-lg hover:shadow-teal-900/8 border border-gray-100 transition-all duration-300"
    >
      {/* Decorative quote */}
      <div className="absolute top-4 right-5 text-5xl font-heading text-[#C8A96E]/15 leading-none select-none">
        &ldquo;
      </div>

      {/* Stars */}
      <div className="flex items-center gap-0.5 mb-4">
        {[...Array(review.rating)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className="text-yellow-400 fill-yellow-400"
          />
        ))}
      </div>

      {/* Text */}
      <p className="text-gray-700 font-body text-sm leading-relaxed mb-5 relative z-10">
        {review.text}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1A6B72] to-[#0D1B2A] flex items-center justify-center">
          <span className="text-white font-body font-bold text-sm">
            {review.author.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-body font-semibold text-[#0D1B2A] text-sm">
            {review.author}
          </p>
          <p className="text-gray-400 font-body text-xs">{review.date}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Reviews() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="reviews" className="bg-ivory py-24 lg:py-32 relative">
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
            Témoignages
          </span>
          <h2
            className="text-4xl sm:text-5xl font-heading font-bold text-[#0D1B2A] mb-4"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Ce que disent{" "}
            <span className="text-[#1A6B72]">nos patients</span>
          </h2>
          <p className="text-gray-500 font-body text-base max-w-xl mx-auto leading-relaxed">
            La satisfaction de nos patients est notre plus grande fierté.
            Découvrez leurs témoignages.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, i) => (
            <ReviewCard key={review.id} review={review} index={i} />
          ))}
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl px-6 py-5 shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <span className="font-body font-bold text-[#0D1B2A] text-lg">
                4.9
              </span>
              <span className="text-gray-400 font-body text-sm">
                · 59 avis Google
              </span>
            </div>
            <a
              href={contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1A6B72] hover:bg-[#2a8a93] text-white font-body font-medium text-sm px-5 py-2.5 rounded-full transition-colors duration-200"
            >
              Voir tous les avis
              <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
