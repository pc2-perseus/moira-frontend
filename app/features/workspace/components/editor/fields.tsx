import { Input } from '@/components/ui/input'
import type { OrgUnitRequestModel } from '@/lib/api'

export default function Fields({
  value,
  onChange,
}: {
  value: Pick<OrgUnitRequestModel, 'name' | 'short_code'>
  onChange: (value: Pick<OrgUnitRequestModel, 'name' | 'short_code'>) => void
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
    </>
  )
}
