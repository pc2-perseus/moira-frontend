import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function FieldTitle({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-title"
      className={cn('text-sm leading-normal font-medium', className)}
      {...props}
    />
  )
}
