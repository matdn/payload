import { PLPCard } from '@/components/PLPCard'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import styles from './page.module.scss'
import { getRequestLocale } from '@/utilities/getRequestLocale'

export const metadata = {
  description: 'Search for products in the store.',
  title: 'Shop',
}

type SearchParams = { [key: string]: string | string[] | undefined }

type Props = {
  searchParams: Promise<SearchParams>
}

export default async function ShopPage({ searchParams }: Props) {
  const { q: searchValue, sort, category } = await searchParams
  const locale = await getRequestLocale()
  const payload = await getPayload({ config: configPromise })

  const products = await payload.find({
    collection: 'products',
    draft: false,
    fallbackLocale: 'fr',
    locale,
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
      gallery: true,
      categories: true,
      priceInUSD: true,
    },
    ...(sort ? { sort } : { sort: 'title' }),
    ...(searchValue || category
      ? {
          where: {
            and: [
              {
                _status: {
                  equals: 'published',
                },
              },
              ...(searchValue
                ? [
                    {
                      or: [
                        {
                          title: {
                            like: searchValue,
                          },
                        },
                        {
                          description: {
                            like: searchValue,
                          },
                        },
                      ],
                    },
                  ]
                : []),
              ...(category
                ? [
                    {
                      categories: {
                        contains: category,
                      },
                    },
                  ]
                : []),
            ],
          },
        }
      : {}),
  })

  return (
    <div className={styles.page}>
      {products?.docs.length > 0 ? (
        <section className={styles.grid}>
          {products.docs.map((product) => {
            return <PLPCard key={product.id} product={product} />
          })}
        </section>
      ) : null}
    </div>
  )
}
