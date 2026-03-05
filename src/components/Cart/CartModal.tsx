'use client'

import { Price } from '@/components/Price'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useCart } from '@payloadcms/plugin-ecommerce/client/react'
import { ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useMemo, useState } from 'react'

import { DeleteItemButton } from './DeleteItemButton'
import { EditItemQuantityButton } from './EditItemQuantityButton'
import { OpenCartButton } from './OpenCart'
import { Button } from '@/components/ui/button'
import { Product } from '@/payload-types'
import styles from './CartModal.module.scss'

export function CartModal() {
  const { cart } = useCart()
  const [isOpen, setIsOpen] = useState(false)

  const pathname = usePathname()

  useEffect(() => {
    // Close the cart modal when the pathname changes.
    setIsOpen(false)
  }, [pathname])

  const totalQuantity = useMemo(() => {
    if (!cart || !cart.items || !cart.items.length) return undefined
    return cart.items.reduce((quantity, item) => (item.quantity || 0) + quantity, 0)
  }, [cart])

  return (
    <Sheet onOpenChange={setIsOpen} open={isOpen}>
      <SheetTrigger asChild>
        <OpenCartButton quantity={totalQuantity} />
      </SheetTrigger>

      <SheetContent className={styles.sheetContent}>
        <SheetHeader className={styles.header}>
          <SheetTitle className={styles.title}>My Cart</SheetTitle>

          <SheetDescription className={styles.description}>
            Manage your cart here, add items to view the total.
          </SheetDescription>
        </SheetHeader>

        {!cart || cart?.items?.length === 0 ? (
          <div className={styles.emptyState}>
            <ShoppingCart className={styles.emptyIcon} />
            <p className={styles.emptyText}>Your cart is empty.</p>
          </div>
        ) : (
          <div className={styles.body}>
            <ul className={styles.list}>
                {cart?.items?.map((item, i) => {
                  const product = item.product
                  const variant = item.variant

                  if (typeof product !== 'object' || !item || !product || !product.slug)
                    return <React.Fragment key={i} />

                  const metaImage =
                    product.meta?.image && typeof product.meta?.image === 'object'
                      ? product.meta.image
                      : undefined

                  const firstGalleryImage =
                    typeof product.gallery?.[0]?.image === 'object'
                      ? product.gallery?.[0]?.image
                      : undefined

                  let image = firstGalleryImage || metaImage
                  let price = product.priceInUSD

                  const isVariant = Boolean(variant) && typeof variant === 'object'

                  if (isVariant) {
                    price = variant?.priceInUSD

                    const imageVariant = product.gallery?.find((galleryItem: NonNullable<Product['gallery']>[number]) => {
                      if (!galleryItem.variantOption) return false
                      const variantOptionID =
                        typeof galleryItem.variantOption === 'object'
                          ? galleryItem.variantOption.id
                          : galleryItem.variantOption

                      const hasMatch = variant?.options?.some(
                        (option: { id?: string | number } | string | number) => {
                          if (typeof option === 'object' && option !== null)
                            return option.id === variantOptionID
                        else return option === variantOptionID
                        },
                      )

                      return hasMatch
                    })

                    if (imageVariant && typeof imageVariant.image === 'object') {
                      image = imageVariant.image
                    }
                  }

                  return (
                    <li className={styles.item} key={i}>
                      <div className={styles.row}>
                        <Link
                          className={styles.itemLink}
                          href={`/products/${(item.product as Product)?.slug}`}
                        >
                          <div className={styles.thumbWrap}>
                            {image?.url && (
                              <Image
                                alt={image?.alt || product?.title || ''}
                                className={styles.thumb}
                                height={94}
                                src={image.url}
                                width={94}
                              />
                            )}
                          </div>

                          <div className={styles.itemMeta}>
                            <p className={styles.itemTitle}>{product?.title}</p>
                            {isVariant && variant ? (
                              <p className={styles.variant}>
                                {variant.options
                                  ?.map((option: { label?: string } | string | number) => {
                                    if (typeof option === 'object' && option !== null)
                                      return option.label
                                    return null
                                  })
                                  .join(', ')}
                              </p>
                            ) : null}
                          </div>
                        </Link>
                        <div className={styles.aside}>
                          {typeof price === 'number' && (
                            <Price amount={price} className={styles.price} />
                          )}
                          <div className={styles.qtyControl}>
                            <EditItemQuantityButton item={item} type="minus" />
                            <span className={styles.qtyValue}>{item.quantity}</span>
                            <EditItemQuantityButton item={item} type="plus" />
                          </div>
                          <DeleteItemButton item={item} />
                        </div>
                      </div>
                    </li>
                  )
                })}
            </ul>

            <div className={styles.footer}>
              {typeof cart?.subtotal === 'number' && (
                <div className={styles.totalRow}>
                  <p>Total</p>
                  <Price amount={cart?.subtotal} className={styles.totalValue} />
                </div>
              )}

              <Button asChild>
                <Link className={styles.checkoutLink} href="/checkout">
                  Proceed to Checkout
                </Link>
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
