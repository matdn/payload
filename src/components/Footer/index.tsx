import type { Footer } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getRequestLocale } from '@/utilities/getRequestLocale'
import React from 'react'
import styles from './index.module.scss'

type FooterContent = Footer & {
  madeByLabel?: string | null
  topCenterLabel?: string | null
  topLeftLabel?: string | null
  topRightLabel?: string | null
  wordmark?: string | null
}

export async function Footer() {
  const locale = await getRequestLocale()
  const footer = (await getCachedGlobal('footer', 1, locale)()) as FooterContent
  const menu = footer.navItems || []

  const topLeft = footer.topLeftLabel || 'Period Studio'
  const topCenter = footer.topCenterLabel || 'Payload Boilerplate'
  const topRight = footer.topRightLabel || 'Paris, France'
  const madeByLabel = footer.madeByLabel || 'Made by'
  const footerWordmark = (footer.wordmark || 'period').toLowerCase()


  return (
    <footer className={styles.root}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <p className={styles.topItem}>{topLeft}</p>
          <p className={`${styles.topItem} ${styles.topItemCenter}`}>{topCenter}</p>
          <p className={`${styles.topItem} ${styles.topItemRight}`}>{topRight}</p>
        </div>

        <div className={styles.linksRow}>
          {menu.map((item, index) => {
            const position = index % 3
            const alignmentClass =
              position === 1
                ? styles.linkWrapCenter
                : position === 2
                  ? styles.linkWrapRight
                  : undefined

            return (
              <div className={`${styles.linkWrap} ${alignmentClass || ''}`} key={item.id || `footer-link-${index}`}>
                <CMSLink {...item.link} appearance="inline" className={styles.navLink} />
              </div>
            )
          })}
        </div>

        <div className={styles.madeBy}>
          <p className={styles.madeByLabel}>{madeByLabel}</p>
          <div className={styles.dot} />
        </div>

        <p className={styles.brand}>{footerWordmark}</p>
      </div>
    </footer>
  )
}
