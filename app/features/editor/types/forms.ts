import type { InferType } from 'yup'
import type { unitSchema } from '@/features/editor/schema/unit'

export type UnitValues = InferType<typeof unitSchema>
