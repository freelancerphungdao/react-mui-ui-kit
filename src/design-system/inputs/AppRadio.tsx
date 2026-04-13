import {
  FormControlLabel,
  Radio,
  RadioGroup,
  type RadioGroupProps,
} from '@mui/material'

export interface AppRadioOption {
  value: string
  label: string
}

interface AppRadioProps extends Omit<RadioGroupProps, 'value' | 'onChange'> {
  value: string
  onChange: (value: string) => void
  options: AppRadioOption[]
}

export function AppRadio({ value, onChange, options, ...props }: AppRadioProps) {
  return (
    <RadioGroup
      row
      value={value}
      onChange={(event) => onChange(event.target.value)}
      {...props}
    >
      {options.map((option) => (
        <FormControlLabel
          key={option.value}
          value={option.value}
          control={<Radio />}
          label={option.label}
        />
      ))}
    </RadioGroup>
  )
}
