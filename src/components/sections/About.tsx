'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import Image from 'next/image';
import { getClinic } from '@/lib/demo-data/clinics';
import { useAppTheme } from '@/components/layout/ThemeProvider';

export function About() {
  const t = useTranslations('home.about');
  const ta = useTranslations('home.advantages');
  const { clinicProfileId } = useAppTheme();
  const clinic = getClinic(clinicProfileId);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const advantages: string[] = ta.raw('items') as string[];

  return (
    <section id="about" ref={ref} className="py-24 lg:py-32 bg-[var(--color-background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="inline-block text-[var(--color-primary)] text-xs tracking-widest uppercase font-medium mb-3">{t('label')}</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            {t('heading')} <span style={{ color: 'var(--color-primary)' }}>{t('headingAccent')}</span>
          </h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">{t('subheading')}</p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative h-48 rounded-2xl overflow-hidden"><Image src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=300&fit=crop" alt="Clinic" fill className="object-cover" /></div>
                <div className="relative h-32 rounded-2xl overflow-hidden"><Image src={clinic.doctors[0]?.photo ?? 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=300&fit=crop'} alt="Doctor" fill className="object-cover" /></div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative h-32 rounded-2xl overflow-hidden"><Image src={clinic.doctors[1]?.photo ?? 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop'} alt="Doctor" fill className="object-cover" /></div>
                <div className="relative h-48 rounded-2xl overflow-hidden"><Image src="https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=400&h=300&fit=crop" alt="Clinic" fill className="object-cover" /></div>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.6 }}
              className="absolute -bottom-6 -end-6 bg-[var(--color-surface)] rounded-2xl p-4 shadow-xl border border-[var(--color-border)]">
              <div className="text-3xl font-bold text-[var(--color-primary)]" style={{ fontFamily: 'var(--font-heading)' }}>{clinic.stats.yearsInBusiness}+</div>
              <div className="text-xs text-[var(--color-text-muted)]">Years of Excellence</div>
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.3 }} className="space-y-8">
            <div>
              <span className="inline-block text-[var(--color-primary)] text-xs tracking-widest uppercase font-medium mb-3">{ta('label')}</span>
              <h3 className="text-3xl font-bold text-[var(--color-text)]" style={{ fontFamily: 'var(--font-heading)' }}>{ta('heading')}</h3>
            </div>
            <div className="grid gap-4">
              {advantages.map((adv: string, i: number) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4 + i * 0.07 }} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5" style={{ background: 'var(--color-primary)' }}><Check size={13} className="text-white" /></span>
                  <span className="text-[var(--color-text-muted)] text-sm leading-relaxed">{adv}</span>
                </motion.div>
              ))}
            </div>
            <a href="/booking" className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-white transition-all duration-200 hover:opacity-90"
              style={{ background: 'var(--gradient-btn, var(--color-primary))', borderRadius: 'var(--radius-btn)' }}>
              Book a Consultation
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
