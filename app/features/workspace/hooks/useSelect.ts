import { useSidebar } from '@/components/ui/sidebar'
import useNbs from '@/features/workspace/hooks/useNbs'
import type {
  Site as SiteNode,
  Organization as OrganizationNode,
} from '@/features/workspace/lib/units'
import type { ResearchUnitRead } from '@/lib/api'

export default function useSelect() {
  const { selectUnit } = useNbs()
  const { setOpenMobile } = useSidebar()

  return (unit: SiteNode | OrganizationNode | ResearchUnitRead) => {
    selectUnit(unit)
    setOpenMobile(false)
  }
}
