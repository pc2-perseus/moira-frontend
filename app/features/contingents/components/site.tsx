import type { BetreiberStandortRead, NbsRead } from '@/lib/api'
import Contingents from '@/features/contingents/components'
import Timeline from '@/features/contingents/components/timeline'
import { getSitePhases } from '@/features/contingents/lib/site'

export default function Site({
  site,
  provider,
}: {
  site: NbsRead
  provider: BetreiberStandortRead
}) {
  return (
    <Contingents
      siteId={site.id}
      provider={provider}
      title="Provider contingents"
    >
      {(data, now) => (
        <Timeline phases={getSitePhases(data)} now={now} showWeight={false} />
      )}
    </Contingents>
  )
}
