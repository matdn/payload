import { HeaderButton } from '@/components/Header/HeaderButton'
import React from 'react'

export function OpenCartButton({
  className,
  quantity,
  ...rest
}: {
  className?: string
  quantity?: number
}) {
  return (
    <HeaderButton className={className} {...rest}>
      <span>Cart</span>

      {quantity ? (
        <>
          <span>•</span>
          <span>{quantity}</span>
        </>
      ) : null}
    </HeaderButton>
  )
}
