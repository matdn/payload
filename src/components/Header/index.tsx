import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getRequestLocale } from '@/utilities/getRequestLocale'
import type { Category } from '@/payload-types'

import { HeaderClient } from './index.client'

export async function Header() {
  const locale = await getRequestLocale()
  const header = await getCachedGlobal('header', 1, locale)()
  const payload = await getPayload({ config: configPromise })

  const categoriesData = await payload.find({
    collection: 'categories',
    fallbackLocale: 'fr',
    locale,
    select: {
      title: true,
    },
    sort: 'title',
  })

  const categories = categoriesData.docs
    .filter((category): category is Category => typeof category === 'object' && Boolean(category.id))
    .map((category) => ({
      id: String(category.id),
      title: category.title || '',
    }))

  return <HeaderClient header={header} categories={categories} locale={locale} />
}
