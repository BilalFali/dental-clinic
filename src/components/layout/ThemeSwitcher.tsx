'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, X, Check, Moon, Sun } from 'lucide-react';
import { themes } from '@/lib/themes/index';
import { useAppTheme } from './ThemeProvider';

export function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { themeId, setThemeId, isDark, toggleDark } = useAppTheme();

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className="fixed bottom-6 end-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 end-0 w-72 rounded-2xl shadow-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-[var(--color-text)]">Choose Theme</span>
              <button onClick={toggleDark} className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors" aria-label="Toggle dark mode">
                {isDark ? <Sun size={14} /> : <Moon size={14} />}
                {isDark ? 'Light' : 'Dark'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {themes.map((t) => (
                <button key={t.id} onClick={() => setThemeId(t.id)}
                  className={`relative flex flex-col gap-2 p-3 rounded-xl border-2 transition-all duration-200 text-start ${themeId === t.id ? 'border-[var(--color-primary)] bg-[var(--color-surface-alt)]' : 'border-[var(--color-border)] hover:border-[var(--color-primary)]/50'}`}>
                  {themeId === t.id && (
                    <span className="absolute top-2 end-2 w-4 h-4 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
                      <Check size={10} className="text-white" />
                    </span>
                  )}
                  <div className="flex gap-1">
                    {[t.preview.primary, t.preview.secondary, t.preview.accent].map((c, i) => (
                      <span key={i} className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[var(--color-text)]">{t.name}</span>
                  <span className="text-[10px] text-[var(--color-text-muted)] leading-tight line-clamp-2">{t.description}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full shadow-lg flex items-center justify-center"
        style={{ background: 'var(--gradient-btn, var(--color-primary))', color: '#fff' }}
        aria-label="Open theme switcher">
        {isOpen ? <X size={18} /> : <Palette size={18} />}
      </motion.button>
    </div>
  );
}
