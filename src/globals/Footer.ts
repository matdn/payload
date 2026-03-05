import type { GlobalConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { link } from '@/fields/link'
import { revalidateGlobal } from './hooks/revalidateGlobal'

export const Footer: GlobalConfig = {
  slug: 'footer',
  hooks: {
    afterChange: [revalidateGlobal('footer')],
  },
  access: {
    read: () => true,
    update: adminOnly,
  },
  fields: [
    {
      type: 'collapsible',
      label: 'Display Content',
      fields: [
        {
          name: 'topLeftLabel',
          localized: true,
          type: 'text',
          defaultValue: 'Period Studio',
          required: true,
        },
        {
          name: 'topCenterLabel',
          localized: true,
          type: 'text',
          defaultValue: 'Payload Boilerplate',
          required: true,
        },
        {
          name: 'topRightLabel',
          localized: true,
          type: 'text',
          defaultValue: 'Paris, France',
          required: true,
        },
        {
          name: 'madeByLabel',
          localized: true,
          type: 'text',
          defaultValue: 'Made by',
          required: true,
        },
        {
          name: 'wordmark',
          localized: true,
          type: 'text',
          defaultValue: 'period',
          required: true,
        },
      ],
    },
    {
      name: 'navItems',
      localized: true,
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 12,
    },
  ],
}
