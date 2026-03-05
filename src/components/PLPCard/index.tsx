import type { Product } from '@/payload-types'

import Link from 'next/link'
import React from 'react'

import { Media } from '@/components/Media'
import { Price } from '@/components/Price'

import styles from './index.module.scss'

type Props = {
  product: Partial<Product>
}

export const PLPCard: React.FC<Props> = ({ product }) => {
  const primaryImage =
    product.gallery?.[0]?.image && typeof product.gallery[0].image !== 'string'
      ? product.gallery[0].image
      : null

  const amount = typeof product.priceInUSD === 'number' ? product.priceInUSD : null
  
  return (
    <Link className={styles.card} href={`/products/${product.slug}`}>
      <div className={styles.mediaWrap}>
        {primaryImage && (
          <Media className={styles.media} imgClassName={styles.image} resource={primaryImage} />
        )}
      </div>

      <div className={styles.meta}>
        <p className={styles.title}>{product.title}</p>
        {typeof amount === 'number' && <Price amount={amount} className={styles.price} as="span" />}
      </div>
    </Link>
  )
}
