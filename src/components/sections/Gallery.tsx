'use client';
import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getClinic } from '@/lib/demo-data/clinics';
import { useAppTheme } from '@/components/layout/ThemeProvider';

export function Gallery() {
  const t = useTranslations('gallery');
  const { clinicProfileId } = useAppTheme();
  const clinic = getClinic(clinicProfileId);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [showAfter, setShowAfter] = useState<Record<number, boolean>>({});

  const items = clinic.gallery;

  return (
    <section id="gallery" ref={ref} className="py-24 lg:py-32 bg-[var(--color-background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <span className="inline-block text-[var(--color-primary)] text-xs tracking-widest uppercase font-medium mb-3">Gallery</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            {t('pageTitle')}
          </h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto">{t('pageDesc')}</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.08 }}
              className="group cursor-pointer" onClick={() => setLightboxIdx(i)}>
              <div className="relative aspect-square overflow-hidden" style={{ borderRadius: 'var(--radius-card)' }}>
                <Image src={showAfter[i] ? item.after : item.before} alt={item.treatment} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                <div className="absolute top-3 start-3 flex gap-2">
                  <button onClick={e => { e.stopPropagation(); setShowAfter(p => ({ ...p, [i]: false })); }}
                    className={`px-2 py-1 text-xs rounded font-medium transition-all ${!showAfter[i] ? 'bg-[var(--color-primary)] text-white' : 'bg-black/40 text-white/80'}`}>{t('before')}</button>
                  <button onClick={e => { e.stopPropagation(); setShowAfter(p => ({ ...p, [i]: true })); }}
                    className={`px-2 py-1 text-xs rounded font-medium transition-all ${showAfter[i] ? 'bg-[var(--color-primary)] text-white' : 'bg-black/40 text-white/80'}`}>{t('after')}</button>
                </div>
                <div className="absolute bottom-3 start-3 end-3">
                  <span className="inline-block text-xs font-medium text-white bg-black/50 backdrop-blur-sm px-2 py-1 rounded">{item.treatment}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Lightbox */}
      {lightboxIdx !== null && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIdx(null)}>
          <button className="absolute top-4 end-4 text-white/70 hover:text-white p-2" onClick={() => setLightboxIdx(null)}><X size={24} /></button>
          <button className="absolute start-4 text-white/70 hover:text-white p-2" onClick={e => { e.stopPropagation(); setLightboxIdx(i => (i! - 1 + items.length) % items.length); }}><ChevronLeft size={24} /></button>
          <div className="relative w-full max-w-3xl aspect-square" onClick={e => e.stopPropagation()}>
            <Image src={showAfter[lightboxIdx] ? items[lightboxIdx].after : items[lightboxIdx].before} alt={items[lightboxIdx].treatment} fill className="object-contain" />
          </div>
          <button className="absolute end-4 text-white/70 hover:text-white p-2" onClick={e => { e.stopPropagation(); setLightboxIdx(i => (i! + 1) % items.length); }}><ChevronRight size={24} /></button>
        </motion.div>
      )}
    </section>
  );
}
