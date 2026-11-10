import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input.tsx'
import type { UnitValues } from '@/features/editor/types/forms'
import { cn } from '@/lib/utils.ts'

export default function Fields({ shortCode = true }: { shortCode?: boolean }) {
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
      {shortCode && (
        <div className="space-y-2">
          <label className="block space-y-2 text-sm font-medium">
            <span>Short code</span>
            <Input
              {...register('short_code')}
              className={cn(errors.short_code && 'border-destructive')}
            />
          </label>
          {errors.short_code && (
            <p className="text-destructive text-xs">
              {errors.short_code.message}
            </p>
          )}
        </div>
      )}
    </>
  )
}
