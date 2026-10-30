import { useEffect } from 'react'
import Content from '@/features/workspace/components/content'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useFilterStore from '@/features/workspace/hooks/useFilterStore'
import useCollapseStore from '@/features/workspace/hooks/useCollapseStore'
import useContingentStore from '@/features/workspace/hooks/useContingentStore'

export default function Workspace() {
  const resetEditor = useEditorStore((state) => state.reset)
  const resetFilter = useFilterStore((state) => state.reset)
  const resetCollapse = useCollapseStore((state) => state.reset)
  const resetContingents = useContingentStore((state) => state.reset)
  useEffect(
    () => () => {
      resetEditor()
      resetFilter()
      resetCollapse()
      resetContingents()
    },
    [resetEditor, resetFilter, resetCollapse, resetContingents],
  )

  return <Content />
}
