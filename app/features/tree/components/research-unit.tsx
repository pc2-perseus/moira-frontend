import { UsersRound } from 'lucide-react'
import Item from '@/features/tree/components/item'
import useSelection from '@/features/tree/hooks/useSelection'
import type { ResearchUnitRead } from '@/lib/api'

export default function ResearchUnit({ unit }: { unit: ResearchUnitRead }) {
  const route = useSelection()

  return (
    <Item
      name={unit.name}
      to={'/research-unit/' + unit.id}
      icon={UsersRound}
      iconClassName="text-violet-600"
      isSelected={route?.type === 'research-unit' && route.id === unit.id}
    />
  )
}
