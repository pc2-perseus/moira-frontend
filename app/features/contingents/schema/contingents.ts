import { object, string, type StringSchema } from 'yup'

export function contingentSchema(defaults: Record<string, string>) {
  const fields: Record<string, StringSchema<string>> = {}
  for (const name of Object.keys(defaults)) {
    fields[name] = string()
      .trim()
      .required('Enter a weight from 0 to 1000.')
      .test(
        'weight',
        'Enter a whole-number weight from 0 to 1000.',
        (value) => {
          const weight = Number(value)

          return Number.isInteger(weight) && weight >= 0 && weight <= 1000
        },
      )
  }

  return object(fields)
}
