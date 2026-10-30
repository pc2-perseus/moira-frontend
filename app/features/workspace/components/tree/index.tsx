import Site from '@/features/workspace/components/tree/site'
import type { Site as SiteNode } from '@/features/workspace/types/units'
import useHierarchy from '@/features/workspace/hooks/useHierarchy'

type Props = {
  units: SiteNode[]
  visible: ReadonlySet<string>
  filtering: boolean
}

export default function Tree({ units, visible, filtering }: Props) {
  const { data } = useHierarchy()

  return (
    <ul className="space-y-0.5">
      {units.map((unit) => (
        <Site
          key={unit.id}
          unit={unit}
          visible={visible}
          filtering={filtering}
          defaultSelected={unit.id === data?.[0]?.id}
        />
      ))}
    </ul>
  )
}
