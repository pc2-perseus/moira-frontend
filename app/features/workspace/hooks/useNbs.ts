import { useContext } from 'react'
import { NbsContext } from '@/features/workspace/lib/nbs'

export default function useNbs() {
  const context = useContext(NbsContext)
  if (!context) throw new Error('NBS selection requires the workspace provider')
  return context
}
