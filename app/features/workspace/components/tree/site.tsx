import { Landmark } from 'lucide-react'
import Item from '@/features/workspace/components/tree/item'
import Organization from '@/features/workspace/components/tree/organization'
import Research from '@/features/workspace/components/tree/research'
import { key } from '@/features/workspace/lib/units'
import type { Site as SiteNode } from '@/features/workspace/types/units'

type Props = {
  unit: SiteNode
  visible: ReadonlySet<string>
  filtering: boolean
  defaultSelected: boolean
}

export default function Site({
  unit,
  visible,
  filtering,
  defaultSelected,
}: Props) {
  const organizations = unit.org_units.filter((child) =>
    visible.has(key(child)),
  )
  const research = unit.research_units.filter((child) =>
    visible.has(key(child)),
  )

  return (
    <Item
      unit={unit}
      icon={Landmark}
      filtering={filtering}
      defaultSelected={defaultSelected}
    >
      {organizations.length + research.length > 0 && (
        <>
          {organizations.map((child) => (
            <Organization
              key={child.id}
              unit={child}
              visible={visible}
              filtering={filtering}
            />
          ))}
          {research.map((child) => (
            <Research key={key(child)} unit={child} />
          ))}
        </>
      )}
    </Item>
  )
}
