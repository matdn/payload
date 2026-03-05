import type { CollectionConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { adminOrPublishedStatus } from '@/access/adminOrPublishedStatus'
import { slugField } from 'payload'
import { revalidatePath } from 'next/cache'

export const CustomPages: CollectionConfig = {
  slug: 'custom-pages',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: adminOrPublishedStatus,
    update: adminOnly,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: 'Content',
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      localized: true,
      required: true,
      type: 'text',
    },
    {
      name: 'content',
      localized: true,
      required: true,
      type: 'richText',
    },
    slugField(),
  ],
  hooks: {
    afterChange: [
      ({ doc, previousDoc, req: { context } }) => {
        if (context.disableRevalidate) return doc

        if (doc._status === 'published') {
          const path = `/${doc.slug}`
          revalidatePath(path)
        }

        if (previousDoc?._status === 'published' && doc._status !== 'published') {
          revalidatePath(`/${previousDoc.slug}`)
        }

        return doc
      },
    ],
    afterDelete: [
      ({ doc, req: { context } }) => {
        if (!context.disableRevalidate && doc?.slug) {
          revalidatePath(`/${doc.slug}`)
        }

        return doc
      },
    ],
  },
  versions: {
    drafts: {
      autosave: true,
    },
    maxPerDoc: 50,
  },
}
