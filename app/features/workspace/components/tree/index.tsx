import Site from '@/features/workspace/components/tree/site'
import type { NbsRead } from '@/lib/api'

type Props = {
  units: NbsRead[]
  visible: ReadonlySet<string>
  filtering: boolean
}

export default function Tree({ units, visible, filtering }: Props) {
  return (
    <ul className="space-y-0.5">
      {units.map((unit) => (
        <Site
          key={unit.id}
          unit={unit}
          visible={visible}
          filtering={filtering}
        />
      ))}
    </ul>
  )
}
