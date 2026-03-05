import React from 'react'

import type { Page } from '@/payload-types'

import { Media } from '@/components/Media'

type VideoHeroProps = Page['hero']

export const VideoHero: React.FC<VideoHeroProps> = ({ media }) => {
  if (!media || typeof media !== 'object') return null

  return (
    <section>
      <Media priority resource={media} />
    </section>
  )
}
