'use client'

import type { CartItem } from '@/components/Cart'
import { useCart } from '@payloadcms/plugin-ecommerce/client/react'
import clsx from 'clsx'
import { XIcon } from 'lucide-react'
import React from 'react'
import styles from './DeleteItemButton.module.scss'

export function DeleteItemButton({ item }: { item: CartItem }) {
  const { isLoading, removeItem } = useCart()
  const itemId = item.id

  return (
    <form className={styles.form}>
      <button
        aria-label="Remove cart item"
        className={clsx(
          styles.button,
          {
            [styles.disabled]: !itemId || isLoading,
          },
        )}
        disabled={!itemId || isLoading}
        onClick={(e: React.FormEvent<HTMLButtonElement>) => {
          e.preventDefault()
          if (itemId) removeItem(itemId)
        }}
        type="button"
      >
        <XIcon className={styles.icon} />
        <span className={styles.label}>Delete</span>
      </button>
    </form>
  )
}
