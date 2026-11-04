import { useEffect } from 'react'
import Authorisation from '@/features/editor/components/site/authorisation'
import useAuthorisationStore from '@/features/editor/hooks/site/useAuthorisationStore'

export default function Dialogs() {
  const site = useAuthorisationStore((state) => state.editor)
  const reset = useAuthorisationStore((state) => state.reset)
  useEffect(() => () => reset(), [reset])

  return site && <Authorisation key={site.id} site={site} />
}
