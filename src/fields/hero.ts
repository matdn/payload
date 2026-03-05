import type { Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkGroup } from './linkGroup'

export const hero: Field = {
  name: 'hero',
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'select',
      defaultValue: 'videoHero',
      label: 'Type',
      options: [
        {
          label: 'None',
          value: 'none',
        },
        
        {
          label: 'Video Hero',
          value: 'videoHero',
        },
        {
          label: 'Split Images Hero',
          value: 'splitImagesHero',
        },
      ],
      required: true,
    },
    {
      name: 'richText',
      localized: true,
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: false,
    },
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
    {
      name: 'media',
      type: 'upload',
      admin: {
        condition: (_, { type } = {}) =>
          ['videoHero', 'splitImagesHero'].includes(type),
      },
      relationTo: 'media',
      required: true,
    },
    {
      name: 'mediaSecondary',
      type: 'upload',
      admin: {
        condition: (_, { type } = {}) => type === 'splitImagesHero',
      },
      label: 'Second image',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'title',
      localized: true,
      type: 'text',
      admin: {
        condition: (_, { type } = {}) => type === 'splitImagesHero',
      },
      required: true,
    },
  ],
  label: false,
}
