'use client';

import { useTranslations } from 'next-intl';
import { motion, type Variants } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { themes } from '@/lib/themes/index';
import type { ThemeId } from '@/types';
import { clinics } from '@/lib/demo-data/clinics';
import { useState, useEffect } from 'react';
import { ChevronDown, Phone, MessageCircle, Star } from 'lucide-react';

function useActiveClinic() {
  const [clinic, setClinic] = useState(clinics[0]);
  useEffect(() => {
    const saved = localStorage.getItem('demo-clinic');
    if (saved) {
      const found = clinics.find((c) => c.id === saved);
      if (found) setClinic(found);
    }
  }, []);
  return clinic;
}

function useVariant() {
  const [variant, setVariant] = useState<'A' | 'B' | 'C'>('A');
  const [themeId, setThemeId] = useState<ThemeId>('dently');
  useEffect(() => {
    const savedTheme = (localStorage.getItem('dental-theme') as ThemeId) || 'prestige';
    setThemeId(savedTheme);
    const savedVariants = localStorage.getItem('dental-variants');
    if (savedVariants) {
      try {
        const parsed = JSON.parse(savedVariants);
        if (parsed.hero) {
          setVariant(parsed.hero);
          return;
        }
      } catch { /* ignore */ }
    }
    setVariant(themes.find(t => t.id === savedTheme)?.defaultHeroVariant ?? 'A');
  }, []);
  return { variant, themeId };
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

// ─── Split Variant ────────────────────────────────────────────────────────────
function SplitHero() {
  const t = useTranslations('home.hero');
  const clinic = useActiveClinic();

  return (
    <section
      className="relative min-h-[90vh] flex items-center overflow-hidden"
      style={{ backgroundColor: 'var(--theme-surface)' }}
    >
      <div className="container mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center py-24 lg:py-0">
        {/* Text side */}
        <motion.div
          className="flex flex-col items-start rtl:items-end text-left rtl:text-right z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border"
            style={{
              backgroundColor: 'var(--theme-primary)',
              color: 'var(--theme-primary-fg)',
              borderColor: 'var(--theme-primary)',
            }}
          >
            {t('badge')}
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="text-5xl lg:text-7xl font-bold leading-tight mb-4"
            style={{ fontFamily: 'var(--theme-font-heading)', color: 'var(--theme-text)' }}
          >
            {t('headline')}{' '}
            <span style={{ color: 'var(--theme-primary)' }}>{t('headlineAccent')}</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg lg:text-xl max-w-lg mb-8 leading-relaxed"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            {t('subheadline')}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 rtl:flex-row-reverse w-full sm:w-auto">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-[var(--theme-radius)] text-base font-semibold transition-all hover:opacity-90 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--theme-primary)',
                color: 'var(--theme-primary-fg)',
                boxShadow: 'var(--theme-shadow-md)',
              }}
            >
              <Phone size={18} />
              {t('ctaBook')}
            </Link>
            <a
              href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-[var(--theme-radius)] text-base font-semibold transition-all hover:opacity-90 border"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--theme-text)',
                borderColor: 'var(--theme-border)',
              }}
            >
              <MessageCircle size={18} />
              {t('ctaWhatsapp')}
            </a>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            variants={itemVariants}
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t w-full"
            style={{ borderColor: 'var(--theme-border)' }}
          >
            {[
              { value: clinic.stats.rating, label: t('statsRating') },
              { value: clinic.stats.reviewsCount, label: t('statsReviews') },
              { value: clinic.stats.yearsInBusiness, label: t('statsYears') },
              { value: clinic.stats.patients, label: t('statsPatients') },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl font-bold" style={{ color: 'var(--theme-primary)' }}>
                  {stat.value}
                </span>
                <span className="text-sm" style={{ color: 'var(--theme-text-subtle)' }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Image side */}
        <motion.div
          className="relative h-[480px] lg:h-[680px] rounded-[var(--theme-radius)] overflow-hidden"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1400"
            alt="Dental clinic"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

          {/* Floating review card */}
          <motion.div
            className="absolute bottom-6 left-6 right-6 sm:left-6 sm:right-auto sm:max-w-xs p-4 rounded-xl"
            style={{
              backgroundColor: 'var(--theme-surface-raised)',
              boxShadow: 'var(--theme-shadow-lg)',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            <div className="flex items-center gap-1 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" style={{ color: '#FBBF24' }} />
              ))}
              <span className="text-sm font-bold ml-1" style={{ color: 'var(--theme-text)' }}>
                {clinic.stats.rating}
              </span>
            </div>
            <p className="text-xs" style={{ color: 'var(--theme-text-muted)' }}>
              {clinic.stats.reviewsCount} verified patient reviews
            </p>
            <span
              className="text-xs font-semibold mt-1 block"
              style={{ color: 'var(--theme-text-subtle)' }}
            >
              Google Reviews
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll CTA */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--theme-text-subtle)' }}>
          {t('scrollCta')}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} style={{ color: 'var(--theme-text-subtle)' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Centered Variant ─────────────────────────────────────────────────────────
function CenteredHero() {
  const t = useTranslations('home.hero');
  const clinic = useActiveClinic();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center text-center overflow-hidden">
      {/* Background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=2400"
        alt="Dental clinic"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.65) 100%)' }} />

      <div className="relative z-10 container mx-auto px-6 py-32">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.span
            variants={itemVariants}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-white/90 border border-white/30 bg-white/10 backdrop-blur-sm mb-6"
          >
            {t('badge')}
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight"
            style={{ fontFamily: 'var(--theme-font-heading)' }}
          >
            {t('headline')}{' '}
            <span style={{ color: 'var(--theme-accent)' }}>{t('headlineAccent')}</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            {t('subheadline')}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-[var(--theme-radius)] text-base font-semibold transition-all hover:opacity-90 hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--theme-primary)', color: 'var(--theme-primary-fg)' }}
            >
              <Phone size={18} />
              {t('ctaBook')}
            </Link>
            <a
              href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-[var(--theme-radius)] text-base font-semibold border border-white/40 text-white bg-white/10 backdrop-blur-sm transition-all hover:bg-white/20"
            >
              <MessageCircle size={18} />
              {t('ctaWhatsapp')}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-2xl mx-auto"
          >
            {[
              { value: clinic.stats.rating, label: t('statsRating') },
              { value: clinic.stats.reviewsCount, label: t('statsReviews') },
              { value: clinic.stats.yearsInBusiness, label: t('statsYears') },
              { value: clinic.stats.patients, label: t('statsPatients') },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">{stat.value}</span>
                <span className="text-sm text-white/60 mt-1">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Minimal Variant ──────────────────────────────────────────────────────────
function MinimalHero() {
  const t = useTranslations('home.hero');
  const clinic = useActiveClinic();

  return (
    <section
      className="min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-32"
      style={{ backgroundColor: 'var(--theme-bg)' }}
    >
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          variants={itemVariants}
          className="inline-block text-sm font-medium uppercase tracking-[0.2em] mb-8"
          style={{ color: 'var(--theme-text-subtle)' }}
        >
          {t('badge')}
        </motion.span>

        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl font-black leading-none mb-8 tracking-tight"
          style={{ fontFamily: 'var(--theme-font-heading)', color: 'var(--theme-text)' }}
        >
          {t('headline')}
          <br />
          <span style={{ color: 'var(--theme-primary)' }}>{t('headlineAccent')}</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          style={{ color: 'var(--theme-text-muted)' }}
        >
          {t('subheadline')}
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-10 py-4 text-lg font-semibold transition-all hover:opacity-80 border-2"
            style={{
              borderColor: 'var(--theme-primary)',
              color: 'var(--theme-primary)',
              borderRadius: 'var(--theme-radius)',
            }}
          >
            {t('ctaBook')}
          </Link>
          <a
            href={`https://wa.me/${clinic.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 text-lg font-semibold transition-all hover:opacity-70"
            style={{ color: 'var(--theme-text-muted)', borderRadius: 'var(--theme-radius)' }}
          >
            <MessageCircle size={20} />
            {t('ctaWhatsapp')}
          </a>
        </motion.div>

        {/* Stats — horizontal dividers */}
        <motion.div
          variants={itemVariants}
          className="mt-20 flex flex-wrap justify-center gap-x-12 gap-y-6"
        >
          {[
            { value: clinic.stats.rating, label: t('statsRating') },
            { value: clinic.stats.reviewsCount, label: t('statsReviews') },
            { value: clinic.stats.yearsInBusiness, label: t('statsYears') },
            { value: clinic.stats.patients, label: t('statsPatients') },
          ].map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-6">
              {i > 0 && (
                <div className="hidden sm:block w-px h-10" style={{ backgroundColor: 'var(--theme-border)' }} />
              )}
              <div className="flex flex-col items-center">
                <span className="text-3xl font-black" style={{ color: 'var(--theme-text)' }}>
                  {stat.value}
                </span>
                <span className="text-sm uppercase tracking-wider" style={{ color: 'var(--theme-text-subtle)' }}>
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export function Hero() {
  const [mounted, setMounted] = useState(false);
  const { variant } = useVariant();

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) {
    return (
      <section
        className="min-h-[90vh] flex items-center justify-center"
        style={{ backgroundColor: 'var(--theme-surface)' }}
        aria-hidden="true"
      />
    );
  }

  if (variant === 'B') return <CenteredHero />;
  if (variant === 'C') return <MinimalHero />;
  return <SplitHero />;
}
