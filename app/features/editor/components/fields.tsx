import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input.tsx'
import type { UnitValues } from '@/features/editor/types/forms'
import { cn } from '@/lib/utils.ts'

export default function Fields({
  shortCodeLocked = false,
}: {
  shortCodeLocked?: boolean
}) {
  const {
    register,
    formState: { errors },
  } = useFormContext<UnitValues>()

  return (
    <>
      <div className="space-y-2">
        <label className="block space-y-2 text-sm font-medium">
          <span>Name</span>
          <Input
            {...register('name')}
            className={cn(errors.name && 'border-destructive')}
          />
        </label>
        {errors.name && (
          <p className="text-destructive text-xs">{errors.name.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <label className="block space-y-2 text-sm font-medium">
          <span>Short code</span>
          <Input
            {...register('short_code')}
            readOnly={shortCodeLocked}
            className={cn(
              errors.short_code && 'border-destructive',
              shortCodeLocked &&
                'bg-input/50 text-muted-foreground cursor-not-allowed focus-visible:ring-0',
            )}
          />
        </label>
        <p className="text-muted-foreground text-xs">
          This field is used, for example, to create a group name on the
          cluster.
        </p>
        {errors.short_code && (
          <p className="text-destructive text-xs">
            {errors.short_code.message}
          </p>
        )}
      </div>
    </>
  )
}
