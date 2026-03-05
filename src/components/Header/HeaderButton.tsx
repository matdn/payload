import { Button, type ButtonProps } from '@/components/ui/button'
import clsx from 'clsx'
import React from 'react'

import styles from './HeaderButton.module.scss'

type HeaderButtonProps = Omit<ButtonProps, 'variant' | 'size'> & {
  active?: boolean
}

export function HeaderButton({ active, className, ...props }: HeaderButtonProps) {
  return <Button className={clsx(styles.root, active && styles.active, className)} size="clear" variant="clear" {...props} />
}
