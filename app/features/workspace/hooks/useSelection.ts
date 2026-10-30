import { useMemo } from 'react'
import type { Site } from '@/features/workspace/types/units'
import useSelectStore from '@/features/workspace/hooks/useSelectStore'

export default function useSelection(sites: Site[], selection: string | null) {
  const getSelection = useSelectStore((state) => state.getSelection)

  return useMemo(
    () => getSelection(sites, selection),
    [getSelection, sites, selection],
  )
}
