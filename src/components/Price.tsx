'use client'
import { useCurrency } from '@payloadcms/plugin-ecommerce/client/react'
import { getCurrencyCodeFromLocale } from '@/utilities/getCurrencyCodeFromLocale'
import { usePathname } from 'next/navigation'
import React, { useMemo } from 'react'

type BaseProps = {
  className?: string
  currencyCodeClassName?: string
  as?: 'span' | 'p'
}

type PriceFixed = {
  amount: number
  currencyCode?: string
  highestAmount?: never
  lowestAmount?: never
}

type PriceRange = {
  amount?: never
  currencyCode?: string
  highestAmount: number
  lowestAmount: number
}

type Props = BaseProps & (PriceFixed | PriceRange)

export const Price = ({
  amount,
  className,
  highestAmount,
  lowestAmount,
  currencyCode: currencyCodeFromProps,
  as = 'p',
}: Props & React.ComponentProps<'p'>) => {
  const { formatCurrency, supportedCurrencies } = useCurrency()
  const pathname = usePathname()

  const Element = as

  const localeFromPath = useMemo(() => {
    if (!pathname) return undefined

    const firstPathSegment = pathname.split('/').filter(Boolean)[0]

    return firstPathSegment || undefined
  }, [pathname])

  const localeFromDocument = useMemo(() => {
    if (typeof document === 'undefined') return undefined

    return document.documentElement.lang || undefined
  }, [])

  const fallbackCurrencyCode = useMemo(() => {
    return getCurrencyCodeFromLocale(localeFromPath || localeFromDocument)
  }, [localeFromDocument, localeFromPath])

  const currencyToUse = useMemo(() => {
    const currencyCode = currencyCodeFromProps || fallbackCurrencyCode

    if (currencyCode) {
      return supportedCurrencies.find((currency) => currency.code === currencyCode)
    }

    return undefined
  }, [currencyCodeFromProps, fallbackCurrencyCode, supportedCurrencies])

  if (typeof amount === 'number') {
    return (
      <Element className={className} suppressHydrationWarning>
        {formatCurrency(amount, { currency: currencyToUse })}
      </Element>
    )
  }

  if (highestAmount && highestAmount !== lowestAmount) {
    return (
      <Element className={className} suppressHydrationWarning>
        {`${formatCurrency(lowestAmount, { currency: currencyToUse })} - ${formatCurrency(highestAmount, { currency: currencyToUse })}`}
      </Element>
    )
  }

  if (lowestAmount) {
    return (
      <Element className={className} suppressHydrationWarning>
        {`${formatCurrency(lowestAmount, { currency: currencyToUse })}`}
      </Element>
    )
  }

  return null
}
