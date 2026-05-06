'use client';
import { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ChevronDown, Search } from 'lucide-react';
import Fuse from 'fuse.js';
import { getClinic } from '@/lib/demo-data/clinics';
import { useAppTheme } from '@/components/layout/ThemeProvider';

export function FAQ() {
  const t = useTranslations('faq');
  const { clinicProfileId } = useAppTheme();
  const clinic = getClinic(clinicProfileId);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const fuse = useMemo(() => new Fuse(clinic.faqs, { keys: ['question', 'answer'], threshold: 0.4 }), [clinic.faqs]);
  const results = query ? fuse.search(query).map(r => r.item) : clinic.faqs;

  return (
    <section id="faq" ref={ref} className="py-24 lg:py-32 bg-[var(--color-surface-alt)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="inline-block text-[var(--color-primary)] text-xs tracking-widest uppercase font-medium mb-3">FAQ</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>{t('pageTitle')}</h2>
        </motion.div>
        {/* Search */}
        <div className="relative mb-8">
          <Search size={16} className="absolute start-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            type="text" value={query} onChange={e => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full ps-11 pe-4 py-3 text-sm bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] outline-none focus:border-[var(--color-primary)] transition-colors"
          />
        </div>
        {/* Items */}
        <div className="space-y-3">
          {results.length === 0 && <p className="text-center text-[var(--color-text-muted)] py-8">{t('noResults')}</p>}
          {results.map((faq, i) => (
            <motion.div key={faq.id} initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.05 }}
              className="bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden" style={{ borderRadius: 'var(--radius-card)' }}>
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start"
              >
                <span className="font-medium text-[var(--color-text)] text-sm">{faq.question}</span>
                <motion.span animate={{ rotate: openId === faq.id ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0 text-[var(--color-text-muted)]">
                  <ChevronDown size={16} />
                </motion.span>
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                    <p className="px-5 pb-4 text-sm text-[var(--color-text-muted)] leading-relaxed border-t border-[var(--color-border)] pt-3">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
