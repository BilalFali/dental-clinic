'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Menu, X, Globe, ChevronDown, Sun, Moon } from 'lucide-react';

// ─── Nav links ────────────────────────────────────────────────────────────────

type NavKey =
  | 'home'
  | 'services'
  | 'team'
  | 'gallery'
  | 'reviews'
  | 'faq'
  | 'booking'
  | 'contact'
  | 'pricing'
  | 'blog';

const NAV_KEYS: { key: NavKey; href: string }[] = [
  { key: 'home', href: '/' },
  { key: 'services', href: '/services' },
  { key: 'team', href: '/team' },
  { key: 'gallery', href: '/gallery' },
  { key: 'reviews', href: '/reviews' },
  { key: 'faq', href: '/faq' },
  { key: 'pricing', href: '/pricing' },
  { key: 'contact', href: '/contact' },
];

// ─── Animation variants ───────────────────────────────────────────────────────

const drawerVariants: Variants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'tween', duration: 0.28, ease: 'easeOut' },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { type: 'tween', duration: 0.22, ease: 'easeIn' },
  },
};

const drawerRtlVariants: Variants = {
  hidden: { x: '-100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'tween', duration: 0.28, ease: 'easeOut' },
  },
  exit: {
    x: '-100%',
    opacity: 0,
    transition: { type: 'tween', duration: 0.22, ease: 'easeIn' },
  },
};

const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

// ─── Language switcher ────────────────────────────────────────────────────────

const LANGUAGES = [
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
  { code: 'ar', label: 'AR', flag: '🇩🇿' },
] as const;

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
        style={{ color: 'var(--foreground)' }}
      >
        <Globe size={15} />
        {!compact && (
          <>
            <span>
              {current.flag} {current.label}
            </span>
            <ChevronDown
              size={13}
              className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </>
        )}
        {compact && <span>{current.flag}</span>}
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full z-50 mt-2 w-28 overflow-hidden rounded-lg border shadow-xl ltr:right-0 rtl:left-0"
            style={{
              backgroundColor: 'var(--background)',
              borderColor: 'var(--muted)',
            }}
          >
            {LANGUAGES.map((lang) => (
              <li key={lang.code} role="option" aria-selected={locale === lang.code}>
                <Link
                  href={pathname}
                  locale={lang.code}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 text-sm transition-colors hover:opacity-80 ${
                    locale === lang.code ? 'font-semibold' : 'font-medium'
                  }`}
                  style={{
                    color: locale === lang.code ? 'var(--primary)' : 'var(--foreground)',
                    backgroundColor:
                      locale === lang.code ? 'var(--secondary)' : 'transparent',
                  }}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.label}</span>
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Dark mode toggle ─────────────────────────────────────────────────────────

function DarkModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-8 w-8" />;
  }

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
      style={{ color: 'var(--foreground)' }}
    >
      {isDark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const isRtl = locale === 'ar';

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // Scroll listener
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on Escape + focus trap
  const handleDrawerKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        hamburgerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }
      }
    },
    []
  );

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      // Move focus into drawer
      setTimeout(() => {
        const first = drawerRef.current?.querySelector<HTMLElement>(
          'a[href], button'
        );
        first?.focus();
      }, 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Main header ── */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'shadow-lg backdrop-blur-md'
            : 'bg-transparent'
        }`}
        style={
          scrolled
            ? { backgroundColor: 'color-mix(in srgb, var(--background) 92%, transparent)' }
            : undefined
        }
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:rounded"
          >
            <span
              className="font-heading text-xl font-bold tracking-tight"
              style={{ color: 'var(--primary)' }}
            >
              DentalPro
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest opacity-60"
              style={{ color: 'var(--foreground)' }}>
              Cabinet Dentaire
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main navigation"
            dir="auto"
          >
            {NAV_KEYS.map(({ key, href }) => {
              const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
              return (
                <Link
                  key={key}
                  href={href as Parameters<typeof Link>[0]['href']}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:opacity-80 ${
                    isActive ? 'font-semibold' : ''
                  }`}
                  style={{
                    color: isActive ? 'var(--primary)' : 'var(--foreground)',
                    backgroundColor: isActive ? 'var(--secondary)' : 'transparent',
                  }}
                >
                  {t(key)}
                </Link>
              );
            })}
          </nav>

          {/* Desktop right actions */}
          <div className="hidden items-center gap-2 lg:flex rtl:flex-row-reverse">
            <LanguageSwitcher />
            <DarkModeToggle />
            <Link
              href="/booking"
              className="ml-2 rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rtl:ml-0 rtl:mr-2"
              style={{
                backgroundColor: 'var(--primary)',
                color: '#ffffff',
              }}
            >
              {t('booking')}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={hamburgerRef}
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] lg:hidden"
            style={{ color: 'var(--foreground)' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              key="drawer"
              id="mobile-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              variants={isRtl ? drawerRtlVariants : drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onKeyDown={handleDrawerKeyDown}
              className={`fixed top-0 z-50 flex h-full w-72 max-w-[85vw] flex-col overflow-y-auto shadow-2xl lg:hidden ${
                isRtl ? 'left-0' : 'right-0'
              }`}
              style={{ backgroundColor: 'var(--background)' }}
            >
              {/* Drawer header */}
              <div
                className="flex items-center justify-between border-b px-5 py-4"
                style={{ borderColor: 'var(--muted)' }}
              >
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-col leading-none"
                >
                  <span
                    className="font-heading text-lg font-bold"
                    style={{ color: 'var(--primary)' }}
                  >
                    DentalPro
                  </span>
                </Link>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    setMobileOpen(false);
                    hamburgerRef.current?.focus();
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  style={{ color: 'var(--foreground)' }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Nav links */}
              <nav
                className="flex flex-col gap-1 px-4 py-4"
                aria-label="Mobile navigation"
              >
                {NAV_KEYS.map(({ key, href }) => {
                  const isActive =
                    href === '/' ? pathname === '/' : pathname.startsWith(href);
                  return (
                    <Link
                      key={key}
                      href={href as Parameters<typeof Link>[0]['href']}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:opacity-80 ${
                        isActive ? 'font-semibold' : ''
                      }`}
                      style={{
                        color: isActive ? 'var(--primary)' : 'var(--foreground)',
                        backgroundColor: isActive ? 'var(--secondary)' : 'transparent',
                      }}
                    >
                      {t(key)}
                    </Link>
                  );
                })}
              </nav>

              {/* Bottom actions */}
              <div
                className="mt-auto border-t px-4 py-5"
                style={{ borderColor: 'var(--muted)' }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <LanguageSwitcher />
                  <DarkModeToggle />
                </div>
                <Link
                  href="/booking"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full rounded-lg px-4 py-3 text-center text-sm font-semibold shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{
                    backgroundColor: 'var(--primary)',
                    color: '#ffffff',
                  }}
                >
                  {t('booking')}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
