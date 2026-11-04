import { Input } from '@/components/ui/input'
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
        <label className="block space-y-2 text-sm font-medium">
          <span>Authorised project ID</span>
          <Input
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
        </label>
      )}
    </>
  )
}
