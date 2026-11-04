import { useId } from 'react'
import { InfoIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

export default function AuthorisationId({
  value,
  onChange,
  site = false,
}: {
  value: string
  onChange: (value: string) => void
  site?: boolean
}) {
  const id = useId()

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-sm font-medium">
        <label htmlFor={id}>Authorised project ID</label>
        <Tooltip>
          <TooltipTrigger
            type="button"
            className="text-muted-foreground hover:text-foreground cursor-help"
          >
            <InfoIcon className="size-4" />
          </TooltipTrigger>
          <TooltipContent side="right">
            PIs and PCs with an entitlement for this project ID may edit the
            contingents of{' '}
            {site
              ? 'all org and research units of this site'
              : 'this unit and all its child units'}
            . It is the third part of the context ID, for example 123456 in
            01-02-123456.
          </TooltipContent>
        </Tooltip>
      </div>
      <Input
        id={id}
        inputMode="numeric"
        pattern="\d{6}"
        maxLength={6}
        placeholder="6 digits (optional)"
        title="Exactly 6 digits"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
