import type { Media as MediaType } from '@/payload-types'

import { Media } from '@/components/Media'
import { Label } from '@/components/Grid/Label'
import clsx from 'clsx'
import React from 'react'
import styles from './tile.module.scss'

type Props = {
  active?: boolean
  isInteractive?: boolean
  label?: {
    amount: number
    position?: 'bottom' | 'center'
    title: string
  }
  media: MediaType
}

export const GridTileImage: React.FC<Props> = ({
  active,
  isInteractive = true,
  label,
  ...props
}) => {
  return (
    <div
      className={clsx(
        styles.tile,
        {
          [styles.active]: active,
          [styles.inactive]: !active,
          [styles.withLabel]: label,
        },
      )}
    >
      {props.media ? (
        <Media
          className={clsx(styles.media, {
            [styles.mediaInteractive]: isInteractive,
          })}
          height={80}
          imgClassName={styles.image}
          resource={props.media}
          width={80}
        />
      ) : null}
      {label ? <Label amount={label.amount} position={label.position} title={label.title} /> : null}
    </div>
  )
}
