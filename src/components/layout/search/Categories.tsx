import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React, { Suspense } from 'react'
import { getRequestLocale } from '@/utilities/getRequestLocale'

import { CategoryItem } from './Categories.client'
import styles from './Categories.module.scss'

async function CategoryList() {
  const payload = await getPayload({ config: configPromise })
  const locale = await getRequestLocale()

  const categories = await payload.find({
    collection: 'categories',
    fallbackLocale: 'fr',
    locale,
    sort: 'title',
  })

  return (
    <div className={styles.root}>
      <details className={styles.dropdown}>
        <summary className={styles.trigger}>
          <span className={styles.title}>Categories</span>
          <span aria-hidden className={styles.chevron} />
        </summary>

        <div className={styles.panel}>
          <div className={styles.panelInner}>
            <ul className={styles.list}>
              {categories.docs.map((category) => {
                return (
                  <li className={styles.listItem} key={category.id}>
                    <CategoryItem category={category} />
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </details>
    </div>
  )
}

export function Categories() {
  return (
    <Suspense
      fallback={
        <div className={styles.skeletonWrap}>
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonItem} />
          <div className={styles.skeletonItem} />
          <div className={styles.skeletonItem} />
          <div className={styles.skeletonItem} />
          <div className={styles.skeletonItem} />
          <div className={styles.skeletonItem} />
          <div className={styles.skeletonItem} />
          <div className={styles.skeletonItem} />
        </div>
      }
    >
      <CategoryList />
    </Suspense>
  )
}
