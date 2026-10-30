import { useEffect } from 'react'
import Content from '@/features/workspace/components/content'
import useSelectStore from '@/features/workspace/hooks/useSelectStore'
import useEditorStore from '@/features/workspace/hooks/useEditorStore'
import useFilterStore from '@/features/workspace/hooks/useFilterStore'
import useCollapseStore from '@/features/workspace/hooks/useCollapseStore'

export default function Workspace() {
  const resetSelect = useSelectStore((state) => state.reset)
  const resetEditor = useEditorStore((state) => state.reset)
  const resetFilter = useFilterStore((state) => state.reset)
  const resetCollapse = useCollapseStore((state) => state.reset)
  useEffect(
    () => () => {
      resetSelect()
      resetEditor()
      resetFilter()
      resetCollapse()
    },
    [resetSelect, resetEditor, resetFilter, resetCollapse],
  )

  return <Content />
}
