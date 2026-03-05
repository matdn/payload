export const locales = ['fr', 'en', 'es', 'de'] as const

export type AppLocale = (typeof locales)[number]

export const defaultLocale: AppLocale = 'fr'

export const isLocale = (value: string): value is AppLocale => {
  return locales.includes(value as AppLocale)
}
