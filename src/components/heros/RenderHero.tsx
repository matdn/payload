import React from 'react'

import type { Page } from '@/payload-types'

import { SplitImagesHero } from '@/components/heros/SplitImagesHero'
import { VideoHero } from '@/components/heros/VideoHero'

const heroes = {
  splitImagesHero: SplitImagesHero,
  videoHero: VideoHero,
}

export const RenderHero: React.FC<Page['hero']> = (props) => {
  const { type } = props || {}

  if (!type || type === 'none') return null

  const HeroToRender = heroes[type]

  if (!HeroToRender) return null

  return <HeroToRender {...props} />
}
