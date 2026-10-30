import useWorkspace from '@/features/workspace/hooks/useWorkspace'
import useSelect from '@/features/workspace/hooks/useSelect'
import { isSite, isOrganization } from '@/features/workspace/lib/units'

export default function useDetails() {
  const { selected, ancestors } = useWorkspace()
  const select = useSelect()
  const unit = selected!
  const kind = isSite(unit)
    ? 'Site'
    : isOrganization(unit)
      ? 'Organization'
      : 'Research unit'

  return { unit, ancestors, kind, select }
}
