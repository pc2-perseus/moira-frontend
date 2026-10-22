import useNbs from '@/features/workspace/hooks/useNbs'
import useSelect from '@/features/workspace/hooks/useSelect'
import { isSite, isOrganization } from '@/features/workspace/lib/units'

export default function useDetails() {
  const { selected, ancestors } = useNbs()
  const select = useSelect()
  const unit = selected!
  const kind = isSite(unit)
    ? 'Site'
    : isOrganization(unit)
      ? 'Organization'
      : 'Research unit'

  return { unit, ancestors, kind, select }
}
