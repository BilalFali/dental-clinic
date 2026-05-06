'use client'
import { useEffect, useState } from 'react'
import type { ThemeId } from '@/types'

const defaultTheme: ThemeId = 'dently'

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeId>(defaultTheme)
  const [dark, setDark] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('dental-theme') as ThemeId | null
    const savedDark = localStorage.getItem('dental-dark') === 'true'
    if (saved) setThemeState(saved)
    setDark(savedDark)
  }, [])

  // Sync theme → <html> data-theme + persist
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('dental-theme', theme)
  }, [theme])

  // Sync dark → <html> data-dark + persist
  useEffect(() => {
    document.documentElement.setAttribute('data-dark', String(dark))
    localStorage.setItem('dental-dark', String(dark))
  }, [dark])

  function setTheme(next: ThemeId) {
    setThemeState(next)
  }

  function toggleDark() {
    setDark((d) => !d)
  }

  return { theme, setTheme, dark, toggleDark }
}
