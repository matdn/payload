import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import styles from './index.module.scss'

type SplitImagesHeroProps = Page['hero'] & {
  mediaSecondary?: Page['hero']['media']
  title?: string | null
}

export const SplitImagesHero: React.FC<SplitImagesHeroProps> = ({
  links,
  media,
  mediaSecondary,
  title,
}) => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        <header className={styles.topRow}>

          {Array.isArray(links) && links.length > 0 && (
            <ul className={styles.nav}>
              {links.slice(0, 3).map(({ link }, index) => (
                <li key={index}>
                  <CMSLink {...link} appearance="inline" className={styles.navLink} />
                </li>
              ))}
            </ul>
          )}
        </header>

        <div className={styles.heroGrid}>
          <div className={styles.leftImageWrap}>
            {mediaSecondary && typeof mediaSecondary === 'object' && (
              <Media className={styles.media} priority resource={mediaSecondary} />
            )}
          </div>

          <div className={styles.titleWrap}>{title && <h1 className={styles.title}>{title}</h1>}</div>

          <div className={styles.rightImageWrap}>
            {media && typeof media === 'object' && <Media className={styles.media} priority resource={media} />}
          </div>
        </div>

      </div>
    </section>
  )
}
