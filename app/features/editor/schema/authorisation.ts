import { object, string } from 'yup'

export const authorisationSchema = object({
  authorisation_id: string()
    .trim()
    .defined()
    .matches(/^\d{6}$/, {
      message: 'Enter exactly 6 digits.',
      excludeEmptyString: true,
    }),
})
