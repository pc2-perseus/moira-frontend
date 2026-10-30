import type {
  BetreiberStandortRead,
  NbsRead,
  OrgUnitRead,
  ResearchUnitRead,
} from '@/lib/api'

export type Site = NbsRead & {
  org_units: Organization[]
  research_units: ResearchUnitRead[]
  betreiberstandorte: BetreiberStandortRead[]
}
export type Organization = OrgUnitRead & {
  org_units: Organization[]
  research_units: ResearchUnitRead[]
}
export type Unit = Site | Organization | ResearchUnitRead
