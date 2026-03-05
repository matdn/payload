import type { Metadata } from 'next'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RichText } from '@/components/RichText'
import { RenderHero } from '@/components/heros/RenderHero'
import { generateMeta } from '@/utilities/generateMeta'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import { homeStaticData } from '@/endpoints/seed/home-static'
import React from 'react'
import { getRequestLocale } from '@/utilities/getRequestLocale'
import { defaultLocale, type AppLocale } from '@/i18n/config'

import type { Page } from '@/payload-types'
import { notFound } from 'next/navigation'
import styles from './page.module.scss'

type CustomPageDoc = {
  _status?: 'draft' | 'published'
  content?: unknown
  slug?: string | null
  title?: string | null
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const [pages, customPages] = await Promise.all([
    payload.find({
      collection: 'pages',
      draft: false,
      fallbackLocale: 'fr',
      limit: 1000,
      locale: defaultLocale,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
      },
    }),
    payload.find({
      collection: 'custom-pages',
      draft: false,
      fallbackLocale: 'fr',
      limit: 1000,
      locale: defaultLocale,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
      },
    }),
  ])

  const slugs = new Set<string>()

  pages.docs.forEach((doc) => {
    if (doc.slug && doc.slug !== 'home') slugs.add(doc.slug)
  })

  customPages.docs.forEach((doc) => {
    if (doc.slug && doc.slug !== 'home') slugs.add(doc.slug)
  })

  return Array.from(slugs).map((slug) => ({ slug }))
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Page({ params }: Args) {
  const { slug = 'home' } = await params
  const locale = await getRequestLocale()

  let page = await queryPageBySlug({
    locale,
    slug,
  })

  // Remove this code once your website is seeded
  if (!page && slug === 'home') {
    page = homeStaticData() as Page
  }

  if (page) {
    const { hero, layout } = page

    return (
      <article>
        <RenderHero {...hero} />
        <RenderBlocks blocks={layout} />
      </article>
    )
  }

  const customPage = await queryCustomPageBySlug({
    locale,
    slug,
  })

  if (!customPage) {
    return notFound()
  }

  return (
    <article className={styles.customPage}>
      <h1 className={styles.customTitle}>{customPage.title}</h1>
      {customPage.content ? (
        <RichText className={styles.customContent} data={customPage.content as never} enableGutter={false} />
      ) : null}
    </article>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params
  const locale = await getRequestLocale()

  const page = await queryPageBySlug({
    locale,
    slug,
  })

  if (page) {
    return generateMeta({ doc: page })
  }

  const customPage = await queryCustomPageBySlug({
    locale,
    slug,
  })

  if (customPage?.title) {
    return {
      title: customPage.title,
    }
  }

  return {
    title: 'Page',
  }
}

const queryPageBySlug = async ({ locale, slug }: { locale: AppLocale; slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    fallbackLocale: 'fr',
    limit: 1,
    locale,
    overrideAccess: draft,
    pagination: false,
    where: {
      and: [
        {
          slug: {
            equals: slug,
          },
        },
        ...(draft ? [] : [{ _status: { equals: 'published' } }]),
      ],
    },
  })

  return result.docs?.[0] || null
}

const queryCustomPageBySlug = async ({ locale, slug }: { locale: AppLocale; slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'custom-pages',
    draft,
    fallbackLocale: 'fr',
    limit: 1,
    locale,
    overrideAccess: draft,
    pagination: false,
    where: {
      and: [
        {
          slug: {
            equals: slug,
          },
        },
        ...(draft ? [] : [{ _status: { equals: 'published' } }]),
      ],
    },
  })

  return (result.docs?.[0] as CustomPageDoc | null) || null
}
