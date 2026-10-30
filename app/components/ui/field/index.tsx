import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

function Field({
  className,
  orientation = 'vertical',
  ...props
}: ComponentProps<'div'> & { orientation?: 'horizontal' | 'vertical' }) {
  return (
    <div
      data-slot="field"
      data-orientation={orientation}
      className={cn(
        'flex w-full gap-3 data-[orientation=horizontal]:items-center data-[orientation=vertical]:flex-col',
        className,
      )}
      {...props}
    />
  )
}

export { Field }
export { FieldContent } from './content'
export { FieldDescription } from './description'
export { FieldLabel } from './label'
export { FieldTitle } from './title'
