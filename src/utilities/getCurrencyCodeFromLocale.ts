const EUR_LOCALES = new Set(['fr', 'fr-fr', 'es', 'es-es', 'de', 'de-de'])
const GBP_LOCALES = new Set(['uk', 'en-gb'])

export const getCurrencyCodeFromLocale = (locale?: string | null): 'USD' | 'EUR' | 'GBP' => {
  const normalizedLocale = (locale || '').toLowerCase()

  if (!normalizedLocale) {
    return 'EUR'
  }

  if (GBP_LOCALES.has(normalizedLocale) || normalizedLocale.includes('-gb')) {
    return 'GBP'
  }

  if (EUR_LOCALES.has(normalizedLocale) || normalizedLocale.startsWith('fr-') || normalizedLocale.startsWith('es-') || normalizedLocale.startsWith('de-')) {
    return 'EUR'
  }

  // Default for english/us and all other unknown locales.
  return 'USD'
}
