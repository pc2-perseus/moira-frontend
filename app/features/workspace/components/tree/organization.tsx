import { Building2 } from 'lucide-react'
import Item from '@/features/workspace/components/tree/item'
import Research from '@/features/workspace/components/tree/research'
import { key } from '@/features/workspace/lib/units'
import type { Organization as OrganizationNode } from '@/features/workspace/types/units'

type Props = {
  unit: OrganizationNode
  visible: ReadonlySet<string>
  filtering: boolean
}

export default function Organization({ unit, visible, filtering }: Props) {
  const organizations = unit.org_units.filter((child) =>
    visible.has(key(child)),
  )
  const research = unit.research_units.filter((child) =>
    visible.has(key(child)),
  )

  return (
    <Item unit={unit} icon={Building2} filtering={filtering}>
      {organizations.length + research.length > 0 && (
        <>
          {organizations.map((child) => (
            <Organization
              key={key(child)}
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
