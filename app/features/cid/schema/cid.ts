import { object, string } from 'yup'

export const cidSchema = object({
  cid: string()
    .trim()
    .defined()
    .matches(/^[0-9]{6}$/, {
      message: 'Enter exactly 6 digits.',
      excludeEmptyString: true,
    }),
})
