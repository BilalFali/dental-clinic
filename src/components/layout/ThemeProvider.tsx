'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { ThemeId, LayoutVariant } from '@/types';

interface AppThemeContext {
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  layoutVariants: Record<string, LayoutVariant>;
  setLayoutVariant: (section: string, variant: LayoutVariant) => void;
  clinicProfileId: string;
  setClinicProfileId: (id: string) => void;
  isDark: boolean;
  toggleDark: () => void;
  isDemoMode: boolean;
}

const Ctx = createContext<AppThemeContext | null>(null);

export function ThemeProvider({
  children,
  defaultTheme = 'dently',
}: {
  children: ReactNode;
  defaultTheme?: ThemeId;
}) {
  const [themeId, setThemeIdState] = useState<ThemeId>(defaultTheme);
  const [layoutVariants, setLayoutVariants] = useState<Record<string, LayoutVariant>>({
    hero: 'A',
    services: 'A',
    about: 'A',
    team: 'A',
    reviews: 'A',
  });
  const [clinicProfileId, setClinicProfileIdState] = useState('dently-paris');
  const [isDark, setIsDark] = useState(false);
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

  useEffect(() => {
    const stored = localStorage.getItem('dental-theme');
    const storedDark = localStorage.getItem('dental-dark');
    const storedVariants = localStorage.getItem('dental-variants');
    const storedClinic = localStorage.getItem('dental-clinic');
    if (stored) setThemeIdState(stored as ThemeId);
    if (storedDark) setIsDark(storedDark === 'true');
    if (storedVariants) {
      try {
        setLayoutVariants(JSON.parse(storedVariants));
      } catch {
        // ignore invalid stored value
      }
    }
    if (storedClinic) setClinicProfileIdState(storedClinic);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [themeId, isDark]);

  const setThemeId = (id: ThemeId) => {
    setThemeIdState(id);
    localStorage.setItem('dental-theme', id);
  };

  const setLayoutVariant = (section: string, variant: LayoutVariant) => {
    const next = { ...layoutVariants, [section]: variant };
    setLayoutVariants(next);
    localStorage.setItem('dental-variants', JSON.stringify(next));
  };

  const setClinicProfileId = (id: string) => {
    setClinicProfileIdState(id);
    localStorage.setItem('dental-clinic', id);
  };

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem('dental-dark', String(next));
  };

  return (
    <Ctx.Provider
      value={{
        themeId,
        setThemeId,
        layoutVariants,
        setLayoutVariant,
        clinicProfileId,
        setClinicProfileId,
        isDark,
        toggleDark,
        isDemoMode,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useAppTheme() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAppTheme must be used inside ThemeProvider');
  return ctx;
}
