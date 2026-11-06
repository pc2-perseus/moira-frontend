import { useEffect } from 'react'
import Authorization from '@/features/editor/components/site/authorization'
import useAuthorizationStore from '@/features/editor/hooks/site/useAuthorizationStore'

export default function Dialogs() {
  const site = useAuthorizationStore((state) => state.editor)
  const reset = useAuthorizationStore((state) => state.reset)
  useEffect(() => () => reset(), [reset])

  return site && <Authorization key={site.id} site={site} />
}
