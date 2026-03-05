import type { Product } from '@/payload-types'

import React from 'react'

import { PLPCard } from '@/components/PLPCard'

import styles from './index.module.scss'

type Props = {
  products: Product[]
}

export const PLPGrid: React.FC<Props> = ({ products }) => {
  if (!products?.length) return null

  return (
    <div className={styles.root}>
      <section className={styles.grid}>
        {products.map((product) => (
          <PLPCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  )
}
