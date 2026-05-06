'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { getClinic } from '@/lib/demo-data/clinics';
import { useAppTheme } from '@/components/layout/ThemeProvider';

export function Team() {
  const t = useTranslations('home.team');
  const tt = useTranslations('team');
  const { clinicProfileId } = useAppTheme();
  const clinic = getClinic(clinicProfileId);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="team" ref={ref} className="py-24 lg:py-32 bg-[var(--color-surface-alt)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="inline-block text-[var(--color-primary)] text-xs tracking-widest uppercase font-medium mb-3">{t('label')}</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            {t('heading')} <span style={{ color: 'var(--color-primary)' }}>{t('headingAccent')}</span>
          </h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">{t('subheading')}</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clinic.doctors.map((doc, i) => (
            <motion.div key={doc.id} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group relative bg-[var(--color-surface)] overflow-hidden hover:-translate-y-2 transition-all duration-300"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}>
              <div className="relative h-72 overflow-hidden">
                <Image src={doc.photo} alt={doc.name} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 start-5 end-5">
                  <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>{doc.name}</h3>
                  <p className="text-sm mt-0.5" style={{ color: 'var(--color-accent)' }}>{doc.specialty}</p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed line-clamp-3 mb-4">{doc.bio}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {doc.languages.map(l => (
                    <span key={l} className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-surface-alt)] text-[var(--color-text-muted)]">{l}</span>
                  ))}
                </div>
                <Link href="/booking"
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
                  style={{ background: 'var(--gradient-btn, var(--color-primary))', borderRadius: 'var(--radius-btn)' }}>
                  {tt('bookWith')}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
