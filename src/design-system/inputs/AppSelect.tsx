import {
  FormControl,
  MenuItem,
  Select,
  type FormControlProps,
  type SelectProps,
} from '@mui/material'

export interface AppSelectOption {
  value: string
  label: string
}

interface AppSelectProps extends Omit<SelectProps<string>, 'value' | 'onChange'> {
  value: string
  onChange: (value: string) => void
  options: AppSelectOption[]
  formControlProps?: FormControlProps
}

export function AppSelect({
  value,
  onChange,
  options,
  formControlProps,
  ...selectProps
}: AppSelectProps) {
  return (
    <FormControl fullWidth size="small" {...formControlProps}>
      <Select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        {...selectProps}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
