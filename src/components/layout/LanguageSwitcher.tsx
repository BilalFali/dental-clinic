'use client';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { Globe } from 'lucide-react';
import { useState, useTransition } from 'react';

const LANGS = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'ar', label: 'AR', name: 'العربية' },
];

export function LanguageSwitcher({ variant = 'dropdown' }: { variant?: 'dropdown' | 'pills' }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  const switchTo = (code: string) => {
    startTransition(() => {
      router.replace(pathname, { locale: code });
    });
    setOpen(false);
  };

  if (variant === 'pills') {
    return (
      <div className="flex items-center gap-1">
        {LANGS.map(l => (
          <button key={l.code} onClick={() => switchTo(l.code)} disabled={isPending}
            className={`px-2.5 py-1 text-xs rounded-full font-medium transition-all duration-200 ${locale === l.code ? 'bg-[var(--color-primary)] text-white' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-alt)]'}`}>
            {l.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors p-2 rounded-lg hover:bg-[var(--color-surface-alt)]" aria-label="Switch language">
        <Globe size={16} />
        <span className="uppercase font-medium">{locale}</span>
      </button>
      {open && (
        <div className="absolute end-0 top-full mt-1 w-36 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-xl overflow-hidden z-50">
          {LANGS.map(l => (
            <button key={l.code} onClick={() => switchTo(l.code)}
              className={`w-full flex items-center gap-2 px-3 py-2.5 text-sm transition-colors ${locale === l.code ? 'bg-[var(--color-surface-alt)] text-[var(--color-primary)] font-semibold' : 'text-[var(--color-text)] hover:bg-[var(--color-surface-alt)]'}`}>
              <span className="font-mono text-xs w-6 uppercase">{l.label}</span>
              <span>{l.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
