import type { SortFilterItem } from '@/lib/constants'

import React from 'react'

import { FilterItemDropdown } from './FilterItemDropdown'
import styles from './index.module.scss'
export type ListItem = PathFilterItem | SortFilterItem
export type PathFilterItem = { path: string; title: string }

export function FilterList({ list, title }: { list: ListItem[]; title?: string }) {
  return (
    <nav className={styles.nav}>
      <FilterItemDropdown label={title} list={list} />
    </nav>
  )
}
