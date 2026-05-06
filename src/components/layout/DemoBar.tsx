'use client';
import { useTranslations, useLocale } from 'next-intl';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useAppTheme } from './ThemeProvider';
import { clinics } from '@/lib/demo-data/clinics';
import { themes } from '@/lib/themes/index';
import { ShoppingCart, ChevronDown, X } from 'lucide-react';
import { useTransition } from 'react';

export function DemoBar() {
  const t = useTranslations('demo');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const { themeId, setThemeId, clinicProfileId, setClinicProfileId } = useAppTheme();
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const d = sessionStorage.getItem('demobar-dismissed');
    if (d) setDismissed(true);
  }, []);

  if (dismissed) return null;

  const LANGS = [{ code: 'en', label: 'English' }, { code: 'fr', label: 'Français' }, { code: 'ar', label: 'العربية' }];

  const switchLang = (code: string) => {
    startTransition(() => { router.replace(pathname, { locale: code }); });
    setOpenPanel(null);
  };

  return (
    <div className="sticky top-0 z-[60] bg-[#0f0f0f] text-white text-xs border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1 text-white/60 flex-shrink-0">
          <span className="hidden sm:inline">🎨</span>
          <span className="hidden md:inline">{t('banner')}</span>
          <span className="md:hidden">Demo Mode</span>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          {/* Theme picker */}
          <div className="relative">
            <button onClick={() => setOpenPanel(openPanel === 'theme' ? null : 'theme')}
              className="flex items-center gap-1 px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition-colors">
              <span className="hidden sm:inline">{themes.find(t => t.id === themeId)?.name ?? 'Theme'}</span>
              <ChevronDown size={12} />
            </button>
            {openPanel === 'theme' && (
              <div className="absolute top-full start-0 mt-1 w-40 bg-[#1a1a1a] border border-white/10 rounded-lg overflow-hidden shadow-xl z-10">
                {themes.map(t => (
                  <button key={t.id} onClick={() => { setThemeId(t.id); setOpenPanel(null); }}
                    className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-white/10 transition-colors text-start ${themeId === t.id ? 'text-[var(--color-primary)]' : 'text-white/80'}`}>
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: t.preview.primary }} />
                    {t.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* Language picker */}
          <div className="relative">
            <button onClick={() => setOpenPanel(openPanel === 'lang' ? null : 'lang')}
              className="flex items-center gap-1 px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition-colors uppercase">
              {locale} <ChevronDown size={12} />
            </button>
            {openPanel === 'lang' && (
              <div className="absolute top-full start-0 mt-1 w-36 bg-[#1a1a1a] border border-white/10 rounded-lg overflow-hidden shadow-xl z-10">
                {LANGS.map(l => (
                  <button key={l.code} onClick={() => switchLang(l.code)} disabled={isPending}
                    className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-white/10 transition-colors text-start ${locale === l.code ? 'text-[var(--color-primary)]' : 'text-white/80'}`}>
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* Clinic picker */}
          <div className="relative hidden sm:block">
            <button onClick={() => setOpenPanel(openPanel === 'clinic' ? null : 'clinic')}
              className="flex items-center gap-1 px-2 py-1 rounded bg-white/10 hover:bg-white/20 transition-colors">
              Clinic <ChevronDown size={12} />
            </button>
            {openPanel === 'clinic' && (
              <div className="absolute top-full end-0 mt-1 w-52 bg-[#1a1a1a] border border-white/10 rounded-lg overflow-hidden shadow-xl z-10">
                {clinics.map(c => (
                  <button key={c.id} onClick={() => { setClinicProfileId(c.id); setOpenPanel(null); window.location.reload(); }}
                    className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-white/10 transition-colors text-start ${clinicProfileId === c.id ? 'text-[var(--color-primary)]' : 'text-white/80'}`}>
                    {c.name}
                  </button>
                ))}
              </div>
            )}
          </div>
          <a href="https://themeforest.net" target="_blank" rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1 px-3 py-1 rounded bg-[var(--color-primary,#4A6CF7)] text-white font-medium hover:opacity-90 transition-opacity ml-1">
            <ShoppingCart size={12} /> {t('buyEnvato')}
          </a>
          <button onClick={() => { sessionStorage.setItem('demobar-dismissed', '1'); setDismissed(true); }}
            className="p-1 text-white/40 hover:text-white transition-colors ml-1" aria-label="Close">
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
