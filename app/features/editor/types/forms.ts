import type { InferType } from 'yup'
import type { unitSchema } from '@/features/editor/schema/unit'
import type { authorizationSchema } from '@/features/editor/schema/authorization'
import type { organizationUnitSchema } from '@/features/editor/schema/organization-unit'

export type UnitValues = InferType<typeof unitSchema>
export type AuthorizationValues = InferType<typeof authorizationSchema>
export type OrganizationUnitValues = InferType<typeof organizationUnitSchema>
