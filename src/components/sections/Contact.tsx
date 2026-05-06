'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { getClinic } from '@/lib/demo-data/clinics';
import { useAppTheme } from '@/components/layout/ThemeProvider';

export function Contact() {
  const t = useTranslations('contact');
  const { clinicProfileId } = useAppTheme();
  const clinic = getClinic(clinicProfileId);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(`Hello! My name is ${form.name}.\n${form.message}\nPhone: ${form.phone}\nEmail: ${form.email}`);
    window.open(`https://wa.me/${clinic.whatsapp}?text=${msg}`, '_blank');
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[var(--color-background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-[var(--color-primary)] text-xs tracking-widest uppercase font-medium mb-3">Contact</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-[var(--color-text)] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>{t('pageTitle')}</h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
            {[
              { icon: MapPin, label: t('address'), value: clinic.address, href: clinic.googleMapsUrl },
              { icon: Phone, label: t('phone'), value: clinic.phone, href: `tel:${clinic.phone.replace(/\s/g,'')}` },
              { icon: Mail, label: t('email'), value: clinic.email, href: `mailto:${clinic.email}` },
              { icon: Clock, label: t('hours'), value: clinic.hours, href: undefined },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)]">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'var(--color-primary)', opacity: 0.9 }}>
                  <item.icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-[var(--color-text-muted)] mb-0.5">{item.label}</p>
                  {item.href ? <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors">{item.value}</a>
                    : <p className="text-sm font-medium text-[var(--color-text)]">{item.value}</p>}
                </div>
              </div>
            ))}
            <a href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 w-full p-4 bg-green-600 text-white rounded-2xl font-medium hover:bg-green-700 transition-colors">
              <MessageCircle size={20} /> Chat on WhatsApp
            </a>
          </motion.div>
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {sent ? (
              <div className="text-center p-10 bg-[var(--color-surface)] rounded-3xl border border-[var(--color-border)]">
                <p className="text-lg font-semibold text-[var(--color-text)] mb-2">✅ {t('formSuccess')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[var(--color-surface)] p-8 rounded-3xl border border-[var(--color-border)] space-y-4">
                {[
                  { key: 'name', label: t('formName'), type: 'text' },
                  { key: 'email', label: t('formEmail'), type: 'email' },
                  { key: 'phone', label: t('formPhone'), type: 'tel' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">{f.label}</label>
                    <input type={f.type} value={form[f.key as keyof typeof form]} onChange={e => setForm(p => ({...p, [f.key]: e.target.value}))} required
                      className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] transition-colors" />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">{t('formMessage')}</label>
                  <textarea value={form.message} onChange={e => setForm(p => ({...p, message: e.target.value}))} required rows={4}
                    className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] transition-colors resize-none" />
                </div>
                <button type="submit" className="w-full py-3 font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: 'var(--gradient-btn, var(--color-primary))', borderRadius: 'var(--radius-btn)' }}>
                  {t('formSubmit')}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
