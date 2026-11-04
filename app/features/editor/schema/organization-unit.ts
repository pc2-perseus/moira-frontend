import { authorisationSchema } from '@/features/editor/schema/authorisation'
import { unitSchema } from '@/features/editor/schema/unit'

export const organizationUnitSchema = unitSchema.concat(authorisationSchema)
