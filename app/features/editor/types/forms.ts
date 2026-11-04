import type { InferType } from 'yup'
import type { unitSchema } from '@/features/editor/schema/unit'
import type { authorisationSchema } from '@/features/editor/schema/authorisation'
import type { organizationUnitSchema } from '@/features/editor/schema/organization-unit'

export type UnitValues = InferType<typeof unitSchema>
export type AuthorisationValues = InferType<typeof authorisationSchema>
export type OrganizationUnitValues = InferType<typeof organizationUnitSchema>
