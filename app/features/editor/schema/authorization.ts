import { object, string } from 'yup'

export const authorizationSchema = object({
  authorization_id: string()
    .trim()
    .defined()
    .matches(/^\d{6}$/, {
      message: 'Enter exactly 6 digits.',
      excludeEmptyString: true,
    }),
})
