import type { Config } from 'src/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { unstable_cache } from 'next/cache'
import type { AppLocale } from '@/i18n/config'
import { getRequestLocale } from '@/utilities/getRequestLocale'

type Collection = keyof Config['collections']

async function getDocument(collection: Collection, slug: string, depth = 0, locale?: AppLocale) {
  const payload = await getPayload({ config: configPromise })
  const resolvedLocale = locale ?? (await getRequestLocale())

  const page = await payload.find({
    collection,
    depth,
    fallbackLocale: 'fr',
    locale: resolvedLocale,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return page.docs[0]
}

/**
 * Returns a unstable_cache function mapped with the cache tag for the slug
 */
export const getCachedDocument = (collection: Collection, slug: string, locale?: AppLocale) =>
  unstable_cache(async () => getDocument(collection, slug, 0, locale), [collection, slug, locale || 'auto'], {
    tags: [`${collection}_${slug}`],
  })
