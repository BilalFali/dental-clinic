'use client';
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Star, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { getClinic } from '@/lib/demo-data/clinics';
import { useAppTheme } from '@/components/layout/ThemeProvider';

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={14} className={i <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />
      ))}
    </div>
  );
}

export function Reviews() {
  const t = useTranslations('home.reviews');
  const { clinicProfileId } = useAppTheme();
  const clinic = getClinic(clinicProfileId);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [active, setActive] = useState(0);

  const prev = () => setActive(a => (a - 1 + clinic.reviews.length) % clinic.reviews.length);
  const next = () => setActive(a => (a + 1) % clinic.reviews.length);

  return (
    <section id="reviews" ref={ref} className="py-24 lg:py-32 bg-[var(--color-background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="inline-block text-[var(--color-primary)] text-xs tracking-widest uppercase font-medium mb-3">{t('label')}</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            {t('heading')} <span style={{ color: 'var(--color-primary)' }}>{t('headingAccent')}</span>
          </h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">{t('subheading')}</p>
        </motion.div>

        {/* Card grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {clinic.reviews.slice(0, 3).map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-[var(--color-surface)] p-6 hover:-translate-y-1 transition-all duration-300"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}>
              <div className="absolute top-4 end-5 text-5xl leading-none select-none" style={{ color: 'var(--color-primary)', opacity: 0.1 }}>&ldquo;</div>
              <StarRow rating={r.rating} />
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed my-4 relative z-10 line-clamp-4">{r.text}</p>
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-border)]">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: 'var(--gradient-hero, var(--color-primary))' }}>
                  {r.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-[var(--color-text)] text-sm">{r.author}</p>
                  <p className="text-[var(--color-text-muted)] text-xs">{r.date}</p>
                </div>
                <span className="ms-auto text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-surface-alt)] text-[var(--color-text-muted)]">{r.source}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA bar */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-[var(--color-surface)] px-6 py-4 rounded-2xl border border-[var(--color-border)] shadow-md">
            <div className="flex items-center gap-3">
              <StarRow rating={5} />
              <span className="font-bold text-[var(--color-text)] text-lg">{clinic.stats.rating}</span>
              <span className="text-[var(--color-text-muted)] text-sm">· {clinic.stats.reviewsCount} {t('googleRating')}</span>
            </div>
            <a href={clinic.googleMapsUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:opacity-90"
              style={{ background: 'var(--gradient-btn, var(--color-primary))', borderRadius: 'var(--radius-btn)' }}>
              {t('seeAllReviews')} <ExternalLink size={13} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
