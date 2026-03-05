import type { Config } from 'src/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { unstable_cache } from 'next/cache'
import type { AppLocale } from '@/i18n/config'
import { getRequestLocale } from '@/utilities/getRequestLocale'

type Global = keyof Config['globals']

async function getGlobal<T extends Global>(slug: T, depth = 0, locale?: AppLocale) {
  const payload = await getPayload({ config: configPromise })
  const resolvedLocale = locale ?? (await getRequestLocale())

  const global = await payload.findGlobal({
    slug,
    depth,
    fallbackLocale: 'fr',
    locale: resolvedLocale,
  })

  return global
}

/**
 * Returns a unstable_cache function mapped with the cache tag for the slug
 */
export const getCachedGlobal = <T extends Global>(slug: T, depth = 0, locale?: AppLocale) =>
  unstable_cache(async () => getGlobal<T>(slug, depth, locale), [slug, `${depth}`, locale || 'auto'], {
    tags: [`global_${slug}`],
  })
