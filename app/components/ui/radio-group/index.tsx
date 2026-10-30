import { RadioGroup as Primitive } from '@base-ui/react/radio-group'
import { cn } from '@/lib/utils'

function RadioGroup<Value>({ className, ...props }: Primitive.Props<Value>) {
  return (
    <Primitive
      data-slot="radio-group"
      className={cn('grid gap-3', className)}
      {...props}
    />
  )
}

export { RadioGroup }
export { RadioGroupItem } from './item'
