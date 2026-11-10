import { object, string } from 'yup'

export const unitSchema = object({
  name: string().trim().required('Name is required.'),
  short_code: string()
    .trim()
    .required('Short code is required.')
    .max(10, 'Short code must be at most 10 characters.')
    .matches(
      /^[a-z]+$/,
      'Short code may only contain lowercase letters (a-z).',
    ),
})

export const unitUpdateSchema = unitSchema.omit(['short_code'])
