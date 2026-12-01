import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function FieldLabel({ className, ...props }: ComponentProps<'label'>) {
  return (
    <label
      data-slot="field-label"
      className={cn(
        'has-data-checked:border-primary has-data-checked:bg-primary/5 flex w-fit gap-2 text-sm font-medium has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50 has-data-[slot=field]:w-full has-data-[slot=field]:rounded-lg has-data-[slot=field]:border has-data-[slot=field]:p-4',
        className,
      )}
      {...props}
    />
  )
}
