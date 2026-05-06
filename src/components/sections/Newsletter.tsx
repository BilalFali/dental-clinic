'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export function Newsletter() {
  const t = useTranslations('newsletter');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubmitted(true); }
  };

  return (
    <section className="py-16 bg-[var(--color-primary)]">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
            <Mail size={20} className="text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{t('title')}</h3>
          <p className="text-white/70 text-sm mb-6">{t('message')}</p>
          {submitted ? (
            <p className="text-white font-medium bg-white/20 rounded-xl px-4 py-3">{t('success')}</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={t('placeholder')} required
                className="flex-1 px-4 py-3 rounded-full text-sm bg-white/20 border border-white/30 text-white placeholder:text-white/60 outline-none focus:bg-white/30 transition-colors" />
              <button type="submit" className="px-5 py-3 rounded-full bg-white font-semibold text-sm hover:bg-white/90 transition-colors" style={{ color: 'var(--color-primary)' }}>
                {t('subscribe')}
              </button>
            </form>
          )}
          <p className="text-white/50 text-xs mt-3">{t('privacy')}</p>
        </motion.div>
      </div>
    </section>
  );
}
