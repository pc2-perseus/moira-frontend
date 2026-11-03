import { object, string } from 'yup'

export const unitSchema = object({
  name: string().trim().required('Name is required.'),
  short_code: string().trim().required('Short code is required.'),
})
