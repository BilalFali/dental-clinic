'use client'
import { useEffect, useRef, useState } from 'react'

export type HeroVariant = 'split' | 'centered' | 'minimal'
export type ServicesVariant = 'grid' | 'alternating' | 'tabbed'
export type AboutVariant = 'twocol' | 'timeline' | 'video'
export type TeamVariant = 'cards' | 'carousel' | 'detailed'

export interface LayoutVariants {
  hero: HeroVariant
  services: ServicesVariant
  about: AboutVariant
  team: TeamVariant
}

const STORAGE_KEY = 'dental-variants'

/**
 * Returns saved layout variants, falling back to theme defaults.
 *
 * @param themeDefaults - default variant values provided by the active ThemeConfig.
 *   Pass these as a stable reference (e.g. `useMemo`) to avoid unnecessary
 *   re-hydrations when the theme changes.
 */
export function useLayoutVariant(themeDefaults: Partial<LayoutVariants> = {}) {
  const defaultVariants: LayoutVariants = {
    hero: themeDefaults.hero ?? 'split',
    services: themeDefaults.services ?? 'grid',
    about: themeDefaults.about ?? 'twocol',
    team: themeDefaults.team ?? 'cards',
  }

  const [variants, setVariants] = useState<LayoutVariants>(defaultVariants)

  // Track whether we've loaded from localStorage so we don't re-apply defaults
  const hydrated = useRef(false)

  useEffect(() => {
    if (hydrated.current) return
    hydrated.current = true

    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Partial<LayoutVariants>
        setVariants((prev) => ({ ...prev, ...parsed }))
      } catch {
        // Ignore malformed JSON; keep defaults
      }
    }
  }, [])

  function setVariant<K extends keyof LayoutVariants>(key: K, val: LayoutVariants[K]) {
    setVariants((prev) => {
      const next = { ...prev, [key]: val }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  return { variants, setVariant }
}
