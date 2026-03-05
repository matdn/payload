import { defaultLocale, isLocale, type AppLocale } from '@/i18n/config'
import { headers } from 'next/headers'

export async function getRequestLocale(): Promise<AppLocale> {
  const requestHeaders = await headers()
  const localeHeader = requestHeaders.get('x-locale')

  if (localeHeader && isLocale(localeHeader)) {
    return localeHeader
  }

  return defaultLocale
}
