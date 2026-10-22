import { useSidebar } from '@/components/ui/sidebar'
import useNbs from '@/features/workspace/hooks/useNbs'
import type { NbsRead, OrgUnitRead, ResearchUnitRead } from '@/lib/api'

export default function useSelect() {
  const { selectUnit } = useNbs()
  const { setOpenMobile } = useSidebar()

  return (unit: NbsRead | OrgUnitRead | ResearchUnitRead) => {
    selectUnit(unit)
    setOpenMobile(false)
  }
}
