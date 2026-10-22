import { UsersRound } from 'lucide-react'
import Item from '@/features/workspace/components/tree/item'
import type { ResearchUnitRead } from '@/lib/api'

export default function Research({ unit }: { unit: ResearchUnitRead }) {
  return <Item unit={unit} icon={UsersRound} />
}
