import type { Product } from '@/payload-types'

import { PLPGrid as PLPGridComponent } from '@/components/PLPGrid'
import React from 'react'
import type { DefaultDocumentIDType } from 'payload'

type Props = {
  id?: DefaultDocumentIDType
  className?: string
  products?: (string | Product)[] | null
}

export const PLPGridBlock: React.FC<Props> = ({ products }) => {
  const productDocs = (products || []).filter((product): product is Product =>
    Boolean(product && typeof product === 'object' && 'id' in product),
  )

  if (!productDocs.length) return null

  return (
    <section className="container">
      <PLPGridComponent products={productDocs} />
    </section>
  )
}
