import type { Block } from 'payload'

export const PLPGrid: Block = {
  slug: 'plpGrid',
  fields: [
    {
      name: 'products',
      type: 'relationship',
      admin: {
        isSortable: true,
      },
      hasMany: true,
      label: 'Products to show',
      relationTo: 'products',
      required: true,
    },
  ],
  interfaceName: 'PLPGridBlock',
  labels: {
    plural: 'PLP Grids',
    singular: 'PLP Grid',
  },
}
