import { useId } from 'react'
import { InfoIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import type { Values } from '@/features/workspace/hooks/useUnitMutation'

type FieldValues = Omit<Values, 'kind'>

export default function Fields({
  kind,
  value,
  onChange,
}: {
  kind: Values['kind']
  value: FieldValues
  onChange: (value: FieldValues) => void
}) {
  const projectId = useId()

  return (
    <>
      <label className="block space-y-2 text-sm font-medium">
        <span>Name</span>
        <Input
          required
          value={value.name}
          onChange={(event) => onChange({ ...value, name: event.target.value })}
        />
      </label>
      <label className="block space-y-2 text-sm font-medium">
        <span>Short code</span>
        <Input
          required
          value={value.short_code}
          onChange={(event) =>
            onChange({ ...value, short_code: event.target.value })
          }
        />
      </label>
      {kind === 'organization' && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-sm font-medium">
            <label htmlFor={projectId}>Authorised project ID</label>
            <Tooltip>
              <TooltipTrigger
                type="button"
                className="text-muted-foreground hover:text-foreground cursor-help"
              >
                <InfoIcon className="size-4" />
              </TooltipTrigger>
              <TooltipContent side="right">
                PIs and PCs with an entitlement for this project ID may edit the
                contingents of this unit and all its child units. It is the
                third part of the context ID, for example 123456 in
                01-02-123456.
              </TooltipContent>
            </Tooltip>
          </div>
          <Input
            id={projectId}
            inputMode="numeric"
            pattern="\d{6}"
            maxLength={6}
            placeholder="6 digits (optional)"
            title="Exactly 6 digits"
            value={value.authorised_project_id}
            onChange={(event) =>
              onChange({ ...value, authorised_project_id: event.target.value })
            }
          />
        </div>
      )}
    </>
  )
}
