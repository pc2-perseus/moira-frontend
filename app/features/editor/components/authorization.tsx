import { useId } from 'react'
import { useFormContext } from 'react-hook-form'
import { Info } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import type { AuthorizationValues } from '@/features/editor/types/forms'
import { cn } from '@/lib/utils'

export default function Authorization({ site = false }: { site?: boolean }) {
  const id = useId()
  const {
    register,
    formState: { errors },
  } = useFormContext<AuthorizationValues>()

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-sm font-medium">
        <label htmlFor={id}>Authorized project ID</label>
        <Tooltip>
          <TooltipTrigger
            type="button"
            className="text-muted-foreground hover:text-foreground cursor-help"
          >
            <Info className="size-4" />
          </TooltipTrigger>
          <TooltipContent side="right" className="max-w-xs">
            PIs and PCs with an entitlement for this project ID may edit the
            contingents of{' '}
            {site
              ? 'all organization units and research units of this site'
              : 'this unit and all its child units'}
            . It is the third part of the context ID, for example 123456 in
            01-02-123456.
          </TooltipContent>
        </Tooltip>
      </div>
      <Input
        id={id}
        inputMode="numeric"
        maxLength={6}
        placeholder="6 digits (optional)"
        {...register('authorization_id')}
        className={cn(errors.authorization_id && 'border-destructive')}
      />
      {errors.authorization_id && (
        <p className="text-destructive text-xs">
          {errors.authorization_id.message}
        </p>
      )}
    </div>
  )
}
