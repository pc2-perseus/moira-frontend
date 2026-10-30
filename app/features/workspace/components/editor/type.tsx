import { useId } from 'react'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import type { Values } from '@/features/workspace/hooks/useUnitMutation'

type Props = {
  value: Values['kind']
  onChange: (value: Values['kind']) => void
  disabled: boolean
}

const choices = [
  {
    value: 'organization',
    title: 'Org unit',
    description: 'Can contain org and research units.',
  },
  {
    value: 'research',
    title: 'Research unit',
    description: 'Cannot contain child units.',
  },
] as const

export default function Type({ value, onChange, disabled }: Props) {
  const id = useId()

  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-sm font-medium">Unit type</legend>
      <RadioGroup
        name="kind"
        value={value}
        onValueChange={onChange}
        disabled={disabled}
      >
        {choices.map((choice) => (
          <FieldLabel
            key={choice.value}
            htmlFor={`${id}-${choice.value}`}
            className="cursor-pointer transition-colors"
          >
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>{choice.title}</FieldTitle>
                <FieldDescription>{choice.description}</FieldDescription>
              </FieldContent>
              <RadioGroupItem
                value={choice.value}
                id={`${id}-${choice.value}`}
              />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </fieldset>
  )
}
