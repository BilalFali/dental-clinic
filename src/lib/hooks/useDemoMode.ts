'use client'
import { useEffect, useState } from 'react'
import type { ClinicProfile } from '@/lib/demo-data/clinics'

// Re-export ClinicProfile so consumers can import from a single hook file if desired.
export type { ClinicProfile }

const STORAGE_KEY = 'dental-clinic'
const DEFAULT_CLINIC = 'martin'

export function useDemoMode() {
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'
  const [activeClinic, setActiveClinicState] = useState<string>(DEFAULT_CLINIC)

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) setActiveClinicState(saved)
  }, [])

  function switchClinic(id: string) {
    setActiveClinicState(id)
    localStorage.setItem(STORAGE_KEY, id)
  }

  return { isDemoMode, activeClinic, switchClinic }
}
