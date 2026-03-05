import { SearchControls } from '@/components/layout/search/SearchControls'
import React, { Suspense } from 'react'

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <div>
        <SearchControls />
        <div>{children}</div>
      </div>
    </Suspense>
  )
}
