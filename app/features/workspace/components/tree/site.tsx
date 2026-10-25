import { Landmark } from 'lucide-react'
import Item from '@/features/workspace/components/tree/item'
import Organization from '@/features/workspace/components/tree/organization'
import { key } from '@/features/workspace/lib/units'
import type { Site as SiteNode } from '@/features/workspace/lib/units'

type Props = {
  unit: SiteNode
  visible: ReadonlySet<string>
  filtering: boolean
}

export default function Site({ unit, visible, filtering }: Props) {
  const organizations = unit.org_units.filter((child) =>
    visible.has(key(child)),
  )

  return (
    <Item unit={unit} icon={Landmark} filtering={filtering}>
      {organizations.length > 0 &&
        organizations.map((child) => (
          <Organization
            key={child.id}
            unit={child}
            visible={visible}
            filtering={filtering}
          />
        ))}
    </Item>
  )
}
