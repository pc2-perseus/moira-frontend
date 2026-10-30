import { useSidebar } from '@/components/ui/sidebar'
import useSelectStore from '@/features/workspace/hooks/useSelectStore'
import type {
  Site as SiteNode,
  Organization as OrganizationNode,
} from '@/features/workspace/types/units'
import type { ResearchUnitRead } from '@/lib/api'

export default function useSelect() {
  const selectUnit = useSelectStore((state) => state.selectUnit)
  const { setOpenMobile } = useSidebar()

  return (unit: SiteNode | OrganizationNode | ResearchUnitRead) => {
    selectUnit(unit)
    setOpenMobile(false)
  }
}
