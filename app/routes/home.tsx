import { ContingentWorkspace } from '@/features/contingents/workspace'

export function meta() {
  return [
    { title: 'Moira | Contingents' },
    {
      name: 'description',
      content: 'Manage Tier3 contingents across operator sites.',
    },
  ]
}

export default function Home() {
  return <ContingentWorkspace />
}
