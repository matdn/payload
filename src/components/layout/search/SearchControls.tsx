import { Categories } from '@/components/layout/search/Categories'
import { FilterList } from '@/components/layout/search/filter'
import { Search } from '@/components/Search'
import { sorting } from '@/lib/constants'
import React from 'react'

import styles from './SearchControls.module.scss'

export function SearchControls() {
  return (
    <section className={styles.root}>
      <div className={styles.searchWrap}>
        <Search />
      </div>

      <div className={styles.dropdownWrap}>
        <Categories />
      </div>

      <div className={styles.dropdownWrap}>
        <FilterList list={sorting} title="Sort by" />
      </div>
    </section>
  )
}