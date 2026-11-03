import { UsersRound } from 'lucide-react'
import Item from '@/features/tree/components/item'
import useSelection from '@/features/tree/hooks/useSelection'
import type { ResearchUnitRead } from '@/lib/api'

export default function Research({ unit }: { unit: ResearchUnitRead }) {
  const route = useSelection()

  return (
    <Item
      name={unit.name}
      to={'/research/' + unit.id}
      icon={UsersRound}
      iconClassName="text-violet-600"
      isSelected={route?.type === 'research' && route.id === unit.id}
    />
  )
}
