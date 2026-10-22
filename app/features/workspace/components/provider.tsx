import { useState } from 'react'
import type { ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getNbsForUserNbsGet } from '@/lib/api'
import { NbsContext } from '@/features/workspace/lib/nbs'
import useSelection from '@/features/workspace/hooks/useSelection'
import { key } from '@/features/workspace/lib/units'

export default function Provider({ children }: { children: ReactNode }) {
  const query = useQuery({
    queryKey: ['workspace', 'nbs'],
    queryFn: async () =>
      (await getNbsForUserNbsGet({ throwOnError: true })).data.nbs,
    retry: false,
  })
  const [selection, setSelection] = useState<string | null>(null)
  const units = query.data ?? []
  const { selected, ancestors } = useSelection(units, selection)

  return (
    <NbsContext
      value={{
        units,
        ancestors,
        selected,
        selectUnit: (unit) => setSelection(key(unit)),
        isPending: query.isPending,
        error: query.error,
        refetch: query.refetch,
      }}
    >
      {children}
    </NbsContext>
  )
}
