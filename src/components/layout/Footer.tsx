'use client';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { getClinic } from '@/lib/demo-data/clinics';
import { useEffect, useState } from 'react';

function FacebookIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
}
function InstagramIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
}

export function Footer() {
  const t = useTranslations('footer');
  const tn = useTranslations('nav');
  const [clinicId, setClinicId] = useState('dently-paris');
  useEffect(() => {
    const saved = localStorage.getItem('dental-clinic');
    if (saved) setClinicId(saved);
  }, []);
  const clinic = getClinic(clinicId);

  const navLinks = [
    { key: 'home', href: '/' }, { key: 'services', href: '/services' },
    { key: 'team', href: '/team' }, { key: 'gallery', href: '/gallery' },
    { key: 'reviews', href: '/reviews' }, { key: 'contact', href: '/contact' },
  ];

  return (
    <footer style={{ background: 'var(--color-text)', color: '#fff' }} className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, var(--color-primary) 0%, transparent 60%)' }} />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-white/10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex flex-col mb-4 group">
              <span className="text-xl font-bold text-white group-hover:text-[var(--color-gold,var(--color-accent))] transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                {clinic.name}
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mt-2 max-w-xs">{t('tagline')}</p>
            <div className="flex items-center gap-3 mt-5">
              <a href={clinic.facebookUrl} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[var(--color-primary)] flex items-center justify-center transition-colors" aria-label="Facebook"><FacebookIcon /></a>
              <a href={clinic.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[var(--color-primary)] flex items-center justify-center transition-colors" aria-label="Instagram"><InstagramIcon /></a>
            </div>
          </div>
          {/* Nav */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-5 tracking-widest uppercase">{t('navigation')}</h4>
            <ul className="space-y-3">
              {navLinks.map(l => (
                <li key={l.key}><Link href={l.href} className="text-white/50 hover:text-[var(--color-accent)] text-sm transition-colors">{tn(l.key as 'home')}</Link></li>
              ))}
            </ul>
          </div>
          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-5 tracking-widest uppercase">{t('ourServices')}</h4>
            <ul className="space-y-3">
              {clinic.services.slice(0, 5).map(s => (
                <li key={s.id}><Link href={`/services`} className="text-white/50 hover:text-[var(--color-accent)] text-sm transition-colors">{s.name}</Link></li>
              ))}
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-5 tracking-widest uppercase">{t('contactInfo')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3"><MapPin size={15} className="text-[var(--color-primary)] mt-0.5 flex-shrink-0" /><span className="text-white/50 text-sm">{clinic.address}</span></li>
              <li className="flex items-start gap-3"><Phone size={15} className="text-[var(--color-primary)] mt-0.5 flex-shrink-0" /><a href={`tel:${clinic.phone.replace(/\s/g,'')}`} className="text-white/50 hover:text-[var(--color-accent)] text-sm transition-colors">{clinic.phone}</a></li>
              <li className="flex items-start gap-3"><Mail size={15} className="text-[var(--color-primary)] mt-0.5 flex-shrink-0" /><a href={`mailto:${clinic.email}`} className="text-white/50 hover:text-[var(--color-accent)] text-sm transition-colors">{clinic.email}</a></li>
              <li className="flex items-start gap-3"><Clock size={15} className="text-[var(--color-accent)] mt-0.5 flex-shrink-0" /><span className="text-white/50 text-sm">{clinic.hours}</span></li>
            </ul>
          </div>
        </div>
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">© {new Date().getFullYear()} {clinic.name}. {t('rights')}</p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="text-white/30 hover:text-[var(--color-accent)] text-xs transition-colors">{t('privacy')}</Link>
            <span className="text-white/20">·</span>
            <Link href="/contact" className="text-white/30 hover:text-[var(--color-accent)] text-xs transition-colors">{t('terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
