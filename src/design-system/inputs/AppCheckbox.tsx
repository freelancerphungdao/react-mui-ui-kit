import { Checkbox, FormControlLabel, type CheckboxProps } from '@mui/material'

interface AppCheckboxProps extends Omit<CheckboxProps, 'checked' | 'onChange'> {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function AppCheckbox({ label, checked, onChange, ...props }: AppCheckboxProps) {
  return (
    <FormControlLabel
      control={
        <Checkbox
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          {...props}
        />
      }
      label={label}
    />
  )
}
