'use client'
import { CMSLink } from '@/components/Link'
import { Cart } from '@/components/Cart'
import { OpenCartButton } from '@/components/Cart/OpenCart'
import React, { Suspense } from 'react'

import { MobileMenu } from './MobileMenu'
import type { Header } from 'src/payload-types'

import { usePathname } from 'next/navigation'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/utilities/cn'
import styles from './index.module.scss'

type Props = {
  categories: Array<{ id: string; title: string }>
  header: Header
  locale: string
  pageTitle?: string | null
}

export function HeaderClient({ header, pageTitle, categories, locale }: Props) {
  const menu = header.navItems || []
  const pathname = usePathname()
  const searchParams = useSearchParams()

  return (
    <div className={styles.root}>
     

      {pageTitle && (
        <div className={styles.pageTitleBar}>
          <div className={cn('container', styles.pageTitleText)}>
            {pageTitle}
          </div>
        </div>
      )}
      <nav className={cn('container', styles.nav)}>
         <p className={styles.brand}>PERIOD</p>
        <div className={styles.mobileMenu}>
          <Suspense fallback={null}>
            <MobileMenu categories={categories} locale={locale} menu={menu} />
          </Suspense>
        </div>
        <div className={styles.inner}>
          <div className={styles.left}>
            {menu.length || categories.length ? (
              <ul className={styles.menuList}>
                {menu.map((item) => (
                  <li className={styles.menuItem} key={item.id}>
                    <CMSLink
                      {...item.link}
                      size={'clear'}
                      className={cn(styles.navLink, {
                        [styles.navLinkActive]:
                          item.link.url && item.link.url !== '/'
                            ? pathname.includes(item.link.url)
                            : false,
                      })}
                      appearance="nav"
                    />
                  </li>
                ))}

                {categories.map((category) => {
                  const isActive =
                    pathname.includes(`/${locale}/shop`) && searchParams.get('category') === category.id

                  return (
                    <li className={styles.menuItem} key={category.id}>
                      <Link
                        className={cn(styles.navLink, {
                          [styles.navLinkActive]: isActive,
                        })}
                        href={`/${locale}/shop?category=${category.id}`}
                      >
                        {category.title}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>

          <div className={styles.right}>
            <Suspense fallback={<OpenCartButton />}>
              <Cart />
            </Suspense>
          </div>
        </div>
      </nav>
    </div>
  )
}
