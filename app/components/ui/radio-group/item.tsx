import { Radio } from '@base-ui/react/radio'
import { cn } from '@/lib/utils'

export function RadioGroupItem<Value>({
  className,
  ...props
}: Radio.Root.Props<Value>) {
  return (
    <Radio.Root
      data-slot="radio-group-item"
      className={cn(
        'border-input text-primary bg-background focus-visible:border-ring focus-visible:ring-ring/50 data-checked:border-primary flex size-4 shrink-0 items-center justify-center rounded-full border outline-none focus-visible:ring-3 data-disabled:cursor-not-allowed',
        className,
      )}
      {...props}
    >
      <Radio.Indicator className="bg-primary size-2 rounded-full" />
    </Radio.Root>
  )
}
