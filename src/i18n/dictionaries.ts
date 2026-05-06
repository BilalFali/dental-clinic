import 'server-only'
import type { Locale } from './config'

const dictionaries = {
  en: () => import('@/messages/en.json').then((m) => m.default),
  fr: () => import('@/messages/fr.json').then((m) => m.default),
  ar: () => import('@/messages/ar.json').then((m) => m.default),
}

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>

export async function getDictionary(locale: Locale) {
  return dictionaries[locale]()
}
