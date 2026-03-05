import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'

import { cn } from '@/utilities/cn'
import styles from './button.module.scss'

const variantClasses = {
  default: styles.variantDefault,
  destructive: styles.variantDestructive,
  outline: styles.variantOutline,
  secondary: styles.variantSecondary,
  ghost: styles.variantGhost,
  link: styles.variantLink,
  nav: styles.variantNav,
  clear: styles.variantClear,
} as const

const sizeClasses = {
  clear: styles.sizeClear,
  default: styles.sizeDefault,
  sm: styles.sizeSm,
  lg: styles.sizeLg,
  icon: styles.sizeIcon,
} as const

type ButtonVariant = keyof typeof variantClasses
type ButtonSize = keyof typeof sizeClasses

type ButtonVariantsInput = {
  className?: string
  size?: ButtonSize | null
  variant?: ButtonVariant | null
}

const buttonVariants = ({
  className,
  size = 'default',
  variant = 'default',
}: ButtonVariantsInput = {}) => {
  return cn(styles.root, variantClasses[variant], sizeClasses[size], className)
}

export type ButtonProps = React.ComponentProps<'button'> &
  {
    size?: ButtonSize
    variant?: ButtonVariant
    asChild?: boolean
  }

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
