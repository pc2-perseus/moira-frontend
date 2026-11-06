import { authorizationSchema } from '@/features/editor/schema/authorization'
import { unitSchema } from '@/features/editor/schema/unit'

export const organizationUnitSchema = unitSchema.concat(authorizationSchema)
